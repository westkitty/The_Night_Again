# The Night, Again

**[Open it](https://westkitty.github.io/The_Night_Again/)**

One city, one night, twenty-four endings, drawn live in the browser. Something takes the city apart. Then time runs backward and it is whole again.

Sound on, full screen, and give it time. Left alone, it goes round by itself, and every ending comes once before any comes twice.

![The Furious Stinkweasel](docs/evidence/23_dexter.jpg)

## The endings

| | |
| --- | --- |
| **Earth** | Earthquake, The Ground Opens, The Mountain Wakes, The Hills Come Down |
| **Water** | The Sea, The Reservoir, The Rain That Eats |
| **Atmosphere** | Firestorm, Tornado, Deep Freeze, The Long Wind, The Lightning Age |
| **Time** | Abandonment, Blackout |
| **Space** | Impact, The Sky Breaks, The Weight of Nothing, The Hollow |
| **Visitors** | First Contact, Occupation, The Visitors Below |
| **Giants** | Leviathan, The Furious Stinkweasel |
| **Life** | The Green Silence |

There are also eight nights with two endings in them. [The full catalogue](docs/ENDINGS.md) is made from the same register the work runs on, and [every ending has a strip of pictures](docs/evidence).

The Furious Stinkweasel is Dexter, who is old, and would like to sit down. Whatever he sits on gets up again when he does.

One window stays lit.

## Five ways to spend the night

- **The Endless Night**: it goes round by itself. Touch the city to begin the next ending there.
- **Witness**: choose an ending and see it as it was composed.
- **Intervene**: choose an ending, then where it falls, and hold for how hard.
- **Time Study**: stop, step and slow any moment, from an eighth speed to double.
- **Compound Night**: two endings share one city. The first to reach a building decides what becomes of it.

## Controls

- One button at the bottom left holds everything, and nothing else is ever laid over the city. It unfolds a fan: controls nearest the button, then an arc for moving through time, then a ring that shows the kinds of ending, the endings of one kind, the five ways, or the rest of the controls. The edge of the fan names whatever is under the pointer. On a touch screen, slide a finger round to read the names and let go on one.
- Touch the city, or press Escape, and the fan is gone.
- Click or tap the city to begin an ending there. Hold longer for a larger one. Click again to stop time.
- Drag to turn the view. Scroll or pinch to move closer. Right-drag, Shift-drag or two fingers slide it sideways. W A S D or the arrow keys fly, Q and E go down and up, Shift is faster.
- The camera is yours from the first drag, and nothing done to time moves it. C gives it back.
- Space stops time. , and . step one frame, [ and ] half a second, - and = change the speed, R rewinds.
- Type an ending's number to choose it; two figures close together make one number. N is the next, P the one before. M is sound, G is gentle, F is full screen, Escape folds the fan away.

It contains bright flashes and the destruction of a city. Nobody is shown. **Gentle** holds down flashes and shaking, and is on from the start when the system asks for reduced motion.

## How the rewind works

Nothing is simulated step by step. When an ending begins, each building is given its fate: when it goes, how, and which way. Every footstep a creature will take is laid down at the same moment. After that, every fragment, flame and wave is worked out directly from the time on the clock, so running the clock backward undoes everything exactly. `tests/check_browser.js` checks that the pictures match pixel for pixel. (While it plays, dust and cloud are also smoothed from one frame to the next. That check turns the smoothing off.)

The collapses are staged to look right. They are not engineering predictions.

## Running it offline

`index.html` is the whole thing: one file, no network requests. Open it in a current browser with WebGL 2 and graphics acceleration. It lowers its own resolution on slower graphics hardware.

## Building

`src/` holds the page, scripts, shaders, recordings and Dexter. Each ending is two files in `src/endings/`: what happens, and what it looks like. This puts everything together and writes `index.html` and the museum's copy of the engine:

```sh
python3 src/build.py --catalogue
```

Checks. All but the first need Playwright; the slow ones can be shared out, as in `exact 1/4`:

```sh
python3 -m unittest discover -s tests -v
```

```sh
node tests/check_browser.js register
```

```sh
node tests/check_browser.js exact 1/1
```

The others are `live`, `hands`, `phone`, `sound` and `hosted`; the top of `tests/check_browser.js` says what each is for. How it is made, and why, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). What is still weak is in [docs/REVIEW.md](docs/REVIEW.md).

## In the museum

`museum/` holds a table-top city for the AetherVFX bay of Museum of Me, moved by this work's own engine. It is a proposal and is not installed: see [docs/MUSEUM.md](docs/MUSEUM.md).

Pushing to the default branch deploys `index.html` to GitHub Pages.

## Credits

Everything on screen is computed, except Dexter, whose model is his owner's and is **not** covered by the MIT license. The recordings are public domain or CC0. The rest of the sound is synthesized, Dexter's included: it is not a recording of him. Everything is listed in [docs/PROVENANCE.md](docs/PROVENANCE.md). Code is under the [MIT license](LICENSE).
