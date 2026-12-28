"""Puts the table into a checkout of museum-of-me-vnext.  python3 museum/install.py /path/to/checkout

Adds five files and changes one line. Nothing else in the museum is touched. Undo it with git checkout and git clean there."""
import pathlib, shutil, sys
here = pathlib.Path(__file__).parent; to = pathlib.Path(sys.argv[1])
index = to / "src/exhibits/index.ts"; text = index.read_text(encoding="utf-8")
old = [("import { AetherVFX } from './games/AetherVFX';", "import { AetherVFXNight } from './games/AetherVFXNight';"), ("new AetherVFX(def)", "new AetherVFXNight(def)")]
if "AetherVFXNight" not in text:
    for a, b in old:
        if text.count(a) != 1: sys.exit(f"The museum has moved on: expected one '{a}' in {index}")
        text = text.replace(a, b)
night = to / "src/exhibits/games/night"; night.mkdir(exist_ok=True)
for name in ("nightCore.generated.js", "nightCore.generated.d.ts", "nightTable.ts"): shutil.copy(here / "src" / name, night / name)
shutil.copy(here / "src/AetherVFXNight.ts", to / "src/exhibits/games/AetherVFXNight.ts")
shutil.copy(here / "tests/the-night-again.test.ts", to / "tests/the-night-again.test.ts")
index.write_text(text, encoding="utf-8"); print("installed in", to)
