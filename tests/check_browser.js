// Needs Playwright. node tests/check_browser.js <what> [share/of]
//   register  every ending is whole, its fates are the same twice, and Dexter gives back what he sat on    (split it: register 1/4)
//   exact     every ending and every pair, taken forward and back, gives the identical picture             (split it: exact 1/4)
//   live      every ending, left alone, ends and is undone                                                  (split it: live 1/4)
//   hands     the camera, the clock, the five ways and the menu, by mouse and by key                  (another window: hands 1/1 shot.png 1280x800)
//   phone     the same by touch, small
//   sound     one-shots are the same twice, voices are let go, and nothing sounds while time is stopped
//   hosted    somebody else holds the clock, and gets everything back
// Nothing may reach for the network, and nothing may be written to the console, in any of them.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const which = process.argv[2] || 'register', [part, of] = (process.argv[3] || '1/1').split('/').map(Number), mine = l => l.filter((_, i) => i % of === part - 1);
const url = 'file://' + path.resolve(__dirname, '../index.html') + '?noise=32', small = { w: 256, h: 160 };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const phone = which === 'phone', win = (process.argv[5] || (phone ? '390x844' : '900x600')).split('x').map(Number), p = await b.newPage({ viewport: { width: win[0], height: win[1] }, hasTouch: phone, reducedMotion: phone ? 'reduce' : 'no-preference' });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /INVALID_|GL ERROR/.test(m.text())) errs.push(m.text().slice(0, 400)) });
  p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('network: ' + r.url()) });
  const still = async (more = '') => { await p.addInitScript(() => { window.requestAnimationFrame = () => 0 }); await p.goto(url + '&still' + more); await p.waitForSelector('body.ready', { timeout: 60000 }) };
  const names = () => p.evaluate(() => [...night.ENDS.slice(1).map(e => e.key), ...night.PAIRS.map(q => q.id)]);
  if (which === 'register') {
    await still();
    const r = await p.evaluate(([part, of]) => {
      const out = { n: night.ENDS.length - 1, bad: [], slow: 0, keys: night.ENDS.slice(1).map(e => e.key) }, no = (k, m) => out.bad.push(k + ': ' + m), fams = new Set(night.FAMILIES.map(f => f[0]));
      const sum = a => { let h = 2166136261; const u = new Uint32Array(a.buffer, a.byteOffset, a.length); for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u[i], 16777619) >>> 0; return h }, all = F => [F.fa, F.fb, F.fc, F.bl].map(sum).join();
      const B = night.city.B, seen = new Set(), silhouettes = new Map();
      for (const E of night.ENDS.slice(1)) {
        const k = E.key, end = Math.min(E.D, 120); if ((E.id - 1) % of !== part - 1) continue; /* one of them has no end */ if (!fams.has(E.family)) no(k, 'family ' + E.family); if (!E.icon) no(k, 'no icon'); for (const f of ['name', 'line', 'ask']) if (!E[f] || E[f].length > 90) no(k, f); if (seen.has(E.name)) no(k, 'name twice'); seen.add(E.name);
        if (E.shots.length < 3) no(k, 'only ' + E.shots.length + ' stands'); if (E.beats.length !== 4 || E.beats.some((v, i) => i && v < E.beats[i - 1]) || E.beats[3] > E.D) no(k, 'beats ' + E.beats);
        if (E.shots[0].t !== 0 || E.shots.some((s, i) => i && s.t <= E.shots[i - 1].t) || E.shots.at(-1).t > E.D) no(k, 'stands out of order'); for (const m of E.mech) if (!(m >= 1 && m <= 15)) no(k, 'manner ' + m);
        const voices = Object.keys(E.sound).filter(v => !['alarms', 'quiet', 'thunder'].includes(v)); for (const v of voices) if (!night.VOICES[v]) no(k, 'no such voice: ' + v);
        // several places, sizes and turns of luck: always the same twice, and never the same as each other
        const got = new Set(); for (const [ep, S, way] of [[[60, 150], 1, 0], [[-600, -300], .6, 1], [[700, 500], 1.3, 2]]) { const t = performance.now(), F = night.fates(k, ep, S, way); out.slow = Math.max(out.slow, performance.now() - t); const a = all(F), c = all(night.fates(k, ep, S, way)); if (a !== c) no(k, 'not the same twice at ' + ep); got.add(a);
          for (const f of F.F) { if (![f.tc, f.tp, f.tb, f.arr, f.d[0], f.d[1], ...f.k].every(Number.isFinite)) { no(k, 'a fate that is not a number'); break } if (f.m && !E.mech.includes(f.m) && !(f.m === 1 || f.m === 6)) { no(k, 'manner ' + f.m + ' not declared'); break } }
          for (let T = 0; T < end + 12; T += 9.1) { const [e, l] = night.stand(F, F.e, T, T, 0); if (![...e, ...l].every(Number.isFinite)) { no(k, 'nowhere to stand at ' + T); break } const s = night.moment(F, F.e, T, 40 + T, false), z = night.moment(F, F.e, T, 40 + T, false); if (JSON.stringify([s.key, s.sun, s.cloud, s.fl, s.actors.map(a => [...a.bones])]) !== JSON.stringify([z.key, z.sun, z.cloud, z.fl, z.actors.map(a => [...a.bones])])) { no(k, 'a moment that differs from itself at ' + T); break }
            if (s.actors.some(a => [...a.bones].some(v => !Number.isFinite(v)))) { no(k, 'broken bones at ' + T); break } }
          if (F.parts[0].E.cues) for (const [t, n, v] of F.parts[0].E.cues(F.parts[0])) if (!(night.SHOTS[n] || night.RECORDED.includes(n)) || !(v > 0) || !Number.isFinite(t)) no(k, 'cue ' + n) }
        if (got.size !== 3 && !['blackout', 'freeze', 'abandon'].includes(k)) no(k, 'the place makes no difference');
        // a gentler night must be a gentler night
        const F = night.fates(k); let hard = 0, soft = 0; for (let T = 0; T < end; T += .1) { hard = Math.max(hard, night.moment(F, F.e, T, 40 + T, false).flash); soft = Math.max(soft, night.moment(F, F.e, T, 40 + T, true).flash) } if (soft > .75 || soft > hard + 1e-9) no(k, 'gentle flash ' + soft + ' of ' + hard);
        silhouettes.set(k, sum(F.fa)) }
      if (new Set(silhouettes.values()).size !== silhouettes.size) no('all', 'two endings do the same thing');
      // non-negotiable: whatever Dexter sits on gets up when he does
      if (part === of) for (const ep of [[60, 150], [-400, 300], [600, 100]]) { const F = night.fates('dexter', ep), sat = F.F.filter((f, i) => f.m === 11 && f.k[1] > 0), E = night.BY.dexter; if (sat.length < 8) no('dexter', 'he is not sitting on anything'); for (const f of sat) if (!(f.k[1] > f.tc && f.k[1] + f.k[2] < E.D - 4 && f.tp > 1e5 && f.tb > 1e5)) { no('dexter', 'a building did not get up'); break } if (F.F.some((f, i) => B[i].kind === 1 && f.m)) no('dexter', 'he touched the tall one') }
      return out }, [part, of]);
    assert(r.n >= 24, 'only ' + r.n + ' endings'); assert.deepEqual([...new Set(r.bad)], []); assert(r.slow < 4000, 'a fate took ' + r.slow + ' ms'); console.log(r.n, 'endings; the slowest took', Math.round(r.slow), 'ms to settle');
  } else if (which === 'exact') {
    await still(); const base = await p.evaluate(v => night.shot(v), small);
    for (const e of mine(await names())) { const t0 = Date.now();
      const r = await p.evaluate(([e, small]) => { const D = Math.min(night.fates(e).D, 120), v = { e, ...small, eye: [-300, 330, 1700], look: [60, 90, 0] }, t = [.22, .5, .8].map(k => +(k * D).toFixed(2)), up = t.map(T => night.shot({ ...v, T })), down = [...t].reverse().map(T => night.shot({ ...v, T })).reverse(), o = night.shot({ ...v, T: 0 }); return { up: up.map(x => x.hash), down: down.map(x => x.hash), er: [...up, ...down, o].reduce((a, x) => a | x.er, 0), mean: up.map(x => x.mean) } }, [e, small]);
      assert.deepEqual(r.up, r.down, e + ' does not run back exactly'); assert.equal(new Set(r.up).size, 3, e + ' stands still'); assert.equal(r.er, 0, e + ' gl error'); for (const m of r.mean) assert(m > 66 && m < 215, e + ' is a blank screen: ' + r.mean); console.log('  exact', e, (Date.now() - t0) / 1000 + 's');
    }
    assert.equal((await p.evaluate(v => night.shot(v), small)).hash, base.hash, 'the city did not come back whole');
  } else if (which === 'hosted') {
    await still('&hosted');
    const r = await p.evaluate(() => { let asked = 0; window.requestAnimationFrame = () => { asked++; return 0 }; night.begin(); night.drive(1 / 60, 1, 320, 200); night.strike('quake', [60, 150], 1); const t = []; for (let i = 0; i < 40; i++) { night.drive(.05, 1 + i * .05, 320, 200); t.push(night.state.T) } const lost = () => document.querySelector('canvas').getContext('webgl2').isContextLost(); const a = lost(); night.done(); return { asked, t: [t[0], t.at(-1)], a } });
    assert.equal(r.asked, 0, 'it took the clock back'); assert(r.t[1] > r.t[0], 'time did not pass'); assert.equal(r.a, false); await p.waitForFunction(() => document.querySelector('canvas').getContext('webgl2').isContextLost(), null, { timeout: 5000 });
  } else if (which === 'sound') {
    await still();
    const r = await p.evaluate(async () => { const bad = []; for (const k in night.SHOTS) { const a = night.drawShot(k), c = night.drawShot(k); let m = 0; for (let i = 0; i < a.length; i++) { if (a[i] !== c[i]) { bad.push(k + ' differs'); break } if (!Number.isFinite(a[i])) { bad.push(k + ' NaN'); break } m = Math.max(m, Math.abs(a[i])) } if (m < .02 || m > 4) bad.push(k + ' peak ' + m) }
      const A = night.audio; await A.start(); const F = night.fates('dexter'), levels = {}; for (const E of night.ENDS.slice(1)) { const F = night.fates(E.key); let heard = new Set(); for (let T = 0; T < Math.min(E.D, 120); T += 2) { const s = night.moment(F, F.e, T, T, false); s.eye = [0, 100, 900]; s.dir = [0, 0, -1]; const w = JSON.stringify(A.want(s, F, 'run')); if (w !== JSON.stringify(A.want(s, F, 'run'))) bad.push(E.key + ' not the same twice'); for (const [k, v] of Object.entries(JSON.parse(w))) if (v > .02) heard.add(k) } levels[E.key] = [...heard].sort().join(' ') }
      return { bad, levels, state: A.c.state } });
    assert.deepEqual(r.bad, []); const l = Object.values(r.levels); assert.equal(new Set(l).size, l.length, 'two endings sound alike: ' + JSON.stringify(r.levels));
  } else {
    // drawing without a graphics card takes seconds a frame, and hands would have to wait for it: once the real
    // loop has been seen to run, frames are drawn only when asked for
    await p.addInitScript(() => { const real = window.requestAnimationFrame.bind(window); let held = null; window.frames_ = 0; window.hold = false; window.requestAnimationFrame = f => window.hold ? (held = f, 0) : real(t => { window.frames_++; f(t) }); window.draw = () => { const f = held; held = null; f && f(performance.now()) } });
    // the first drawings can hold the browser for a long time after it says it is ready, so the first press is given
    // as long as they are; the times are printed, so that a slow machine can be told from a stuck page
    const at = Date.now(), times = [], mark = n => times.push(n + ' ' + (Date.now() - at) + 'ms');
    try {
      await p.goto(url); await p.waitForSelector('body.ready', { timeout: 60000 }); mark('ready');
      await p.waitForFunction(() => window.frames_ > 1, null, { timeout: 60000 }); await p.evaluate(() => { window.hold = true }); mark('drawn');
      await p.click('#go', { timeout: 120000 }); mark('begun');
    } finally { console.log('  ' + times.join(', ')) }
    const st = () => p.evaluate(() => { const s = night.state; return { mode: s.mode, e: s.e, T: s.T, C: s.C, frozen: s.frozen, how: s.how, S: s.F && s.F.S, D: s.F && s.F.D, key: s.F && s.F.key } });
    // programs are not made here: this is about time and hands, and exact has already drawn every one
    await p.evaluate(() => { window.hit = (e, ep = [60, 150], S = 1) => { night.strike(e, ep, S); if (night.state.pend) night.land() } });
    const run = s => p.evaluate(s => { for (let i = 0; i < s * 20; i++) night.advance(.05) }, s), tap = (x, y) => phone ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
    if (which === 'live') {
      for (const e of mine(await names())) { await p.evaluate(e => { night.setHow('touch'); hit(e) }, e); let s = await st(); assert(s.mode === 'run', e + ' did not begin: ' + JSON.stringify(s)); const wait = s.key === 'blackout'; const D = wait ? 120 : s.D; await run(D * .6); s = await st(); assert.equal(s.mode, 'run', e + ' stopped early'); await run(D * .4 + 45); s = await st(); if (wait) assert.equal(s.mode, 'run', 'blackout must wait'); else assert(s.mode === 'alive', e + ' never came back: ' + JSON.stringify(s)); await p.evaluate(() => { if (night.state.e) night.rewind() }); await run(60); s = await st(); assert.equal(s.mode, 'alive', e + ' was not undone') }
    } else {
      await p.evaluate(() => night.setHow('touch')); await p.keyboard.press('1'); await tap(200, 170); let s = await st(); if (s.mode !== 'run') { await p.evaluate(() => { for (let i = 0; i < 80 && night.state.pend; i++) night.advance(1e-4) }); s = await st() } // a browser that cannot make programs in the background makes one a frame
      assert.equal(s.mode, 'run'); assert.equal(s.e, 1);
      await run(12); await p.keyboard.press(' '); await run(1); s = await st(); assert(s.frozen && s.T > 11 && s.T < 14, JSON.stringify(s)); await run(3); assert(Math.abs((await st()).T - s.T) < .001, 'time did not stop'); // it eases to a stop, and then truly stops
      const step = (await st()).T; await p.keyboard.press('.'); const one = (await st()).T - step; assert(one > 0 && one < .1, 'one frame at a time: ' + one); await p.keyboard.press(','); assert(Math.abs((await st()).T - step) < 1e-9, 'and one back');
      const cam = () => p.evaluate(() => { for (let i = 0; i < 80; i++) night.camera(.05); const c = night.camera(0), s = night.state; return { eye: [...s.eye], dir: c.dir, own: night.cam.own, T: s.T } }), far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), W = p.viewportSize().width, H = p.viewportSize().height;
      const c0 = await cam(); await p.mouse.move(W * .5, H * .4); await p.mouse.down(); await p.mouse.move(W * .6, H * .42, { steps: 4 }); await p.mouse.move(W * .8, H * .45, { steps: 4 }); await p.mouse.up();
      const c1 = await cam(); assert(c1.own, 'a drag must hand over the camera'); assert(far(c0.dir, c1.dir) > .1, 'a drag must turn the view'); assert.equal(c1.T, c0.T, 'a drag must not move time');
      await p.keyboard.down('w'); const c2 = await cam(); await p.keyboard.up('w'); assert(far(c1.eye, c2.eye) > 20, 'W must fly'); await p.mouse.wheel(0, -600); const c3 = await cam(); assert(far(c2.eye, c3.eye) > 5, 'the wheel must move closer');
      // the menu: everything is in it, can be reached, is on the screen, is large enough to touch, and lies on nothing else
      const c4 = await cam(), mid = sel => p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, sel), press = async sel => { await tap(...await mid(sel)); await p.waitForTimeout(450) };
      for (let i = 0; i < 40 && await p.evaluate(() => document.querySelector('#title').checkVisibility({ opacityProperty: true, visibilityProperty: true })); i++) await p.waitForTimeout(250);
      const shut = await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => !e.closest('#hub,#say') && !['CANVAS', 'SCRIPT'].includes(e.tagName) && e.id !== 'ring' && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 2 && e.getBoundingClientRect().height > 2).map(e => e.id || e.className || e.tagName)); assert.deepEqual(shut.filter(x => x !== 'dial'), [], 'showing outside the corner button: ' + shut);
      await press('#hub'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'true');
      const look = () => p.evaluate(() => { const out = [], bs = [...document.querySelectorAll('#dial button')].filter(b => !b.hidden).map(b => [b.getAttribute('aria-label') || '', b.getBoundingClientRect(), b]), n = night.state;
        for (const [name, r, b] of bs) { if (!name) out.push(b.id + ' has no name'); if (r.width < 43 || r.height < 43) out.push(name + ' is small ' + r.width); if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) out.push(name + ' is off the screen'); const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (!b.contains(at)) out.push(name + ' is covered');
          if (b.id === 'hub') continue; b.onpointerenter({ pointerType: 'mouse' }); const t = document.querySelector('#rim'), len = document.querySelector('#edge').getTotalLength(); if (t.textContent !== name) out.push(name + ' is not named on the edge'); if (t.getComputedTextLength() > len) out.push(name + ' does not fit the edge'); b.onpointerleave() }
        for (let i = 0; i < bs.length; i++) for (let j = 0; j < i; j++) { const a = bs[i][1], c = bs[j][1], d = Math.hypot(a.x - c.x, a.y - c.y); if (d < 42) out.push(bs[i][0] + ' lies on ' + bs[j][0]) }
        const e = document.querySelector('#disc').getBoundingClientRect(); if (e.right > innerWidth + 1 || e.top < -1) out.push('the fan is off the screen'); return [...new Set(out)] });
      const outer = () => p.evaluate(() => [...document.querySelectorAll('#fan button')].filter(b => !b.hidden && b.dataset.ring !== 'in').map(b => b.dataset.id));
      const kinds = await outer(); assert.equal(kinds.length, 9); assert.deepEqual(await look(), []); const met = [];
      for (const k of kinds) { await press('#fan button[data-ring=kinds][data-id=' + k + ']'); assert.deepEqual(await look(), []); const l = await outer(); assert(l.length > 0 && l.length <= 9, k); met.push(...l); await press('#fan button[data-id=kinds]') }
      assert.deepEqual([...met].sort(), (await p.evaluate(() => [...night.ENDS.slice(1).map(e => String(e.id)), ...night.PAIRS.map(q => q.id)])).sort(), 'the menu is not the register');
      for (const [k, n] of [['ways', 5], ['more', 8]]) { await press('#fan button[data-ring=in][data-id=' + k + ']'); assert.equal((await outer()).length, n); assert.deepEqual(await look(), []) }
      await press('#fan button[data-id=kinds]');
      // moving time leaves the camera alone, to the last digit
      const q = await p.evaluate(() => { const a = document.querySelector('#arc'), m = a.getScreenCTM(), v = a.getPointAtLength(a.getTotalLength() * .7).matrixTransform(m); return [v.x, v.y] }); await tap(...q); const c5 = await cam(); assert(Math.abs(c5.T - c4.T) > 3, 'the arc must move time ' + c4.T + ' ' + c5.T); assert(far(c4.eye, c5.eye) < 1e-3 && far(c4.dir, c5.dir) < 1e-6, 'time must not move the camera');
      if (process.argv[4] && process.argv[4] !== '-') { await p.evaluate(() => draw()); await p.screenshot({ path: process.argv[4] }) }
      if (!phone) { await p.locator('#fan button[data-ring=kinds]').first().focus(); await p.keyboard.press('ArrowRight'); assert.equal(await p.evaluate(() => document.activeElement.dataset.id), kinds[1], 'arrows walk round the ring') }
      if (phone) { // a finger slides from one to another, reads the names on the way, and chooses where it lets go
        const t = await p.context().newCDPSession(p), at = async k => { const [x, y] = await mid('#fan button[data-ring=kinds][data-id=' + k + ']'); return [{ x, y }] }, edge = () => p.evaluate(() => document.querySelector('#rim').textContent);
        await t.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: await at('water') }); assert.equal(await edge(), 'Water'); await t.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: await at('air') }); assert.equal(await edge(), 'Atmosphere'); await t.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(500);
        assert.equal((await outer()).length, await p.evaluate(() => night.ENDS.filter(e => e && e.family === 'air').length), 'letting go must choose'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'true'); await press('#fan button[data-id=kinds]') }
      // a touch on the city only puts the menu away
      await tap(W - 12, 12); await run(.1); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'false', 'a touch on the city closes it'); assert.equal((await st()).frozen, true, 'and does nothing else'); await press('#hub');
      await press('#fan button[data-ring=kinds][data-id=earth]'); await press('#fan button[data-ring=earth]'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'false', 'choosing puts it away'); await run(.1); s = await st(); assert(s.mode === 'rewind' || s.mode === 'alive', 'choosing an ending must first undo this one: ' + s.mode); const c6 = await cam(); assert(far(c5.eye, c6.eye) < 1e-3, 'a rewind must not move a camera that is yours'); await press('#hub');
      await run(30); await p.keyboard.press('Escape'); assert.equal(await p.getAttribute('#hub', 'aria-expanded'), 'false', 'Escape closes it'); await p.keyboard.press('c'); assert.equal((await cam()).own, false, 'C must give the camera back');
      for (const h of await p.evaluate(() => [...document.querySelectorAll('#fan button[data-ring=ways]')].map(x => x.dataset.id))) { await p.evaluate(h => night.setHow(h), h); assert.equal((await st()).how, h) }
    }
    assert(!await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), 'page scrolls sideways');
  }
  assert.deepEqual(errs, []); console.log(which, process.argv[3] || '', 'ok'); await b.close();
})().catch(e => { console.error(which, process.argv[3] || '', 'FAILED', e.message.slice(0, 1500)); process.exit(1) });
