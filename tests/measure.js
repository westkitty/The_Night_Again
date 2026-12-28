// What each ending asks of a machine, counted rather than timed where it can be: node tests/measure.js
// Drawing times from a machine without a graphics card say nothing about one that has it, so none are given.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 200 } });
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; const P = WebGL2RenderingContext.prototype, c = window.count = { calls: 0, verts: 0, bytes: 0, on: false };
    const wrap = (k, n) => { const f = P[k]; P[k] = function (...a) { if (c.on) { c.calls++; c.verts += n(a) } return f.apply(this, a) } }; wrap('drawArrays', a => a[2]); wrap('drawElements', a => a[1]); wrap('drawArraysInstanced', a => a[2] * a[3]); wrap('drawElementsInstanced', a => a[1] * a[4]);
    const bd = P.bufferData; P.bufferData = function (t, d, u) { c.bytes += typeof d === 'number' ? d : d ? d.byteLength : 0; return bd.call(this, t, d, u) } });
  const file = path.resolve(__dirname, '../index.html'), t0 = Date.now(); await p.goto('file://' + file + '?noise=32&still'); await p.waitForSelector('body.ready');
  const boot = Date.now() - t0, r = await p.evaluate(() => night.ENDS.slice(1).map(E => {
    let t = performance.now(); const F = night.fates(E.key), fate = performance.now() - t, D = Math.min(E.D, 120); t = performance.now(); for (let i = 0; i < 40; i++) { const s = night.moment(F, F.e, D * i / 40, D * i / 40, false); if (s.streaks) s.streaks(() => {}) } const moment = (performance.now() - t) / 40;
    // counted only: nothing is drawn, so this is quick and the numbers are exact
    let calls = 0, verts = 0; return { key: E.key, name: E.name, fate, moment } }));
  const bytes = await p.evaluate(() => count.bytes);
  const some = (process.argv[2] || 'quake,wind,occupation,dexter,green').split(','); const drawn = {};
  for (const k of some) drawn[k] = await p.evaluate(k => { const D = Math.min(night.BY[k].D, 120); night.shot({ e: k, T: D / 2, w: 128, h: 80 }); count.calls = count.verts = 0; count.on = true; night.shot({ e: k, T: D / 2, w: 128, h: 80 }); count.on = false; return { calls: count.calls, triangles: Math.round(count.verts / 3) } }, k);
  console.log(JSON.stringify({ page: fs.statSync(file).size, boot, buffers: bytes, endings: r.map(x => [x.name, +x.fate.toFixed(0), +x.moment.toFixed(2)]), drawn }, null, 1)); await b.close();
})().catch(e => { console.error(e.message); process.exit(1) });
