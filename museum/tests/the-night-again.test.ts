import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { readFileSync } from 'node:fs';
import { AetherVFXNight } from '../src/exhibits/games/AetherVFXNight';
import { ExhibitHost } from '../src/exhibits/ExhibitHost';
import { createExhibit } from '../src/exhibits/registry';
import { installExhibits } from '../src/exhibits';
import { COLLECTION, EXHIBITS_BY_ID } from '../src/content/collection.generated';
import { SOURCE_INSTALLATIONS } from '../src/content/sourceParity';
import { resolveExhibitLabel, type ExhibitControl } from '../src/exhibits/contract';
import { buildCity, dexterAt, ENDS, fates } from '../src/exhibits/games/night/nightCore.generated';
import { poseOf, tablePose } from '../src/exhibits/games/night/nightTable';

installExhibits();
async function live(reduced = false) {
  const controls: ExhibitControl[] = [], said: string[] = [], module = createExhibit('E30')!;
  const host = new ExhibitHost(module, EXHIBITS_BY_ID.get('E30')!, {
    addControl: (_id, c) => { controls.push(c); return () => {}; }, announce: (_id: string, m: string) => { said.push(m); }, reducedMotion: () => reduced, detailScale: () => 1, loadAsset: async () => { throw new Error('no graphics here'); },
  } as ConstructorParameters<typeof ExhibitHost>[2]);
  await host.preload(); host.mount(); host.activate(0);
  const press = (like: RegExp) => controls.find((c) => like.test(resolveExhibitLabel(c.label)))!.activate(), run = (s: number) => { for (let i = 0; i < s * 10; i++) host.update(0.1, [0, 1.6, 4], i / 10); };
  const city = () => { const m: number[] = []; host.group.traverse((n) => { const k = n as THREE.InstancedMesh; if (k.isInstancedMesh) m.push(...k.instanceMatrix.array); }); return m; };
  return { host, module, controls, said, press, run, city };
}

describe('The Night, Again, on a table in E30', () => {
  it('adds no exhibit and no source installation', () => { expect(COLLECTION.exhibits).toHaveLength(35); expect(SOURCE_INSTALLATIONS).toHaveLength(14); expect(createExhibit('E30')).toBeInstanceOf(AetherVFXNight); });
  it('owns no loop, no timer, no renderer and no canvas', () => {
    for (const f of ['AetherVFXNight.ts', 'night/nightTable.ts', 'night/nightCore.generated.js']) expect(readFileSync(`src/exhibits/games/${f}`, 'utf8')).not.toMatch(/requestAnimationFrame\s*\(|setInterval\s*\(|setTimeout\s*\(|WebGLRenderer|getContext\s*\(/);
  });
  it('has all twenty-four, and every one goes back exactly', () => {
    const c = buildCity(), o = tablePose(), at = (F: ReturnType<typeof fates>, T: number) => c.B.filter((b) => b.id % 7 === 0).flatMap((b) => { poseOf(b, F.F[b.id], T, o); const v = [o.x, o.y, o.z, o.sx, o.sy, o.sz, o.tilt, o.lit]; if (!v.every(Number.isFinite)) throw new Error(`${b.id} at ${T}`); return v; });
    expect(ENDS.length - 1).toBeGreaterThanOrEqual(24);
    for (const E of ENDS.slice(1)) { const F = fates(c, E!.id, [60, 150], 1), D = Math.min(E!.D, 120), up = [0, 0.3, 0.6, 0.95].map((k) => at(F, k * D)), down = [0.95, 0.6, 0.3, 0].map((k) => at(F, k * D)).reverse(); expect(down, E!.key).toEqual(up); expect(up[2], E!.key).not.toEqual(up[0]); }
  });
  it('gives back every building Dexter sits on', () => {
    const c = buildCity(), e = ENDS.findIndex((x) => x?.key === 'dexter'), F = fates(c, e, [60, 150], 1), o = tablePose(), sat = c.B.filter((b) => F.F[b.id].m === 11 && F.F[b.id].k[1] > 0);
    expect(sat.length).toBeGreaterThan(8);
    for (const b of sat) { const f = F.F[b.id]; poseOf(b, f, f.k[1] - 0.1, o); expect(o.sy).toBeLessThan(0.2); poseOf(b, f, f.k[1] + f.k[2], o); expect([o.x, o.y, o.z, o.sx, o.sy, o.sz, o.tilt]).toEqual([b.x, b.g, b.z, 1, 1, 1, 0]); }
    expect(dexterAt(F, 50)).toHaveLength(480);
  });
  it('runs, holds, goes back whole, and resets', async () => {
    const x = await live(), whole = x.city(); x.press(/^Let it happen/); x.run(20); expect(x.city()).not.toEqual(whole); x.press(/^Hold it there/); const held = x.city(); x.run(3); expect(x.city()).toEqual(held);
    x.press(/^Take it back/); x.run(20); expect(x.city()).toEqual(whole); expect(x.module.getAccessibleContent().state).toMatch(/whole/);
    x.press(/^Another ending/); x.press(/^Let it happen/); x.run(12); x.host.reset(); expect(x.city()).toEqual(whole); x.host.dispose();
  });
  it('shows still moments, and never moves by itself, when motion is reduced', async () => { const x = await live(true); x.press(/^Let it happen/); const a = x.city(); x.run(5); expect(x.city()).toEqual(a); expect(x.said.at(-1)).toMatch(/seconds, held/); x.host.dispose(); });
  it('can be read without seeing it', async () => { const x = await live(); expect(x.module.getAccessibleContent().body.join(' ')).toMatch(/The Furious Stinkweasel/); expect(x.controls.length).toBeGreaterThanOrEqual(7); x.host.dispose(); });
});
