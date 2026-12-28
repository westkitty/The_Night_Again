"""Puts the scripts, shaders and recordings into one page that works offline on its own."""
import base64, json, pathlib, struct
HERE = pathlib.Path(__file__).parent


def build():
    page = (HERE / "page.html").read_text(encoding="utf-8")
    glsl = {f.name: f.read_text(encoding="utf-8") for f in sorted((HERE / "glsl").iterdir())}
    snd = {f.stem: base64.b64encode(f.read_bytes()).decode() for f in sorted((HERE / "sound").glob("*.mp3"))}
    ends = {f.stem.split("_", 1)[1]: f.read_text(encoding="utf-8") for f in sorted((HERE / "endings").glob("*.glsl"))}
    # the endings go in after everything they lean on, and before the part that shows them
    files = sorted((HERE / "js").glob("*.js"), key=lambda f: f.name)
    files = [f for f in files if f.name < "70"] + sorted((HERE / "endings").glob("*.js")) + [f for f in files if f.name >= "70"]
    js = "\n".join(f.read_text(encoding="utf-8") for f in files)
    glb = {f.stem: base64.b64encode(f.read_bytes()).decode() for f in sorted((HERE / "models").glob("*.glb"))}
    dump = lambda x: json.dumps(x, separators=(",", ":"), ensure_ascii=False)
    for text, slot in ((page, "/*SCRIPT*/"), (js, "const SND={};"), (js, "const GLB={};")):
        assert text.count(slot) == 1, slot
    js = js.replace("const SND={};", "const SND=" + dump(snd) + ";").replace("const GLB={};", "const GLB=" + dump(glb) + ";")
    assert "</script" not in js and "</script" not in dump([glsl, ends])
    return page.replace("/*SCRIPT*/", "(()=>{'use strict';\nconst GLSL=" + dump(glsl) + ",EGLSL=" + dump(ends) + ";\n" + js + "})();")


def rig(path):
    """Dexter's bones, how they hang in his idle clip, and nothing else of him."""
    raw = path.read_bytes(); n = struct.unpack_from("<I", raw, 12)[0]; j = json.loads(raw[20:20 + n]); at = 28 + n
    def floats(i, count=None):
        a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; w = {"SCALAR": 1, "VEC3": 3, "VEC4": 4, "MAT4": 16}[a["type"]]
        assert a["componentType"] == 5126 and not v.get("byteStride")
        return [round(x, 6) for x in struct.unpack_from(f"<{(count or a['count']) * w}f", raw, at + v.get("byteOffset", 0) + a.get("byteOffset", 0))]
    nodes = j["nodes"]; par = [-1] * len(nodes)
    for i, m in enumerate(nodes):
        for c in m.get("children", []): par[c] = i
    hang = [{"t": m.get("translation", [0, 0, 0]), "r": m.get("rotation", [0, 0, 0, 1])} for m in nodes]
    idle = next(a for a in j["animations"] if a["name"] == "idle")
    for c in idle["channels"]:
        k = {"translation": "t", "rotation": "r"}.get(c["target"]["path"])
        if k: hang[c["target"]["node"]][k] = floats(idle["samplers"][c["sampler"]]["output"], 1)
    skin = j["skins"][0]
    return {"name": [m.get("name", "") for m in nodes], "par": par, "L": hang, "joints": skin["joints"], "ib": floats(skin["inverseBindMatrices"])}


def core():
    """The city and its endings without any pictures or sound: what the museum's model is moved by."""
    names = ["05_endings", "10_math", "20_city", "30_fate", "45_beings", "50_scene"]
    js = "\n".join((HERE / "js" / f"{n}.js").read_text(encoding="utf-8") for n in names)
    js += "\n" + "\n".join(f.read_text(encoding="utf-8") for f in sorted((HERE / "endings").glob("*.js")))
    return ("/* eslint-disable */\n// @ts-nocheck\n// Made by src/build.py from The Night, Again. Do not edit: change the artwork's source and build again.\n"
            + "const EGLSL={};\n" + js + "\n{const r=" + json.dumps(rig(HERE / "models/dexter.glb"), separators=(",", ":")) + ";rig({...r,ib:new Float32Array(r.ib)})}"
            + "\nconst dexterAt=(F,T)=>{const c=F.parts.find(c=>c.E.him),t=c?T-c.t0:-1;return c&&t>=0&&t<=c.E.D?c.E.him(t,c):null};\nexport{dexterAt,buildCity,fates,ENDS,BY,FAMILIES,PAIRS,hill,seaY,PX,PZ,HERO,ROADX,INF};\n")


if __name__ == "__main__":
    out = HERE.parent / "index.html"
    out.write_text(build(), encoding="utf-8")
    print(out.name, out.stat().st_size, "bytes")
    out = HERE.parent / "museum/src/nightCore.generated.js"
    out.write_text(core(), encoding="utf-8")
    print(out.name, out.stat().st_size, "bytes")
