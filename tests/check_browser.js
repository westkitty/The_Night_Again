// Optional: needs Playwright. node tests/check_browser.js [exact|live|hands|phone]
// exact: every ending, run forward and then back, must give the identical picture. live: every ending ends.
// hands: the camera, the time arc and the corner menu, by mouse and by key. phone: the same by touch, small.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const url = 'file://' + path.resolve(__dirname, '../index.html') + '?noise=32', which = process.argv[2] || 'exact';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const phone = which === 'phone', p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 640, height: 420 }, hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /INVALID|GL ERROR/.test(m.text())) errs.push(m.text()) });
  p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('network: ' + r.url()) });
  if (which === 'exact') {
    await p.addInitScript(() => { window.requestAnimationFrame = () => 0 });
    await p.goto(url + '&still'); await p.waitForSelector('body.ready'); // 'still' starts at once and draws nothing by itself
    const base = await p.evaluate(() => night.shot({ w: 320, h: 200 }));
    const [from, to] = (process.argv[3] || '1-9').split('-').map(Number); // so that a slow machine can share the work out
    for (let e = from; e <= to; e++) {
      const r = await p.evaluate(e => { const v = { e, w: 320, h: 200, eye: [-300, 330, 1700], look: [60, 90, 0] }, a = night.shot({ ...v, T: 21 }), z = night.shot({ ...v, T: 50 }), c = night.shot({ ...v, T: 21 }); return { a: a.hash, z: z.hash, c: c.hash, er: a.er | z.er | c.er } }, e);
      assert.equal(r.a, r.c, 'ending ' + e + ' does not run back exactly'); assert.notEqual(r.a, r.z); assert.equal(r.er, 0);
    }
    assert.equal((await p.evaluate(() => night.shot({ w: 320, h: 200 }))).hash, base.hash, 'the city did not come back whole');
  } else {
    // drawing without a graphics card takes seconds a frame, and hands would have to wait for it: once the real
    // loop has been seen to run, frames are drawn only when asked for
    await p.addInitScript(() => { const real = window.requestAnimationFrame.bind(window); let held = null; window.frames_ = 0; window.hold = false; window.requestAnimationFrame = f => window.hold ? (held = f, 0) : real(t => { window.frames_++; f(t) }); window.draw = () => { const f = held; held = null; if (f) f(performance.now()) } });
    await p.goto(url); await p.waitForSelector('body.ready', { timeout: 90000 }); await p.waitForFunction(() => window.frames_ > 2, null, { timeout: 60000 }); await p.evaluate(() => { window.hold = true }); await p.click('#go');
    const st = () => p.evaluate(() => { const s = night.state; return { mode: s.mode, e: s.e, T: s.T, C: s.C, C0: s.C0, frozen: s.frozen, S: s.F && s.F.S } });
    const run = s => p.evaluate(s => { for (let i = 0; i < s * 20; i++) night.advance(.05) }, s);
    const tap = (x, y) => phone ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
    await p.keyboard.press('1'); await tap(200, 170); let s = await st(); assert.equal(s.mode, 'run'); assert.equal(s.e, 1);
    await run(12); await p.keyboard.press(' '); await run(1); s = await st(); assert(s.frozen && s.T > 11 && s.T < 14); // it eases to a stop, and then truly stops
    await run(3); assert(Math.abs((await st()).T - s.T) < .001, 'time did not stop');
    await p.keyboard.press(' '); await p.keyboard.press('r'); await run(9); s = await st(); assert.equal(s.mode, 'alive'); assert.equal(s.e, 0);
    for (const e of which !== 'live' ? [] : [2, 3, 4, 5, 6, 7, 8]) { // left alone, each runs, ends, and is undone
      await p.evaluate(e => night.strike(e, [60, 150], 1), e); await run(95); s = await st(); assert(s.mode === 'alive' || s.e !== e, 'ending ' + e + ' never came back: ' + JSON.stringify(s)); await p.evaluate(() => { const s = night.state; if (s.e) { night.rewind() } }); await run(9); }
    await p.evaluate(() => night.strike(9, [60, 150], 1)); await run(200); s = await st(); assert.equal(s.e, 9, 'blackout must wait'); assert.equal(s.mode, 'run');
    await p.keyboard.press('r'); await run(18); s = await st(); assert(s.mode === 'alive');
    if (which !== 'live') {
      const cam = () => p.evaluate(() => { for (let i = 0; i < 80; i++) night.camera(.05); const c = night.camera(0), s = night.state; return { eye: [...s.eye], dir: c.dir, own: night.cam.own, T: s.T } });
      const far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
      const W = p.viewportSize().width, H = p.viewportSize().height;
      // dragging turns the view and leaves time alone
      await p.evaluate(() => { night.strike(1, [60, 150], 1); night.advance(20); night.state.frozen = true; night.state.rate = 0 });
      const c0 = await cam();
      await p.mouse.move(W * .5, H * .4); await p.mouse.down(); await p.mouse.move(W * .6, H * .42, { steps: 4 }); await p.mouse.move(W * .8, H * .45, { steps: 4 }); await p.mouse.up();
      const c1 = await cam(); assert(c1.own, 'a drag must hand over the camera'); assert(far(c0.dir, c1.dir) > .1, 'a drag must turn the view'); assert.equal(c1.T, c0.T, 'a drag must not move time');
      await p.keyboard.down('w'); const c2 = await cam(); await p.keyboard.up('w'); assert(far(c1.eye, c2.eye) > 20, 'W must fly'); assert.equal(c2.T, c0.T);
      await p.mouse.wheel(0, -600); const c3 = await cam(); assert(far(c2.eye, c3.eye) > 5, 'the wheel must move closer');
      // moving time leaves the camera alone, to the last digit
      const c4 = await cam(); await p.click('#hub'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'true');
      await p.waitForTimeout(700);
      const spot = await p.evaluate(() => { const a = document.querySelector('#arc'), l = a.getTotalLength(), q = a.getPointAtLength(l * .6), m = a.getScreenCTM(); return { x: q.x * m.a + m.e, y: q.y * m.d + m.f } });
      await tap(spot.x, spot.y); const c5 = await cam(); assert(Math.abs(c5.T - c4.T) > 3, 'the arc must move time ' + c4.T + ' ' + c5.T); assert(far(c4.eye, c5.eye) < 1e-3 && far(c4.dir, c5.dir) < 1e-6, 'time must not move the camera');
      if (process.argv[3]) { await p.evaluate(() => draw()); await p.screenshot({ path: process.argv[3] }) }
      const box = await p.evaluate(() => [...document.querySelectorAll('#fan button')].map(b => { const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { n: b.getAttribute('aria-label'), in: r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, hit: b.disabled || b === t || b.contains(t), x: r.x, y: r.y, w: r.width } }));
      assert.equal(box.length, 14); for (const b of box) { assert(b.in, b.n + ' is off the screen'); assert(b.hit, b.n + ' is covered'); assert(b.w >= 40, b.n + ' is too small') }
      for (const a of box) for (const b of box) if (a !== b) assert(Math.hypot(a.x - b.x, a.y - b.y) > 38, a.n + ' overlaps ' + b.n);
      await p.click('#fan button[aria-label="Tsunami"], #fan button >> nth=1'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'false'); s = await st(); assert.equal(s.mode, 'rewind', 'choosing an ending must first undo this one');
      const c6 = await cam(); assert(far(c5.eye, c6.eye) < 1e-3, 'a rewind must not move a camera that is yours');
      await run(12); await p.keyboard.press('c'); assert.equal((await cam()).own, false, 'C must give the camera back');
    }
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); assert(!over, 'page scrolls sideways');
  }
  assert.deepEqual(errs, []); console.log(which, 'ok'); await b.close();
})().catch(e => { console.error(which, 'FAILED', e.message); process.exit(1) });
