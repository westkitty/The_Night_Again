import * as THREE from 'three';
import { AetherVFX } from './AetherVFX';
import { buildConsole } from '../parts';
import { buildLabel } from '../Furniture';
import type { AccessibleExhibitContent, ExhibitUpdateContext } from '../contract';
import { registerW10DexterAsset, W10_DEXTER_ASSET_ID } from '../../world/pocket/w10/dexterW10Asset';
import { buildCity, dexterAt, ENDS, fates, HERO, seaY, type NightBuilding, type NightCity, type NightFates } from './night/nightCore.generated';
import { poseOf, tablePose } from './night/nightTable';

/**
 * E30, with a companion: THE NIGHT, AGAIN, as a city on a table.
 *
 * AetherVFX is about an effect that leaves a mark, and about taking the mark
 * back. This is the finished work that idea grew into, so it stands in the same
 * bay. It is not a 36th exhibit and not a 15th source installation: the bay,
 * the record, the anchor, and every AetherVFX control are what they were.
 *
 * The model is driven by the artwork's own register and fates. It owns no
 * renderer, no canvas, no timer and no frame loop: `update(dt)` is all there is.
 */
const SCALE = 1 / 900, R = 1.18, MID: readonly [number, number] = [40, 60], TOP = 0.94, AT: readonly [number, number] = [-5.75, -3.4];
const BANDS = 3, SEA = 22;

export class AetherVFXNight extends AetherVFX {
  private static city: NightCity | null = null; // laid out once; plain numbers, nothing on the graphics card
  private homes: NightBuilding[] = [];
  private table!: THREE.Group;
  private bodies!: THREE.InstancedMesh;
  private bands!: THREE.InstancedMesh;
  private sea!: THREE.Mesh;
  private lever!: THREE.Group;
  private hour!: THREE.Mesh;
  private dexter: THREE.Object3D | null = null;
  private skins = this.tracked<THREE.SkinnedMesh>();
  private F: NightFates | null = null;
  private pick = 1;
  private T = 0;
  private way: 0 | 1 | -1 = 0;
  private shown = -1;
  private readonly pose = tablePose();
  private readonly m = new THREE.Matrix4();
  private readonly lie = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly v = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly axis = new THREE.Vector3();
  private readonly warm = new THREE.Color();

  protected override async onPreload(): Promise<void> {
    await super.onPreload();
    AetherVFXNight.city ??= buildCity();
    this.dexter = null;
    registerW10DexterAsset();
    // the museum's own governed Dexter. if he cannot be loaded his ending is still told, by what he does to the city
    try { this.dexter = await this.ctx.loadAsset(W10_DEXTER_ASSET_ID); } catch { this.dexter = null; }
  }

  protected override build(): void {
    super.build();
    const scope = this.ctx.scope, brass = this.standard(0x8a6a35, { roughness: 0.38, metalness: 0.85 }), wood = this.standard(0x2a1c14, { roughness: 0.7 });
    this.table = new THREE.Group(); this.table.name = 'the-night-again'; this.table.position.set(AT[0], 0, AT[1]); this.group.add(this.table);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => { const o = new THREE.Mesh(scope.track(g), m); o.position.set(x, y, z); this.table.add(o); return o; };
    add(new THREE.CylinderGeometry(0.34, 0.52, TOP - 0.1, 24), wood, 0, (TOP - 0.1) / 2, 0);
    add(new THREE.CylinderGeometry(R + 0.09, R + 0.02, 0.1, 64), wood, 0, TOP - 0.06, 0);
    const rim = add(new THREE.TorusGeometry(R + 0.06, 0.018, 10, 72), brass, 0, TOP, 0); rim.rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(R, R, 0.012, 64), this.standard(0x15181c, { roughness: 0.95 }), 0, TOP - 0.004, 0);

    const model = new THREE.Group(); model.position.set(-MID[0] * SCALE, TOP + 0.004, -MID[1] * SCALE); model.scale.setScalar(SCALE); this.table.add(model);
    const reach = (R - 0.05) / SCALE, detail = this.ctx.detailScale < 0.6 ? 42 : 0;
    this.homes = AetherVFXNight.city!.B.filter((b) => (b.kind === 0 || b.kind === 1 || b.kind === 5) && b.H > detail && Math.hypot(b.x - MID[0], b.z - MID[1]) + b.wx < reach);
    const box = scope.track(new THREE.BoxGeometry(1, 1, 1)); box.translate(0, 0.5, 0);
    this.bodies = scope.track(new THREE.InstancedMesh(box, this.standard(0x4a4f58, { roughness: 0.82 }), this.homes.length));
    this.bands = scope.track(new THREE.InstancedMesh(box, scope.track(new THREE.MeshBasicMaterial({ color: 0xffffff })), this.homes.length * BANDS));
    for (const mesh of [this.bodies, this.bands]) { mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; model.add(mesh); }

    this.sea = new THREE.Mesh(scope.track(new THREE.PlaneGeometry(1.62 * reach, 1.62 * reach, SEA, SEA)), this.standard(0x1d4048, { roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.8 }));
    this.sea.geometry.rotateX(-Math.PI / 2); this.sea.position.set(MID[0], 0, MID[1]); model.add(this.sea);

    // the one window: it is somebody's, it is on, and it is never put out
    const one = new THREE.Mesh(scope.track(new THREE.BoxGeometry(9, 7, 4)), this.emissive(0xffd08a, 3)); one.position.set(HERO.x + HERO.at[0], HERO.at[1], HERO.z + HERO.at[2] + 14); one.name = 'the-one-window'; model.add(one);

    this.skins.length = 0;
    if (this.dexter) {
      model.add(this.dexter); this.dexter.traverse((n) => { const k = n as THREE.SkinnedMesh; if (k.isSkinnedMesh) { k.frustumCulled = false; this.skins.push(k); } }); this.dexter.visible = false;
      // his bones are set by the artwork, in the city's own metres, and by nothing else
      for (const k of this.skins) { k.bindMode = 'detached'; k.bindMatrix.identity(); k.bindMatrixInverse.identity(); k.skeleton.update = () => { if (k.skeleton.boneTexture) k.skeleton.boneTexture.needsUpdate = true; }; if (!k.skeleton.boneTexture) k.skeleton.computeBoneTexture(); if (k.skeleton.boneTexture) scope.track(k.skeleton.boneTexture); k.matrixAutoUpdate = false; k.matrix.identity(); }
    }

    // time, as an object: a brass hand that goes round the edge of the table and can be taken hold of
    this.lever = new THREE.Group(); this.lever.position.y = TOP + 0.02; this.table.add(this.lever);
    this.hour = new THREE.Mesh(scope.track(new THREE.SphereGeometry(0.045, 20, 14)), brass); this.hour.position.set(0, 0.02, R + 0.06); this.lever.add(this.hour);

    const desk = (x: number, z: number, text: string): THREE.Group => { const c = buildConsole(scope, 0.42, 0.34, 0.92, brass); c.position.set(x, 0, z); this.table.add(c); const l = buildLabel(scope, text, 0.44); l.position.set(0, 0.95, 0.12); l.rotation.x = -Math.PI / 2.4; c.add(l); scope.track(l.geometry); return c; };
    this.control({ object: desk(-0.55, 1.62, 'Another ending'), label: () => `Another ending: next is ${ENDS[(this.pick % (ENDS.length - 1)) + 1]!.name}`, description: 'Turns to the next of the twenty-four endings of The Night, Again. The city on the table is made whole first.', activate: () => this.turnTo((this.pick % (ENDS.length - 1)) + 1) });
    this.control({ object: desk(0, 1.72, 'Let it happen'), label: () => (this.way === 1 ? 'Hold it there' : `Let it happen: ${ENDS[this.pick]!.name}`), description: 'Lets the chosen ending come to the city on the table, or stops time where it is.', activate: () => this.go(1) });
    this.control({ object: desk(0.55, 1.62, 'Take it back'), label: () => (this.way === -1 ? 'Hold it there' : 'Take it back'), description: 'Runs the same night backwards until every building stands where it stood.', activate: () => this.go(-1) });
    this.control({ object: this.hour, label: 'Turn the hour by hand', description: 'Drag the brass hand round the table to move the night forwards or backwards. Without a pointer it moves on by a tenth.', activate: () => this.at(this.T + this.length / 10), drag: (dx) => this.at(this.T + dx * this.length * 0.5) });
    const sign = buildLabel(scope, 'THE NIGHT, AGAIN: one city, one night, twenty-four endings. Time always takes it back.', 2.3, 0.14); sign.position.set(0, 2.05, -1.35); this.table.add(sign); scope.track(sign.geometry);
    this.shown = -1; this.draw();
  }

  private get length(): number { return Math.min(this.F?.D ?? ENDS[this.pick]!.D, 120); }
  private at(T: number): void { this.settle(); this.way = 0; this.T = Math.max(0, Math.min(this.length, T)); this.draw(); }
  private settle(): void { this.F ??= fates(AetherVFXNight.city!, this.pick, [60, 150], 1); }
  private turnTo(e: number): void { this.pick = e; this.F = null; this.T = 0; this.way = 0; this.shown = -1; this.draw(); this.ctx.announce(`${ENDS[e]!.name}. ${ENDS[e]!.line}`); }
  private go(way: 1 | -1): void {
    this.settle(); const E = ENDS[this.pick]!;
    if (this.reducedMotion) { // no moving picture: five still moments, one at a time
      const l = [0, ...E.beats.filter((b) => b > 0), this.length], i = way > 0 ? l.find((t) => t > this.T + 0.01) : [...l].reverse().find((t) => t < this.T - 0.01);
      this.at(i ?? (way > 0 ? this.length : 0)); this.ctx.announce(this.words()); return;
    }
    if (this.way === way) { this.way = 0; this.ctx.announce('Held.'); return; }
    if (way > 0 && this.T >= this.length) this.T = 0;
    this.way = way; this.ctx.announce(way > 0 ? `${E.name}. ${E.line}` : 'Taking it back.');
  }

  private draw(): void {
    if (this.T === this.shown) return; this.shown = this.T;
    const o = this.pose, F = this.F, T = this.T;
    for (let i = 0; i < this.homes.length; i++) {
      const b = this.homes[i];
      if (F) poseOf(b, F.F[b.id], T, o); else { o.x = b.x; o.y = b.g; o.z = b.z; o.sx = o.sy = o.sz = 1; o.tilt = 0; o.lit = 1; }
      const w = b.wx * 1.7, d = b.wz * 1.7, h = Math.max(b.H, 1);
      this.q.setFromAxisAngle(this.axis.set(o.ax || 1e-6, 0, o.az).normalize(), o.tilt); this.lie.compose(this.v.set(o.x, o.y, o.z), this.q, this.s.set(o.sx, Math.max(o.sy, 1e-4), o.sz));
      this.m.makeScale(Math.max(w, 1e-3), h, Math.max(d, 1e-3)).premultiply(this.lie); this.bodies.setMatrixAt(i, this.m);
      for (let n = 0; n < BANDS; n++) {
        const at = (0.16 + 0.27 * n + 0.1 * ((b.hue * (7 + n * 5)) % 1)) * h, thick = Math.max(1.5, h * 0.035);
        this.m.makeScale(w * 1.012, thick, d * 1.012); this.m.setPosition(0, at, 0); this.m.premultiply(this.lie); this.bands.setMatrixAt(i * BANDS + n, this.m);
        this.bands.setColorAt(i * BANDS + n, this.warm.setRGB(0.04 + 0.92 * o.lit, 0.045 + (0.52 + 0.2 * b.hue) * o.lit, 0.05 + (0.18 + 0.3 * b.hue) * o.lit));
      }
    }
    this.bodies.instanceMatrix.needsUpdate = true; this.bands.instanceMatrix.needsUpdate = true; if (this.bands.instanceColor) this.bands.instanceColor.needsUpdate = true;
    const p = this.sea.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + MID[0], z = p.getZ(i) + MID[1], y = F ? seaY(F, T, x, z) : -3; p.setY(i, Number.isFinite(y) ? Math.max(-40, Math.min(y, 320)) : -3); }
    p.needsUpdate = true; this.sea.geometry.computeVertexNormals();
    this.lever.rotation.y = -(T / this.length) * Math.PI * 1.7 + 0.85 * Math.PI;
    if (this.dexter) {
      const rows = F ? dexterAt(F, T) : null; this.dexter.visible = !!rows;
      if (rows) for (const k of this.skins) { const to = k.skeleton.boneMatrices!; for (let j = 0; j < k.skeleton.bones.length; j++) { const a = j * 12, c = j * 16; for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) to[c + n * 4 + r] = rows[a + r * 4 + n]; to[c + 3] = to[c + 7] = to[c + 11] = 0; to[c + 15] = 1; } }
    }
  }

  protected override onUpdate(dt: number, ctx: ExhibitUpdateContext): void {
    super.onUpdate(dt, ctx);
    if (!this.way) return;
    this.T = Math.max(0, Math.min(this.length, this.T + dt * (this.way > 0 ? 1 : -3)));
    if (this.T === 0 || this.T === this.length) this.way = 0;
    this.draw();
  }
  protected override onReset(): void { super.onReset(); this.pick = 1; this.F = null; this.T = 0; this.way = 0; this.shown = -1; if (this.built) this.draw(); }
  protected override onDeactivate(): void { super.onDeactivate(); this.way = 0; }
  protected override onUnmount(): void { super.onUnmount(); this.F = null; this.homes = []; this.dexter = null; }
  private words(): string { const E = ENDS[this.pick]!; if (this.T <= 0) return `The city on the table is whole. ${E.name} is chosen.`; return `${E.name}, ${Math.round(this.T)} of ${Math.round(this.length)} seconds${this.way > 0 ? ', going on' : this.way < 0 ? ', being taken back' : ', held'}.`; }
  protected override describeState(): string { return `${super.describeState()} ${this.words()}`; }
  override getAccessibleContent(): AccessibleExhibitContent {
    const c = super.getAccessibleContent();
    return { ...c, body: [...c.body, 'Beside it, a city on a table: The Night, Again. One city, one night, twenty-four endings, and time always takes it back. No people are shown. One window stays lit throughout.', `The endings: ${ENDS.slice(1).map((e) => e!.name).join(', ')}.`] };
  }
}

