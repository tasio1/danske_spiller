"""Mutation checks for the temporary migration release-parity gate."""
import importlib.util
from pathlib import Path
import tempfile
import unittest


SPEC = importlib.util.spec_from_file_location("release_parity", Path(__file__).with_name("release-parity.py"))
CHECK = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CHECK)


class ReleaseParityTest(unittest.TestCase):
    def setUp(self):
        target = tempfile.TemporaryDirectory()
        self.addCleanup(target.cleanup)
        self.old = Path(target.name) / "old"
        self.new = Path(target.name) / "new"
        for root in (self.old, self.new):
            root.mkdir()
            (root / "index.html").write_bytes(b"<p>Dansk</p>")
            (root / "game.js").write_bytes("øvelser".encode())

    def problems(self):
        return CHECK.compare(self.old, self.new)[1]

    def test_exact_parity_ignores_only_valid_root_sha_markers(self):
        (self.old / "release-sha.txt").write_text("a" * 40 + "\n")
        (self.new / "release-sha.txt").write_text("b" * 40 + "\n")
        self.assertEqual(CHECK.compare(self.old, self.new), (2, []))
        (self.new / "release-sha.txt").write_text("bad content")
        self.assertIn("40-character", " ".join(self.problems()))

    def test_rejects_artifact_additions_deletions_and_byte_drift(self):
        (self.new / "index.html").write_bytes(b"<p>Dansk</p>\n")
        (self.new / "game.js").unlink()
        (self.new / "example.txt").touch()
        self.assertEqual(self.problems(), ["Removed: game.js", "Added: example.txt", "Changed bytes: index.html"])

    def test_private_artifacts_are_rejected_even_when_present_in_both_releases(self):
        for root in (self.old, self.new):
            for name in ("content.sqlite3-wal", "seed.json", "edit.template.html", "query.sql.gz", "cache.js"):
                if name == "cache.js":
                    (root / name).write_bytes(CHECK.SQLITE_HEADER)
                else:
                    (root / name).touch()
        messages = " ".join(self.problems())
        for name in ("content.sqlite3-wal", "seed.json", "edit.template.html", "query.sql.gz", "cache.js"):
            self.assertIn(name, messages)
        self.assertIn("SQLite content", messages)

    def test_rejects_symlinks(self):
        (self.new / "link").symlink_to(self.old / "index.html")
        self.assertIn("symlink", " ".join(self.problems()))


if __name__ == "__main__":
    unittest.main()
