"""Checks that need nothing but Python."""
import importlib.util, re, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("build", ROOT / "src/build.py")
build = importlib.util.module_from_spec(spec); spec.loader.exec_module(build)


class Built(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = (ROOT / "index.html").read_text(encoding="utf-8")

    def test_page_matches_its_source(self):
        self.assertTrue(build.build() == self.page, "Run python3 src/build.py")

    def test_nothing_is_fetched(self):
        self.assertFalse(re.findall(r"<(?:script|img|iframe)[^>]*\ssrc=|<link|https?://", self.page))

    def test_every_shader_include_exists(self):
        folder = ROOT / "src/glsl"
        for f in folder.iterdir():
            for name in re.findall(r"//#include (\w+)", f.read_text(encoding="utf-8")):
                self.assertTrue((folder / f"{name}.glsl").is_file(), f"{f.name}: {name}")


if __name__ == "__main__":
    unittest.main()
