import { type NightBuilding, type NightFate } from './nightCore.generated';

/**
 * Where one building of the table city is, at one moment of one night.
 *
 * The artwork moves every piece of a building in a shader. A model on a table
 * is read from a metre away, so here a building is one body: the same fate,
 * the same second, the same direction, told with less. Nothing is remembered
 * between calls, so running time backwards is asking an earlier question.
 */
export interface TablePose { x: number; y: number; z: number; sx: number; sy: number; sz: number; ax: number; az: number; tilt: number; lit: number }

export const tablePose = (): TablePose => ({ x: 0, y: 0, z: 0, sx: 1, sy: 1, sz: 1, ax: 1, az: 0, tilt: 0, lit: 1 });
const sat = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
const ss = (a: number, b: number, x: number): number => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Writes into `o`; allocates nothing, because it is asked for every building in every frame. */
export function poseOf(b: NightBuilding, f: NightFate, T: number, o: TablePose): void {
  const t = T - f.tc, H = b.H, k = f.k, dx = f.d[0], dz = f.d[1];
  o.x = b.x; o.z = b.z; o.y = b.g; o.sx = o.sy = o.sz = 1; o.ax = dz; o.az = -dx; o.tilt = 0;
  o.lit = 1 - ss(0, 0.5, T - f.tp);
  if (f.m === 0 || t <= 0) return;
  let low = 0; // how much of it is on the ground
  switch (f.m) {
    case 2: case 14: { const q = (1.55 * f.rate * Math.sqrt(9.8 / Math.max(H, 14))) * t, a = Math.min(0.06 * (Math.cosh(Math.min(q, 6)) - 1), 1.5); o.tilt = a; low = ss(1.2, 1.5, a) * 0.6; break; }
    case 3: { const r = 1 - Math.exp(-t * 0.8), d = (60 + 190 * f.rate * b.hue) * r; o.x += dx * d; o.z += dz * d; o.tilt = 2.2 * r; low = ss(0.3, 2, t); break; }
    case 4: { const d = 200 * f.rate * (1 - Math.exp(-t / 12)); o.x += dx * d; o.z += dz * d; low = ss(0, 3, t) * 0.9; break; }
    case 5: { const u = Math.min(t, 8), a = b.hue * 6.28 + u * 1.3, r = 110 * ss(0, 3, u); o.x += Math.cos(a) * r; o.z += Math.sin(a) * r; o.y += u * 32 * (1 - ss(8, 12, t)); o.tilt = u; o.sx = o.sz = o.sy = 1 - 0.75 * ss(0, 4, t); low = ss(10, 12, t); break; }
    case 6: { o.y -= Math.min(6 * t * t, 900); o.tilt = Math.min(0.02 * t * t, 0.9); o.sy = o.sx = o.sz = 1 - ss(5, 9, t); break; }
    case 8: { const u = (k[0] * t * t) / (t + 5), up = k[1] * (1 - Math.exp(-u / Math.max(k[1], 1))), back = Math.max(0, T - k[2]); o.x += dx * k[3] * ss(0, 40, t); o.z += dz * k[3] * ss(0, 40, t); const y = up - 10 * back * back; o.y += Math.max(0, y); o.tilt = 0.12 * ss(2, 30, t) * (b.hue - 0.5) * 6; low = back > 0 && y <= 0 ? 0.92 : 0; o.sx = o.sz = o.sy = 1 - ss(0.84, 0.97, up / Math.max(k[1], 1)) * (k[2] > 1e5 ? 1 : 0); break; }
    case 9: { const s = 1 - Math.exp((-t * t / (t + 3)) * k[1]); o.x += dx * k[0] * s; o.z += dz * k[0] * s; o.tilt = k[2] * s; low = 0.6 * s; break; }
    case 10: { const u = sat(t / Math.max(k[3], 0.1)), e = u * u * (1.6 - 0.6 * u), a = 5.2 * u * u * u; const px = b.x - k[0], pz = b.z - k[2], c = Math.cos(a), s = Math.sin(a); o.x = k[0] + (px * c - pz * s) * (1 - e); o.z = k[2] + (px * s + pz * c) * (1 - e); o.y = mix(b.g, k[1], e); o.sx = o.sz = 1 - 0.7 * u; o.sy = 1 - ss(0.8, 1, u); break; }
    // something sat on it; and when that gets up, so does the building
    case 11: { const up = k[1] > 0 ? ss(0, k[2], T - k[1]) : 0, q = sat(t / Math.max(k[0], 0.05)); low = q * q * (1 - up); break; }
    case 12: { const q = ss(0, Math.max(k[1], 1), t) * k[0]; o.sx = o.sz = 1 - 0.18 * q; low = 0.25 * q; break; }
    case 13: { const q = ss(0, Math.max(k[0], 1), t); o.sx = o.sz = 1 - 0.55 * q; low = 0.8 * ss(0, 7, T - k[1]); break; }
    case 15: { o.tilt = k[0] * ss(0, 1, t / Math.max(k[1], 0.1)); break; }
    default: low = ss(0, 0.9 * Math.sqrt(H / 4.9), t);
  }
  if (low > 0) { o.sy *= 1 - 0.94 * low; o.sx *= 1 + 0.25 * low; o.sz *= 1 + 0.25 * low; }
  if (f.m !== 11 && f.m !== 8 && f.m !== 15) o.lit *= 1 - ss(0, 1.5, t); else if (f.m === 11) o.lit *= 1 - sat(low * 3);
}
