# A proposal for Museum of Me

**Not installed.** Nothing in `museum-of-me-vnext` has been changed. This is a package, tried against a scratch copy of commit `de274b5`, waiting for its owner's yes.

![The table, in the museum's own Three.js, with the museum's own Dexter](evidence/museum_table.jpg)

## What it is

A round table, a little over two metres across, in the AetherVFX bay (E30). On it is the city, 651 buildings of it, with one window lit. Three brass desks: *Another ending*, *Let it happen*, *Take it back*. A brass ball runs round the rim, and can be taken hold of: it is the hour.

AetherVFX is about an effect that leaves a mark, and taking the mark back. This is that idea finished, so it stands beside it.

## Why there, and why like this

| Considered | Outcome |
| --- | --- |
| A 36th exhibit | Ruled out. The collection is frozen at 35 |
| A 15th source installation | Ruled out. The fourteen are a record of the historical Reliquary; `validate-source-parity` and the content counts hold them to fourteen |
| The Dexter Sanctuary | Ruled out by the brief. It is his, and not about this |
| The page on a screen, or in a frame | Ruled out by the brief, and it would bring a second graphics context and a second loop |
| **A companion inside E30** | Chosen. Same record, anchor, bounds and slot. Every AetherVFX control still works. `AetherVFXNight` extends `AetherVFX` |

It uses `update(dt)` and nothing else: no renderer, canvas, timer or loop. The buildings are moved by the artwork's own fates (`nightCore.generated.js`, 139 KB, made by this repository's build). Dexter is the museum's own governed `w10-dexter`, moved by the artwork's own bones. If he fails to load, his ending is still told by what he does to the city, and the table does not break.

With reduced motion there is no moving picture: each press shows the next still moment. The state, controls and all twenty-four names are in the accessible panel.

## Installing it

Adds five files and changes two lines of `src/exhibits/index.ts`. Run it from this repository, on a branch of the museum:

```sh
python3 museum/install.py /path/to/museum-of-me-vnext
```

## Proposed plaque

> **THE NIGHT, AGAIN**
> One city, one night, twenty-four endings.
>
> Every building here knows how it will go, and when. Nothing is remembered between one moment and the next, so nothing is lost: turn the hour back and the city is not repaired, it is simply earlier.
>
> Somebody is still up, on the seventy-eighth floor.

## What was checked, and what was not

Checked in the scratch copy: typecheck; lint of the changed folder; the frame-loop, hot-path, exhibits, mapping, content, privacy, assets and source-parity validators; and six test files, 386 tests, including the museum's own exhibit gate and the seven in `museum/tests`. It was drawn with software rendering: 11 to 45 draw calls for the bay, under 15 ms of script for a redraw.

**Not checked:** the museum's full test suite and build; the table in the real hall, with its lighting, at walking distance; real graphics hardware; collision with the table (the package adds none, so a visitor can walk through it until the museum's owner decides on a footprint); the museum's authored tour, which names E30's older controls.

Choosing an ending takes 35 to 125 ms of script on the test machine, once, as its fates are settled. That is a visible hitch and could be moved to idle time.

Creatures other than Dexter are not shown on the table; their effect on the buildings is.
