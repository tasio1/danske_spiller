#!/usr/bin/env python3
"""Prove the migration reproduces the pinned, pre-migration public release."""
import argparse
import hashlib
import os
from pathlib import Path
import re
import stat
import sys


RELEASE_MARKER = "release-sha.txt"
SHA_RE = re.compile(rb"[0-9a-f]{40}\n?")
PRIVATE_NAMES = frozenset({
    ".git", ".github", "__pycache__", "db", "database", "migrations", "node_modules",
    "seed", "seeds", "seed.json", "manifest.json", "templates", "dist.manifest", "dist-sha256.txt",
})
PRIVATE_EXTENSIONS = re.compile(
    r"\.(?:db(?:[-.](?:wal|shm|journal))?|sqlite[0-9]*(?:[-.](?:wal|shm|journal))?"
    r"|sql|seed|template|tmpl|j2)(?:\.(?:gz|zip|bz2|xz|zst|json|js|html))?$"
)
SQLITE_HEADER = b"SQLite format 3\x00"


def digest(path: Path) -> str:
    sha = hashlib.sha256()
    with path.open("rb") as stream:
        first = stream.read(len(SQLITE_HEADER))
        if first == SQLITE_HEADER:
            raise ValueError(f"{path}: SQLite content in a public file")
        sha.update(first)
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(block)
    return sha.hexdigest()


def inventory(root: Path) -> tuple[dict[str, str], list[str]]:
    files: dict[str, str] = {}
    issues: list[str] = []
    if root.is_symlink() or not root.is_dir():
        return files, [f"{root}: expected a real dist directory"]

    def visit(directory: Path) -> None:
        for entry in sorted(os.scandir(directory), key=lambda e: e.name):
            path = Path(entry.path)
            rel = path.relative_to(root).as_posix()
            name = entry.name.casefold()
            mode = entry.stat(follow_symlinks=False).st_mode
            if not (stat.S_ISDIR(mode) or stat.S_ISREG(mode)):
                issues.append(f"{rel}: symlink or nonregular artifact is forbidden")
                continue
            if name in PRIVATE_NAMES or PRIVATE_EXTENSIONS.search(name):
                issues.append(f"{rel}: private build or database artifact is forbidden")
                continue
            if stat.S_ISDIR(mode):
                visit(path)
            elif rel == RELEASE_MARKER:
                if path.stat().st_size > 41 or not SHA_RE.fullmatch(path.read_bytes()):
                    issues.append(f"{rel}: expected only a 40-character release SHA")
            else:
                try:
                    files[rel] = digest(path)
                except (OSError, ValueError) as error:
                    issues.append(f"{rel}: {error}")

    try:
        visit(root)
    except OSError as error:
        issues.append(str(error))
    if "index.html" not in files:
        issues.append("index.html: expected real site entrypoint")
    return files, issues


def compare(baseline: Path, candidate: Path) -> tuple[int, list[str]]:
    old, old_issues = inventory(baseline)
    new, new_issues = inventory(candidate)
    issues = [*(f"baseline: {problem}" for problem in old_issues),
              *(f"candidate: {problem}" for problem in new_issues)]
    issues.extend(f"Removed: {rel}" for rel in sorted(old.keys() - new.keys()))
    issues.extend(f"Added: {rel}" for rel in sorted(new.keys() - old.keys()))
    issues.extend(f"Changed bytes: {rel}" for rel in sorted(old.keys() & new.keys())
                  if old[rel] != new[rel])
    return len(old), issues


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check-dist", type=Path, help="only check one public release for private files")
    parser.add_argument("baseline", type=Path, nargs="?", help="dist from trusted pre-migration checkout")
    parser.add_argument("candidate", type=Path, nargs="?", help="dist output of candidate build")
    args = parser.parse_args()
    if args.check_dist is not None:
        if args.baseline or args.candidate:
            parser.error("--check-dist cannot be combined with a comparison")
        files, issues = inventory(args.check_dist)
        if issues:
            print("\n".join(f"FAIL {issue}" for issue in issues), file=sys.stderr)
            return 1
        print(f"PASS: checked {len(files)} public artifacts; no database build artifacts shipped")
        return 0
    if args.baseline is None or args.candidate is None:
        parser.error("provide both baseline and candidate or use --check-dist")
    if args.baseline.resolve() == args.candidate.resolve():
        print("FAIL: build the baseline and candidate independently", file=sys.stderr)
        return 2
    count, issues = compare(args.baseline, args.candidate)
    if issues:
        print("\n".join(f"FAIL {issue}" for issue in issues), file=sys.stderr)
        return 1
    print(f"PASS: {count} public artifacts byte-for-byte identical; no database build artifacts shipped")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
