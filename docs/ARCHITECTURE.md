# How it is made, and why

## The one rule

**A moment is a function of the clock.** Nothing is simulated from one frame to the next, so nothing has to be undone. Going back is asking an earlier question. Everything below follows from this.

## Decisions

**1. Keep one file and raw WebGL 2.** The work was already a single offline page with no library. Moving to an engine would have bought convenience and cost the rule above, since engines keep state. Consequence: skinning, shadows, fur and tone are written here.

**2. An ending is a module, and there is one register.** `src/endings/NN_key.js` says what happens; `NN_key.glsl` says what it looks like, in named places (`//@sky`, `//@street`, ...) that the shared shaders offer (`//#hook sky`). The catalogue, the order of the endless night, the tests, the documents and the museum table all read `ENDS`. Nothing counts the endings anywhere else.

**3. Fates are settled at the strike.** `fates()` gives each of 10,801 buildings a time, a manner, a direction and four numbers, and puts them in textures. `pose.glsl` has fifteen manners (falling, toppling, thrown, washed, lifted, slid, swallowed, sat on, eaten to the frame...) and turns fate and clock into a place for every piece. Chance is seeded from the ending, the place and the variation, so the same strike is always the same night.

**4. Programs are made per ending.** One shader with twenty-four endings in it would be slow for all of them. Each ending gets its own set with only its own code, made in the background where the browser allows it, one a frame where it does not. Six sets are kept.

**5. Creatures walk on footsteps laid down in advance.** `footfalls()` decides every step before the first is taken. A foot that is down does not move. The body, the weight, the neck and the tail are worked out from the feet and the clock, and the same footsteps decide which buildings are trodden on and when.

**6. What Dexter sits on gets up.** Manner 11 has a time at which it is over. After that the building is handed to the ordinary drawing path, so it is not nearly the original: it is the original. Tested in `register`, and again in the museum package.

**7. Two endings in one night are settled once.** Each part gives its own fate; the earlier keeps the building, and light and fire are lost to whichever comes sooner. There is no blending.

**8. Somebody else can hold the clock.** With `?hosted`, the page never asks for a frame. `night.begin()`, `night.drive(dt, now, w, h)` and `night.done()` are the whole interface.

**9. One exception, kept in sight.** While it plays, cloud and dust are smoothed against the last frame. The reversal test turns that off (`keep: 0`). What is exact is the picture of a moment, not that smoothing.

## Files

| | |
| --- | --- |
| `src/js/05_endings.js` | The register |
| `10_math` `20_city` `30_fate` | Numbers; the city; what becomes of it |
| `40_gl` `45_beings` `50_scene` | Drawing; creatures and craft; the light and camera of a moment |
| `60_sound` `70_main` | Sound; the loop, hands, the five ways, the catalogue |
| `src/build.py` | Joins it into `index.html`, and the graphics-free part into `museum/src/nightCore.generated.js` |
