"""Puts the scripts, shaders and recordings into one page that works offline on its own."""
import base64, json, pathlib
HERE = pathlib.Path(__file__).parent


def build():
    page = (HERE / "page.html").read_text(encoding="utf-8")
    glsl = {f.name: f.read_text(encoding="utf-8") for f in sorted((HERE / "glsl").iterdir())}
    snd = {f.stem: base64.b64encode(f.read_bytes()).decode() for f in sorted((HERE / "sound").glob("*.mp3"))}
    js = "\n".join(f.read_text(encoding="utf-8") for f in sorted((HERE / "js").glob("*.js")))
    dump = lambda x: json.dumps(x, separators=(",", ":"), ensure_ascii=False)
    for text, slot in ((page, "/*SCRIPT*/"), (js, "const SND={};")):
        assert text.count(slot) == 1, slot
    js = js.replace("const SND={};", "const SND=" + dump(snd) + ";")
    assert "</script" not in js and "</script" not in dump(glsl)
    return page.replace("/*SCRIPT*/", "(()=>{'use strict';\nconst GLSL=" + dump(glsl) + ";\n" + js + "})();")


if __name__ == "__main__":
    out = HERE.parent / "index.html"
    out.write_text(build(), encoding="utf-8")
    print(out.name, out.stat().st_size, "bytes")
