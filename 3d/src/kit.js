// Shared materials, textures and small parts
import * as THREE from 'three';

export const T = THREE;
let base = '';
export const setBase = b => { base = b; };
const texCache = new Map();
const loader = new THREE.ImageLoader(); loader.setCrossOrigin('anonymous');
// Textures load as files; where the browser refuses that (page opened from disk, sandboxed preview) local.js carries copies
let local;
const localCopies = () => local || (local = new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + 'local.js'; s.onload = () => ok(window.MN3D_TEX); s.onerror = no; document.head.append(s); }));
let pending = 0; const waiters = [];
const done = () => { if (!--pending) waiters.splice(0).forEach(f => f()); };
export const ready = () => pending ? new Promise(r => { waiters.push(r); setTimeout(r, 6000); }) : Promise.resolve();
export function tex(name) {
  if (!texCache.has(name)) {
    const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; pending++;
    const put = im => { t.image = im; t.needsUpdate = true; done(); };
    const viaCopy = () => localCopies().then(c => loader.load(c[name], put, undefined, done)).catch(done);
    if (location.protocol === 'file:' || window.MN3D_LOCAL) viaCopy(); else loader.load(base + name + '.webp', put, undefined, viaCopy);
    texCache.set(name, t);
  }
  return texCache.get(name);
}

export function rnd(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
export function canvasTex(w, h, draw, { srgb = false, repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 8;
  return t;
}

const memo = {};
const once = (k, f) => memo[k] || (memo[k] = f());

// fine vertical brushing
export const brushed = () => once('brushed', () => canvasTex(512, 512, (g, w, h) => {
  const r = rnd(7); g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const v = 90 + r() * 90 | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`;
    const y = r() * h, l = 80 + r() * 340; const x = r() * w;
    g.fillRect(x, y, .7 + r(), l); g.fillRect(x, y - h, .7 + r(), l);
  }
}, { repeat: [1.1, 1.1] }));
export const twill = () => once('twill', () => canvasTex(128, 128, (g, w, h) => {
  const im = g.createImageData(w, h), r = rnd(3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = 128 + 70 * Math.sin((x + y) * Math.PI / 4) * (.6 + .4 * Math.sin((x - y) * Math.PI / 4)) + (r() - .5) * 60;
    const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}));

export const METAL = {
  silver: 0xd4d6da, gold: 0xf0bf5c, rose: 0xe3a088, black: 0x2b2d31, blue: 0x2f5fa0, white: 0xe9e9e6, gunmetal: 0x54565b,
};
export function metal(name, { brush = false, rough, env = 1 } = {}) {
  const dark = name === 'black' || name === 'gunmetal';
  return once(`m${name}${brush}${rough}${env}`, () => {
    const m = new THREE.MeshStandardMaterial({ color: METAL[name] ?? name, metalness: 1, roughness: rough ?? (brush ? .34 : dark ? .28 : .14), envMapIntensity: env * (name === 'silver' ? .84 : 1) });
    if (brush) { m.bumpMap = brushed(); m.bumpScale = .55; m.roughnessMap = brushed(); m.roughness = (rough ?? .34) * 1.9; }
    return m;
  });
}
export const matte = (color, rough = .62) => once('mt' + color + rough, () => new THREE.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: .12, clearcoatRoughness: .6 }));

// Diamond look: facets split into light and dark by view angle, with fire and sparkle (cheap, one draw call)
export const gem = (color = 0xffffff) => once('gem' + color, () => new THREE.ShaderMaterial({
  uniforms: { tint: { value: new THREE.Color(color) } },
  vertexShader: `varying vec3 vP; varying vec3 vV; varying vec3 vN; varying float vId; varying vec3 vW;
    void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = modelMatrix * instanceMatrix; vId = float(gl_InstanceID);
    #else
      vId = 3.0;
    #endif
      vec4 w = m * vec4(position,1.0); vP = position; vW = w.xyz;
      mat3 r = mat3(normalize(m[0].xyz), normalize(m[1].xyz), normalize(m[2].xyz));
      vV = transpose(r) * normalize(cameraPosition - w.xyz); vN = r * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `uniform vec3 tint; varying vec3 vP; varying vec3 vV; varying vec3 vN; varying float vId; varying vec3 vW;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float tri(float x){ return abs(fract(x) - .5) * 2.; }
    void main(){
      vec3 V = normalize(vV), N = normalize(vN); vec3 E = normalize(cameraPosition - vW);
      vec2 q = vP.xy - V.xy * .42; float r = length(vP.xy), a = atan(q.y, q.x) / 6.28318, rq = length(q);
      float star = tri(a * 8. + rq * .55 + V.x * 1.3), arrow = tri(a * 8. + .5 - V.y * 1.1);
      float cell = floor(a * 16. + V.x * 2.) + floor(rq * 3.2 + V.y * 1.5) * 17.;
      float f = h(vec2(cell, vId)); float tw = .5 + .5 * sin(f * 40. + dot(V, vec3(9., 11., 5.)) * 3.);
      float L = .36 + .5 * smoothstep(.25, .75, star) * smoothstep(.05, .5, rq) + .34 * tw - .3 * smoothstep(.72, .95, arrow) * smoothstep(.75, .3, rq);
      vec3 R = reflect(-E, N); float top = smoothstep(.55, .95, R.y) + smoothstep(.7, .98, R.z) * .4 + smoothstep(.8, .97, -R.x) * .6;
      L += top * .55; L *= .62 + .62 * h(vec2(vId, floor(dot(V, vec3(5., 6., 2.))))); float edge = smoothstep(1.02, .84, r); L *= mix(.34, 1., edge);
      vec3 fire = .5 + .5 * cos(6.283 * (f + tw * .6 + vec3(0., .33, .67)));
      vec3 c = tint * L * mix(vec3(1.), .55 + .9 * fire, .16 + .12 * step(.8, f));
      c += (step(.965, tw * (.55 + .45 * star)) * 1.5 + top * .16) * mix(vec3(1.), tint, .25);
      gl_FragColor = vec4(c * vec3(.94, .97, 1.02), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
}));

// round brilliant, girdle radius 1, sits on z = 0, table toward +z
export const brilliant = () => once('brill', () => {
  const P = [], ring = (n, r, z, o) => Array.from({ length: n }, (_, i) => { const a = (i + o) / n * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r, z]; });
  const A = ring(8, .56, .42, 0), B = ring(8, .8, .24, .5), C = ring(16, 1, 0, 0), tri = (a, b, c) => P.push(...a, ...b, ...c);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    tri([0, 0, .42], A[i], A[j]); tri(A[i], B[i], A[j]);
    tri(B[i], C[i * 2 + 1], C[(i * 2 + 2) % 16]); tri(A[i], C[i * 2], B[i]); tri(B[i], C[i * 2], C[i * 2 + 1]);
    tri(A[j], B[i], C[(i * 2 + 2) % 16]);
    tri(C[i * 2 + 1], C[i * 2], [0, 0, -.75]); tri(C[(i * 2 + 2) % 16], C[i * 2 + 1], [0, 0, -.75]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
});
export const princess = () => once('princ', () => {
  const P = [], tri = (a, b, c) => P.push(...a, ...b, ...c), q = (r, z) => [[r, r, z], [-r, r, z], [-r, -r, z], [r, -r, z]];
  const A = q(.58, .36), B = q(1, 0);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, m = [(B[i][0] + B[j][0]) / 2, (B[i][1] + B[j][1]) / 2, .05];
    tri([0, 0, .36], A[i], A[j]); tri(A[i], B[i], m); tri(A[i], m, A[j]); tri(A[j], m, B[j]); tri(B[j], B[i], [0, 0, -.8]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
});

export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };

// list of matrices -> InstancedMesh
export function inst(geo, mat, list) {
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((x, i) => m.setMatrixAt(i, x));
  m.computeBoundingSphere();
  return m;
}
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
export function mat4(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)).clone(), new THREE.Vector3(sx, sy, sz));
}
// frame from axes
export function frame(pos, X, Y, Z, s = 1) {
  const m = new THREE.Matrix4().makeBasis(X, Y, Z); m.setPosition(pos);
  return m.multiply(new THREE.Matrix4().makeScale(s, s, s));
}

export function shapeOf(pts) { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); return s; }
export function extrude(shape, depth, bevel = .03, seg = 3, size = bevel) {
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: size, bevelOffset: -size, bevelSegments: seg, curveSegments: 48 });
}
export function roundBox(w, h, d, r = .03, seg = 2) {
  return once(`rb${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r}`, () => {
    const s = new THREE.Shape(), x = w / 2, y = h / 2, c = Math.min(r, x * .9, y * .9);
    s.moveTo(-x + c, -y); s.lineTo(x - c, -y); s.quadraticCurveTo(x, -y, x, -y + c); s.lineTo(x, y - c); s.quadraticCurveTo(x, y, x - c, y);
    s.lineTo(-x + c, y); s.quadraticCurveTo(-x, y, -x, y - c); s.lineTo(-x, -y + c); s.quadraticCurveTo(-x, -y, -x + c, -y);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(d - 2 * r, .001), bevelEnabled: true, bevelThickness: r, bevelSize: r * .8, bevelOffset: -r * .8, bevelSegments: seg, curveSegments: 3 });
    g.translate(0, 0, -(d - 2 * r) / 2); return g;
  });
}

export const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
export function edgeDist(p, x, y) {
  let m = 1e9;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const ax = p[j][0], ay = p[j][1], bx = p[i][0] - ax, by = p[i][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by || 1)));
    m = Math.min(m, Math.hypot(x - ax - bx * t, y - ay - by * t));
  }
  return m;
}
