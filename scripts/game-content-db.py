#!/usr/bin/env python3
"""Build a static game-content release from a validated, ephemeral SQLite store."""

import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import sqlite3
import stat
import tempfile

ROOT = Path(__file__).resolve().parents[1]
TOKEN_PREFIX = b"@@SJOVT_DB"
SHARED_SLUG = "shared"
SLUG = r"[a-z0-9][a-z0-9-]{0,95}"
TOKEN = re.compile(rb"@@SJOVT_DB:(" + SLUG.encode() + rb"):(" + SLUG.encode() + rb")@@")
SAFE_PART = re.compile(r"[A-Za-z0-9][A-Za-z0-9._-]*")
SUFFIXES = {".html", ".js", ".json", ".mjs"}
SCHEMA = """
PRAGMA foreign_keys = ON;
CREATE TABLE release_provenance (
    singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
    schema_version INTEGER NOT NULL CHECK (schema_version = 1),
    source_commit TEXT NOT NULL CHECK (length(source_commit) = 40)
);
CREATE TABLE game (
    slug TEXT PRIMARY KEY NOT NULL
);
CREATE TABLE fragment (
    game TEXT NOT NULL REFERENCES game(slug),
    id TEXT NOT NULL,
    revision INTEGER NOT NULL CHECK (revision > 0),
    sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
    payload BLOB NOT NULL CHECK (typeof(payload) = 'blob' AND length(payload) > 0),
    PRIMARY KEY (game, id)
);
CREATE TABLE artifact (
    path TEXT PRIMARY KEY NOT NULL,
    sha256 TEXT NOT NULL CHECK (length(sha256) = 64)
);
CREATE TABLE slot (
    path TEXT NOT NULL REFERENCES artifact(path),
    position INTEGER NOT NULL CHECK (position >= 0),
    game TEXT NOT NULL,
    fragment_id TEXT NOT NULL,
    PRIMARY KEY (path, position),
    UNIQUE (game, fragment_id),
    FOREIGN KEY (game, fragment_id) REFERENCES fragment(game, id)
);
"""


class ContractError(ValueError):
    """The staged build, manifest or seed is not internally consistent."""


def must(condition, message):
    if not condition:
        raise ContractError(message)


def sha(payload):
    return hashlib.sha256(payload).hexdigest()


def unique_object(items):
    result = {}
    for key, value in items:
        must(key not in result, f"duplicate JSON key {key!r}")
        result[key] = value
    return result


def read_json(path):
    try:
        return json.loads(path.read_bytes().decode("utf-8"), object_pairs_hook=unique_object)
    except (ValueError, UnicodeError) as error:
        raise ContractError(f"{path.name}: {error}") from error


def object_keys(value, keys, label):
    must(type(value) is dict and value.keys() == set(keys.split()), f"invalid {label} fields")
    return value


def sequence(value, label):
    must(type(value) is list and value, f"{label} must be a non-empty array")
    return value


def match(value, pattern, label):
    must(type(value) is str and re.fullmatch(pattern, value) is not None, f"invalid {label}")
    return value


def utf8(text, label):
    must(type(text) is str and text and "\x00" not in text, f"invalid {label}")
    try:
        payload = text.encode("utf-8")
    except UnicodeError as error:
        raise ContractError(f"invalid UTF-8 for {label}") from error
    must(TOKEN_PREFIX not in payload, f"reserved placeholder in {label}")
    return payload


def relative_parts(path):
    parts = PurePosixPath(path).parts if type(path) is str else ()
    must(
        parts and "/".join(parts) == path and all(SAFE_PART.fullmatch(p) for p in parts)
        and PurePosixPath(path).suffix in SUFFIXES,
        "unsafe artifact path or extension",
    )
    return parts


def artifact_target(dist, rel):
    target = dist
    parts = relative_parts(rel)
    for index, part in enumerate(parts):
        target = target / part
        metadata = target.lstat()
        if index < len(parts) - 1:
            must(stat.S_ISDIR(metadata.st_mode), f"non-directory or symbolic-link ancestor of {rel}")
        else:
            must(stat.S_ISREG(metadata.st_mode), f"non-regular artifact {rel}")
            must(metadata.st_nlink == 1, f"multiply-linked artifact {rel}")
    return target


def populate(connection, seed, manifest, expect_games=None):
    """Insert a complete release into a new database; never eval source content."""
    object_keys(seed, "schema_version source_commit entries", "seed")
    object_keys(manifest, "schema_version source_commit games artifacts", "manifest")
    for record in (seed, manifest):
        must(type(record["schema_version"]) is int and record["schema_version"] == 1, "unsupported schema version")
        match(record["source_commit"], r"[a-f0-9]{40}", "source commit")
    must(seed["source_commit"] == manifest["source_commit"], "source commits differ")
    games = sequence(manifest["games"], "games")
    for game in games:
        match(game, SLUG, "game slug")
    must(len(set(games)) == len(games), "duplicate game")
    if expect_games is not None:
        actual_games = len(games) - int(SHARED_SLUG in games)
        must(actual_games == expect_games, f"expected {expect_games} games, got {actual_games} (excluding shared)")
    connection.executescript(SCHEMA)
    with connection:
        connection.execute("INSERT INTO release_provenance VALUES (1, ?, ?)",
                           (manifest["schema_version"], manifest["source_commit"]))
        connection.executemany("INSERT INTO game VALUES (?)", ((game,) for game in games))
        fragments = set()
        for row in sequence(seed["entries"], "entries"):
            object_keys(row, "game id revision sha256 text", "entry")
            game = match(row["game"], SLUG, "entry game")
            fragment_id = match(row["id"], SLUG, "entry ID")
            key = (game, fragment_id)
            revision = row["revision"]
            must(type(revision) is int and 0 < revision < 2**63, f"invalid revision for {game}:{fragment_id}")
            digest = match(row["sha256"], r"[a-f0-9]{64}", "entry checksum")
            payload = utf8(row["text"], f"payload {game}:{fragment_id}")
            must(sha(payload) == digest, f"seed checksum differs for {game}:{fragment_id}")
            must(game in games, f"seed game not listed: {game}")
            must(key not in fragments, f"duplicate seed fragment {game}:{fragment_id}")
            connection.execute("INSERT INTO fragment VALUES (?, ?, ?, ?, ?)", (*key, revision, digest, payload))
            fragments.add(key)
        used = set()
        paths = set()
        for artifact in sequence(manifest["artifacts"], "artifacts"):
            object_keys(artifact, "path sha256 fragments", "artifact")
            rel = artifact["path"]
            relative_parts(rel)
            must(rel.casefold() not in paths, f"duplicate or case-colliding artifact {rel}")
            paths.add(rel.casefold())
            digest = match(artifact["sha256"], r"[a-f0-9]{64}", "artifact checksum")
            connection.execute("INSERT INTO artifact VALUES (?, ?)", (rel, digest))
            for position, ref in enumerate(sequence(artifact["fragments"], "artifact fragments")):
                object_keys(ref, "game id", "fragment reference")
                key = (match(ref["game"], SLUG, "reference game"), match(ref["id"], SLUG, "reference ID"))
                must(key in fragments, f"unknown fragment {key[0]}:{key[1]}")
                must(key not in used, f"fragment referenced twice: {key[0]}:{key[1]}")
                connection.execute("INSERT INTO slot VALUES (?, ?, ?, ?)", (rel, position, *key))
                used.add(key)
        must(used == fragments, "seed contains unreferenced fragments")
        must({key[0] for key in used} == set(games), "at least one declared game has no fragments")
    must(connection.execute("PRAGMA quick_check").fetchall() == [("ok",)], "SQLite integrity check failed")


def tokenized_copy(original, slots, rel):
    """Locate checked fragments byte-exactly without parsing or executing the page."""
    must(TOKEN_PREFIX not in original, f"pre-existing placeholder in {rel}")
    pieces = []
    end = 0
    for game, fragment_id, body in slots:
        start = original.find(body)
        must(start >= 0, f"materialized fragment missing in {rel}: {game}:{fragment_id}")
        must(original.find(body, start + 1) == -1,
             f"materialized fragment repeats in {rel}: {game}:{fragment_id}")
        must(start >= end, f"overlapping or out-of-order materialized fragment in {rel}: {game}:{fragment_id}")
        pieces.extend((original[end:start], f"@@SJOVT_DB:{game}:{fragment_id}@@".encode("ascii")))
        end = start + len(body)
    pieces.append(original[end:])
    return b"".join(pieces)


def reconstruct(connection, dist, materialized_input=False, verify_baseline=False):
    """Expand all templates in memory and prove byte parity before any write."""
    must(stat.S_ISDIR(dist.lstat().st_mode), "dist must be a real directory")
    rendered = {}
    for rel, expected_hash in connection.execute("SELECT path, sha256 FROM artifact ORDER BY path"):
        path = artifact_target(dist, rel)
        original = path.read_bytes()
        original.decode("utf-8")  # no newline normalization
        slots = connection.execute(
            """SELECT slot.game, slot.fragment_id, fragment.payload
               FROM slot JOIN fragment ON (slot.game, slot.fragment_id) = (fragment.game, fragment.id)
               WHERE slot.path = ? ORDER BY slot.position""", (rel,),
        ).fetchall()
        template = tokenized_copy(original, slots, rel) if materialized_input else original
        found = [tuple(value.decode("ascii") for value in token.groups()) for token in TOKEN.finditer(template)]
        must(found == [(game, fragment_id) for game, fragment_id, _ in slots],
             f"missing, repeated, unknown, or out-of-order marker in {rel}")
        payloads = {(game.encode(), fragment_id.encode()): body for game, fragment_id, body in slots}
        rebuilt = TOKEN.sub(lambda match: payloads[match.groups()], template)
        must(TOKEN_PREFIX not in rebuilt, f"invalid placeholder in {rel}")
        if materialized_input:
            must(rebuilt == original, f"SQLite reconstruction differs from input for {rel}")
        if verify_baseline or not materialized_input:
            must(sha(rebuilt) == expected_hash, f"release checksum differs for {rel}")
        rendered[path] = rebuilt
    # Guard against copied but undeclared templates (including malformed markers).
    for path in dist.rglob("*"):
        if path.suffix not in SUFFIXES or path in rendered:
            continue
        metadata = path.lstat()
        if stat.S_ISREG(metadata.st_mode):
            must(TOKEN_PREFIX not in path.read_bytes(), f"undeclared template {path.relative_to(dist)}")
    return rendered


def install(path, payload):
    """Publish into the checked temporary tree only, retaining the source mode."""
    mode = stat.S_IMODE(path.stat().st_mode)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        temp = Path(handle.name)
        try:
            handle.write(payload)
            handle.close()
            temp.chmod(mode)
            os.replace(temp, path)
        finally:
            temp.unlink(missing_ok=True)


def build(seed, manifest, dist, expect_games=None, materialized_input=False, verify_baseline=False):
    connection = sqlite3.connect(":memory:")
    try:
        populate(connection, read_json(seed), read_json(manifest), expect_games)
        files = reconstruct(connection, dist, materialized_input, verify_baseline)
        for path, body in files.items():
            install(path, body)
        return len(files)
    finally:
        connection.close()


def report(seed, manifest, expect_games=None):
    """Check inputs and return a stable, read-only view of the SQLite inventory."""
    connection = sqlite3.connect(":memory:")
    try:
        populate(connection, read_json(seed), read_json(manifest), expect_games)
        rows = connection.execute(
            """SELECT game, COUNT(*), COUNT(DISTINCT path)
               FROM slot GROUP BY game ORDER BY game"""
        ).fetchall()
        return {
            "source_commit": connection.execute(
                "SELECT source_commit FROM release_provenance WHERE singleton = 1"
            ).fetchone()[0],
            "game_count": sum(game != SHARED_SLUG for game, _, _ in rows),
            "shared_fragment_count": sum(count for game, count, _ in rows if game == SHARED_SLUG),
            "fragment_count": sum(count for _, count, _ in rows),
            "artifact_count": connection.execute("SELECT COUNT(*) FROM artifact").fetchone()[0],
            "contexts": [
                {"slug": game, "fragment_count": count, "artifact_count": files}
                for game, count, files in rows
            ],
        }
    finally:
        connection.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seed", type=Path, default=ROOT / "db/game-content/seed.json")
    parser.add_argument("--manifest", type=Path, default=ROOT / "db/game-content/manifest.json")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--dist", type=Path, help="copied temporary site tree")
    mode.add_argument("--report", action="store_true", help="print SQLite inventory JSON without writing files")
    parser.add_argument("--expect-games", type=int, help="require the expected number of covered games (excluding optional shared assets)")
    parser.add_argument("--materialized-input", action="store_true",
                        help="replace exact checked fragments in copied full source files, in memory")
    parser.add_argument("--verify-baseline", action="store_true",
                        help="also require checked full-file hashes in materialized-input mode")
    args = parser.parse_args()
    if args.report and (args.materialized_input or args.verify_baseline):
        parser.error("--materialized-input and --verify-baseline require --dist")
    try:
        if args.report:
            print(json.dumps(report(args.seed, args.manifest, args.expect_games), indent=2))
            return
        count = build(args.seed, args.manifest, args.dist, args.expect_games,
                      args.materialized_input, args.verify_baseline)
    except (OSError, sqlite3.Error, ValueError) as error:
        parser.exit(1, f"Game content build failed: {error}\n")
    print(f"SQLite game content: verified {count} static artifacts")


if __name__ == "__main__":
    main()
