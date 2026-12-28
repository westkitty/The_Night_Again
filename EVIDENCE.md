# Evidence

Add a record when you verify a change. Capture the exact commit and target environment. Use **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN**, and state the scope of each result.

| Field | What to record |
| --- | --- |
| Date | Calendar date and time zone |
| Change | Issue, pull request, commit or release, and the behavior verified |
| Environment | OS, runtime and browser versions, URL or fixture when relevant |
| Commands | Exact commands and the working directory, or reproducible UI steps |
| Result | Outcome and checks covered |
| Artifact | Actions run, deployment URL, log, screenshot, or other reviewable evidence |
| Known limitations | Checks outside the scope, unresolved failures, and dependencies |

## First version

| Field | Record |
| --- | --- |
| Date | 2026-12-28 (UTC) |
| Change | First version, nine endings |
| Environment | Linux, headless Chromium with software rendering. No graphics hardware. |
| Commands | `python3 -m unittest discover -s tests -v`, and `node tests/check_browser.js` with `exact`, `live` and `phone` |
| Result | PASS. Every ending, run forward and back, gave an identical picture. All nine ran, and returned, on the real page without errors or network requests. An emulated 390 by 844 touch screen with reduced motion also passed. |
| Known limitations | Frame rate not measured on graphics hardware. Sound not heard. Not run in Safari, Firefox or on a physical phone. |

## Second version

| Field | Record |
| --- | --- |
| Date | 2026-12-28 (UTC) |
| Change | The picture, the camera and the controls reworked |
| Environment | Linux, headless Chromium with software rendering. No graphics hardware. |
| Commands | `python3 -m unittest discover -s tests -v`, and `node tests/check_browser.js` with `exact`, `live`, `hands` and `phone` |
| Result | PASS. Every ending, run forward and back, gave an identical picture. Dragging, flying and zooming moved the camera and not time; the time arc moved time and not the camera. Every menu button was on screen, uncovered and at least 40 pixels wide at 640 by 420 and at 390 by 844. |
| Known limitations | Frame rate not measured on graphics hardware. Sound not heard. Not run in Safari, Firefox or on a physical phone. In `hands` and `phone`, frames after the first few are drawn on request, because software rendering takes seconds a frame. |

## Museum edition

| Field | Record |
| --- | --- |
| Date | 2026-12-28 (UTC) |
| Change | Twenty-four endings, eight pairs, five ways to spend the night, the catalogue, the museum package |
| Environment | Linux, headless Chromium with software rendering (Playwright 1.63.0). No graphics hardware. Museum of Me at `de274b5`, in a scratch copy. |
| Commands | `python3 -m unittest discover -s tests -v`; `node tests/check_browser.js` with `register`, `exact`, `live`, `hands`, `phone`, `sound`, `hosted`; in the museum copy, `npx tsc --noEmit`, `npx vitest run` on six files, and eight `validate` scripts |
| Result | PASS. All 24 endings and 8 pairs gave identical pictures forward and back. Fates were the same twice at three places, sizes and variations. Every building Dexter sits on got up, from three places. Each night ended and was undone on the real page, except Blackout, which waits, and was undone. Every control was reachable, on screen and uncovered at 900x600, 1440x900, 390x844, 360x640 and 844x390. No network requests or console errors. Museum: 386 tests. |
| Artifact | [docs/evidence](docs/evidence), [docs/QUALIFICATION.md](docs/QUALIFICATION.md), [docs/REVIEW.md](docs/REVIEW.md) |
| Known limitations | As in [docs/REVIEW.md](docs/REVIEW.md). Frame rate not measured, sound not heard, no Safari, Firefox or physical phone. The museum's full suite and build were not run. |
