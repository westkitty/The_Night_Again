// Optional: needs Playwright. node tests/check_browser.js [exact|live|phone]
// exact: every ending, run forward and then back, must give the identical picture. live: the real page, driven by hand.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const url = 'file://' + path.resolve(__dirname, '../index.html'), which = process.argv[2] || 'exact';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const phone = which === 'phone', p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 480, height: 300 }, hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /INVALID|GL ERROR/.test(m.text())) errs.push(m.text()) });
  p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('network: ' + r.url()) });
  if (which === 'exact') {
    await p.addInitScript(() => { window.requestAnimationFrame = () => 0 });
    await p.goto(url);
    const base = await p.evaluate(() => night.shot({ w: 320, h: 200 }));
    for (let e = 1; e < 10; e++) {
      const r = await p.evaluate(e => { const v = { e, w: 320, h: 200, eye: [-300, 330, 1700], look: [60, 90, 0] }, a = night.shot({ ...v, T: 21 }), z = night.shot({ ...v, T: 50 }), c = night.shot({ ...v, T: 21 }); return { a: a.hash, z: z.hash, c: c.hash, er: a.er | z.er | c.er } }, e);
      assert.equal(r.a, r.c, 'ending ' + e + ' does not run back exactly'); assert.notEqual(r.a, r.z); assert.equal(r.er, 0);
    }
    assert.equal((await p.evaluate(() => night.shot({ w: 320, h: 200 }))).hash, base.hash, 'the city did not come back whole');
  } else {
    await p.goto(url); await p.waitForSelector('body.ready'); await p.click('#go');
    const st = () => p.evaluate(() => { const s = night.state; return { mode: s.mode, e: s.e, T: s.T, C: s.C, C0: s.C0, frozen: s.frozen, S: s.F && s.F.S } });
    const run = s => p.evaluate(s => { for (let i = 0; i < s * 20; i++) night.advance(.05) }, s);
    const tap = (x, y) => phone ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
    await p.keyboard.press('1'); await tap(200, 170); let s = await st(); assert.equal(s.mode, 'run'); assert.equal(s.e, 1);
    await run(12); await p.keyboard.press(' '); s = await st(); assert(s.frozen && s.T > 11);
    await run(3); assert(Math.abs((await st()).T - s.T) < .001, 'time did not stop');
    await p.keyboard.press(' '); await p.keyboard.press('r'); await run(9); s = await st(); assert.equal(s.mode, 'alive'); assert.equal(s.e, 0);
    for (const e of phone ? [] : [2, 3, 4, 5, 6, 7, 8]) { // left alone, each runs, ends, and is undone
      await p.evaluate(e => night.strike(e, [60, 150], 1), e); await run(95); s = await st(); assert(s.mode === 'alive' || s.e !== e, 'ending ' + e + ' never came back: ' + JSON.stringify(s)); await p.evaluate(() => { const s = night.state; if (s.e) { night.rewind() } }); await run(9); }
    await p.evaluate(() => night.strike(9, [60, 150], 1)); await run(200); s = await st(); assert.equal(s.e, 9, 'blackout must wait'); assert.equal(s.mode, 'run');
    await p.keyboard.press('r'); await run(18); s = await st(); assert(s.mode === 'alive');
    await p.mouse.move(150, 120); await p.waitForTimeout(1500); if (process.argv[3]) await p.screenshot({ path: process.argv[3] });
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); assert(!over, 'page scrolls sideways');
  }
  assert.deepEqual(errs, []); console.log(which, 'ok'); await b.close();
})().catch(e => { console.error(which, 'FAILED', e.message); process.exit(1) });
