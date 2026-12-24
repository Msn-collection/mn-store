// Chains, bracelets and pendants. Everything repeated is instanced.
import { T, canvasTex, metal, gem, brilliant, princess, mesh, inst, mat4, frame, shapeOf, extrude, roundBox, inside, edgeDist } from './kit.js';
import chaiOutline from '../out/chai.json';
import flameOutline from '../out/flamep.json';

const TAU = Math.PI * 2, UP = new T.Vector3(0, 0, 1), sph = (r = 1, w = 24) => new T.SphereGeometry(r, w, w * .7 | 0);
class Fn extends T.Curve { constructor(f, closed) { super(); this.f = f; this.closed = closed; } getPoint(u, o = new T.Vector3()) { const p = this.f(u); return o.set(p[0], p[1], p[2] || 0); } }
const oval = (a, b, z = 0, cx = 0, cy = 0) => new Fn(u => [cx + Math.cos(u * TAU + Math.PI / 2) * a, cy + Math.sin(u * TAU + Math.PI / 2) * b, z]);
const spiral = (r0, r1, turns, dz = 0, sy = 1) => new Fn(u => { const a = u * turns * TAU + 1.2, r = r0 + (r1 - r0) * u; return [Math.cos(a) * r, Math.sin(a) * r * sy, dz * u]; });
// stations along a curve in the XY plane: position, tangent, outward side
function walk(c, n, gap = 0) { const L = []; c.arcLengthDivisions = 1200; for (let i = 0; i < n; i++) { const u = gap / 2 + (i + .5) / n * (1 - gap); const p = c.getPointAt(u), t = c.getTangentAt(u).normalize(); L.push({ p, t, s: new T.Vector3().crossVectors(UP, t).normalize() }); } return L; }

function pave(w, h, r, z, base = new T.Matrix4(), skew = 0) { // stones in a w*h field
  const L = [], ny = Math.max(1, Math.round(h / (r * 2.06))), nx = Math.max(1, Math.round(w / (r * 2.06)));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const y = (j + .5) / ny * h - h / 2, x = (i + .5) / nx * w - w / 2 + y * skew; L.push(base.clone().multiply(mat4(x, y, z, 0, 0, i + j, r))); }
  return L;
}

// ---------- tennis
export function tennis(o) {
  const G = new T.Group(), m = metal(o.metal), n = o.n, L = walk(o.curve, n, o.gap ?? .03), len = o.curve.getLength() * (1 - (o.gap ?? .03)), r = len / n * .47;
  const st = [], cup = [], pr = [], bar = [];
  const flat = o.flat !== false;
  L.forEach(({ p, t, s }) => {
    const Z = flat ? UP : s.clone().negate(), F = frame(p, t, new T.Vector3().crossVectors(Z, t), Z);
    st.push(F.clone().multiply(mat4(0, 0, r * .55, 0, 0, 0, r * .96)));
    cup.push(F.clone().multiply(mat4(0, 0, r * .15, 0, 0, 0, r)));
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([x, y]) => pr.push(F.clone().multiply(mat4(x * r * .68, y * r * .74, r * .3, 0, 0, 0, r))));
    bar.push(F.clone().multiply(mat4(r * 1.02, 0, -r * .2, 0, 0, 0, r)));
  });
  G.add(inst(o.square ? princess() : brilliant(), gem(o.stone ?? 0xffffff), st.map(x => o.square ? x.multiply(mat4(0, 0, 0, 0, 0, 0, .84)) : x)));
  G.add(inst(new T.CylinderGeometry(1, .72, .8, o.square ? 4 : 20, 1, true, o.square ? Math.PI / 4 : 0).rotateX(Math.PI / 2), m, cup));
  { const g = new T.CapsuleGeometry(.13, .75, 4, 8).rotateX(Math.PI / 2); G.add(inst(g, m, pr)); }
  G.add(inst(new T.BoxGeometry(.7, .55, .4), m, bar));
  // box clasp
  const c = o.curve.getPointAt(0), t = o.curve.getTangentAt(0), Z = flat ? UP : new T.Vector3().crossVectors(t, UP);
  if (o.clasp !== false) { const b = mesh(roundBox(Math.min(len * .034, r * 2.6) + r * .8, r * 1.7, r * 1.3, r * .2), m); b.applyMatrix4(frame(c, t, new T.Vector3().crossVectors(Z, t), Z)); G.add(b); }
  return G;
}
export function tennisBracelet(o) {
  const G = tennis({ ...o, n: 44, curve: oval(1.5, 1.32), flat: false });
  G.userData.view = { flat: .36, fit: 1.62 }; return G;
}
export function tennisNecklace(o) {
  const G = tennis({ ...o, n: 132, curve: spiral(1.62, .82, 2.6, 0, 1), gap: .012 });
  G.userData.view = { flat: 1.0, fit: 1.75 }; return G;
}
export function tennisSet(o) {
  const G = new T.Group(); const a = tennis({ ...o, n: 108, curve: oval(1.75, 2.0), gap: .015 }), b = tennis({ ...o, n: 46, curve: oval(.86, .82, 0, 0, -.35), gap: .03 });
  G.add(a, b); G.userData.view = { flat: 1.0, fit: 1.95 }; return G;
}
export function clover(o) {
  const G = new T.Group(), m = metal('silver'), c = oval(1.5, 1.32); c.arcLengthDivisions = 1200;
  const K = 6, per = 6, st = [], cup = [], pr = [], halo = [], len = c.getLength(), seg = len / K, mot = .34, r = (seg - mot * 1.55) / per / 2;
  const F = d => { const u = ((d / len) % 1 + 1) % 1, p = c.getPointAt(u), t = c.getTangentAt(u).normalize(), Z = new T.Vector3().crossVectors(t, UP); return frame(p, t, new T.Vector3().crossVectors(Z, t), Z); };
  const black = new T.MeshPhysicalMaterial({ color: 0x08080a, roughness: .12, clearcoat: 1 }), leaf = (() => { const s = new T.Shape(), N = 80; for (let i = 0; i < N; i++) { const a = i / N * TAU, q = .125 * (.42 + .72 * Math.abs(Math.cos(2 * a)) ** .7); i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(q, 0); } return extrude(s, .02, .008, 2); })();
  for (let k = 0; k < K; k++) {
    const d0 = k * seg;
    for (let i = 0; i < per; i++) { const f = F(d0 + mot * .775 + (i * 2 + 1) * r); st.push(f.clone().multiply(mat4(0, 0, r * .5, 0, 0, 0, r * .84))); cup.push(f.clone().multiply(mat4(0, 0, r * .1, 0, 0, 0, r * 1.26))); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([x, y]) => pr.push(f.clone().multiply(mat4(x * r * .84, y * r * .84, r * .3, 0, 0, 0, r)))); }
    const f = F(d0), g = new T.Group(); g.applyMatrix4(f);
    const q = .29; const dia = shapeOf([[q, 0], [0, q * 1.15], [-q, 0], [0, -q * 1.15]]); g.add(mesh(extrude(dia, .08, .02, 2), m, 0, 0, -.03)); g.add(mesh(extrude(shapeOf([[q * .68, 0], [0, q * .78], [-q * .68, 0], [0, -q * .78]]), .02, .005, 1), metal('silver', { rough: .3 }), 0, 0, .075)); g.add(mesh(leaf, black, 0, 0, .1));
    for (let e = 0; e < 4; e++) for (let i = 0; i < 6; i++) { const a = [[q, 0], [0, q * 1.15], [-q, 0], [0, -q * 1.15]], A = a[e], B = a[(e + 1) % 4], w = (i + .5) / 6; halo.push(f.clone().multiply(mat4((A[0] + (B[0] - A[0]) * w) * .86, (A[1] + (B[1] - A[1]) * w) * .86, .078, 0, 0, i, .029))); }
    G.add(g);
  }
  G.add(inst(princess(), gem(), st), inst(brilliant(), gem(), halo), inst(new T.CylinderGeometry(1, .8, .9, 4, 1, true, Math.PI / 4).rotateX(Math.PI / 2), m, cup), inst(new T.CapsuleGeometry(.12, .8, 4, 8).rotateX(Math.PI / 2), m, pr));
  G.userData.view = { flat: .42, ry: .5, fit: 1.62 }; return G;
}

// ---------- iced cuban
export function cuban(o) {
  const G = new T.Group(), m = metal(o.metal), c = o.curve, n = o.n, gap = o.gap, L = walk(c, n, gap), len = c.getLength() * (1 - gap), P = len / n, W = P * 1.9;
  const h = W * .54, w = P * 1.02, skew = .62, z = P * .17;
  const k0 = [[-w / 2 - h / 2 * skew, -h / 2], [w / 2 - h / 2 * skew, -h / 2], [w / 2 + h / 2 * skew, h / 2], [-w / 2 + h / 2 * skew, h / 2]], s = new T.Shape(); k0.forEach((c, i) => { const a = k0[(i + 3) % 4], b = k0[(i + 1) % 4], q = .2, A0 = [c[0] + (a[0] - c[0]) * q, c[1] + (a[1] - c[1]) * q], B0 = [c[0] + (b[0] - c[0]) * q, c[1] + (b[1] - c[1]) * q]; i ? s.lineTo(...A0) : s.moveTo(...A0); s.quadraticCurveTo(c[0], c[1], ...B0); }); s.closePath();
  const plate = extrude(s, z, P * .07, 3), A = [], S = [], R = [], ring = new T.TorusGeometry(W * .24, P * .12, 8, 20);
  L.forEach(({ p, t, s: side }, i) => {
    const F = frame(p, t, side, UP);
    for (const k of [1, -1]) {
      const M = F.clone().multiply(mat4(k * P * .25, k * h * .47, 0, -k * .3, 0, 0)); A.push(M);
      pave(w * .84, h * .8, P * .108, z + P * .085, M, skew).forEach(x => S.push(x));
    }
    R.push(F.clone().multiply(mat4(P * .5, 0, P * .02, .5, 0, .6)));
  });
  G.add(inst(plate, m, A), inst(ring, m, R), inst(brilliant(), gem(), S));
  const c0 = c.getPointAt(0), t = c.getTangentAt(0), F = frame(c0, t, new T.Vector3().crossVectors(UP, t), UP), cw = c.getLength() * gap * .96, b = new T.Group(); b.applyMatrix4(F);
  b.add(mesh(roundBox(cw, W * 1.06, P * .46, P * .06), m, 0, 0, P * .1)); [1, -1].forEach(q => { b.add(mesh(roundBox(cw * .12, W * 1.12, P * .54, P * .05), m, q * cw * .44, 0, P * .1)); b.add(mesh(roundBox(cw * .3, P * .12, P * .16, P * .04), m, 0, q * W * .56, P * .12)); });
  G.add(b, inst(brilliant(), gem(), pave(cw * .72, W * .94, P * .1, P * .335, F)));
  return G;
}
export function cubanBracelet(o) { const G = cuban({ ...o, n: 27, curve: oval(1.45, 1.3), gap: .1 }); G.userData.view = { flat: .85, fit: 1.62 }; return G; }
export function cubanChain(o) { const G = cuban({ ...o, n: 74, curve: spiral(1.75, .72, 2.35), gap: .026 }); G.userData.view = { flat: 1.0, fit: 1.85 }; return G; }
export function cubanSet(o) { const G = new T.Group(); G.add(cuban({ ...o, n: 56, curve: oval(1.75, 2.05), gap: .03 }), cuban({ ...o, n: 27, curve: oval(.84, .78, 0, 0, -.4), gap: .09 })); G.userData.view = { flat: 1.0, fit: 2.1 }; return G; }

// ---------- plain chains
export function boxChain(o) {
  const G = new T.Group(), m = metal(o.metal), c = spiral(1.72, .74, 3), n = 380, r = .046, A = walk(c, n).map(({ p, t, s }, i) => frame(p, t, i % 2 ? UP : s, i % 2 ? s.clone().negate() : UP, r));
  G.add(inst(new T.TorusGeometry(.72, .34, 8, 18).scale(1.12, 1, 1), m, A)); G.userData.view = { flat: .9, fit: 1.62 }; return G;
}
export function snake(o) {
  const G = new T.Group(), m = metal(o.metal).clone(), c = oval(1.5, 1.3), N = 400, w = .11, gap = .11; c.arcLengthDivisions = 1200;
  m.bumpMap = canvasTex(128, 64, (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); for (let k = -1; k < 3; k++) { const q = y => y; g.strokeStyle = '#111'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, q(k * 64)); g.lineTo(W / 2, k * 64 + 52); g.lineTo(W, k * 64); g.stroke(); g.strokeStyle = '#777'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, k * 64 + 9); g.lineTo(W / 2, k * 64 + 61); g.lineTo(W, k * 64 + 9); g.stroke(); } g.fillStyle = '#222'; g.fillRect(W / 2 - 2, 0, 4, H); }, { repeat: [1, 1] }); m.bumpScale = 3.5; m.roughness = .2;
  const pr = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; pr.push([Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .6 * w, Math.sin(a) * .035]); }
  const pos = [], uv = [], ix = []; for (let i = 0; i <= N; i++) { const u = gap / 2 + i / N * (1 - gap), p = c.getPointAt(u), t = c.getTangentAt(u), s = new T.Vector3().crossVectors(UP, t); pr.forEach(([a, b]) => { pos.push(p.x + s.x * a, p.y + s.y * a, b); uv.push(a / w / 2 + .5, i / N * 92); }); }
  for (let i = 0; i < N; i++) for (let j = 0; j < 16; j++) { const a = i * 17 + j, b = a + 17; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); m.side = T.DoubleSide; G.add(mesh(g, m));
  const mm = metal(o.metal), e = k => { const u = k > 0 ? gap / 2 : 1 - gap / 2, p = c.getPointAt(u); const b = mesh(roundBox(.22, .25, .1, .045), mm, p.x, p.y, 0); b.rotation.z = Math.atan2(c.getTangentAt(u).y, c.getTangentAt(u).x); return b; };
  G.add(e(1), e(-1)); const lob = mesh(new T.TorusGeometry(.085, .032, 12, 32).scale(1.7, 1, 1), mm, -.05, 1.31, 0); G.add(lob, mesh(roundBox(.2, .11, .09, .035), mm, .1, 1.34, 0), mesh(new T.TorusGeometry(.055, .018, 10, 24), mm, .27, 1.3, 0), mesh(new T.TorusGeometry(.05, .018, 10, 24), mm, -.26, 1.29, 0));
  G.userData.view = { flat: .8, fit: 1.55 }; return G;
}

// ---------- pendants on a ball chain
function ballChain(m, y0, R = .115) {
  const G = new T.Group(), c = new T.CatmullRomCurve3([[-1.5, 4.6, -.6], [-1.22, 3.1, -.42], [-.86, 1.6, -.2], [-.4, .52, -.03], [0, .1, 0], [.4, .52, -.03], [.86, 1.6, -.2], [1.22, 3.1, -.42], [1.5, 4.6, -.6]].map(p => new T.Vector3(p[0], p[1] * .92 + y0, p[2])));
  c.arcLengthDivisions = 800; const n = Math.floor(c.getLength() / (R * 2.3)); const L = [], J = [];
  for (let i = 0; i <= n; i++) { L.push(mat4(...c.getPointAt(i / n).toArray(), 0, 0, 0, R)); if (i < n) { const p = c.getPointAt((i + .5) / n), t = c.getTangentAt((i + .5) / n); J.push(new T.Matrix4().compose(p, new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), t), new T.Vector3(R, R, R))); } }
  G.add(inst(sph(1, 28), m, L), inst(new T.CylinderGeometry(.22, .22, 1, 10), m, J)); return G;
}
function bail(m, y, iced) {
  const G = new T.Group(), s = new T.Shape(); s.moveTo(-.1, -.26); s.quadraticCurveTo(-.2, .1, -.17, .2); s.quadraticCurveTo(0, .34, .17, .2); s.quadraticCurveTo(.2, .1, .1, -.26); s.quadraticCurveTo(0, -.33, -.1, -.26);
  [1, -1].forEach(k => { const b = mesh(extrude(s, .04, .025, 3), m, 0, y, k * .13); b.rotation.x = k * .26; if (k < 0) b.rotation.y = 0; G.add(b); if (k > 0 && iced) { const L = []; for (let j = 0; j < 7; j++) { const yy = -.2 + j * .068, w = j < 1 ? 1 : j > 4 ? 2 : 3 - (j < 2) ; for (let i = 0; i < w; i++) L.push(mat4((i - (w - 1) / 2) * .072, yy, .07, 0, 0, i + j, .032)); } const q = inst(brilliant(), gem(), L); b.add(q); } });
  G.add(mesh(new T.TorusGeometry(.17, .05, 12, 32, Math.PI).scale(1, .8, 2.4).rotateY(Math.PI / 2), m, 0, y + .16, 0)); G.add(mesh(new T.TorusGeometry(.065, .022, 10, 28).rotateY(.5), m, 0, y - .35, 0)); return G;
}
function pendantFrom(data, m, { scale, stone, inset, bead, depth, dx = 0, rows, rowsAt }) {
  const G = new T.Group(), out = data.find(d => !d.hole).p.map(p => p.map(v => v * scale)), holes = data.filter(d => d.hole).map(d => d.p.map(p => p.map(v => v * scale)));
  const s = shapeOf(out); holes.forEach(h => s.holes.push(new T.Path(h.map(p => new T.Vector2(...p))))); G.add(mesh(extrude(s, depth, .022, 3, .02), m, dx, 0, -depth / 2));
  const L = [], free = (x, y) => inside(out, x, y) && !holes.some(h => inside(h, x, y)) ? Math.min(edgeDist(out, x, y), ...holes.map(h => edgeDist(h, x, y))) : -1;
  // greedy packing, widest places first, so rows follow the strokes
  const C = []; for (let y = -scale; y <= scale; y += stone * .33) for (let x = -scale * 1.4; x <= scale * 1.4; x += stone * .33) { const d = free(x, y); if (d > inset) C.push([x, y, d]); }
  C.sort((a, b) => Math.min(b[2], rows || 9) - Math.min(a[2], rows || 9) || b[1] - a[1] || a[0] - b[0]); const put = [], dots = [];
  if (rowsAt) rowsAt.forEach(l => { const v = new T.CatmullRomCurve3(l.map(q => new T.Vector3(q[0] * scale, q[1] * scale, 0))), n = Math.max(1, Math.floor(v.getLength() / (stone * 2.12))); for (let i = 0; i <= n; i++) { const q = v.getPointAt(i / n); put.push([q.x, q.y]); } }); else C.forEach(c => { if (!put.some(q => (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2 < (stone * 2.03) ** 2)) put.push(c); });
  put.forEach(([x, y], i) => { L.push(mat4(x + dx, y, depth / 2 + .02, 0, 0, i, stone)); [0, 1, 2].forEach(k => { const a = i + k * 2.1, X = x + Math.cos(a) * stone * 1.12, Y = y + Math.sin(a) * stone * 1.12; if (free(X, Y) > .012) dots.push(mat4(X + dx, Y, depth / 2 + .024, 0, 0, 0, stone * .24)); }); });
  G.add(inst(brilliant(), gem(), L)); if (dots.length) G.add(inst(sph(1, 8), m, dots));
  if (bead) { const v = [...out, out[0]].map(p => new T.Vector3(p[0], p[1], 0)), c = new T.CurvePath(); for (let i = 0; i < v.length - 1; i++) c.add(new T.LineCurve3(v[i], v[i + 1])); const len = c.getLength(), n = Math.round(len / (bead * 1.75)), B = []; for (let i = 0; i < n; i++) { const p = c.getPointAt(i / n); [depth / 2 + .01, -depth / 2].forEach(z => B.push(mat4(p.x * .975 + dx, p.y * .975, z, 0, 0, 0, bead))); } G.add(inst(sph(1, 14), m, B)); }
  return G;
}
const pendantView = { rot: [-.05, -.42, 0], fit: 1.74, target: [0, .34, 0], swing: true };
export function chai(o) { const G = new T.Group(), m = metal(o.metal), p = pendantFrom(chaiOutline, m, { scale: .92, stone: .1, inset: .125, bead: .066, depth: .13, rowsAt: [[[-.84, .685], [1.12, .67]], [[-.84, .46], [1.12, .445]], [[-1.1, .68], [-1.08, .46]], [[-.32, .24], [-.31, -.3], [-.52, -.8]], [[.6, .24], [.86, -.3], [.8, -.8]]] }); p.position.y = -.42; G.add(p, bail(m, .98), ballChain(m, 1.0)); G.userData.view = pendantView; return G; }
export function flame(o) { const G = new T.Group(), m = metal(o.metal), p = pendantFrom(flameOutline, m, { scale: .95, stone: .042, inset: .034, depth: .1, dx: .16, rows: .055 }); p.position.y = -.4; G.add(p, bail(m, .98, true), ballChain(m, 1.0)); G.userData.view = pendantView; return G; }
export function hamsa(o) {
  const G = new T.Group(), m = metal(o.metal), P = new T.Group(), s = new T.Shape(), d = .12;
  s.moveTo(0, 1); s.bezierCurveTo(.36, 1, .52, .72, .54, .4); s.bezierCurveTo(.56, .14, .62, .02, .82, -.1); s.bezierCurveTo(.72, -.2, .56, -.2, .44, -.12); s.lineTo(.43, -.68); s.bezierCurveTo(.43, -.84, .24, -.86, .215, -.76); s.bezierCurveTo(.2, -1.0, .01, -1.0, 0, -.88); s.bezierCurveTo(-.01, -1.0, -.2, -1.0, -.215, -.76); s.bezierCurveTo(-.24, -.86, -.43, -.84, -.43, -.68); s.lineTo(-.44, -.12); s.bezierCurveTo(-.56, -.2, -.72, -.2, -.82, -.1); s.bezierCurveTo(-.62, .02, -.56, .14, -.54, .4); s.bezierCurveTo(-.52, .72, -.36, 1, 0, 1);
  const eye = new T.Path(); eye.moveTo(-.4, .22); eye.quadraticCurveTo(0, .58, .4, .22); eye.quadraticCurveTo(0, -.14, -.4, .22); s.holes.push(eye);
  P.add(mesh(extrude(s, d, .025, 3, .02), m, 0, 0, -d / 2)); const out = s.getPoints(24).map(v => [v.x, v.y]), ep = eye.getPoints(24).map(v => [v.x, v.y]);
  const L = [], B = [], r = .037, add = (x, y) => { L.push(mat4(x, y, d / 2 + .02, 0, 0, x * 9 + y * 7, r)); B.push(mat4(x + r * .95, y + r * .95, d / 2 + .024, 0, 0, 0, r * .24)); };
  for (let j = 0; j < 26; j++) for (let i = -12; i <= 12; i++) { const y = .95 - j * r * 1.86, x = (i + (j % 2) * .5) * r * 2.12; if (y < -.14) continue; if (inside(out, x, y) && !inside(ep, x, y) && edgeDist(out, x, y) > .05 && edgeDist(ep, x, y) > .062) add(x, y); }
  [-.32, -.107, .107, .32].forEach((cx, k) => { for (let j = 0; j < 9; j++) for (const q of [-1, 1]) { const x = cx + q * .042, y = -.2 - j * r * 2.1; if (inside(out, x, y) && edgeDist(out, x, y) > .045) add(x, y); } if (k) P.add(mesh(roundBox(.014, .56, .03, .006), metal('black', { rough: .5 }), cx - .107, -.46, d / 2 + .012)); });
  P.add(inst(brilliant(), gem(), L), inst(sph(1, 8), m, B)); const rim = new T.CatmullRomCurve3(ep.slice(0, -1).map(p => new T.Vector3(p[0], p[1], d / 2 + .02)), true, 'catmullrom', 0); P.add(mesh(new T.TubeGeometry(rim, 120, .024, 10, true), m));
  P.add(mesh(new T.CylinderGeometry(.165, .165, .1, 40).rotateX(Math.PI / 2), m, 0, .22, 0), mesh(new T.TorusGeometry(.15, .024, 12, 48), m, 0, .22, .06)); const big = mesh(brilliant(), gem(), 0, .22, .07); big.scale.setScalar(.132); P.add(big);
  P.position.y = -.42; P.scale.setScalar(.98); G.add(P, bail(m, .98, true), ballChain(m, 1.0)); G.userData.view = pendantView; return G;
}
