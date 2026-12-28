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

    def test_museum_core_matches_its_source(self):
        made = (ROOT / "museum/src/nightCore.generated.js").read_text(encoding="utf-8")
        self.assertTrue(build.core() == made, "Run python3 src/build.py")
        self.assertNotRegex(made, r"requestAnimationFrame\s*\(|setInterval\s*\(|getContext\s*\(")

    def test_every_ending_has_both_halves_and_a_page_in_the_evidence(self):
        folder = ROOT / "src/endings"
        js = {f.stem for f in folder.glob("*.js") if f.stem != "90_pairs"}
        self.assertEqual(js, {f.stem for f in folder.glob("*.glsl")})
        self.assertGreaterEqual(len(js), 24)
        self.assertEqual([int(n[:2]) for n in sorted(js)], list(range(1, len(js) + 1)))
        catalogue = (ROOT / "docs/ENDINGS.md").read_text(encoding="utf-8")
        for name in sorted(js):
            key = name.split("_", 1)[1]
            title = re.search(r"name:'([^']+)'", (folder / f"{name}.js").read_text(encoding="utf-8"))[1]
            self.assertIn(f"**{title}**", catalogue, "Run python3 src/build.py --catalogue")
            self.assertTrue((ROOT / f"docs/evidence/{name}.jpg").is_file(), key)

    def test_shader_hooks_exist(self):
        hooks = set(re.findall(r"//#hook (\w+)", "".join(f.read_text(encoding="utf-8") for f in (ROOT / "src/glsl").iterdir())))
        for f in (ROOT / "src/endings").glob("*.glsl"):
            for name in re.findall(r"^//@(\w+)", f.read_text(encoding="utf-8"), re.M):
                self.assertIn(name, hooks | {"common"}, f.name)

    def test_dexter_is_the_owners_model(self):
        import hashlib
        self.assertEqual(hashlib.sha256((ROOT / "src/models/dexter.glb").read_bytes()).hexdigest(),
                         "4bfcfb8217854e2f16b056cbbd304c03c2f352a9bc836fca414b90ae15444537")

    def test_every_recording_has_a_source(self):
        ledger = (ROOT / "src/sound/SOURCES.md").read_text(encoding="utf-8")
        for f in (ROOT / "src/sound").glob("*.mp3"):
            self.assertRegex(ledger, rf"\b{f.stem}\b")

    def test_nothing_is_fetched(self):
        self.assertFalse(re.findall(r"<(?:script|img|iframe)[^>]*\ssrc=|<link|https?://", self.page))

    def test_every_shader_include_exists(self):
        folder = ROOT / "src/glsl"
        for f in folder.iterdir():
            for name in re.findall(r"//#include (\w+)", f.read_text(encoding="utf-8")):
                self.assertTrue((folder / f"{name}.glsl").is_file(), f"{f.name}: {name}")


if __name__ == "__main__":
    unittest.main()
