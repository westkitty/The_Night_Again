# Rendering and performance

Everything here was measured on 2026-12-28 on four processor cores **without a graphics card** (headless Chromium, SwiftShader). That machine can say whether a picture is right. It cannot say whether it is fast.

## Rendering

| Check | Result |
| --- | --- |
| Twenty-four endings and eight pairs: three moments each, taken forward and back at 256 by 160 | Identical, pixel for pixel, in all 32 |
| The city before the first ending and after the last | Identical |
| WebGL errors | None |
| No moment is a blank screen (mean between 66 and 215 of 255) | Holds in all 96. One pair failed this and was mended |
| Every ending: whole, first sign, rising, height, aftermath, whole again | [docs/evidence](evidence), six pictures each, and the sixth matches the first |

## What it costs

| | |
| --- | --- |
| The page | 2,308,796 bytes, of which Dexter is about 1.1 MB |
| City and creature buffers | 14.1 MB, before textures and the pictures it draws into |
| Settling an ending's fates, once, at the strike | 38 to 368 ms with other work running; 11 to 79 ms with none |
| Working out a moment, each frame | 0.01 to 2.3 ms of script. The Visitors Below is the dearest |
| Drawing, half way through | Dexter 179 calls and 4.0 million triangles; Occupation 210 and 4.0; The Green Silence 218 and 4.9 |
| Programs | Up to 26 to an ending, six sets kept |

Four to five million triangles a frame is comfortable for a desktop graphics card and **a great deal for a phone**. The page steps its resolution down through six sizes when frames are slow, but resolution does not reduce triangles.

`node tests/measure.js` repeats the counts.

## Not measured

- Frame rate on any real graphics hardware.
- How long programs take to be made on a real driver. Where the browser cannot do it in the background, the first strike of each ending waits up to 26 frames.
- Heat, battery and memory over a long evening.
- Safari, Firefox, and any physical phone.
