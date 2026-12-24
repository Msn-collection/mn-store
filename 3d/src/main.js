// M&N 3D viewer. Loaded only when a visitor opens a 3D view.
import * as THREE from 'three';

import C from './catalog.js';
import { setBase, ready } from './kit.js';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const script = document.currentScript;
setBase(new URL('.', script ? script.src : location.href).href);

function studio() { // softboxes on black: long clean highlights on metal
  const s = new THREE.Scene(); s.background = new THREE.Color(0x070708);
  const box = (w, h, x, y, z, i, c = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(7, 3, 0, 8, 2, 9); box(2.2, 8, -8, 1.5, 3, 8); box(1.4, 8, 8, 1, 2, 7); box(5, 1.2, 2, 2.5, 9, 3.4); box(3, 5, -3.5, 1, 8.5, 1.1); box(11, 5, 0, 3.2, 9.4, .62); box(11, 4, 0, -2.5, 9.6, .3); box(9, 2, 0, -8, 1, .5, 0xffe9ee); box(1.2, 6, 4, 2, -8, 5); box(1.2, 6, -5, 2, -8, 4, 0xf3b9cf);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, y = -4 + i * .46, r = Math.sqrt(100 - Math.min(90, y * y)); box(.35, .35, Math.cos(a) * r, y, Math.sin(a) * r, 13); }
  return s;
}

export function mount(el, id, ci = 0, opt = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'v3-canvas'; canvas.tabIndex = 0; canvas.setAttribute('role', 'img'); if (opt.label) canvas.setAttribute('aria-label', opt.label); el.append(canvas);
  let R; try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { canvas.remove(); return null; }
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .95;
  const phone = Math.min(innerWidth, innerHeight) < 700; let dpr = Math.min(devicePixelRatio || 1, phone ? 2 : 2); R.setPixelRatio(opt.dpr || dpr);
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 60), pm = new THREE.PMREMGenerator(R), env = pm.fromScene(studio(), .012).texture; S.environment = env;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 5, 6); const back = new THREE.DirectionalLight(0xffc9da, 1.1); back.position.set(4, 3, -6); S.add(key, back);
  const pivot = new THREE.Group(); S.add(pivot); let model, view, zoom = 1, zt = 1, rx = 0, ry = 0, vx = 0, vy = 0, drag = null, touched = false, intro = 0, alive = true, seen = true, paused = false, last = 0, extra = 0;
  const free = g => g.traverse(o => { if (o.isInstancedMesh) o.dispose(); });
  const pose0 = () => { rx = view.flat ?? -view.rot[0]; ry = view.flat ? view.ry || 0 : view.rot[1]; };
  function load(i, c, spin) {
    const L = C[i]; if (!L) return false; const m = (L[c] || L[0])(), my = ++turnNo;
    if (model) { ready().then(() => { if (alive && my === turnNo) swap(m, spin); }); return true; }
    swap(m, spin); return true;
  }
  let turnNo = 0;
  function swap(m, spin) {
    if (model) { pivot.remove(model); free(model); } model = m; view = m.userData.view; pivot.add(m);
    const t = view.target || [0, 0, 0]; m.position.set(-t[0], -t[1], -t[2]); if (view.flat) m.rotation.x = -Math.PI / 2;
    if (spin !== false) { pose0(); zoom = zt = 1; intro = calm() ? 1 : 0; touched = false; } else intro = calm() ? 1 : .55;
    size();
  }
  function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; const f = (view ? view.fit : 2) * (opt.pad || 1.12), v = Math.tan(cam.fov * Math.PI / 360); cam.userData.d = f / v / Math.min(1, cam.aspect); cam.updateProjectionMatrix(); draw(); }
  function draw() { if (!model) return; const e = 1 - (1 - Math.min(1, intro)) ** 4; cam.position.set(0, 0, cam.userData.d / zoom * (1.18 - .18 * e)); cam.lookAt(0, 0, 0);
    // rot[0] tips flat pieces toward the camera
    pivot.rotation.set(rx, 0, 0); spinG.rotation.y = ry - (1 - e) * 1.5 + extra; model.userData.tick && model.userData.tick(); R.render(S, cam); }
  const spinG = new THREE.Group(); pivot.add(spinG); const padd = pivot.add.bind(pivot), prem = pivot.remove.bind(pivot); pivot.add = o => spinG.add(o); pivot.remove = o => spinG.remove(o); void padd; void prem;
  function loop(t) { if (!alive) return; requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!seen || paused || document.hidden) return;
    intro = Math.min(1, intro + dt / 1.5); zoom += (zt - zoom) * Math.min(1, dt * 9);
    if (!drag) { ry += vx * dt; rx += vy * dt; const k = Math.exp(-dt * 3.2); vx *= k; vy *= k; const lim = view && view.flat ? [.08, 1.5] : [-.7, .95]; rx = Math.max(lim[0], Math.min(lim[1], rx)); if (!touched && !calm() && intro >= 1 && opt.auto !== false) ry += dt * (view.swing ? Math.cos(t / 1500) * .35 : .28); }
    draw(); }
  const P = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, t: performance.now() }; touched = true; vx = vy = 0; el.classList.add('v3-used'); if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]) / zt; } });
  canvas.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [a, b] = [...P.values()]; zt = Math.max(.8, Math.min(2.8, Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch)); return; } if (!drag) return; const n = performance.now(), dt = Math.max(8, n - drag.t) / 1000, k = 7.2 / Math.max(320, el.clientWidth), dx = (e.clientX - drag.x) * k, dy = e.pointerType === 'touch' && opt.pageScroll ? 0 : (e.clientY - drag.y) * k; ry += dx; rx += dy; vx = vx * .6 + dx / dt * .4; vy = vy * .6 + dy / dt * .4; drag = { x: e.clientX, y: e.clientY, t: n }; });
  const up = e => { P.delete(e.pointerId); if (!P.size) { if (drag && performance.now() - drag.t > 90) vx = vy = 0; drag = null; } else drag = null; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  if (!opt.pageScroll) canvas.addEventListener('wheel', e => { e.preventDefault(); touched = true; zt = Math.max(.8, Math.min(2.8, zt * Math.exp(-e.deltaY * .0014))); }, { passive: false });
  canvas.addEventListener('dblclick', () => { zt = zt > 1.2 ? 1 : 2; });
  canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-.22, 0], ArrowRight: [.22, 0], ArrowUp: [0, -.16], ArrowDown: [0, .16] }[e.key]; if (k) { ry += k[0]; rx += k[1]; touched = true; } else if (e.key === '+' || e.key === '=') zt = Math.min(2.8, zt * 1.2); else if (e.key === '-') zt = Math.max(.8, zt / 1.2); else return; e.preventDefault(); e.stopPropagation(); });
  canvas.style.touchAction = opt.pageScroll ? 'pan-y' : 'none';
  const ro = new ResizeObserver(size); ro.observe(el); const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(el);
  if (!load(id, ci)) { ro.disconnect(); io.disconnect(); R.dispose(); canvas.remove(); return null; }
  const start = () => { if (!alive) return; last = performance.now(); intro = calm() ? 1 : 0; el.classList.add('v3-ready'); requestAnimationFrame(loop); };
  ready().then(start);
  return { still: () => { intro = 1; draw(); }, set: load, pause: v => { paused = v; }, zoom: d => { zt = Math.max(.8, Math.min(2.8, zt * d)); }, turn: v => { extra = v; }, pose: (x, y, z) => { rx = x; ry = y; zoom = zt = z || 1; intro = 1; touched = true; draw(); }, label: s => canvas.setAttribute('aria-label', s), home: () => { pose0(); zoom = 1; zt = 1; vx = vy = 0; }, dispose() { alive = false; ro.disconnect(); io.disconnect(); free(model); env.dispose(); pm.dispose(); R.dispose(); R.forceContextLoss(); canvas.remove(); } };
}
export const has = id => !!C[id];
export const ids = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.length]));
