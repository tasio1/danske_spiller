#!/usr/bin/env python3
"""Unit and negative tests of the game-content database build contract."""

import copy
import importlib.util
import json
from pathlib import Path
import sqlite3
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

SPEC = importlib.util.spec_from_file_location(
    "game_content_db", Path(__file__).resolve().parents[1] / "scripts/game-content-db.py"
)
db = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(db)


class ContentDbTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        home = Path(self.temp.name)
        self.dist = home / "dist"
        self.dist.mkdir()
        (self.dist / "quiz").mkdir()
        self.main_html = self.dist / "index.html"
        self.other_js = self.dist / "quiz" / "data.js"
        self.seed_path = home / "seed.json"
        self.manifest_path = home / "manifest.json"
        self.pair = 'const words = ["æble", "Ål", "Øl"];\r\n'
        self.game2 = 'const cases = ["rød", "grøn"];\n'
        self.extra = 'const mode = "blandet";\r\n'
        self.initial_html = ("<html>\r\n<script>\r\n" + self.pair + self.extra + "</script>\r\n</html>\r\n").encode()
        self.initial_js = self.game2.encode()
        rev = "a" * 40
        self.seed = {
            "schema_version": 1,
            "source_commit": rev,
            "entries": [
                self.entry("quiz-two", "cases", self.game2),
                self.entry("quiz-one", "mode", self.extra),
                self.entry("quiz-one", "words", self.pair),
            ],
        }
        self.manifest = {
            "schema_version": 1,
            "source_commit": rev,
            "games": ["quiz-one", "quiz-two"],
            "artifacts": [
                {"path": "index.html", "sha256": db.sha(self.initial_html),
                 "fragments": [{"game": "quiz-one", "id": "words"}, {"game": "quiz-one", "id": "mode"}]},
                {"path": "quiz/data.js", "sha256": db.sha(self.initial_js),
                 "fragments": [{"game": "quiz-two", "id": "cases"}]},
            ],
        }

    @staticmethod
    def entry(game, fragment_id, text):
        return {"game": game, "id": fragment_id, "revision": 1,
                "sha256": db.sha(text.encode()), "text": text}

    def write(self, materialized=False):
        if materialized:
            self.main_html.write_bytes(self.initial_html)
            self.other_js.write_bytes(self.initial_js)
        else:
            self.main_html.write_bytes(self.initial_html.replace(
                self.pair.encode(), b"@@SJOVT_DB:quiz-one:words@@").replace(
                self.extra.encode(), b"@@SJOVT_DB:quiz-one:mode@@"))
            self.other_js.write_bytes(b"@@SJOVT_DB:quiz-two:cases@@")
        self.save_contract()

    def save_contract(self):
        self.seed_path.write_text(json.dumps(self.seed, ensure_ascii=False), encoding="utf-8")
        self.manifest_path.write_text(json.dumps(self.manifest, ensure_ascii=False), encoding="utf-8")

    def build(self, **kwargs):
        return db.build(self.seed_path, self.manifest_path, self.dist, expect_games=2, **kwargs)

    def test_exact_unicode_crlf_bytes_order_and_repeat_build(self):
        self.write()
        self.assertEqual(self.build(), 2)
        self.assertEqual(self.main_html.read_bytes(), self.initial_html)
        self.assertEqual(self.other_js.read_bytes(), self.initial_js)
        self.seed["entries"].reverse()
        self.write()
        self.assertEqual(self.build(), 2)
        self.assertEqual(self.main_html.read_bytes(), self.initial_html)
        self.assertEqual(self.other_js.read_bytes(), self.initial_js)

    def test_report_lists_sqlite_inventory_without_modifying_assets(self):
        self.write()
        before = self.main_html.read_bytes()
        inventory = db.report(self.seed_path, self.manifest_path, expect_games=2)
        self.assertEqual(inventory["game_count"], 2)
        self.assertEqual(inventory["artifact_count"], 2)
        self.assertEqual(inventory["fragment_count"], 3)
        self.assertEqual(inventory["shared_fragment_count"], 0)
        self.assertEqual(inventory["contexts"][0], {"slug": "quiz-one", "fragment_count": 2, "artifact_count": 1})
        self.assertEqual(self.main_html.read_bytes(), before)

    def test_sqlite_contents_include_provenance(self):
        with sqlite3.connect(":memory:") as connection:
            db.populate(connection, self.seed, self.manifest)
            self.assertEqual(connection.execute("SELECT source_commit FROM release_provenance").fetchone()[0], "a" * 40)
            self.assertEqual(connection.execute(
                "SELECT payload FROM fragment WHERE game='quiz-one' AND id='words'"
            ).fetchone()[0], self.pair.encode())
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM slot").fetchone()[0], 3)

    def test_materialized_mode_checks_content_but_allows_other_source_changes(self):
        self.write(materialized=True)
        changed = self.initial_html.replace(b"<html>", b"<html lang=\"da\">")
        self.main_html.write_bytes(changed)
        self.assertEqual(self.build(materialized_input=True), 2)
        self.assertEqual(self.main_html.read_bytes(), changed)
        with self.assertRaisesRegex(db.ContractError, "release checksum"):
            self.build(materialized_input=True, verify_baseline=True)

    def test_materialized_baseline_mode(self):
        self.write(materialized=True)
        self.assertEqual(self.build(materialized_input=True, verify_baseline=True), 2)
        self.assertEqual(self.main_html.read_bytes(), self.initial_html)

    def test_materialized_unreviewed_content_edits_fail(self):
        self.write(materialized=True)
        self.main_html.write_bytes(self.initial_html.replace("æble".encode(), "anden".encode()))
        with self.assertRaisesRegex(db.ContractError, "materialized fragment missing"):
            self.build(materialized_input=True)

    def test_materialized_repeat_order_and_overlaps_fail(self):
        self.write(materialized=True)
        self.main_html.write_bytes(self.initial_html + self.extra.encode())
        with self.assertRaisesRegex(db.ContractError, "materialized fragment repeats"):
            self.build(materialized_input=True)
        self.main_html.write_bytes(self.initial_html)
        self.manifest["artifacts"][0]["fragments"].reverse()
        self.save_contract()
        with self.assertRaisesRegex(db.ContractError, "out-of-order"):
            self.build(materialized_input=True)
        self.manifest["artifacts"][0]["fragments"].reverse()
        self.seed["entries"][1] = self.entry("quiz-one", "mode", '"æble"')
        self.save_contract()
        with self.assertRaisesRegex(db.ContractError, "overlapping"):
            self.build(materialized_input=True)

    def test_full_scope_counts_seventeen_games_plus_shared(self):
        names = [f"quiz-{i}" for i in range(1, 18)] + ["shared"]
        self.manifest["games"] = names
        self.manifest["artifacts"] = []
        self.seed["entries"] = []
        for game in names:
            text = f"// Content for {game}\n"
            path = f"{game}.js"
            self.seed["entries"].append(self.entry(game, "main", text))
            self.manifest["artifacts"].append({"path": path, "sha256": db.sha(text.encode()),
                "fragments": [{"game": game, "id": "main"}]})
            (self.dist / path).write_bytes(text.encode())
        self.save_contract()
        self.assertEqual(db.build(self.seed_path, self.manifest_path, self.dist,
            materialized_input=True, verify_baseline=True, expect_games=17), 18)
        with self.assertRaisesRegex(db.ContractError, r"got 17 \(excluding shared\)"):
            db.build(self.seed_path, self.manifest_path, self.dist,
                materialized_input=True, expect_games=18)
        self.seed["entries"].pop()
        self.save_contract()
        with self.assertRaisesRegex(db.ContractError, "unknown fragment shared:main"):
            db.build(self.seed_path, self.manifest_path, self.dist,
                materialized_input=True, expect_games=17)

    def test_seed_checksum_revision_and_count_guards(self):
        good = copy.deepcopy(self.seed)
        for key, value, error in [
            ("text", "different", "seed checksum"),
            ("revision", 0, "invalid revision"),
            ("revision", True, "invalid revision"),
            ("id", "../xx", "invalid entry ID"),
            ("text", "@@SJOVT_DB:x:y@@", "reserved placeholder"),
        ]:
            with self.subTest(key=key, value=value):
                self.seed = copy.deepcopy(good)
                self.seed["entries"][0][key] = value
                self.write()
                with self.assertRaisesRegex(db.ContractError, error):
                    self.build()
        self.seed = good
        self.write()
        with self.assertRaisesRegex(db.ContractError, "expected 16 games"):
            db.build(self.seed_path, self.manifest_path, self.dist, expect_games=16)

    def test_duplicate_missing_and_orphaned_seed_ids_fail(self):
        good = copy.deepcopy(self.seed["entries"])
        for entries, error in [
            (good + [good[0]], "duplicate seed"),
            (good[1:], "unknown fragment"),
            (good + [self.entry("quiz-one", "unused", "unused")], "unreferenced fragments"),
        ]:
            with self.subTest(error=error):
                self.seed["entries"] = entries
                self.write()
                with self.assertRaisesRegex(db.ContractError, error):
                    self.build()

    def test_invalid_schemas_provenance_and_json_fail(self):
        self.write()
        self.seed_path.write_text('{"schema_version": 1, "schema_version": 1}', encoding="utf-8")
        with self.assertRaisesRegex(db.ContractError, "duplicate JSON key"):
            self.build()
        self.seed["source_commit"] = "b" * 40
        self.save_contract()
        with self.assertRaisesRegex(db.ContractError, "source commits differ"):
            self.build()
        self.seed["source_commit"] = "a" * 40
        self.seed["schema_version"] = 2
        self.save_contract()
        with self.assertRaisesRegex(db.ContractError, "unsupported schema version"):
            self.build()

    def test_invalid_template_cannot_partially_write_other_files(self):
        self.write()
        before = self.main_html.read_bytes()
        self.other_js.write_bytes(b"@@SJOVT_DB:quiz-two:cases@@" * 2)
        with self.assertRaisesRegex(db.ContractError, "repeated"):
            self.build()
        self.assertEqual(self.main_html.read_bytes(), before)

    def test_wrong_hash_and_undeclared_template_fail(self):
        self.write()
        self.main_html.write_bytes(self.main_html.read_bytes() + b"\n")
        with self.assertRaisesRegex(db.ContractError, "release checksum"):
            self.build()
        self.write()
        (self.dist / "rogue.js").write_bytes(b"@@SJOVT_DB:bad format@@")
        with self.assertRaisesRegex(db.ContractError, "undeclared template"):
            self.build()

    def test_unsafe_path_and_symlink_are_refused(self):
        self.write()
        outside = self.dist.parent / "outside.js"
        outside.write_bytes(b"unchanged")
        for path in ["../outside.js", "/tmp/bad.js", "quiz//data.js", "quiz/./data.js", "back\\slash.js", "a.php"]:
            with self.subTest(path=path):
                self.manifest["artifacts"][1]["path"] = path
                self.save_contract()
                with self.assertRaisesRegex(db.ContractError, "unsafe artifact"):
                    self.build()
        self.manifest["artifacts"][1]["path"] = "quiz/data.js"
        self.save_contract()
        self.other_js.unlink()
        self.other_js.symlink_to(outside)
        with self.assertRaisesRegex(db.ContractError, "non-regular artifact"):
            self.build()
        self.assertEqual(outside.read_bytes(), b"unchanged")


if __name__ == "__main__":
    unittest.main()
