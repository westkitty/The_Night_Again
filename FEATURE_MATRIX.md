# Feature matrix

| Capability | Status | Verification |
| --- | --- | --- |
| Nine endings | Verified | See [EVIDENCE.md](EVIDENCE.md) |
| Exact rewind | Verified | `node tests/check_browser.js exact` |
| Every ending ends, automatic order | Verified | `node tests/check_browser.js live` |
| Camera, time arc and corner menu, by mouse and key | Verified | `node tests/check_browser.js hands` |
| Moving time never moves the camera | Verified | `node tests/check_browser.js hands` |
| Touch and reduced motion | Verified in emulation | `node tests/check_browser.js phone` |
| Single offline file | Verified | `tests/test_build.py` |
| Frame rate on graphics hardware | Not run | |
| Sound mix | Not run | Runs without errors; not heard |
| Pages deployment | Ready | Actions run and live URL |
