// Parametric watch. Dial faces +z, 12 o'clock is +y, dial opening radius ~0.8
import { T, tex, canvasTex, metal, matte, gem, brilliant, mesh, inst, mat4, frame, shapeOf, extrude, roundBox, rnd } from './kit.js';

const TAU = Math.PI * 2;
const polar = (f, n = 160) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, r = f(a); return [Math.cos(a) * r, Math.sin(a) * r]; });
const OUT = {
  round: R => () => R,
  // octagon with softened corners
  oct: (R, k = 14) => a => { let m = 0; for (let i = 0; i < 8; i++) m += Math.pow(Math.max(0, Math.cos(a - i * Math.PI / 4)), k * 4); return R / Math.pow(m, 1 / (k * 4)); },
  octSharp: R => OUT.oct(R, 40),
  // cushion: wide and soft, like a porthole
  cush: (R, e = 3) => a => R * 1.0 / Math.pow(Math.pow(Math.abs(Math.cos(a)) / 1.04, e) + Math.pow(Math.abs(Math.sin(a)) / .97, e), 1 / e),
};
const scaleF = (f, s) => a => f(a) * s;

function tonneau(w, h, bulge) { // straight-ish sides, curved
  const s = new T.Shape(), n = 24, p = [];
  const W = y => w * (1 - .2 * (y / h) ** 2);
  for (let i = 0; i <= n; i++) { const y = -h + 2 * h * i / n; p.push([W(y), y]); }
  for (let i = 1; i < n; i++) { const x = W(h) * (1 - 2 * i / n); p.push([x, h + bulge * (1 - (x / W(h)) ** 2)]); }
  for (let i = 0; i <= n; i++) { const y = h - 2 * h * i / n; p.push([-W(y), y]); }
  for (let i = 1; i < n; i++) { const x = -W(h) * (1 - 2 * i / n); p.push([x, -h - bulge * (1 - (x / W(h)) ** 2)]); }
  return p;
}

function dialTex(o) {
  const N = 1024, C = N / 2, rr = rnd(5);
  const color = canvasTex(N, N, g => {
    const [c0, c1] = o.dial;
    const gr = g.createRadialGradient(C, C, 40, C, C, C); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, 0, N, N);
    if (o.pattern === 'tap') {
      const s = 26; for (let y = 0; y < N; y += s) for (let x = 0; x < N; x += s) {
        g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(x, y, s, 4); g.fillRect(x, y, 4, s);
        g.fillStyle = 'rgba(255,255,255,.055)'; g.fillRect(x + 5, y + 5, s - 7, 3); g.fillRect(x + 5, y + 5, 3, s - 7);
      }
    }
    if (o.pattern === 'lines') for (let y = 20; y < N; y += 40) { g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, y, N, 4); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, y + 4, N, 3); const q = g.createLinearGradient(0, y, 0, y + 40); q.addColorStop(0, 'rgba(255,255,255,.05)'); q.addColorStop(1, 'rgba(0,0,0,.12)'); g.fillStyle = q; g.fillRect(0, y, N, 40); }
    // track
    g.save(); g.translate(C, C);
    if (o.pattern === 'tap' || o.pattern === 'lines') { g.strokeStyle = c1; g.lineWidth = 46; g.globalAlpha = .9; g.beginPath(); if (!o.dialShape) g.arc(0, 0, C * .955, 0, TAU); g.stroke(); g.globalAlpha = 1; }
    if (!o.noTrack) for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * TAU); g.fillStyle = o.ink; g.globalAlpha = .85; if (o.dots) { g.beginPath(); g.arc(0, -C * .93, i % 5 ? 4 : 6, 0, TAU); g.fill(); } else g.fillRect(-2, -C * .965, i % 5 ? 3 : 5, 26); g.restore(); }
    if (o.word) { g.fillStyle = o.ink; g.font = '600 62px Heebo,Arial,sans-serif'; g.textAlign = 'center'; if ('letterSpacing' in g) g.letterSpacing = '10px'; g.fillText(o.word, 5, -C * .36); g.beginPath(); g.moveTo(-26, -C * .56); g.lineTo(26, -C * .56); g.lineTo(0, -C * .47); g.lineWidth = 7; g.strokeStyle = o.ink; g.closePath(); g.stroke(); }
    g.restore();
  }, { srgb: true });
  const bump = canvasTex(N, N, g => {
    g.fillStyle = '#777'; g.fillRect(0, 0, N, N);
    if (o.pattern === 'tap') { const s = 26; for (let y = 0; y < N; y += s) for (let x = 0; x < N; x += s) { g.fillStyle = '#ddd'; g.fillRect(x + 4, y + 4, s - 5, s - 5); } }
    if (o.pattern === 'lines') for (let y = 20; y < N; y += 40) { const q = g.createLinearGradient(0, y, 0, y + 40); q.addColorStop(0, '#333'); q.addColorStop(.15, '#ccc'); q.addColorStop(1, '#999'); g.fillStyle = q; g.fillRect(0, y, N, 40); }
    if (o.pattern === 'sun') { g.translate(C, C); for (let i = 0; i < 1400; i++) { g.rotate(rr() * TAU); const v = 90 + rr() * 70 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(0, 0, C * 1.4, 1.2); } }
  });
  return { color, bump };
}

function flatUV(g, R, cx = 0, cy = 0) { // planar uv, -R..R -> 0..1
  const p = g.attributes.position, u = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { u[i * 2] = (p.getX(i) - cx) / R / 2 + .5; u[i * 2 + 1] = (p.getY(i) - cy) / R / 2 + .5; }
  g.setAttribute('uv', new T.BufferAttribute(u, 2)); return g;
}

// closed strap loop: arc-length samples of a super-ellipse behind the case
function loop(ay, az, cz, e = 2.5, n = 720) {
  const P = [];
  for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); P.push(new T.Vector3(0, ay * Math.sign(s) * Math.abs(s) ** (2 / e), cz + az * Math.sign(c) * Math.abs(c) ** (2 / e))); }
  const L = [0]; for (let i = 1; i <= n; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  const at = d => { let lo = 0, hi = n; d = Math.max(0, Math.min(L[n], d)); while (hi - lo > 1) { const m = hi + lo >> 1; L[m] > d ? hi = m : lo = m; } const f = (d - L[lo]) / (L[hi] - L[lo] || 1), p = P[lo].clone().lerp(P[hi], f), t = P[hi].clone().sub(P[lo]).normalize(); return { p, t, n: new T.Vector3(0, t.z, -t.y).negate() }; };
  return { len: L[n], at };
}

export function watch(o) {
  const G = new T.Group(), head = new T.Group(); G.add(head);
  const plastic = o.plastic;
  const M = (n, op) => plastic ? matte(plastic) : metal(n, op);
  const caseM = M(o.case, { brush: true }), casePol = M(o.case), bezM = M(o.bezel || o.case, { brush: true }), bezPol = M(o.bezel || o.case);
  const hw = o.lug || .6;

  // ---- case
  let casePts;
  if (o.shape === 'tonneau') casePts = tonneau(1.0, 1.08, .12);
  else {
    casePts = [[-hw, -1.24], [hw, -1.24], [hw + .06, -1.16], [1.02, -.5], [1.07, -.3], [1.07, .3], [1.02, .5], [hw + .06, 1.16], [hw, 1.24], [-hw, 1.24], [-hw - .06, 1.16], [-1.02, .5], [-1.07, .3], [-1.07, -.3], [-1.02, -.5], [-hw - .06, -1.16]];
    if (o.ears) casePts = [[-hw, -1.2], [hw, -1.2], [.95, -.62], [1.0, -.42], [1.13, -.36], [1.13, .36], [1.0, .42], [.95, .62], [hw, 1.2], [-hw, 1.2], [-.95, .62], [-1.0, .42], [-1.13, .36], [-1.13, -.36], [-1.0, -.42], [-.95, -.62]];
  }
  const cg = extrude(shapeOf(casePts), .2, .05, 3); cg.translate(0, 0, -.2);
  // bend the lugs back toward the wrist
  { const p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const y = Math.abs(p.getY(i)); if (y > .7) p.setZ(i, p.getZ(i) - (y - .7) ** 2 * (o.shape === 'tonneau' ? .35 : .62)); } cg.computeVertexNormals(); }
  head.add(mesh(cg, caseM));
  head.add(mesh(new T.CylinderGeometry(.86, .8, .1, 64).rotateX(Math.PI / 2), casePol, 0, 0, -.28));

  // ---- bezel + dial
  const rD = .8, zB = .08; let dialG;
  if (o.shape === 'tonneau') {
    const outer = shapeOf(tonneau(.98, .98, .13)); const inn = tonneau(.74, .78, .1); outer.holes.push(new T.Path(inn.map(p => new T.Vector2(...p))));
    head.add(mesh(extrude(outer, .1, .045, 3), bezPol, 0, 0, zB));
    dialG = flatUV(new T.ShapeGeometry(shapeOf(inn.map(p => [p[0] * 1.01, p[1] * 1.01])), 8), .92);
    { const u = dialG.attributes.uv, p = dialG.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / .74 / 2 * .98 + .5, p.getY(i) / .88 / 2 * .98 + .5); }
    const S = [[.84, .82], [.93, .28], [.93, -.28], [.84, -.82], [-.84, .82], [-.93, .28], [-.93, -.28], [-.84, -.82], [.26, 1.0], [-.26, 1.0], [.26, -1.0], [-.26, -1.0]];
    const star = new T.Shape(); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = .042 + .008 * Math.cos(a * 5); i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(r, 0); }
    head.add(inst(new T.CylinderGeometry(.075, .075, .05, 28).rotateX(Math.PI / 2), bezPol, S.map(([x, y]) => mat4(x, y, zB + .15))));
    head.add(inst(extrude(star, .02, .006, 1), metal('silver'), S.map(([x, y]) => mat4(x, y, zB + .17))));
  } else {
    const f = (OUT[o.shape] || OUT.oct)(o.shape === 'cush' ? 1.0 : o.shape === 'round' ? 1.0 : .965);
    const inner = o.dialShape === 'cush' ? OUT.cush(.78, 2.9) : o.dialShape === 'oct' ? OUT.oct(.76, 9) : OUT.round(rD);
    const ring = (fo, fi, d, b, m, z) => { const s = shapeOf(polar(fo)); s.holes.push(new T.Path(polar(fi).map(p => new T.Vector2(...p)))); head.add(mesh(extrude(s, d, b, 4), m, 0, 0, z)); };
    ring(scaleF(f, 1.0), inner, .09, .012, bezPol, zB - .06);
    ring(f, scaleF(inner, 1.0), .085, .05, bezPol, zB);              // polished chamfer
    ring(scaleF(f, .955), scaleF(inner, 1.05), .012, .006, o.iced ? bezPol : bezM, zB + .13); // brushed top
    dialG = flatUV(new T.ShapeGeometry(shapeOf(polar(scaleF(inner, 1.01)))), .8);
    if (o.photo) { const u = dialG.attributes.uv, p = dialG.attributes.position; for (let i = 0; i < u.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y) || 1, k = .485 / inner(Math.atan2(y, x)) * (o.dialShape === 'cush' ? OUT.cush(1, 2.9)(Math.atan2(y, x)) / 1.0 : 1); u.setXY(i, .5 + x * k * (o.photoS || 1), .5 + y * k * (o.photoS || 1)); } }
    if (o.fluted) { const n = 120, L = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; L.push(mat4(Math.cos(a) * .9, Math.sin(a) * .9, zB + .115, 0, 0, a, 1)); } const g = new T.CylinderGeometry(.021, .021, .17, 4, 1).rotateZ(Math.PI / 2); head.add(inst(g, bezPol, L)); }
    if (o.screws) {
      const L = [], sl = []; for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4, r = .895, x = Math.cos(a) * r, y = Math.sin(a) * r; L.push(mat4(x, y, zB + .15, Math.PI / 2, 0, 0)); sl.push(mat4(x, y, zB + .168, 0, 0, a + 1.2)); }
      head.add(inst(new T.CylinderGeometry(.048, .048, .04, 6), casePol, L)); head.add(inst(new T.BoxGeometry(.082, .013, .008), metal('black', { rough: .6 }), sl));
    }
    if (o.iced) {
      const L = [], B = []; const rows = o.iced === 2 ? [.885, .955] : [.915]; const s0 = o.iced === 2 ? .034 : .047;
      rows.forEach(k => { let peri = 0; const pts = polar(scaleF(OUT.cush(1), k), 720); for (let i = 0; i < 720; i++) { const a = pts[i], b = pts[(i + 1) % 720]; peri += Math.hypot(b[0] - a[0], b[1] - a[1]); } const n = Math.floor(peri / (s0 * 2.12)); let d = 0, t = 0; for (let i = 0; i < 720 && t < n; i++) { const a = pts[i], b = pts[(i + 1) % 720], l = Math.hypot(b[0] - a[0], b[1] - a[1]); while (t < n && t * peri / n < d + l) { L.push(mat4(a[0], a[1], zB + .152, 0, 0, t, s0)); B.push(mat4(a[0] * (1 + s0 * .9), a[1] * (1 + s0 * .9), zB + .15, 0, 0, 0, s0 * .28)); t++; } d += l; } });
      head.add(inst(brilliant(), gem(), L)); head.add(inst(new T.SphereGeometry(1, 8, 6), bezPol, B));
    }
  }
  const zD = zB + .045;
  let dm;
  if (o.photo) { const t = tex(o.photo); dm = new T.MeshStandardMaterial({ map: t, color: 0xc4c4c4, roughness: .75, metalness: .15, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .1, envMapIntensity: .55 }); }
  else { const d = dialTex(o); dm = new T.MeshPhysicalMaterial({ map: d.color, bumpMap: d.bump, bumpScale: o.pattern === 'sun' ? .35 : 2.2, roughness: plastic ? .7 : o.pattern === 'sun' ? .5 : .42, metalness: plastic ? 0 : o.pattern === 'sun' ? .25 : .45, clearcoat: plastic ? 0 : .25, envMapIntensity: o.pattern === 'sun' ? .5 : .9 }); }
  head.add(mesh(dialG, dm, 0, 0, zD));

  const hands = {};
  if (!o.photo) {
    const im = plastic ? matte(plastic, .5) : metal(o.hand || 'silver', { rough: .12 }), lume = new T.MeshStandardMaterial({ color: plastic || 0xf4f6f2, roughness: .5, emissive: plastic ? 0 : 0x8a918c, emissiveIntensity: .3 });
    const L = [], U = [], rI = o.dialShape ? .635 : .64;
    for (let i = 0; i < 12; i++) {
      if (o.chrono && [2.5].includes(i)) continue;
      const a = Math.PI / 2 - i / 12 * TAU, dbl = i === 0 ? [-.036, .036] : [0], short = i === 3 && !plastic, r = short ? .7 : rI;
      dbl.forEach(q => { const x = Math.cos(a) * r - Math.sin(a) * q, y = Math.sin(a) * r + Math.cos(a) * q; L.push(mat4(x, y, zD + .025, 0, 0, a, short ? .5 : 1, 1, 1)); U.push(mat4(x, y, zD + .052, 0, 0, a, short ? .5 : 1, 1, 1)); });
    }
    head.add(inst(roundBox(.18, .042, .05, .01), im, L)); if (!plastic) head.add(inst(new T.BoxGeometry(.145, .014, .006), lume, U));
    if (o.logo) { const w = o.logoW || .36, l = tex(o.logo), h = w * (o.logo === 'l_paz' ? .56 : .86); const m = new T.MeshStandardMaterial({ color: o.logoColor || 0xffffff, alphaMap: null, map: l, transparent: true, metalness: .85, roughness: .25, depthWrite: false }); head.add(mesh(new T.PlaneGeometry(w, h), m, 0, .34, zD + .008)); }
    if (o.date) {
      const day = String(new Date().getDate()), s = o.chrono ? [.45, -.3] : [.53, 0];
      head.add(mesh(roundBox(.15, .125, .02, .008), im, s[0], s[1], zD + .006));
      head.add(mesh(new T.PlaneGeometry(.118, .095), new T.MeshStandardMaterial({ map: canvasTex(128, 100, g => { g.fillStyle = '#f3f3ef'; g.fillRect(0, 0, 128, 100); g.fillStyle = '#111'; g.font = '600 84px Heebo,Arial'; g.textAlign = 'center'; g.fillText(day, 64, 80); }, { srgb: true }), roughness: .6 }), s[0], s[1], zD + .0175));
    }
    if (o.chrono) [[-.34, -.02, ['45', '15', '30']], [.3, .2, ['24', '16', '12']], [.05, -.38, ['60', '20', '40']]].forEach(([x, y, n], k) => {
      const t = canvasTex(256, 256, g => { const q = g.createRadialGradient(128, 128, 5, 128, 128, 128); q.addColorStop(0, o.sub[0]); q.addColorStop(1, o.sub[1]); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.translate(128, 128); g.strokeStyle = 'rgba(0,0,0,.13)'; for (let r = 8; r < 80; r += 4) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } g.fillStyle = o.subInk; for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * TAU); g.fillRect(-1, -120, 2, i % 5 ? 10 : 18); g.restore(); } g.font = '600 30px Heebo,Arial'; g.textAlign = 'center'; g.fillText(n[0], 0, -70); g.fillText(n[1], 72, 12); g.fillText(n[2], -68, 40); }, { srgb: true });
      head.add(mesh(new T.CircleGeometry(.205, 48), new T.MeshStandardMaterial({ map: t, color: 0xb8b8b8, metalness: .3, roughness: .5, envMapIntensity: .6 }), x, y, zD + .012));
      head.add(mesh(new T.TorusGeometry(.207, .008, 8, 64), im, x, y, zD + .012));
      const h = mesh(roundBox(.012, .15, .008, .003).clone().translate(0, .055, 0), im, x, y, zD + .024); h.rotation.z = [2.2, .4, -2][k]; head.add(h);
      if (k === 2) hands.sub = h;
    });
    const hand = (w, l, z, tail, spade) => { const s = new T.Shape(); s.moveTo(-w * .5, -tail); s.lineTo(-w, l * .82); s.lineTo(0, l); s.lineTo(w, l * .82); s.lineTo(w * .5, -tail); s.closePath(); const g = new T.Group(); g.add(mesh(extrude(s, .012, .005, 1), im)); if (!plastic) g.add(mesh(new T.BoxGeometry(w * .95, l * .62, .004), lume, 0, l * .48, .02)); if (spade) g.add(mesh(new T.CylinderGeometry(.062, .062, .022, 28).rotateX(Math.PI / 2), im, 0, l * .62, .01)); g.position.z = z; head.add(g); return g; };
    hands.h = hand(.03, .4, zD + .06, .08, o.spade); hands.m = hand(.026, .62, zD + .082, .1);
    const s = new T.Group(); s.add(mesh(new T.BoxGeometry(.009, .86, .006), o.secColor ? matte(o.secColor) : im, 0, .22, 0)); if (o.spade) s.add(mesh(new T.CylinderGeometry(.024, .024, .008, 20).rotateX(Math.PI / 2), im, 0, -.18, 0)); s.position.z = zD + .108; head.add(s); hands.s = s;
    head.add(mesh(new T.CylinderGeometry(.034, .038, .075, 24).rotateX(Math.PI / 2), im, 0, 0, zD + .085));
  }
  // crystal
  const cr = new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .055, roughness: 0, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: .55, depthWrite: false });
  head.add(mesh(dialG, cr, 0, 0, zB + .15));

  // ---- crown
  const cx = o.shape === 'tonneau' ? 1.05 : o.ears ? 1.13 : 1.07;
  head.add(mesh(new T.CylinderGeometry(.065, .065, .1, 20).rotateZ(Math.PI / 2), casePol, cx + .03, 0, -.08));
  { const n = 28, s = new T.Shape(); for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, r = o.shape === 'oct' && o.screws ? .1 / Math.pow(Array.from({ length: 6 }, (_, k) => Math.max(0, Math.cos(a - k * TAU / 6)) ** 40).reduce((x, y) => x + y), 1 / 40) : i % 2 ? .1 : .09; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const g = extrude(s, .1, .018, 2); g.rotateY(Math.PI / 2); head.add(mesh(g, plastic ? caseM : M(o.crown || o.case), cx + .06, 0, -.08)); }
  if (o.chrono) [.5, -.5].forEach(y => { const g = new T.Group(); g.add(mesh(new T.CylinderGeometry(.05, .05, .14, 20).rotateZ(Math.PI / 2), casePol)); g.add(mesh(new T.CylinderGeometry(.082, .082, .08, 28).rotateZ(Math.PI / 2), casePol, .09, 0, 0)); g.position.set(1.04, y, -.08); g.rotation.z = Math.sign(y) * .28; head.add(g); });

  // ---- strap
  const y0 = o.shape === 'tonneau' ? 1.1 : 1.13;
  const lp = loop(1.5, 1.36, -1.42, 2.4);
  let start = 0; for (let d = 0; d < lp.len / 4 + 1; d += .004) { if (lp.at(d).p.y > y0) { start = d; break; } }
  const span = lp.len - 2 * start;
  const width = u => { const k = Math.abs(u - .5) * 2; return hw * (.8 + .2 * k ** 1.3); };
  const X = new T.Vector3(1, 0, 0);
  if (o.strap === 'links' || !o.strap) {
    const n = o.fine ? 30 : 24, pitch = span / n, A = [], B = [], thick = .15; const cen = M(o.center || o.case), out = caseM;
    for (let i = 0; i < n; i++) {
      const u = (i + .5) / n, { p, t, n: nn } = lp.at(start + (i + .5) * pitch), w = width(u), q = p.clone();
      const F = frame(q, X.clone().negate(), t, nn).multiply(new T.Matrix4().makeScale(-1, 1, 1));
      const FF = new T.Matrix4().makeBasis(X, t, new T.Vector3().crossVectors(X, t)); FF.setPosition(q);
      const add = (arr, x, sx, sy, dy = 0, dz = 0) => arr.push(FF.clone().multiply(mat4(x, dy, dz, 0, 0, 0, sx, sy, 1)));
      if (o.ap) { add(A, 0, w * 2, pitch * .93); if (i < n - 1) { add(B, -w * .43, w * .27, pitch * .52, pitch * .5, .012); add(B, w * .43, w * .27, pitch * .52, pitch * .5, .012); } }
      else { add(A, -w * .68, w * .62, pitch * .94); add(A, w * .68, w * .62, pitch * .94); add(B, 0, w * .7, pitch * .9, pitch * .5 * (i < n - 1 ? 1 : 0), .008); }
    }
    const unit = new T.BoxGeometry(1, 1, 1);
    const link = roundBox(1, 1, thick, .035, 3);
    head.add(inst(link, out, A)); head.add(inst(link, cen, B)); void unit;
    // clasp
    const c = lp.at(lp.len / 2), cl = mesh(roundBox(width(.5) * 2.06, .62, .1, .03), casePol, c.p.x, c.p.y, c.p.z - .1); head.add(cl);
  } else {
    // swept rubber / leather strap
    const N = 160, prof = []; const th = o.strap === 'leather' ? .085 : .1;
    for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, c = Math.cos(a), s = Math.sin(a); prof.push([Math.sign(c) * Math.abs(c) ** .35, Math.sign(s) * Math.abs(s) ** .6]); }
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) { const u = i / N, { p, t } = lp.at(start + u * span), nn = new T.Vector3().crossVectors(X, t), w = width(u) * .97; prof.forEach(([a, b], j) => { const puff = o.strap === 'leather' ? .03 * (1 - a * a) * (b > 0) : 0; const q = p.clone().addScaledVector(X, a * w).addScaledVector(nn, b * th + puff); pos.push(q.x, q.y, q.z); uv.push(b >= 0 ? (a + 1) / 2 : 2 - (a + 1) / 2, u * 6); }); }
    const m = prof.length; for (let i = 0; i < N; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const leather = o.strap === 'leather';
    const bt = canvasTex(512, 512, (c, w, h) => {
      const r = rnd(11); c.fillStyle = '#999'; c.fillRect(0, 0, w, h);
      if (leather) { c.strokeStyle = '#2a2a2a'; c.lineWidth = 9; for (let row = 0; row < 4; row++) { const y = row * 128 + 10; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 64) c.lineTo(x, y + (r() - .5) * 26 * (x % w ? 1 : 0)); c.stroke(); [.3, .52, .72].forEach(k => { c.beginPath(); c.moveTo(w * k + r() * 16, y); c.lineTo(w * k + r() * 26 - 12, y + 128); c.stroke(); }); for (let s = 0; s < 6; s++) { const x = s < 3 ? w * .1 * r() * 2 : w - w * .2 * r(); c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 20, y + 128); c.stroke(); c.lineWidth = 9; } } for (let y = 0; y < h; y += 22) { c.fillStyle = '#eee'; c.fillRect(w * .055, y, 5, 13); c.fillRect(w * .94, y, 5, 13); } }
      else { for (let i = 0; i < 6000; i++) { const v = 130 + r() * 40 | 0; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(r() * w, r() * h, 2, 2); } c.fillStyle = '#333'; if (o.ribbed) for (let y = 0; y < h; y += 64) c.fillRect(w * .16, y, w * .68, 26); else { c.fillRect(w * .3, 0, 8, h); c.fillRect(w * .69, 0, 8, h); } }
    }, { repeat: [1, 1] });
    const sm = new T.MeshPhysicalMaterial({ color: o.strapColor, roughness: leather ? .42 : .62, bumpMap: bt, bumpScale: leather ? 5 : 4, clearcoat: leather ? .35 : .05, clearcoatRoughness: .45, side: T.DoubleSide });
    head.add(mesh(g, sm));
    if (leather && !plastic) [1, -1].forEach(s => head.add(mesh(roundBox(hw * 1.3, .16, .12, .03), caseM, 0, s * 1.2, -.3)));
    const c = lp.at(lp.len / 2); head.add(mesh(roundBox(hw * 1.75, .5, .07, .03), casePol, 0, c.p.y, c.p.z - .12));
  }

  G.userData.tick = () => {
    if (!hands.h) return;
    const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000;
    hands.s.rotation.z = -s / 60 * TAU; hands.m.rotation.z = -(10 + s / 60) / 60 * TAU; hands.h.rotation.z = -(10 + 10 / 60) / 12 * TAU;
    if (hands.sub) hands.sub.rotation.z = -s / 60 * TAU;
  };
  G.userData.view = { rot: [-.12, -.5, 0], fit: 1.92, target: [0, 0, -.62] };
  head.position.z = .62;
  return G;
}

export function duo() {
  const G = new T.Group(), a = watch({ shape: 'oct', plastic: 0x1d1e20, case: 'black', dial: ['#2b2c2f', '#242528'], ink: '#0c0c0d', pattern: 'plain', noTrack: true }), b = watch({ shape: 'oct', plastic: 0xd6d6d2, case: 'white', dial: ['#dededb', '#d2d2ce'], ink: '#bbb', pattern: 'plain', noTrack: true });
  a.position.set(-1.22, .12, -.35); b.position.set(1.22, -.12, .1); a.rotation.y = .16; b.rotation.y = .02; G.add(a, b);
  G.userData.tick = () => { a.userData.tick(); b.userData.tick(); };
  G.userData.view = { rot: [-.12, -.35, 0], fit: 2.75 };
  return G;
}
