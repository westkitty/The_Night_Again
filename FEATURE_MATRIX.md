# Feature matrix

| Capability | Status | Verification |
| --- | --- | --- |
| Nine endings | Verified | See [EVIDENCE.md](EVIDENCE.md) |
| Exact rewind | Verified | `node tests/check_browser.js exact` |
| Pointer and keyboard control, automatic order | Verified | `node tests/check_browser.js live` |
| Touch and reduced motion | Verified in emulation | `node tests/check_browser.js phone` |
| Single offline file | Verified | `tests/test_build.py` |
| Frame rate on graphics hardware | Not run | |
| Sound mix | Not run | Runs without errors; not heard |
| Pages deployment | Ready | Actions run and live URL |
