# Project state

| Item | Value |
| --- | --- |
| Project | The Night, Again |
| Summary | One city, one night, twenty-four endings, drawn live in the browser |
| Repository | https://github.com/westkitty/The_Night_Again |
| Owner | westkitty |
| Status | Museum edition, in review. The live page is still the second version until this is merged |
| Branch | `main`; this work is on `claude/modest-hawking-dbnpx7` |
| Live URL | https://westkitty.github.io/The_Night_Again/ |
| Last updated | 2026-12-28 |

## Layout

- `index.html`: the finished, self-contained page. Generated; do not edit.
- `src/endings/`: the endings, two files each, and the pairs. `src/page.html`, `src/js/`, `src/glsl/`: the page, scripts and shaders. `src/sound/`, `src/models/`: recordings and Dexter.
- `src/build.py`: joins all of it. `tests/`: the checks.
- `museum/`: the table for Museum of Me. Not installed there.
- `docs/`: [endings](docs/ENDINGS.md), [architecture](docs/ARCHITECTURE.md), [provenance](docs/PROVENANCE.md), [qualification](docs/QUALIFICATION.md), [museum](docs/MUSEUM.md), [review](docs/REVIEW.md).

## Not yet checked

- Frame rate on real graphics hardware, and on phones above all.
- The sound, by ear.
- Safari, Firefox and physical phones.
- Dexter in motion, by the person who knows him.
