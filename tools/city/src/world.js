import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export const PAL = { yellow: '#F4E409', cyan: '#2BE4E8', red: '#FF3355', amber: '#FFA12B', ink: '#06090C', paper: '#EAF2F1' };
const FOG = 0x0a171c;
const HALF = 6.6;                       // from the middle of the street to the building line

/* ---------- the street: a line you can only walk along, so nobody gets lost ---------- */
const curve = new THREE.CatmullRomCurve3([[0, 14], [0, -40], [5, -82], [4, -122], [-7, -166], [-6, -206], [3, -248], [2, -292], [0, -334], [0, -372]].map(p => new THREE.Vector3(p[0], 0, p[1])));
curve.arcLengthDivisions = 800;
const LEN = curve.getLength();
const _p = new THREE.Vector3(), _t = new THREE.Vector3();
export const END = 330;
function at(s, side = 0, y = 0) {        // s metres along, side metres to the right
  const u = THREE.MathUtils.clamp((s + 14) / LEN, 0, 1);
  curve.getPointAt(u, _p); curve.getTangentAt(u, _t);
  const n = new THREE.Vector3(-_t.z, 0, _t.x);
  return { p: new THREE.Vector3(_p.x + n.x * side, y, _p.z + n.z * side), yaw: Math.atan2(-_t.x, -_t.z) };
}
const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(9907);

/* ---------- canvas signs, drawn in the page's own fonts, in both languages ---------- */
function neon(cv, text, { color = PAL.yellow, size = 120, sub = '', plate = false, ar = false, pad = 46, box = false } = {}) {
  const c = cv.getContext('2d'); const f = z => (ar ? `700 ${z}px "Changa","Chakra Petch",sans-serif` : `700 ${z}px "Chakra Petch","Changa",sans-serif`);
  c.font = f(size); const lines = String(text).split('\n'); const w = Math.max(...lines.map(l => c.measureText(l).width));
  const subs = sub ? size * .34 : 0; c.font = f(subs || 10); const sw = sub ? c.measureText(sub).width : 0;
  cv.width = Math.ceil(Math.max(w, sw) + pad * 2); cv.height = Math.ceil(lines.length * size * 1.12 + (sub ? subs * 1.7 : 0) + pad * 1.7);
  if (plate) { c.fillStyle = 'rgba(4,8,10,1)'; c.beginPath(); const k = 26; c.moveTo(0, 0); c.lineTo(cv.width - k, 0); c.lineTo(cv.width, k); c.lineTo(cv.width, cv.height); c.lineTo(k, cv.height); c.lineTo(0, cv.height - k); c.fill(); if (box) { c.strokeStyle = color; c.lineWidth = 5; c.stroke(); } }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = ar ? 'rtl' : 'ltr';
  lines.forEach((l, i) => {
    const y = pad * .85 + size * 1.12 * (i + .5); c.font = f(size);
    c.shadowColor = color; c.shadowBlur = size * .3; c.fillStyle = color; c.fillText(l, cv.width / 2, y); c.shadowBlur = size * .1; c.fillText(l, cv.width / 2, y);
    c.shadowBlur = 0; c.globalAlpha = .55; c.fillStyle = '#fff'; c.fillText(l, cv.width / 2, y); c.globalAlpha = 1;
  });
  if (sub) { c.font = f(subs); c.fillStyle = PAL.paper; c.shadowColor = color; c.shadowBlur = 10; c.fillText(sub, cv.width / 2, cv.height - pad * .8 - subs * .45); c.shadowBlur = 0; }
}
function wrap(text, n) { const w = String(text).split(' '); const o = ['']; w.forEach(x => { if ((o[o.length - 1] + ' ' + x).trim().length > n && o[o.length - 1]) o.push(x); else o[o.length - 1] = (o[o.length - 1] + ' ' + x).trim(); }); return o; }

export function createWorld(canvas, opts) {
  const { items, base, low, reduce, onHover, onTick } = opts;
  let lang = opts.lang, tier = low ? 0 : 1;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.3 : 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(FOG); scene.fog = new THREE.FogExp2(FOG, .0165);
  const cam = new THREE.PerspectiveCamera(68, 1, .1, 400);
  const mgr = new THREE.LoadingManager(); mgr.onProgress = (u, a, b) => opts.onProgress && opts.onProgress(a, b);
  const TL = new THREE.TextureLoader(mgr), TLq = new THREE.TextureLoader();
  const tex = (f, rep) => { const t = TL.load(base + 'city/' + f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = low ? 2 : 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const basic = o => new THREE.MeshBasicMaterial(o);
  const plane = (w, h) => new THREE.PlaneGeometry(w, h);
  const T = { a: tex('f_house.webp', 1), b: tex('f_tower.webp', 1), c: tex('f_souk.webp', 1), shops: ['shops', 'shops2', 'shops3'].map(f => tex(f + '.webp', 1)), sky: tex('sky.webp'), ground: tex('ground.webp', 1), me: tex('me-full.webp'), stall: tex('stall.webp'), walkers: tex('walkers.webp'), abra: tex('abra.webp') };

  /* ---------- buildings ---------- */
  const hot = [], ticks = [], signs = [], lazy = [], screens = [];
  const kinds = ['a', 'c', 'a', 'b', 'c', 'a', 'c', 'b'];
  const zone = (s, side) => { if (s > 330) return true; return false; };
  const buildMat = {}; ['a', 'b', 'c'].forEach(k => { buildMat[k] = [.95, .42].map(v => basic({ map: T[k], color: new THREE.Color(v, v, v) })); });
  const shopMats = T.shops.map(m => basic({ map: m, color: new THREE.Color(.95, .95, .95) })); const acMat = basic({ map: T.b, color: new THREE.Color(.3, .34, .36) }); const roofMat = basic({ color: 0x05090b });
  let bi = 0;
  for (const side of [-1, 1]) {
    let s = -16 + (side > 0 ? 3 : 0);
    while (s < 346) {
      const w = 10 + rnd() * 3.5, h = 22 + rnd() * 34, dpt = 9, k = kinds[(bi++) % kinds.length], back = rnd() * 1.1, q = at(s + w / 2, side * (HALF + back + dpt / 2));
      const g = new THREE.BoxGeometry(w, h, dpt); const uv = g.attributes.uv, off = Math.floor(rnd() * 3) * .13, H = w * 1.5;
      for (let i = 0; i < uv.count; i++) { const face = Math.floor(i / 4), wide = face < 2 ? dpt / w : 1; uv.setXY(i, uv.getX(i) * wide, uv.getY(i) * (h / H) + off); }
      const [front, dim] = buildMat[k]; const m = new THREE.Mesh(g, [dim, dim, roofMat, roofMat, front, front]);
      m.position.copy(q.p); m.position.y = h / 2; m.rotation.y = q.yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2); scene.add(m);
      /* shops at eye level, one image cut in three */
      const si = (bi * 2 + (side > 0 ? 1 : 0)) % 3, sh = 5, sg = plane(w, sh), su = sg.attributes.uv, o = Math.floor(rnd() * 3) / 3; for (let i = 0; i < su.count; i++) su.setXY(i, o + su.getX(i) * (w / 9.6), [.165, .19, .125][si] + su.getY(i) * .78);
      const q2 = at(s + w / 2, side * (HALF + back - .06), sh / 2); const sm = new THREE.Mesh(sg, shopMats[si]); sm.position.copy(q2.p); sm.rotation.y = q2.yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2); scene.add(sm);
      /* awning and a ledge give the flat front a silhouette */
      const aw = new THREE.Mesh(new THREE.BoxGeometry(w * .92, .12, 1.5), basic({ color: [0x1a1210, 0x0d2024, 0x221a08][bi % 3] })); const q3 = at(s + w / 2, side * (HALF + back - .7), 5.0); aw.position.copy(q3.p); aw.rotation.set(0, q3.yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2), 0); aw.rotateX(.22); scene.add(aw);
      const tube = new THREE.Mesh(new THREE.BoxGeometry(w * .8, .05, .05), basic({ color: [PAL.amber, PAL.cyan, PAL.yellow, PAL.red][bi % 4], fog: true })); const q4 = at(s + w / 2, side * (HALF + back - 1.42), 4.8); tube.position.copy(q4.p); tube.rotation.y = q4.yaw + Math.PI / 2; scene.add(tube);
      /* blocks and pipes on the wall */
      for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.8 + rnd() * .5, .55 + rnd() * .3, .5), acMat); const z = at(s + 1 + rnd() * (w - 2), side * (HALF + back - .2), 6 + rnd() * 13); b.position.copy(z.p); b.rotation.y = z.yaw + Math.PI / 2; scene.add(b); }
      s += w + (rnd() > .72 ? 1.6 : .15);
    }
  }
  /* cables across the street */
  { const pts = []; for (let i = 0; i < 70; i++) { const s = -8 + i * 5 + rnd() * 3, a = at(s, -HALF, 8 + rnd() * 9).p, b = at(s + rnd() * 5 - 2, HALF, 8 + rnd() * 9).p, sag = 1 + rnd() * 2; let prev = null; for (let j = 0; j <= 10; j++) { const t = j / 10, v = a.clone().lerp(b, t); v.y -= Math.sin(Math.PI * t) * sag; if (prev) pts.push(prev, v); prev = v; } } scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x030607 }))); }

  /* ---------- skyline ---------- */
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(170, 170, 98, 40, 1, true, Math.PI * .72, Math.PI * .56), new THREE.MeshBasicMaterial({ map: T.sky, color: new THREE.Color(1.7, 1.7, 1.7), side: THREE.BackSide, fog: false, transparent: true, depthWrite: false })); T.sky.wrapS = THREE.RepeatWrapping; T.sky.repeat.x = -1; sky.position.y = 29; sky.renderOrder = -2; scene.add(sky);

  /* ---------- wet ground ---------- */
  const rs = low ? 384 : 1024;
  const ground = new Reflector(plane(60, 420), { textureWidth: rs, textureHeight: rs, clipBias: .003, multisample: 0, shader: {
    name: 'Wet', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, tG: { value: null }, time: { value: 0 }, fogC: { value: new THREE.Color(FOG) } },
    vertexShader: `uniform mat4 textureMatrix; varying vec4 vR; varying vec3 vW; varying float vD; void main(){ vR=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D tDiffuse,tG; uniform float time; uniform vec3 fogC; varying vec4 vR; varying vec3 vW; varying float vD;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float ring(vec2 p){ vec2 c=floor(p); vec2 f=fract(p)-.5; float t=fract(time*.9+h(c)); float r=length(f+(vec2(h(c+3.),h(c+7.))-.5)*.5); return sin(clamp((r-t*.42)*46.,-3.14,3.14))*(1.-t)*step(r,.46); }
      void main(){ vec3 g=texture2D(tG,vW.xz*.14).rgb; float l=dot(g,vec3(.333)); float pud=smoothstep(.42,.62,n(vW.xz*.32)+(.3-l)*.6);
        vec2 dis=(g.rg-l)*.10+vec2(n(vW.xz*3.)-.5,n(vW.zx*3.)-.5)*mix(.035,.006,pud)+ring(vW.xz*1.7)*.004*pud; vec4 q=vR; q.xy+=dis*q.w; float sp=mix(.045,.008,pud);
        vec3 r=vec3(0.); float tw=0.; for(int i=0;i<7;i++){ float k=float(i)/6.; float w=1.-k*.75; vec4 z=q; z.y-=k*sp*q.w; z.x+=(h(vW.xz*31.+k)-.5)*sp*.35*q.w; r+=texture2DProj(tDiffuse,z).rgb*w; tw+=w; } r/=tw;
        vec3 c=g*vec3(.20,.25,.28)*.55+r*mix(.34,.92,pud); float f=1.-exp(-vD*vD*.0165*.0165); gl_FragColor=vec4(mix(c,fogC,f),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` } });
  ground.material.uniforms.tG.value = T.ground; ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -165); scene.add(ground);

  /* ---------- sign helpers ---------- */
  function sign(text, o) { // text: {en,ar}
    const cv = document.createElement('canvas'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: o.two ? THREE.DoubleSide : THREE.FrontSide, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: o.fog !== false });
    const m = new THREE.Mesh(plane(1, 1), mat); const S = { m, draw() { const v = typeof text === 'function' ? text(lang) : text; const tx = v[lang] || v.en; const sb = o.sub ? (o.sub[lang] || o.sub.en) : ''; neon(cv, tx, { ...o, sub: sb, ar: lang === 'ar' }); t.dispose(); t.needsUpdate = true; const r = cv.width / cv.height; if (o.w) m.scale.set(o.w, o.w / r, 1); else m.scale.set(o.h * r, o.h, 1); if (o.maxW && m.scale.x > o.maxW) m.scale.multiplyScalar(o.maxW / m.scale.x); } };
    S.draw(); signs.push(S); scene.add(m); return m;
  }
  function place(m, s, side, y, turn = 0) { const q = at(s, side, y); m.position.copy(q.p); m.rotation.y = q.yaw + turn; return m; }
  const edge = (w, h, color, th = .06) => { const g = new THREE.Group(), mt = basic({ color }); [[w + th, th, 0, h / 2], [w + th, th, 0, -h / 2], [th, h, -w / 2, 0], [th, h, w / 2, 0]].forEach(([a, b, x, y]) => { const e = new THREE.Mesh(new THREE.BoxGeometry(a, b, th), mt); e.position.set(x, y, 0); g.add(e); }); return g; };
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.35, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const glow = (color, w, h, o = .35) => new THREE.Mesh(plane(w, h), new THREE.MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }));

  /* a screen on the wall: poster first, the real film when you are close */
  function screen(it, s, side, y, w, h, color, turn) {
    const g = new THREE.Group(); place(g, s, side, y, turn);
    const mat = basic({ color: 0x0b1518 }); const p = new THREE.Mesh(plane(w, h), mat); p.position.z = .07; g.add(p);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(w + .3, h + .3, .12), basic({ color: 0x05090b })); g.add(bk); const e = edge(w + .22, h + .22, color); e.position.z = .06; g.add(e);
    const gl = glow(color, w * 1.7, h * 1.7, .16); gl.position.z = -.12; g.add(gl);
    p.userData = { it, w, h }; hot.push(p); scene.add(g);
    const S = { s, g, p, mat, it, poster: null, video: null }; screens.push(S);
    lazy.push({ s, go() { TLq.load(base + it.poster, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; S.poster = t; if (!S.video) { mat.map = t; mat.color.set(0xffffff); mat.needsUpdate = true; } fit(t, w, h, it.ar || 16 / 9); }); } });
    return S;
  }
  function fit(t, w, h, src) { const r = w / h; const a = t.image && t.image.videoWidth ? t.image.videoWidth / t.image.videoHeight : (t.image ? t.image.width / t.image.height : src); if (a > r) { t.repeat.set(r / a, 1); t.offset.set((1 - r / a) / 2, 0); } else { t.repeat.set(1, a / r); t.offset.set(0, (1 - a / r) / 2); } }
  const face = side => side > 0 ? -Math.PI / 2 + .62 : Math.PI / 2 - .62;   // turned toward the walker

  /* arches with the district's name */
  function arch(s, name, sub, color) {
    const g = new THREE.Group(); place(g, s, 0, 0, 0); const mt = basic({ color: 0x071013 }), li = basic({ color });
    [[-5.4], [5.4]].forEach(([x]) => { const a = new THREE.Mesh(new THREE.BoxGeometry(.42, 6.6, .42), mt); a.position.set(x, 3.3, 0); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(.07, 5.6, .07), li); b.position.set(x * .955, 3.2, .24); g.add(b); });
    const top = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.5, .4), mt); top.position.set(0, 7, 0); g.add(top); const ln = new THREE.Mesh(new THREE.BoxGeometry(11.4, .06, .06), li); ln.position.set(0, 6.2, .24); g.add(ln); scene.add(g);
    const m = sign(name, { h: 1.7, color, size: 130, sub, maxW: 10.6 }); place(m, s - .3, 0, 7.05, 0); return g;
  }

  /* ---------- districts ---------- */
  const D = items.dist;
  // 1 arrival: the visitor's own sentence hangs over the street
  const sentence = sign(l => { const t = wrap(opts.sentence()[l], l === 'ar' ? 26 : 24).slice(0, 4).join('\n'); return { en: t, ar: t }; }, { w: 9.6, color: PAL.cyan, size: 92, add: true, pad: 60 }); place(sentence, 30, 0, 6.6, 0);
  const halo = glow(PAL.cyan, 20, 10, .13); place(halo, 30.4, 0, 6.6, 0); scene.add(halo);
  { const lat = document.createElement('canvas'); lat.width = lat.height = 512; const c = lat.getContext('2d'); c.strokeStyle = PAL.cyan; c.lineWidth = 2.4; for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 4; gy++) { const cx = gx * 128 + 64, cy = gy * 128 + 64; [0, Math.PI / 4].forEach(a => { c.beginPath(); for (let i = 0; i < 5; i++) { const t = a + i * Math.PI / 2 + Math.PI / 4; c[i ? 'lineTo' : 'moveTo'](cx + Math.cos(t) * 62, cy + Math.sin(t) * 62); } c.stroke(); }); c.beginPath(); c.arc(cx, cy, 24, 0, 7); c.stroke(); } const t = new THREE.CanvasTexture(lat); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    [[52, 9.5], [122, 13], [198, 11], [284, 12]].forEach(([s, y], i) => { const tt = t.clone(); tt.repeat.set(3, .75); tt.needsUpdate = true; const m = new THREE.Mesh(plane(13, 3.4), new THREE.MeshBasicMaterial({ map: tt, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); place(m, s, 0, y, 0); scene.add(m); ticks.push(t => { tt.offset.x = t * .012 * (i % 2 ? 1 : -1); m.material.opacity = .22 + Math.sin(t * 1.3 + i) * .07; }); }); }
  // 2 the fixer
  const me = new THREE.Mesh(plane(1, 1), new THREE.MeshBasicMaterial({ map: T.me, color: new THREE.Color(1.45, 1.4, 1.35), transparent: true, alphaTest: .08 })); me.scale.set(1.93 * (1664 / 2496) * 1.02, 1.93 * 1.02, 1); place(me, 43.9, -1.15, .985, .2); me.userData = { it: items.fixer, w: .9, h: 1.95 }; scene.add(me); hot.push(me);
  const mg = glow(PAL.amber, 3, 4, .22); place(mg, 44.3, -1.15, 1.3, .2); scene.add(mg);
  const ms = sign(D[1].name, { h: .62, color: PAL.yellow, size: 110, sub: D[1].sub, plate: true, box: true, maxW: 3.2 }); place(ms, 44.6, -1.5, 2.72, .16);
  // 3 cinema row
  arch(57, D[2].name, D[2].sub, PAL.yellow);
  items.films.forEach((f, i) => { const side = i % 2 ? 1 : -1, v = f.ratio < 1; screen(f, 63.5 + i * 4.5, side * (v ? 4.9 : 4.7), v ? 5.1 : 4.6 + (i % 3) * .35, v ? 2.7 : 5.1, v ? 4.8 : 2.87, [PAL.yellow, PAL.cyan, PAL.amber][i % 3], face(side)); });
  // 4 drama block: a whole tower front per series
  arch(127, D[3].name, D[3].sub, PAL.red);
  items.series.forEach((f, i) => { const side = i % 2 ? 1 : -1, s = 135 + i * 6.6; const S = screen(f, s, side * 4.75, 6.4, 5, 8.88, f.color || PAL.red, face(side)); const n = sign({ en: f.title.en.toUpperCase(), ar: f.title.ar }, { h: .95, color: f.color || PAL.red, size: 110, plate: true, box: true, maxW: 5 }); const q = S.g; n.position.copy(q.position); n.position.y = 1.35; n.rotation.y = q.rotation.y; n.translateZ(.12); });
  // 5 reel alley
  arch(187, D[4].name, D[4].sub, PAL.cyan);
  items.reels.forEach((f, i) => { const side = i < 6 ? -1 : 1, k = i % 6, col = Math.floor(k / 2), row = k % 2; screen(f, 192.6 + col * 2.35, side * 4.6, 1.75 + row * 2.75, 1.42, 2.5, [PAL.cyan, PAL.red][i % 2], face(side)); });
  // 6 poster wall
  arch(205, D[5].name, D[5].sub, PAL.amber);
  { const A = items.stills; let sL = 209.5, sR = 209.5, up = [0, 0]; A.forEach((f, i) => { const j = i % 2, side = j ? 1 : -1, r = f.ratio, h = r > 1.2 ? 1.75 : 2.15, w = h * r, row = up[j] % 2; const s = (j ? sR : sL) + w * .32; screen(f, s, side * (5.5 - row * .1), 1.55 + row * 2.45, w, h, 0x18262a, side > 0 ? -Math.PI / 2 + .34 : Math.PI / 2 - .34); if (row) { if (j) sR += Math.max(w, 2.4) * .98; else sL += Math.max(w, 2.4) * .98; } up[j]++; }); }
  // 7 workshop
  arch(243, D[6].name, D[6].sub, PAL.red);
  items.services.forEach((f, i) => { const side = i % 2 ? 1 : -1, s = 250 + Math.floor(i / 2) * 4.4 + (i % 2) * .9; const m = sign({ en: `${i + 1}\n` + wrap(f.title.en, 15).join('\n'), ar: `${i + 1}\n` + wrap(f.title.ar, 15).join('\n') }, { h: 2.1, color: [PAL.yellow, PAL.cyan, PAL.red][i % 3], size: 84, plate: true, box: true, maxW: 3.1 }); place(m, s, side * 3.9, 2.1, side > 0 ? -.75 : .75); m.userData = { it: f, w: 1, h: 1, unit: true }; hot.push(m); ticks.push(t => { m.position.y = 2.1 + Math.sin(t * .9 + i) * .05; }); });
  // 8 the line: walk through all six stations
  arch(263, D[7].name, D[7].sub, PAL.yellow);
  items.steps.forEach((f, i) => { const s = 268 + i * 4.4, c = [PAL.yellow, PAL.amber, PAL.red, PAL.cyan, PAL.cyan, PAL.yellow][i]; const e = edge(6.8, 4.5, c, .08); place(e, s, 0, 2.3, 0); scene.add(e); const m = sign({ en: `0${i + 1}  ${f.title.en}`, ar: `${i + 1}  ${f.title.ar}` }, { h: .62, color: c, size: 100, plate: true, maxW: 5.6 }); place(m, s - .1, 0, 4.15, 0); m.userData = { it: f, w: 1, h: 1, unit: true }; hot.push(m); const b = new THREE.Mesh(plane(6.7, 4.4), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); place(b, s, 0, 2.3, 0); scene.add(b); });
  // 9 contracts
  arch(297, D[8].name, D[8].sub, PAL.red);
  items.packs.forEach((f, i) => { const side = i % 2 ? 1 : -1, s = 304 + Math.floor(i / 2) * 6 + (i % 2) * 1.2; const m = sign({ en: wrap(f.title.en, 12).join('\n').toUpperCase(), ar: wrap(f.title.ar, 12).join('\n') }, { h: 2, color: i === 1 ? PAL.yellow : PAL.cyan, size: 110, plate: true, box: true, maxW: 3.4, sub: f.client }); place(m, s, side * 3.7, 2.15, side > 0 ? -.7 : .7); m.userData = { it: f, w: 1, h: 1, unit: true }; hot.push(m); });
  // 10 last call: the karak stall closes the street
  const st = new THREE.Mesh(plane(15.4, 8.66), new THREE.MeshBasicMaterial({ map: T.stall, transparent: true, fog: false })); place(st, 341, .4, 4.0, 0); st.userData = { it: items.contact, w: 5, h: 5 }; scene.add(st); hot.push(st);
  arch(320, D[9].name, D[9].sub, PAL.amber);

  /* names of places nobody needs, so the street feels lived in */
  const junk = [['كرك ٢٤ ساعة', 'KARAK 24H'], ['تصليح أحلام', 'DREAM REPAIR'], ['عود رقمي', 'DIGITAL OUD'], ['برجيل للتبريد', 'BARJEEL COOLING'], ['ذاكرة مستعملة', 'USED MEMORY'], ['خياط الضوء', 'LIGHT TAILOR'], ['موقف عبرات', 'ABRA STOP 9'], ['تمر معدّل', 'MODDED DATES'], ['نظارات', 'OPTICS'], ['لا نبيع النوم', 'NO SLEEP SOLD']];
  for (let i = 0; i < 34; i++) { const s = 4 + i * 9.6 + rnd() * 3, side = i % 2 ? 1 : -1, j = junk[i % junk.length], arab = i % 3 !== 1, c = [PAL.red, PAL.amber, PAL.cyan, PAL.yellow][i % 4]; const cv = document.createElement('canvas'); neon(cv, arab ? j[0] : j[1], { color: c, size: 90, plate: true, box: true, ar: arab }); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const h = .8 + rnd() * .5; const m = new THREE.Mesh(plane(h * cv.width / cv.height, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide })); m.scale.setScalar(Math.min(1, 3.4 / (h * cv.width / cv.height))); place(m, s, side * (HALF - 1.5), 9.4 + rnd() * 4.6, 0); scene.add(m); if (i % 5 === 0) ticks.push(tm => { m.material.opacity = (Math.sin(tm * 31) > .92 || Math.sin(tm * 7.3) > .985) ? .25 : 1; }); }

  /* light pools on the shop line */
  for (let i = 0; i < 46; i++) { const c = [PAL.amber, PAL.cyan, PAL.yellow, PAL.red][i % 4]; const g = glow(c, 7, 5, .13); place(g, -4 + i * 7.6, (i % 2 ? 1 : -1) * (HALF - .4), 2.4 + rnd() * 3, i % 2 ? -Math.PI / 2 + .5 : Math.PI / 2 - .5); scene.add(g); }

  /* people, boats, steam, rain */
  const people = []; for (let i = 0; i < (low ? 7 : 15); i++) { const k = i % 3, g = plane(1, 1), u = g.attributes.uv; for (let j = 0; j < u.count; j++) u.setX(j, (k + u.getX(j)) / 3); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: T.walkers, transparent: true, alphaTest: .1 })); m.scale.set(1.24, 1.86, 1); scene.add(m); people.push({ m, s: 14 + i * 21 + rnd() * 9, side: (i % 2 ? 1 : -1) * (2.7 + rnd() * 1.1), v: .45 + rnd() * .35, ph: rnd() * 9 }); }
  const boats = [0, 1, 2].map(i => { const m = new THREE.Mesh(plane(9, 6), new THREE.MeshBasicMaterial({ map: T.abra, transparent: true, side: THREE.DoubleSide })); scene.add(m); return { m, i }; });
  const steam = []; for (let i = 0; i < (low ? 8 : 18); i++) { const m = new THREE.Mesh(plane(3, 4.5), new THREE.MeshBasicMaterial({ map: glowTex, color: 0x8fb4b8, transparent: true, opacity: .08, depthWrite: false })); const q = at(10 + i * 18 + rnd() * 8, (rnd() - .5) * 9, 1); m.position.copy(q.p); scene.add(m); steam.push({ m, ph: rnd() * 6, y: 1 }); }
  const RN = low ? 900 : 2600, rp = new Float32Array(RN * 6), rk = new Float32Array(RN * 2); for (let i = 0; i < RN; i++) { const x = rnd() * 26, y = rnd() * 18, z = rnd() * 34; rp.set([x, y, z, x, y, z], i * 6); rk.set([0, 1], i * 2); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setAttribute('k', new THREE.BufferAttribute(rk, 1));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, c: { value: new THREE.Vector3() } }, vertexShader: `attribute float k; uniform float t; uniform vec3 c; varying float a; void main(){ vec3 p=position; p.y-=t*15.; p.x-=t*1.2; p=mod(p-c+vec3(13.,2.,17.),vec3(26.,18.,34.))-vec3(13.,2.,17.)+c; p.y+=k*.42; p.x+=k*.034; a=mix(.0,.34,k); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: `varying float a; void main(){ gl_FragColor=vec4(.62,.86,.9,a*.62); }` })); rain.frustumCulled = false; scene.add(rain);

  /* only the stretch of street you can actually see gets drawn: the fog hides the rest */
  const roam = new Set([ground, sky, rain, st, ...people.map(p => p.m), ...boats.map(b => b.m)]); const marks = Array.from({ length: 121 }, (_, i) => { const s = -15 + i * 3; return { s, p: at(s).p }; });
  const stat = scene.children.filter(o => !roam.has(o) && !o.isLineSegments).map(o => { let b = 1e9, bs = 0; marks.forEach(m => { const d = (m.p.x - o.position.x) ** 2 + (m.p.z - o.position.z) ** 2; if (d < b) { b = d; bs = m.s; } }); return { o, s: bs }; }); let seenAt = 1e9; const FAR = low ? 95 : 150;
  function cull() { if (Math.abs(S.s - seenAt) < 2) return; seenAt = S.s; stat.forEach(x => { const d = x.s - S.s; x.o.visible = d > -18 && d < FAR; }); }

  /* ---------- post ---------- */
  let comp = null, bloom, fin; const G = { glitch: 0 };
  function post() { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), .46, .62, .62); comp.addPass(bloom); comp.addPass(new OutputPass());
    fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, g: { value: 0 } }, vertexShader: `varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `uniform sampler2D tDiffuse; uniform float t,g; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} void main(){ vec2 u=v; float b=floor(u.y*18.+floor(t*24.)*7.); u.x+=(h(vec2(b,floor(t*24.)))-.5)*.16*g*step(.45,h(vec2(b,3.))); vec2 d=(u-.5); float r=dot(d,d); vec2 o=d*(.0012+.0052*r)+vec2(.02*g,0.); vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b); c*=1.-r*.72; c+=(h(v*900.+t)-.5)*.035; gl_FragColor=vec4(c,1.); }` }); comp.addPass(fin); size(); }
  function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 78 : 66; cam.updateProjectionMatrix(); if (comp) { comp.setPixelRatio(renderer.getPixelRatio()); comp.setSize(w, h); } }
  addEventListener('resize', size); size(); if (!low) post();

  /* ---------- walking ---------- */
  const S = { s: opts.start || 0, v: 0, to: null, yaw: 0, pitch: 0, ty: 0, tp: 0, walk: 0, step: 0, run: false, paused: false };
  const looks = [[44, .2, 5]];                                      // where, how far to turn, how wide
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(9, 9); let hover = null;
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  function box(m) { const u = m.userData, w = u.unit ? .5 : (m.geometry.parameters.width / 2 * (m === me ? .42 : 1)), h = m.geometry.parameters.height / 2; let a = 1e9, b = 1e9, c = -1e9, d = -1e9, bad = false; [[-w, -h], [w, -h], [-w, h], [w, h]].forEach(([x, y], i) => { const v = corners[i].set(x, y, 0); m.localToWorld(v).project(cam); if (v.z > 1) bad = true; const X = (v.x * .5 + .5) * innerWidth, Y = (-v.y * .5 + .5) * innerHeight; a = Math.min(a, X); c = Math.max(c, X); b = Math.min(b, Y); d = Math.max(d, Y); }); return bad ? null : { x: a, y: b, w: c - a, h: d - b }; }
  function pick(x, y) { ptr.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ptr, cam); ray.far = 34; const r = ray.intersectObjects(hot, false)[0]; return r ? r.object : null; }

  /* one or two films play at a time, whichever you are walking toward */
  const pool = Array.from({ length: low ? 1 : 2 }, () => { const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.crossOrigin = 'anonymous'; const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; return { v, t, S: null }; }); let vt = 0;
  function films(dt) { vt -= dt; if (vt > 0 || reduce || opts.saveData) return; vt = .6; const near = screens.filter(x => x.it.clip && x.s > S.s + 1.2 && x.s < S.s + 17).sort((a, b) => a.s - b.s).slice(0, pool.length);
    pool.forEach(p => { if (p.S && !near.includes(p.S)) { p.S.video = null; p.S.mat.map = p.S.poster; p.S.mat.needsUpdate = true; p.v.pause(); p.v.removeAttribute('src'); p.v.load(); p.S = null; } });
    if (Math.abs(S.v) > 7) return; near.forEach(n => { if (pool.some(p => p.S === n)) return; const p = pool.find(p => !p.S); if (!p) return; p.S = n; n.video = p; p.v.src = base + n.it.clip; p.v.onplaying = () => { if (p.S === n) { fit(p.t, n.p.userData.w, n.p.userData.h); n.mat.map = p.t; n.mat.color.set(0xffffff); n.mat.needsUpdate = true; } }; p.v.play().catch(() => {}); }); }

  const clock = new THREE.Clock(); let alive = true, fps = 60, fT = 0, fN = 0, look = new THREE.Vector3();
  function frame() {
    if (!alive) return; requestAnimationFrame(frame); const raw = clock.getDelta(), dt = Math.min(raw, .1), t = clock.elapsedTime; if (S.paused && !S.force) return; S.force = false;
    if (S.to != null) { const d = S.to - S.s; S.v = THREE.MathUtils.clamp(d * 2.4, -26, 26); if (Math.abs(d) < .05) { S.to = null; S.v = 0; } } else { S.v += S.walk * (S.run ? 26 : 13) * dt; S.v *= Math.exp(-dt * 3.1); S.v = THREE.MathUtils.clamp(S.v, -9, S.run ? 11 : 7); }
    S.s = THREE.MathUtils.clamp(S.s + S.v * dt, 0, END); if (S.s === 0 || S.s === END) S.v *= .5; S.step += Math.abs(S.v) * dt;
    let ay = 0; looks.forEach(([c, y, w]) => { ay += y * Math.exp(-Math.pow((S.s - c + 4.5) / w, 2)); });
    S.yaw += (S.ty + ay - S.yaw) * (1 - Math.exp(-dt * 4)); S.pitch += (S.tp - S.pitch) * (1 - Math.exp(-dt * 4));
    const q = at(S.s), z = at(S.s + 7), bob = reduce ? 0 : Math.sin(S.step * 2.5) * .035 * Math.min(1, Math.abs(S.v) / 3); cam.position.set(q.p.x + (reduce ? 0 : Math.cos(S.step * 1.25) * .02), 1.7 + bob, q.p.z);
    look.copy(z.p).sub(q.p).normalize(); const base2 = Math.atan2(-look.x, -look.z); cam.rotation.set(0, 0, 0); cam.rotation.order = 'YXZ'; cam.rotation.y = base2 + S.yaw; cam.rotation.x = .055 + S.pitch;
    sky.position.x = cam.position.x; sky.position.z = cam.position.z; sky.rotation.y = -.16;
    ticks.forEach(f => f(t)); ground.material.uniforms.time.value = t; rain.material.uniforms.t.value = t % 1000; rain.material.uniforms.c.value.copy(cam.position);
    sentence.material.opacity = .92 + Math.sin(t * 2.1) * .06 - (Math.sin(t * 47) > .985 ? .5 : 0); mg.material.opacity = .2 + Math.sin(t * 1.7) * .04;
    people.forEach(p => { p.s += p.v * dt; if (p.s > 318) p.s = -4; const d = p.s - S.s; if (d < -8 || d > 75) { p.m.visible = false; return; } p.m.visible = d > 2.2; const a = at(p.s, p.side, .93 + Math.abs(Math.sin(t * p.v * 5 + p.ph)) * .03); p.m.position.copy(a.p); p.m.rotation.y = Math.atan2(cam.position.x - a.p.x, cam.position.z - a.p.z); });
    boats.forEach(({ m, i }) => { const c = Math.floor((S.s + 60) / 90) * 90 + i * 34, k = ((t * .035 + i * .37) % 1) * 2 - 1, a = at(c + 26, k * 34, 17 + i * 3 + Math.sin(t * .6 + i) * .5); m.position.copy(a.p); m.rotation.y = a.yaw; });
    steam.forEach(p => { const k = (t * .16 + p.ph) % 1; p.m.position.y = 1 + k * 5; p.m.material.opacity = Math.sin(k * Math.PI) * .09; p.m.scale.setScalar(.7 + k * 1.4); p.m.rotation.y = cam.rotation.y; });
    for (let i = lazy.length - 1; i >= 0; i--) if (lazy[i].s < S.s + 62 && lazy[i].s > S.s - 20) { lazy[i].go(); lazy.splice(i, 1); }
    cull(); st.material.opacity = THREE.MathUtils.smoothstep(S.s, 341 - 100, 341 - 62); films(dt); if (hover) onHover(hover.userData.it, box(hover));
    G.glitch *= Math.exp(-dt * 7); if (comp) { fin.uniforms.t.value = t % 100; fin.uniforms.g.value = G.glitch; comp.render(dt); } else renderer.render(scene, cam);
    onTick(S.s, S.v, dt); fT += raw; fN++; if (fT > 2.5) { fps = fN / fT; fT = fN = 0; if (t > 5 && opts.adapt !== false && document.visibilityState === 'visible') { if (fps < 32 && comp) { comp.dispose(); comp = null; renderer.setPixelRatio(1); size(); } else if (fps < 24 && renderer.getPixelRatio() > .75) { renderer.setPixelRatio(.75); size(); } } }
  }
  return {
    S, G, start() { frame(); }, setLang(l) { lang = l; signs.forEach(x => x.draw()); }, redraw() { signs.forEach(x => x.draw()); }, pick, hover(m) { if (m !== hover) { hover = m; if (!m) onHover(null); } return m ? m.userData.it : null; },
    /* what is right in front of you: used on phones, where nothing can hover */
    ahead() { let best = null, bs = 1e9; hot.forEach(m => { const v = m.getWorldPosition(new THREE.Vector3()), d = v.distanceTo(cam.position); if (d > 13 || d < 1.5) return; v.project(cam); if (v.z > 1) return; const c = Math.hypot(v.x, v.y * .8) + d * .03; if (c < bs && Math.abs(v.x) < .75) { bs = c; best = m; } }); return best; },
    go(s, cut) { G.glitch = reduce ? 0 : 1; if (cut || Math.abs(s - S.s) > 40) { S.s = Math.max(0, s - (cut ? 0 : 9)); S.v = 0; } S.to = s; }, pause(p) { S.paused = p; if (!p) clock.getDelta(); }, stopVideos() { pool.forEach(p => { p.v.pause(); }); }, resumeVideos() { pool.forEach(p => { if (p.S) p.v.play().catch(() => {}); }); }, info: () => ({ fps, post: !!comp, calls: renderer.info.render.calls, tex: renderer.info.memory.textures })
  };
}
