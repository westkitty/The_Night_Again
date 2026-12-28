# Where everything came from

| Asset | Source | Terms | Used for |
| --- | --- | --- | --- |
| City, sky, water, fire, craft, constructs, Leviathan, trees | Computed by the code in `src/` | MIT, with this repository | All of the picture except Dexter |
| `src/models/dexter.glb` (840,184 bytes) | Andrew's own model, Dexter2_Rigged, fitted and given clips for Museum of Me (`src/world/pocket/w10/dexter-w10.glb` there). SHA-256 `4bfcfb8217854e2f16b056cbbd304c03c2f352a9bc836fca414b90ae15444537`, the same as in the museum's manifest | Owner-supplied. **Not MIT.** Anyone reusing this repository needs the owner's permission for him | Ending 23, and the museum table |
| Fonts | The reader's own system fonts | None shipped | Interface |

Dexter's motion here is new: it is worked out from planted footsteps on his own skeleton. The `idle` clip's first frame is used only as his resting pose.

## Sound

| Recordings | Source and terms |
| --- | --- |
| Six kinds: thunder (`t0` to `t4`), ocean, rain, wind | US National Park Service (US government work), PDSounds no. 301 (public domain), Wikimedia Commons (CC0). Each is listed in [src/sound/SOURCES.md](../src/sound/SOURCES.md) |

Everything else is synthesized in `src/js/60_sound.js` as waveforms and filtered noise, so that each can be played backwards: fire, collapse, ice, metal, engines, the Visitors, Leviathan's call, insects, leaves.

**Dexter's sniff, sneeze, huff, grumble, collar and scratching are synthesized too.** They are drawings of a small old dog, not his voice. No real recording of him was supplied. If one is, each belongs in `src/sound/` under the same name (`sniff`, `sneeze`, `huff`, `grumble`, `collar`, `scratch`).
