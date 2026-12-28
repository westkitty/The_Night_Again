# The Night, Again

**[Open it](https://westkitty.github.io/The_Night_Again/)**

One city, one night, nine endings, drawn live in the browser. A disaster takes the city apart completely. Then time runs backward and it is whole again.

Sound on, full screen, and give it time. Left alone, it plays through all nine and stops at the last.

## The endings

1. **Earthquake**
2. **The Sea**
3. **Impact**
4. **Firestorm**
5. **Tornado**
6. **The Ground Opens**
7. **Deep Freeze**
8. **Abandonment**: nothing strikes, and a thousand years pass in a minute
9. **Blackout**: a solar storm. Nothing is destroyed. It is the only one that waits for you to bring the lights back

One window stays lit through all of them.

## Controls

- Click or tap the city to begin an ending there. Hold longer for a larger one.
- The button at the bottom left unfolds everything else: the nine endings, an arc for moving through time, and stop, rewind, guided camera, sound and full screen.
- Drag to turn the view. Scroll or pinch to move closer. Right-drag, Shift-drag or two fingers slide it sideways.
- W A S D or the arrow keys fly, Q and E go down and up, Shift is faster.
- The camera is yours from the first drag, and nothing done to time moves it. C, or the camera in the menu, gives it back to the guided flight. So does leaving it alone for a few minutes.
- Click or press Space to stop time, and again to let it run. [ and ] step back and forward. R rewinds.
- 1 to 9 choose an ending. F is full screen, M is sound.

It contains bright flashes and the destruction of a city. Nobody is shown. It respects the system's reduced-motion setting with softer flashes, less shaking and a slower rewind.

## How the rewind works

Nothing is simulated step by step. When an ending begins, each building is given its fate: when it falls, how, and which way. After that, every fragment, flame and wave is worked out directly from the time on the clock, so running the clock backward undoes everything exactly. `tests/check_browser.js` checks that the pictures match pixel for pixel. (While it plays, dust and cloud are also smoothed from one frame to the next. That check turns the smoothing off.)

The collapses are staged to look right. They are not engineering predictions.

## Running it offline

`index.html` is the whole thing: one file, no network requests. Open it in a current browser with WebGL 2 and graphics acceleration. It lowers its own resolution on slower graphics hardware.

## Building

`src/` holds the page, scripts, shaders and recordings. This puts them together and writes `index.html`:

```sh
python3 src/build.py
```

Checks, the second of which needs Playwright:

```sh
python3 -m unittest discover -s tests -v
node tests/check_browser.js exact
node tests/check_browser.js live
node tests/check_browser.js hands
node tests/check_browser.js phone
```

Pushing to the default branch deploys `index.html` to GitHub Pages.

## Credits

Everything on screen is computed; there are no image or model files. The recordings are public domain or CC0, listed in [src/sound/SOURCES.md](src/sound/SOURCES.md). The rest of the sound is synthesized. Code is under the [MIT license](LICENSE).
