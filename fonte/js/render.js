'use strict';
// Motor de desenho: campo com ~95 mil espigas instanciadas, céu volumétrico pré-calculado, sombras e brilho.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
function hgt(x, z) { // espelho da função em SH.common
  const k = sstep(80, 230, Math.hypot(x, z)), b = .35 * Math.sin(x * .045 + .6) * Math.cos(z * .052) + .15 * Math.sin(x * .11 + z * .07);
  return b + k * (12 * (.5 + .5 * Math.sin(x * .013 + 1.3) * Math.cos(z * .017 - .4)) + 7 * (.5 + .5 * Math.sin(x * .031 + z * .023)));
}
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const V = {
  norm: a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
};
const M = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  persp(f, as, n, fr) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / as, 0, 0, 0, 0, t, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0]); },
  ortho(s, n, f) { return new Float32Array([1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]); },
  view(e, r, u, f) { return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -V.dot(r, e), -V.dot(u, e), V.dot(f, e), 1]); },
  tr: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  rx: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  ry: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  rz: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
};

// Quatro estações: cores em luz linear.
const SEASONS = [
  { name: 'Tarde dourada', sun: [-.62, .36, -.70], sunC: [2.55, 1.72, .86], amb: [.40, .47, .62], fog: [.62, .40, .25], fogD: .0030, zen: [.012, .115, .36], hor: [.72, .42, .25], glow: [2.2, 1.0, .32], cl: [1.75, 1.18, .72], cs: [.17, .165, .25], cov: .765,
    w1: [.46, .17, .025], w2: [.80, .42, .050], w3: [1, .68, .17], stem: [.40, .42, .10], soil: [.30, .165, .085], g1: [.10, .19, .045], g2: [.20, .27, .06], tree: [.10, .17, .05], mote: [1, .75, .35], tint: [.92, .92, 1.12], night: 0, ecl: 0, exp: .80 },
  { name: 'Crepúsculo rubro', sun: [-.80, .17, -.57], sunC: [2.7, 1.12, .52], amb: [.42, .33, .50], fog: [.62, .24, .18], fogD: .0045, zen: [.055, .05, .23], hor: [.90, .27, .15], glow: [2.4, .75, .28], cl: [1.9, .68, .40], cs: [.18, .09, .20], cov: .735,
    w1: [.50, .12, .035], w2: [.88, .34, .07], w3: [1, .62, .26], stem: [.36, .28, .09], soil: [.27, .12, .08], g1: [.11, .12, .05], g2: [.21, .17, .06], tree: [.17, .08, .05], mote: [1, .5, .25], tint: [1.05, .90, 1.05], night: .12, ecl: 0, exp: .82 },
  { name: 'Lua cheia', sun: [-.38, .42, -.82], sunC: [.62, .84, 1.22], amb: [.13, .19, .34], fog: [.085, .15, .25], fogD: .0060, zen: [.007, .018, .060], hor: [.075, .14, .25], glow: [.20, .32, .46], cl: [.50, .64, .84], cs: [.022, .036, .075], cov: .785,
    w1: [.27, .26, .27], w2: [.62, .62, .52], w3: [.92, .94, .84], stem: [.22, .32, .24], soil: [.13, .125, .15], g1: [.06, .13, .11], g2: [.10, .19, .14], tree: [.06, .11, .10], mote: [.85, 1.25, .45], tint: [.88, .96, 1.12], night: 1, ecl: 0, exp: 1.12 },
  { name: 'Manhã de névoa', sun: [-.50, .27, -.82], sunC: [2.3, 1.62, 1.24], amb: [.52, .54, .64], fog: [.90, .72, .66], fogD: .0090, zen: [.10, .24, .47], hor: [.86, .56, .44], glow: [1.7, 1.0, .66], cl: [1.6, 1.18, 1.0], cs: [.32, .28, .36], cov: .79,
    w1: [.54, .31, .15], w2: [.90, .66, .32], w3: [1, .90, .64], stem: [.40, .48, .20], soil: [.32, .21, .15], g1: [.13, .24, .10], g2: [.25, .33, .14], tree: [.13, .20, .10], mote: [1, .85, .65], tint: [1.03, .97, 1.0], night: 0, ecl: 0, exp: .76 },
  { name: 'Eclipse', sun: [-.34, .30, -.89], sunC: [1.75, .74, .36], amb: [.25, .19, .30], fog: [.34, .13, .11], fogD: .0050, zen: [.020, .018, .070], hor: [.62, .17, .09], glow: [1.3, .42, .16], cl: [1.15, .40, .24], cs: [.085, .045, .085], cov: .775,
    w1: [.42, .14, .06], w2: [.84, .44, .16], w3: [1, .74, .40], stem: [.30, .27, .12], soil: [.19, .10, .085], g1: [.08, .10, .05], g2: [.15, .15, .07], tree: [.10, .08, .07], mote: [1.2, .55, .25], tint: [1.03, .90, 1.08], night: .35, ecl: 1, exp: 1.0 }
];
function blendPal(a, b, t) { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((x, i) => lerp(x, b[k][i], t)) : typeof a[k] === 'number' ? lerp(a[k], b[k], t) : a[k]; o.sun = V.norm(o.sun); return o; }

// a mesma estação depois de ceifada: luz baixa, cor escorrendo para o preto
function dusk(p) { const m = (a, k) => a.map((x, i) => x * k[i]); return { ...p, sunC: m(p.sunC, [.46, .33, .30]), amb: m(p.amb, [.52, .46, .60]), fog: m(p.fog, [.36, .28, .36]), zen: m(p.zen, [.55, .36, .42]), hor: m(p.hor, [.62, .38, .42]), glow: m(p.glow, [.7, .5, .5]), cl: m(p.cl, [.46, .32, .34]), cs: m(p.cs, [.40, .32, .42]), g1: m(p.g1, [.6, .45, .5]), g2: m(p.g2, [.6, .45, .45]), tree: m(p.tree, [.55, .42, .5]), soil: m(p.soil, [.62, .55, .62]), mote: m(p.mote, [.9, .7, .8]), sun: [p.sun[0], p.sun[1] * .55, p.sun[2]] }; }
const CELL = .35, CH = 16, CN = 20, W = CH * CN, HALF = W * CELL / 2, TOTAL = W * W; // 320 × 320 covas
const BARN = { x: 13, z: -26, r: 8.2 }, MILL = { x: -25, z: -33, r: 5 }, BANCO = { x: -14, z: 31, r: 3.4 };

const R = (() => {
  let gl, cv, P = {}, T = {}, FB = {}, B = {}, hdr = true, hdr11 = true, sn = M.tr(0, 0, 0), leve = false, prova = 0, ruim = false, aniso, pal, scale = 1, samples = 4, q = 2;
  const iA = new Float32Array(TOTAL * 4), iS = new Float32Array(TOTAL * 2), field = new Uint8Array(TOTAL * 4), chunkAlive = new Uint16Array(CN * CN), dirty = new Set(), pk = new Float32Array(TOTAL * 6), cont = new Uint16Array(CN * CN * 4), espera = new Map(); let fieldDirty = true, pkFlor = 0;
  const vol = { prog: 0, strip: 0, cur: 0, ct: 0, mix: 0, ready: 0 }; const STR = 128;
  const PMAX = 3200, pd = new Float32Array(PMAX * 9), bd = new Float32Array(64 * 8), rd = new Float32Array(64 * 8);
  const cam = { e: [0, 2, 0], f: [0, 0, -1], r: [1, 0, 0], u: [0, 1, 0], vp: null, tan: [1, 1] };
  const idx = (cx, cz) => ((cz >> 4) * CN + (cx >> 4)) * 256 + ((cz & 15) << 4) + (cx & 15); // cova → instância (agrupada por bloco)

  const ultra = () => q === 3 && pronto; let pronto = false, uso = null, cenario = null;
  const FONE = matchMedia('(pointer:coarse)').matches;
  // smoothstep com bordas invertidas é indefinido na especificação e varia entre placas de celular: usamos uma versão própria
  const SST = '#define smoothstep sst\nhighp float sst(highp float a,highp float b,highp float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}\n';
  function prog(name, vs, fs, def = '') {
    [vs, fs] = [vs, fs].map(s => s.replace('#version 300 es\n', m => m + def + SST));
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); p[t] = o; gl.attachShader(p, o); }
    gl.linkProgram(p); P[name] = { p, u: null, name };
  }
  function finishProg(o) {
    if (!gl.getProgramParameter(o.p, gl.LINK_STATUS)) throw new Error(o.name + ': ' + gl.getProgramInfoLog(o.p) + (gl.getShaderInfoLog(o.p[gl.VERTEX_SHADER]) || '') + (gl.getShaderInfoLog(o.p[gl.FRAGMENT_SHADER]) || ''));
    o.u = {}; const n = gl.getProgramParameter(o.p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(o.p, i); o.u[a.name] = [gl.getUniformLocation(o.p, a.name), a.type]; }
  }
  function use(name, vals) {
    const o = P[ultra() ? name + 'U' : name] || P[name]; gl.useProgram(o.p); let unit = 0; uso = o;
    for (const k in vals) { const u = o.u[k]; if (!u) continue; const v = vals[k], [l, t] = u;
      if (t === gl.FLOAT) gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else if (t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(l, false, v);
      else { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(t === gl.SAMPLER_3D ? gl.TEXTURE_3D : gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); } }
  }
  const buf = (d, t = gl.ARRAY_BUFFER, u = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, u); return b; };
  function attr(loc, b, n, stride = 0, off = 0, div = 0) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride, off); if (div) gl.vertexAttribDivisor(loc, div); }
  function tex(w, h, ifmt, fmt, type, data = null, filt = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t; }
  function fbo(t) { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; }

  // ---------- geometria do trigo ----------
  function wheatGeo(lod, barba) {
    const p = [], n = [], m = [], ix = []; let c = 0; const v = (x, y, z, a, b, d, part, t) => { p.push(x, y, z); n.push(a, b, d); m.push(part, t); return c++; };
    const hs = lod === 0 ? [0, .13, .38, .62, .80] : lod === 1 ? [0, .13, .80] : [.05, .80], r0 = [.013, .014, .024][lod];
    hs.forEach((y, i) => { for (let k = 0; k < 3; k++) { const a = k * 2.094, r = r0 * (1 - .4 * y); v(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a), .2, Math.sin(a), 0, y); if (i) { const b = (i - 1) * 3 + k, d = (i - 1) * 3 + (k + 1) % 3; ix.push(b, b + 3, d, d, b + 3, d + 3); } } });
    const kern = (cx, cy, cz, ox, oz, len, wd, tilt, t0, t1) => { // grão: octaedro alongado, inclinado para fora
      const s = c, ax = [ox * tilt, 1, oz * tilt], l = Math.hypot(...ax); ax[0] /= l; ax[1] /= l; ax[2] /= l; const sd = V.norm(V.cross(ax, [.01, 0, 1])), fr = V.cross(ax, sd);
      const q = [[ax, len * .62, t1], [ax, -len * .38, t0], [sd, wd, 0], [sd, -wd, 0], [fr, wd, 0], [fr, -wd, 0]];
      q.forEach(([d, k, t], i) => { const nn = V.norm([d[0] * Math.sign(k) + ox * .55, d[1] * Math.sign(k) + .1, d[2] * Math.sign(k) + oz * .55]); v(cx + d[0] * k, cy + d[1] * k, cz + d[2] * k, ...nn, 2, i > 1 ? (t0 + t1) * .5 : t); });
      for (const [a, b] of [[2, 4], [4, 3], [3, 5], [5, 2]]) ix.push(s, s + a, s + b, s + 1, s + b, s + a);
    };
    if (lod === 0) {
      for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) { const f = r / 6, y = .735 + r * .049 + (k & 1) * .024, a = k * 1.5708, w = .030 * Math.sin(.75 + f * 1.9), ox = Math.cos(a), oz = Math.sin(a); kern(ox * w, y, oz * w, ox, oz, .098, .0255 * (1 - .3 * f), .42, .10 + f * .3, .62 + f * .38); }
      kern(0, 1.09, 0, 0, 0, .10, .017, 0, .6, 1);
      if (barba) for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) { const a = k * 2.094 + r * .9, y = .80 + r * .049, ox = Math.cos(a), oz = Math.sin(a), l = .20 + .05 * ((r * 5 + k * 3) % 4) / 3, s = c, w = .0022; v(ox * .03 - oz * w, y, oz * .03 + ox * w, ox, .4, oz, 2, .72); v(ox * .03 + oz * w, y, oz * .03 - ox * w, ox, .4, oz, 2, .72); v(ox * (.03 + l * .34), y + l, oz * (.03 + l * .34), ox, .4, oz, 2, 1); ix.push(s, s + 1, s + 2); }
      for (const [a, h0, l] of [[.4, .0, .62], [2.7, .02, .52], [4.6, .24, .40]]) { // folhas
        const s = c, dx = Math.cos(a), dz = Math.sin(a); for (let i = 0; i <= 3; i++) { const t = i / 3, o = t * l * .55, y = h0 + l * (t * 1.15 - t * t * .75), w = .013 * (1 - t) + .001; v(dx * o - dz * w, y, dz * o + dx * w, -dx * .5, .8, -dz * .5, 1, .25 + t * .75); v(dx * o + dz * w, y, dz * o - dx * w, -dx * .5, .8, -dz * .5, 1, .25 + t * .75); if (i) { const b = s + i * 2 - 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
      }
    } else if (lod === 1) {
      for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { const f = r / 3, a = k * 3.1416 + r * 1.5708, ox = Math.cos(a), oz = Math.sin(a), w = .026 * (1 - f * .4); kern(ox * w, .755 + r * .088, oz * w, ox, oz, .16, .036 * (1 - .28 * f), .28, .1 + f * .3, .65 + f * .35); }
      const s = c; v(-.014, 0, 0, 0, .8, .4, 1, .2); v(.014, 0, 0, 0, .8, .4, 1, .2); v(.02, .5, .2, 0, .8, .4, 1, 1); ix.push(s, s + 1, s + 2);
    } else kern(0, .88, 0, 0, 0, .44, .058, 0, .12, 1);
    // ordem dos triângulos: o que sobra do toco, as folhas, o resto. Assim toco e capim desenham só um pedaço da mesma malha
    const tri = []; for (let i = 0; i < ix.length; i += 3) tri.push(ix.slice(i, i + 3)); const folha = t => t.every(i => m[i * 2] === 1), toco = t => t.filter(i => p[i * 3 + 1] <= .13).length > 1, ord = t => folha(t) ? toco(t) ? 1 : 2 : toco(t) ? 0 : 3;
    tri.sort((a, b) => ord(a) - ord(b)); const q = [0, 1, 2].map(k => tri.filter(t => ord(t) === k).length * 3); return { p, n, m, ix: tri.flat(), toco: q[0] + q[1], fo: q[0] * 2, fn: q[1] + q[2] };
  }

  // ---------- objetos de cenário ----------
  function builder() {
    const d = []; const tri = (a, b, c, col, m = 0) => { const n = V.norm(V.cross(V.sub(b, a), V.sub(c, a))); for (const q of [a, b, c]) d.push(...q, ...n, ...col, m); };
    const quad = (a, b, c, e, col, m) => { tri(a, b, c, col, m); tri(a, c, e, col, m); };
    const box = (x0, y0, z0, x1, y1, z1, col, m = 0) => { const p = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0]; quad(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), col, m); quad(p(1, 0, 0), p(0, 0, 0), p(0, 1, 0), p(1, 1, 0), col, m); quad(p(1, 0, 1), p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), col, m); quad(p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), p(0, 1, 0), col, m); quad(p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0), col, m); };
    const beam = (a, b, w, col, m = 0) => { const f = V.norm(V.sub(b, a)), s = V.norm(V.cross(f, Math.abs(f[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), u = V.cross(s, f), c = (p, i, j) => p.map((x, k) => x + s[k] * i * w + u[k] * j * w); const e = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const g = e[i], h = e[(i + 1) % 4]; quad(c(a, ...h), c(a, ...g), c(b, ...g), c(b, ...h), col, m); } quad(...e.map(g => c(b, ...g)).reverse(), col, m); quad(...e.map(g => c(a, ...g)), col, m); };
    const xf = (from, f) => { for (let i = from; i < d.length; i += 10) { const [p, n] = f([d[i], d[i + 1], d[i + 2]], [d[i + 3], d[i + 4], d[i + 5]]); for (let k = 0; k < 3; k++) { d[i + k] = p[k]; d[i + 3 + k] = n[k]; } } };
    const place = (from, x, z, yaw, s = 1, y = hgt(x, z)) => { const c = Math.cos(yaw), k = Math.sin(yaw), r = v => [v[0] * c + v[2] * k, v[1], -v[0] * k + v[2] * c]; xf(from, (p, n) => { p = r(p); return [[p[0] * s + x, p[1] * s + y, p[2] * s + z], r(n)]; }); };
    return { d, tri, quad, box, beam, xf, place };
  }
  const ico = (() => { const t = 1.618, v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(V.norm), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], o = []; const mid = (a, b) => V.norm(a.map((x, i) => x + b[i])); for (const [a, b, c] of f) { const A = v[a], B = v[b], C = v[c], x = mid(A, B), y = mid(B, C), z = mid(C, A); o.push([A, x, z], [x, B, y], [z, y, C], [x, y, z]); } return o; })();
  function blob(g, x, y, z, r, col, m, ph) { const k = p => { const s = r * (1 + .13 * Math.sin(p[0] * 5 + ph) * Math.cos(p[1] * 4 + ph * 2) + .08 * Math.sin(p[2] * 9 + ph)); return [x + p[0] * s, y + p[1] * s * .86, z + p[2] * s]; }; for (const [a, b, c] of ico) g.tri(k(a), k(b), k(c), col, m); }
  function scenery() {
    const g = builder(), r = rng(77), red = [.36, .055, .045], dk = [.13, .035, .032], roof = [.115, .10, .115], wood = [.17, .105, .07]; let s = 0;
    // celeiro
    { const w = 4.6, l = 6.4, h = 4.1; g.box(-w, -.8, -l, w, h, l, red, 1);
      const pr = [[-w - .5, h - .35], [-w * .62, h + 2.35], [0, h + 3.6], [w * .62, h + 2.35], [w + .5, h - .35]];
      for (let i = 0; i < 4; i++) { const [x0, y0] = pr[i], [x1, y1] = pr[i + 1]; g.quad([x0, y0, l + .6], [x1, y1, l + .6], [x1, y1, -l - .6], [x0, y0, -l - .6], roof, 2); g.quad([x1, y1 - .12, l + .6], [x0, y0 - .12, l + .6], [x0, y0 - .12, -l - .6], [x1, y1 - .12, -l - .6], dk, 0); for (const z of [l + .6, -l - .6]) g.beam([x0, y0, z], [x1, y1, z], .11, [.42, .33, .27]); }
      for (const [z, d] of [[l, 1], [-l, -1]]) { const a = pr.map(([x, y], i) => [clamp(x, -w, w), i === 0 || i === 4 ? h : y - .05, z]); for (let i = 1; i < 4; i++) d > 0 ? g.tri(a[0], a[i + 1], a[i], red, 1) : g.tri(a[0], a[i], a[i + 1], red, 1);
        const zz = z + d * .07, tr = [.48, .37, .29]; g.box(-1.7, -.8, Math.min(z, zz), 1.7, 3.1, Math.max(z, zz), [.25, .04, .035], 1); for (const [p, q] of [[[-1.7, 0], [-1.7, 3.1]], [[1.7, 0], [1.7, 3.1]], [[-1.7, 3.1], [1.7, 3.1]], [[0, 0], [0, 3.1]], [[-1.7, .1], [0, 3]], [[0, 3], [1.7, .1]]]) g.beam([p[0], p[1], zz], [q[0], q[1], zz], .085, tr);
        g.box(-.65, 4.7, Math.min(z, zz), .65, 6, Math.max(z, zz), [.05, .03, .035]); for (const [p, q] of [[[-.65, 4.7], [.65, 4.7]], [[-.65, 6], [.65, 6]], [[-.65, 4.7], [-.65, 6]], [[.65, 4.7], [.65, 6]]]) g.beam([p[0], p[1], zz], [q[0], q[1], zz], .08, tr); }
      for (const x of [-w, w]) for (const z of [-l, l]) g.beam([x, -.5, z], [x, h, z], .13, [.42, .33, .27]);
      g.place(s, BARN.x, BARN.z, .42); }
    // moinho
    s = g.d.length; { const N = 8, ring = (y, rr) => Array.from({ length: N }, (_, i) => { const a = (i + .5) / N * 6.2832; return [Math.sin(a) * rr, y, Math.cos(a) * rr]; }), lv = [[-.8, 2.75], [1.2, 2.6], [1.25, 2.35], [7.6, 1.62]], cs = [[.24, .20, .18], [.24, .20, .18], [.20, .125, .085]];
      for (let i = 0; i < 3; i++) { const a = ring(...lv[i]), b = ring(...lv[i + 1]); for (let k = 0; k < N; k++) g.quad(a[k], a[(k + 1) % N], b[(k + 1) % N], b[k], cs[i], i === 2 ? 1 : 0); }
      const e = ring(7.5, 2.0), f = ring(8.6, 1.5), t = [0, 9.9, 0]; for (let k = 0; k < N; k++) { const j = (k + 1) % N; g.quad(e[k], e[j], f[j], f[k], roof, 2); g.tri(f[k], f[j], t, roof, 2); }
      g.box(-.55, 0, 2.2, .55, 2.1, 2.62, [.10, .055, .04], 1); g.box(-.35, 4.3, 1.75, .35, 5.2, 2.12, [.9, .55, .2], 0); g.beam([0, 8.0, 0], [0, 8.0, 2.75], .17, wood); g.place(s, MILL.x, MILL.z, .55); }
    // cerca
    { const e = HALF + 3.2, st = 3.1; for (let side = 0; side < 4; side++) for (let a = -e; a < e - .1; a += st) { if (side === 0 && Math.abs(a) < 5) continue; const at = q => { q = Math.min(q, e); return side === 0 ? [q, e] : side === 1 ? [q, -e] : side === 2 ? [e, q] : [-e, q]; }, p = at(a), n = at(a + st), y = hgt(...p), y2 = hgt(...n), j = (r() - .5) * .16, c = wood.map(x => x * (.8 + r() * .5)); g.beam([p[0], y - .3, p[1]], [p[0] + j, y + 1.22, p[1] + j], .075, c); for (const h of [.5, .95]) g.beam([p[0], y + h + (r() - .5) * .08, p[1]], [n[0], y2 + h + (r() - .5) * .08, n[1]], .042, c); } }
    // fardos de feno
    for (const [x, z, a] of [[21.5, -21, .5], [22.6, -23.2, 1.2], [5.6, -19.2, 2.2], [66, 22, .4], [-67, -8, 1.4], [70, -20, 2]]) { s = g.d.length; const N = 14, hay = [.62, .40, .13]; for (let i = 0; i < N; i++) { const p = i / N * 6.2832, q = (i + 1) / N * 6.2832, u = [-.75, Math.cos(p) + .95, Math.sin(p)], v = [-.75, Math.cos(q) + .95, Math.sin(q)], c = hay.map(x => x * (.85 + (i & 1) * .15)); g.quad(u, v, [.75, v[1], v[2]], [.75, u[1], u[2]], c); g.tri([.75, .95, 0], [.75, u[1], u[2]], [.75, v[1], v[2]], hay); g.tri([-.75, .95, 0], [-.75, v[1], v[2]], [-.75, u[1], u[2]], hay); } g.place(s, x, z, a, 1); }
    // espantalho
    s = g.d.length; { const sh = [.17, .23, .30]; g.beam([0, -.3, 0], [0, 2.5, 0], .05, wood); g.beam([-1.05, 1.72, 0], [1.05, 1.72, 0], .045, wood); g.box(-.32, 1.0, -.15, .32, 1.86, .15, sh); g.beam([-.32, 1.72, 0], [-.92, 1.66, 0], .115, sh); g.beam([.32, 1.72, 0], [.92, 1.66, 0], .115, sh); blob(g, 0, 2.13, 0, .22, [.62, .45, .25], 0, 1); const hat = [.33, .20, .08]; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, b = (i + 1) / 10 * 6.2832, p = [Math.sin(a), Math.cos(a)], q = [Math.sin(b), Math.cos(b)], at = (v, rr, y) => [v[0] * rr, y, v[1] * rr]; g.quad(at(p, .52, 2.24), at(q, .52, 2.24), at(q, .22, 2.32), at(p, .22, 2.32), hat); g.quad(at(q, .52, 2.24), at(p, .52, 2.24), at(p, .2, 2.26), at(q, .2, 2.26), hat); g.tri(at(p, .22, 2.32), at(q, .22, 2.32), [.05, 2.78, 0], hat); } for (const x of [-.98, .98]) for (let i = 0; i < 5; i++) g.beam([x, 1.67, 0], [x + Math.sign(x) * .2, 1.5 + i * .06, (i - 2) * .06], .012, [.7, .5, .2]); g.place(s, -9, 6, .3); }
    // árvores
    for (let i = 0; i < 120; i++) { const a = r() * 6.2832, d = 74 + 190 * r() ** 1.25, x = Math.sin(a) * d, z = Math.cos(a) * d; if (Math.max(Math.abs(x), Math.abs(z)) < HALF + 9) continue; s = g.d.length; const h = 1.7 + r() * 1.4, col = [1, 1, 1].map(() => .8 + r() * .4); g.beam([0, -.6, 0], [.15, h + .6, .1], .24, [.09, .06, .05]); const n = 3 + (r() * 3 | 0); for (let k = 0; k < n; k++) blob(g, k ? (r() - .5) * 2.9 : .15, h + (k ? 1.1 + r() * 1.9 : 1.4), k ? (r() - .5) * 2.9 : .1, (k ? 1.25 : 1.7) + r() * .85, col, 3, r() * 9); g.place(s, x, z, r() * 6, .85 + r() * .7); }
    // árvore grande e banco: o lugar de sentar
    s = g.d.length; { const oc = [1.05, 1, .9]; g.beam([0, -.6, 0], [.25, 3.4, .1], .42, [.12, .075, .06]); g.beam([.2, 2.9, 0], [1.9, 4.5, .4], .16, [.12, .075, .06]); g.beam([.2, 2.7, 0], [-1.5, 4.3, -.6], .16, [.12, .075, .06]); for (const [x, y, z, q] of [[0, 5.6, 0, 2.3], [2.2, 5.0, .5, 1.7], [-1.9, 4.9, -.7, 1.8], [.4, 5.2, 1.9, 1.6], [.2, 5.3, -1.9, 1.6]]) blob(g, x, y, z, q, oc, 3, x * 3 + z); g.place(s, BANCO.x - 2.9, BANCO.z + 1.2, .4); }
    s = g.d.length; { for (const z of [-.18, 0, .18]) g.box(-1.1, .46, z - .07, 1.1, .52, z + .07, wood); for (const y of [.72, .92]) g.box(-1.1, y, .30, 1.1, y + .14, .35, wood); for (const x of [-.92, .92]) { g.box(x - .05, -.3, -.22, x + .05, .46, -.12, wood); g.box(x - .05, -.3, .22, x + .05, 1.08, .32, wood); } g.place(s, BANCO.x, BANCO.z, -.06); }
    return g.d;
  }
  function paper() { const g = builder(), w = [.20, .13, .09]; g.beam([0, -.3, 0], [0, 1.45, 0], .035, w); const pg = [.95, .86, .66], N = 6; for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, z = t => .05 + .05 * Math.sin(t * 3) + .05 * t * t, y = t => 1.42 - t * .46; g.quad([-.17, y(b), z(b)], [.17, y(b), z(b)], [.17, y(a), z(a)], [-.17, y(a), z(a)], pg); g.quad([.17, y(b), z(b) - .004], [-.17, y(b), z(b) - .004], [-.17, y(a), z(a) - .004], [.17, y(a), z(a) - .004], pg); if (i > 0) g.quad([-.12, y(a) - .012, z(a) + .006], [.12 - (i % 3) * .04, y(a) - .012, z(a) + .006], [.12 - (i % 3) * .04, y(a), z(a) + .006], [-.12, y(a), z(a) + .006], [.35, .22, .14]); } g.beam([0, 1.38, .02], [0, 1.38, .09], .018, [.3, .1, .08]); return g.d; }
  function ratGeo() { const o = [], t = (a, b, c) => { for (const v of [a, b, c]) o.push(v[0], v[1], v[2], 0); }, R1 = [[0, .06, -.36, .01], [0, .10, -.24, .07], [0, .13, -.05, .115], [0, .13, .14, .125], [0, .09, .28, .05], [0, .05, .42, .014], [0, .03, .62, .010], [.05, .03, .80, .004]], at = (r, k) => { const a = k / 6 * 6.2832; return [r[0] + Math.sin(a) * r[3], r[1] + Math.cos(a) * r[3], r[2]]; }; for (let i = 1; i < R1.length; i++) for (let k = 0; k < 6; k++) { const a = at(R1[i - 1], k), b = at(R1[i - 1], k + 1), c = at(R1[i], k), d = at(R1[i], k + 1); t(a, b, c); t(b, d, c); } for (const s of [-1, 1]) t([.03 * s, .15, -.23], [.10 * s, .21, -.20], [.07 * s, .13, -.18]); return o; }
  // ---------- achados raros ----------
  function cervo() { // olha para -z, como os outros bichos
    const g = builder(), c = [.50, .27, .12], cl = [.80, .62, .42], dk = [.12, .07, .05], ch = [.72, .60, .44];
    blob(g, 0, 1.16, .30, .37, c, 0, 1); blob(g, 0, 1.17, -.05, .33, c, 0, 2); blob(g, 0, 1.22, -.36, .34, c, 0, 3); blob(g, 0, 1.02, .05, .27, cl, 0, 1); blob(g, 0, 1.20, .64, .12, cl, 0, 1);
    g.beam([0, 1.26, -.48], [0, 1.80, -.76], .115, c); blob(g, 0, 1.88, -.82, .165, c, 0, 4); g.beam([0, 1.87, -.88], [0, 1.77, -1.13], .070, c); blob(g, 0, 1.765, -1.15, .055, dk, 0, 1);
    for (const s of [-1, 1]) {
      for (const [z, k] of [[-.42, .05], [.44, -.07]]) { g.beam([.17 * s, 1.0, z], [.16 * s, .52, z + k], .062, c); g.beam([.16 * s, .52, z + k], [.16 * s, .06, z], .036, c); g.beam([.16 * s, .07, z], [.16 * s, -.12, z - .02], .044, dk); }
      g.beam([.11 * s, 1.95, -.76], [.33 * s, 2.03, -.68], .042, c); blob(g, .125 * s, 1.90, -.92, .026, dk, 0, 1);
      const p = [[.07, 2.00, -.77], [.24, 2.28, -.66], [.40, 2.52, -.70], [.38, 2.80, -.86]].map(([x, y, z]) => [x * s, y, z]); for (let i = 0; i < 3; i++) g.beam(p[i], p[i + 1], .024 - i * .004, ch);
      g.beam(p[1], [.22 * s, 2.50, -.92], .016, ch); g.beam(p[2], [.58 * s, 2.74, -.62], .016, ch); g.beam(p[2], [.30 * s, 2.72, -.60], .014, ch);
    } return g.d;
  }
  function porta() { // o celeiro aberto, com luz dentro (no lugar da porta fechada)
    const g = builder(), z = 6.60, w = 1.62, h = 3.02, N = 12; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = a => -w + a / N * 2 * w, y = b => b / N * h, u = (i + .5) / N * 2 - 1, v = (j + .5) / N, k = 1.5 * Math.exp(-(u * u * 1.1 + (v - .42) ** 2 * 4.5)) + .10; g.quad([x(i), y(j), z], [x(i + 1), y(j), z], [x(i + 1), y(j + 1), z], [x(i), y(j + 1), z], [.80 * k, .38 * k, .11 * k], 5); }
    for (const [x, y, a, b] of [[-1.62, 0, 1.15, .95], [-.42, 0, .85, .62], [.62, 0, 1.0, 1.25]]) g.quad([x, y, z + .02], [x + a, y, z + .02], [x + a, y + b, z + .02], [x, y + b, z + .02], [.10, .045, .018], 5);
    g.beam([.25, 1.95, z + .03], [.25, h, z + .03], .012, [.05, .03, .02], 5); g.box(.13, 1.62, z + .02, .37, 1.95, z + .05, [3.4, 2.1, .8], 5);
    for (const s of [-1, 1]) { g.beam([s * 1.7, -.2, 6.5], [s * 1.7, 3.1, 6.5], .09, [.48, .37, .29]); g.box(Math.min(s * 1.75, s * 1.85), 0, 6.5, Math.max(s * 1.75, s * 1.85), 3.05, 8.05, [.30, .05, .042], 1); }
    g.place(0, BARN.x, BARN.z, .42); return g.d;
  }
  // ---------- marcas que os achados deixam na fazenda ----------
  function janela() { const g = builder(), z = 6.50, q = (x0, y0, x1, y1, d, c, m) => g.quad([x0, y0, z + d], [x1, y0, z + d], [x1, y1, z + d], [x0, y1, z + d], c, m); q(-.57, 4.78, .57, 5.92, 0, [1.5, .74, .22], 5); q(-.57, 4.78, .57, 5.15, .01, [1.0, .42, .11], 5); q(-.035, 4.78, .035, 5.92, .02, [.12, .05, .03], 5); q(-.57, 5.32, .57, 5.39, .02, [.12, .05, .03], 5); g.place(0, BARN.x, BARN.z, .42); return g.d; }
  function desenho() { // o mesmo traço do trigo, a cal na parede
    const g = builder(), z = 6.50, c = [.78, .72, .58], arco = (x, y, r, w, n) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, p = (t, k) => [x + Math.cos(t) * k, y + Math.sin(t) * k, z]; g.quad(p(a, r), p(a, r + w), p(b, r + w), p(b, r), c); } };
    arco(0, 3.93, .44, .06, 28); arco(0, 3.93, 0, .10, 10); for (let i = 0; i < 3; i++) { const a = i * 2.0944 + 1.5708, x = Math.cos(a), y = Math.sin(a), w = .025; g.quad([-y * w, 3.93 + x * w, z], [y * w, 3.93 - x * w, z], [x * .36 + y * w, 3.93 + y * .36 - x * w, z], [x * .36 - y * w, 3.93 + y * .36 + x * w, z], c); arco(x * .47, 3.93 + y * .47, .07, .06, 12); } g.place(0, BARN.x, BARN.z, .42); return g.d; }
  function seca() { // a espiga gigante, seca e amarrada ao braço do espantalho
    const g = builder(), st = [.42, .27, .10], gr = [.60, .38, .11]; let a = [.70, -.2, -.16]; for (const b of [[.72, 1.0, -.15], [.78, 1.9, -.13], [.90, 2.5, -.10]]) { g.beam(a, b, .032, st); a = b; }
    for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { const f = r / 7, t = k * 1.5708 + (r & 1) * .785, w = .105 * Math.sin(.7 + f * 1.9); blob(g, .88 + f * .20 + Math.cos(t) * w, 2.38 + r * .125, -.10 + Math.sin(t) * w, .088 * (1 - f * .3), gr.map(x => x * (.8 + .3 * f)), 0, r + k); }
    for (const y of [1.62, 1.70, 1.78]) g.box(.66, y, -.21, .86, y + .035, .07, [.62, .50, .30]); g.place(0, -9, 6, .3); return g.d; }
  function lampiao() { const g = builder(), w = [.15, .095, .065], f = [.06, .05, .05]; g.beam([0, -.3, 0], [0, 1.75, 0], .045, w); g.beam([0, 1.68, 0], [-.42, 1.68, 0], .03, w); g.beam([-.38, 1.66, 0], [-.38, 1.55, 0], .01, f); g.box(-.47, 1.50, -.09, -.29, 1.55, .09, f); g.box(-.46, 1.22, -.08, -.30, 1.26, .08, f); g.box(-.43, 1.26, -.05, -.33, 1.50, .05, [2.4, 1.35, .45], 5); for (const x of [-.45, -.31]) for (const z of [-.07, .07]) g.beam([x, 1.24, z], [x, 1.52, z], .008, f); g.place(0, BANCO.x + 1.95, BANCO.z - .15, 0); return g.d; }
  function piano() { // de frente para +z
    const g = builder(), w = [.17, .075, .040], d = [.085, .040, .026], b = [.030, .024, .026];
    g.box(-.76, -.1, -.32, .76, 1.18, .04, w); g.box(-.81, 1.18, -.36, .81, 1.24, .08, d); g.box(-.76, .60, .04, .76, .69, .40, w); g.box(-.76, .69, .04, .76, .74, .12, d);
    for (const s of [-1, 1]) { g.box(s > 0 ? .68 : -.76, .69, .04, s > 0 ? .76 : -.68, .82, .40, w); g.beam([.69 * s, -.1, .34], [.69 * s, .62, .34], .045, d); }
    g.box(-.67, .69, .13, .67, .725, .385, [.92, .87, .74]); for (let i = 1; i < 26; i++) g.box(-.67 + i * .0515 - .002, .7255, .13, -.67 + i * .0515 + .002, .7265, .385, b); for (let i = 0; i < 25; i++) if (![2, 6].includes(i % 7)) g.box(-.632 + i * .0515, .725, .13, -.605 + i * .0515, .750, .29, b);
    g.quad([-.30, .84, .13], [.30, .84, .13], [.30, 1.12, .05], [-.30, 1.12, .05], [.90, .82, .62]); for (let i = 0; i < 5; i++) g.quad([-.25, .89 + i * .045, .122 - i * .0129], [.25, .89 + i * .045, .122 - i * .0129], [.25, .896 + i * .045, .121 - i * .0129], [-.25, .896 + i * .045, .121 - i * .0129], [.35, .22, .14]);
    g.box(-.34, .42, .72, .34, .50, 1.04, [.34, .07, .06]); for (const x of [-.29, .29]) for (const z of [.77, .99]) g.beam([x, -.1, z], [x, .43, z], .028, d); return g.d;
  }
  function sails() { const g = builder(), w = [.21, .135, .09]; for (let i = 0; i < 4; i++) { const s = g.d.length; g.beam([0, 0, 0], [0, 6.1, 0], .10, w); g.beam([.95, 1.2, .1], [.95, 6, .02], .045, w); for (let y = 1.2; y <= 6.01; y += .6) g.beam([-.12, y, .03], [.95, y, .09], .035, w); g.quad([.1, 1.2, .02], [.92, 1.2, .08], [.92, 5.95, .03], [.1, 5.95, 0], [.60, .50, .38]); g.quad([.92, 1.2, .07], [.1, 1.2, .01], [.1, 5.95, -.01], [.92, 5.95, .02], [.60, .50, .38]); const a = i * Math.PI / 2, c = Math.cos(a), k = Math.sin(a), f = v => [v[0] * c - v[1] * k, v[0] * k + v[1] * c, v[2]]; g.xf(s, (p, n) => [f(p), f(n)]); } g.beam([0, 0, -.2], [0, 0, .35], .22, w); return g.d; }
  function scythe() { // cabo curvo + lâmina
    const g = builder(), wd = [.24, .135, .07], pt = t => [Math.sin(t * 3.1) * .06, t * 1.75, Math.sin(t * 5.2) * .035]; for (let i = 0; i < 12; i++) g.beam(pt(i / 12), pt((i + 1) / 12), .019, wd.map(x => x * (1 + .12 * (i & 1)))); g.beam([.04, .82, .02], [.05, .86, -.20], .016, wd); for (const y of [1.62, 1.69]) g.beam([pt(y / 1.75)[0], y, pt(y / 1.75)[2]], [pt(y / 1.75)[0], y + .025, pt(y / 1.75)[2]], .028, [.16, .15, .15], 4);
    const N = 16, top = [], bot = []; for (let i = 0; i <= N; i++) { const t = i / N, x = -t * 1.05, y = 1.72 + .17 * Math.sin(t * 1.9) - .42 * t * t; const w = .115 * (1 - t) ** .6 * (.65 + .35 * Math.sin(t * 3.1)) + .002; top.push([x, y, .02]); bot.push([x + .03 * t, y - w, .02]); }
    for (let i = 0; i < N; i++) { const st = [.40, .42, .45], ed = [.86, .92, .95], mix = (a, b, t) => a.map((v, k) => lerp(v, b[k], t)), m0 = mix(top[i], bot[i], .68), m1 = mix(top[i + 1], bot[i + 1], .68), z = (v, d) => [v[0], v[1], v[2] + d]; for (const s of [1, -1]) { const q = (a, b, c, d, col) => s > 0 ? g.quad(a, b, c, d, col, 4) : g.quad(d, c, b, a, col, 4); q(z(top[i], .006 * s), z(top[i + 1], .006 * s), z(m1, .010 * s), z(m0, .010 * s), st); q(z(m0, .010 * s), z(m1, .010 * s), bot[i + 1], bot[i], ed); } }
    return g.d;
  }
  function birdGeo() { const o = [], t = (a, b, c) => { for (const v of [a, b, c]) o.push(v[0], v[1], v[2], v[3] || 0); }; const nose = [0, .02, -.62], tail = [0, .02, .62], up = [0, .13, -.05], dn = [0, -.12, -.05], l = [-.13, 0, -.05], r = [.13, 0, -.05]; for (const [a, b] of [[up, r], [r, dn], [dn, l], [l, up]]) { t(nose, a, b); t(tail, b, a); } t([0, .03, .35], [-.17, .03, .82], [.17, .03, .82]); for (const s of [-1, 1]) { const a = [.08 * s, .04, -.28, 0], b = [.08 * s, .04, .22, 0], c = [.62 * s, .04, -.34, .5 * s], d = [.62 * s, .04, .20, .5 * s], e = [1.25 * s, .04, .06, s], f = [1.15 * s, .04, .24, s]; t(a, b, c); t(b, d, c); t(c, d, e); t(d, f, e); } return o; }

  function trigoVao(g) { const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(g.p)), 3); attr(1, buf(new Float32Array(g.n)), 3); attr(2, buf(new Float32Array(g.m)), 2); attr(3, B.pk, 4, 24, 0, 1); attr(4, B.pk, 2, 24, 16, 1); buf(new Uint16Array(g.ix), gl.ELEMENT_ARRAY_BUFFER); return { a, n: g.ix.length, toco: g.toco, fo: g.fo, fn: g.fn }; }
  // ---------- só vai para a placa o que pode aparecer ----------
  // Cada bloco do campo é guardado em ordem: espigas, murchas, tocos, capim. Covas vazias nem entram, e cada grupo usa só a parte da malha que se vê.
  function arruma(c, agora) {
    const g = [[], [], [], []]; let vence = 0; for (let i = c * 256, f = i + 256; i < f; i++) { if (iA[i * 4 + 3] <= 0) continue; const k = iS[i * 2 + 1], t = iS[i * 2]; if (k > 2.5) { g[3].push(i); continue; } if (k < .5) { g[0].push(i); continue; }
      const r = iA[i * 4 + 2] * 91.7; if (r - Math.floor(r) < pkFlor) g[0].push(i); else if (agora < t + 1.5) { g[0].push(i); vence = Math.max(vence, t + 1.5); } else g[k > 1.5 ? 1 : 2].push(i); }
    let o = c * 1536; for (let j = 0; j < 4; j++) { cont[c * 4 + j] = g[j].length; for (const i of g[j]) { pk[o] = iA[i * 4]; pk[o + 1] = iA[i * 4 + 1]; pk[o + 2] = iA[i * 4 + 2]; pk[o + 3] = iA[i * 4 + 3]; pk[o + 4] = iS[i * 2]; pk[o + 5] = iS[i * 2 + 1]; o += 6; } } if (vence) espera.set(c, vence); else espera.delete(c);
  }
  function arrumaCampo(agora, flor) {
    if (flor > pkFlor || flor < pkFlor - .05) { pkFlor = flor > 0 ? flor + .004 : 0; for (let i = 0; i < CN * CN; i++) dirty.add(i); } for (const [c, t] of espera) if (agora >= t) dirty.add(c); if (!dirty.size) return;
    for (const c of dirty) arruma(c, agora); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); if (dirty.size > 80) gl.bufferSubData(gl.ARRAY_BUFFER, 0, pk); else for (const c of dirty) gl.bufferSubData(gl.ARRAY_BUFFER, c * 6144, pk, c * 1536, 1536); dirty.clear();
  }
  function bloco(g, c, longe) { // desenha um bloco; de longe, tocos e capim já não aparecem
    const j = c * 4, a = cont[j], b = cont[j + 1], d = cont[j + 2], e = cont[j + 3], des = (de, n, off, ix) => { if (!n) return; const o = c * 6144 + de * 24; gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 24, o); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 24, o + 16); gl.drawElementsInstanced(gl.TRIANGLES, ix, gl.UNSIGNED_SHORT, off, n); };
    if (longe) { des(0, a, 0, g.n); return; } des(0, a + b, 0, g.n); des(a + b, d, 0, g.toco); if (g.fn) des(a + b + d, e, g.fo, g.fn);
  }
  // Paisagem e folhas separadas em quadras, cada uma com a esfera que a envolve
  function quadras(d) {
    const m = new Map(); for (let i = 0; i < d.length; i += 30) { const x = (d[i] + d[i + 10] + d[i + 20]) / 3, z = (d[i + 2] + d[i + 12] + d[i + 22]) / 3, k = Math.floor(x / 28) + ',' + Math.floor(z / 28); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
    const o = new Float32Array(d.length), q = []; let n = 0; for (const l of m.values()) { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9], de = n; for (const i of l) for (let j = 0; j < 30; j++) { const v = d[i + j], e = j % 10; o[n++] = v; if (e < 3) { a[e] = Math.min(a[e], v); b[e] = Math.max(b[e], v); } } q.push([de / 10, (n - de) / 10, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2 + .3]); }
    return { ...vaoMesh(o), q };
  }
  const visto = (pl, x, y, z, r) => { for (const p of pl) if (p[0] * x + p[1] * y + p[2] * z + p[3] < -r) return false; return true; };
  function partes(g, pl) { let de = 0, n = 0; gl.bindVertexArray(g.a); for (const q of g.q) { if (!visto(pl, q[2], q[3], q[4], q[5])) continue; if (q[0] === de + n) n += q[1]; else { if (n) gl.drawArrays(gl.TRIANGLES, de, n); [de, n] = q; } } if (n) gl.drawArrays(gl.TRIANGLES, de, n); }
  const planos = m => [[1, 0], [-1, 0], [1, 1], [-1, 1]].map(([s, i]) => { const p = [0, 4, 8, 12].map(k => m[k + 3] + s * m[k + i]), l = Math.hypot(p[0], p[1], p[2]); return p.map(x => x / l); });
  function vaoMesh(d) { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = buf(new Float32Array(d)); attr(0, b, 3, 40, 0); attr(1, b, 3, 40, 12); attr(2, b, 4, 40, 24); return { a, n: d.length / 10 }; }

  function noise3() { // ruído celular em azulejo 64³ para as nuvens
    const N = 64, o = new Uint8Array(N ** 3), r = rng(5), oct = [4, 8, 16].map(c => { const p = new Float32Array(c ** 3 * 3); for (let i = 0; i < p.length; i++) p[i] = r(); return [c, p]; }), wt = [.58, .28, .14];
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let q = 0; q < 3; q++) { const [c, p] = oct[q], X = (x + .5) / N * c, Y = (y + .5) / N * c, Z = (z + .5) / N * c, ix = X | 0, iy = Y | 0, iz = Z | 0; let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = ((iz + k + c) % c * c + (iy + j + c) % c) * c + (ix + i + c) % c, dx = ix + i + p[a * 3] - X, dy = iy + j + p[a * 3 + 1] - Y, dz = iz + k + p[a * 3 + 2] - Z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } s += wt[q] * (1 - Math.min(1, Math.sqrt(m) / 1.05)); } o[(z * N + y) * N + x] = clamp(s * 1.45, 0, 1) * 255; }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, N, N, N, 0, gl.RED, gl.UNSIGNED_BYTE, o); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR); return t;
  }
  function noise2() { const N = 256, o = new Uint8Array(N * N), r = rng(9), L = [8, 16, 32, 64].map(c => [c, Float32Array.from({ length: c * c }, r)]); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (const [c, g] of L) { const X = x / N * c, Y = y / N * c, i = X | 0, j = Y | 0, u = sstep(0, 1, X - i), v = sstep(0, 1, Y - j), q = (a, b) => g[(b % c) * c + a % c]; s += a * lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v); a *= .55; } o[y * N + x] = clamp((s / 1.0 - .5) * 1.5 + .5, 0, 1) * 255; }
    const t = tex(N, N, gl.R8, gl.RED, gl.UNSIGNED_BYTE, o, gl.LINEAR_MIPMAP_LINEAR, gl.REPEAT); gl.generateMipmap(gl.TEXTURE_2D); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }

  function plant() { // posições fixas; quem está vivo é decidido em game.js
    const r = rng(2024); for (let cz = 0; cz < W; cz++) for (let cx = 0; cx < W; cx++) { const i = idx(cx, cz) * 4; iA[i] = (cx + .5 + (r() - .5) * .86) * CELL - HALF; iA[i + 1] = (cz + .5 + (r() - .5) * .86) * CELL - HALF; iA[i + 2] = r(); iA[i + 3] = .86 + r() * .26; }
  }

  async function init(canvas, tick) {
    cv = canvas; gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('webgl2');
    hdr11 = !!gl.getExtension('EXT_color_buffer_float'); hdr = hdr11 || !!gl.getExtension('EXT_color_buffer_half_float'); // alguns celulares só têm a segunda
    gl.getExtension('OES_texture_float_linear'); aniso = gl.getExtension('EXT_texture_filter_anisotropic'); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    for (const [n, v, f] of [['wheat', SH.wheatV, SH.wheatF], ['ground', SH.groundV, SH.groundF], ['mesh', SH.meshV, SH.meshF], ['depth', SH.depthV, SH.depthF], ['bird', SH.birdV, SH.birdF], ['part', SH.partV, SH.partF], ['mote', SH.moteV, SH.partF], ['wave', SH.waveV, SH.waveF], ['bake', SH.quadV, SH.bakeF], ['sky', SH.skyV, SH.skyF], ['down', SH.quadV, SH.downF], ['up', SH.quadV, SH.upF], ['comp', SH.quadV, SH.compF]]) prog(n, v, f);
    await tick(.15); for (const k in P) { finishProg(P[k]); } await tick(.35);
    T.n3 = noise3(); await tick(.6); T.n2 = noise2(); plant(); await tick(.72);
    B.pk = buf(pk, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    B.wheat = [0, 1, 2].map(l => trigoVao(wheatGeo(l)));
    { const p = [0, 0], ix = [], NR = 110, NA = 180; for (let i = 1; i <= NR; i++) { const rr = i < 62 ? i * 1.5 : 91.5 * 1.045 ** (i - 61); for (let k = 0; k < NA; k++) { const a = k / NA * 6.28318; p.push(Math.cos(a) * rr, Math.sin(a) * rr); const c = 1 + (i - 1) * NA + k, d = 1 + (i - 1) * NA + (k + 1) % NA; if (i === 1) ix.push(0, d, c); else ix.push(c - NA, d - NA, c, d - NA, d, c); } } const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(p)), 2); buf(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER); B.ground = { a, n: ix.length }; }
    cenario = scenery(); B.scene = quadras(cenario); B.sails = vaoMesh(sails()); B.scythe = vaoMesh(scythe()); B.paper = vaoMesh(paper()); B.obj = { cervo: vaoMesh(cervo()), porta: vaoMesh(porta()), piano: vaoMesh(piano()), janela: vaoMesh(janela()), desenho: vaoMesh(desenho()), seca: vaoMesh(seca()), lampiao: vaoMesh(lampiao()) }; await tick(.85);
    { const a = gl.createVertexArray(), g = birdGeo(); gl.bindVertexArray(a); const b = buf(new Float32Array(g)); attr(0, b, 3, 16, 0); attr(1, b, 1, 16, 12); B.birdI = buf(bd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.birdI, 4, 32, 0, 1); attr(4, B.birdI, 4, 32, 16, 1); B.bird = { a, n: g.length / 4 }; }
    { const a = gl.createVertexArray(), g = ratGeo(); gl.bindVertexArray(a); const b = buf(new Float32Array(g)); attr(0, b, 3, 16, 0); attr(1, b, 1, 16, 12); B.ratI = buf(rd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.ratI, 4, 32, 0, 1); attr(4, B.ratI, 4, 32, 16, 1); B.rat = { a, n: g.length / 4 }; }
    { const a = gl.createVertexArray(); gl.bindVertexArray(a); B.quad = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); attr(0, B.quad, 2); B.partI = buf(pd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.partI, 4, 36, 0, 1); attr(4, B.partI, 4, 36, 16, 1); attr(5, B.partI, 1, 36, 32, 1); B.part = a; B.mote = gl.createVertexArray(); gl.bindVertexArray(B.mote); attr(0, B.quad, 2); }
    { const p = []; for (let i = 0; i <= 80; i++) for (const y of [0, .5]) p.push(i / 40 - 1, y ? 1 : 0); const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(p)), 2); B.wave = { a, n: p.length / 2 }; }
    B.none = gl.createVertexArray(); gl.bindVertexArray(null);
    T.field = tex(W, W, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, field);
    sombra('sh', [1024, 2048, 2048, 4096][q]);
    T.sky = []; FB.sky = []; T.sz = []; panorama(0); panorama(1);
    resize(); await tick(.9);
  }

  function sombra(n, z) { // mapa de sombra de lado z
    if (T[n]) { gl.deleteTexture(T[n]); gl.deleteFramebuffer(FB[n]); } T[n] = gl.createTexture(); T[n + 'z'] = z; gl.bindTexture(gl.TEXTURE_2D, T[n]); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, z, z); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    FB[n] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB[n]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T[n], 0); gl.drawBuffers([gl.NONE]); fr = 0;
  }
  const ceuT = () => { const m = gl.getParameter(gl.MAX_TEXTURE_SIZE); return ultra() && !FONE && m >= 8192 ? [6144, 1152] : [Math.min(FONE ? 2048 : 4096, m), 768]; };
  function panorama(i) { // só recria se o tamanho mudou
    const [w, h] = ceuT(); if (T.sz[i]?.[0] === w) return; if (T.sky[i]) { gl.deleteTexture(T.sky[i]); gl.deleteFramebuffer(FB.sky[i]); }
    const t = hdr && !hdr11 ? tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT) : hdr ? tex(w, h, gl.R11F_G11F_B10F, gl.RGB, gl.HALF_FLOAT) : tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); T.sky[i] = t; T.sz[i] = [w, h]; FB.sky[i] = fbo(t);
  }
  // ---------- Ultra: só é montado na primeira vez que alguém liga ----------
  function folhas() { // folhas soltas sobre as copas, a partir dos triângulos do próprio cenário
    const r = rng(31), d = cenario, o = []; for (let i = 0; i < d.length; i += 30) { if (d[i + 9] !== 3) continue; const P0 = [d[i], d[i + 1], d[i + 2]], A = V.sub([d[i + 10], d[i + 11], d[i + 12]], P0), B2 = V.sub([d[i + 20], d[i + 21], d[i + 22]], P0), n = [d[i + 3], d[i + 4], d[i + 5]], perto = Math.hypot(P0[0] - BANCO.x, P0[2] - BANCO.z) < 9, q = perto ? 22 : Math.hypot(P0[0], P0[2]) < 125 ? 4 : 2, s0 = perto ? .13 : .24;
      for (let j = 0; j < q; j++) { let u = r(), w = r(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const up = r() * (perto ? .26 : .2), c = [0, 1, 2].map(k => P0[k] + A[k] * u + B2[k] * w + n[k] * up), t = V.norm(V.cross(n, [r() - .5, r() - .5, r() - .5])), b = V.norm(V.cross(n, t).map((x, k) => x + n[k] * (r() * 1.4 - .5))), s = s0 * (.6 + r() * .8), m = V.norm(n.map(x => x + (r() - .5) * .5)), f = .72 + r() * .62, col = [d[i + 6] * f * (1 + r() * .22), d[i + 7] * f, d[i + 8] * f * .9], a = c.map((x, k) => x - b[k] * s), e = c.map((x, k) => x + b[k] * s), g = c.map((x, k) => x + t[k] * s * .45), h = c.map((x, k) => x - t[k] * s * .45); for (const p of [a, g, e, a, e, h]) o.push(p[0], p[1], p[2], m[0], m[1], m[2], col[0], col[1], col[2], 3.25); } } return o;
  }
  function montaUltra() {
    const U = '#define ULTRA\n' + (FONE ? '#define CEL\n' : ''), nomes = [['wheat', SH.wheatV, SH.wheatF], ['ground', SH.groundV, SH.groundF], ['mesh', SH.meshV, SH.meshF], ['grass', SH.grassV, SH.grassF], ['aux', SH.quadV, SH.auxF]]; for (const [n, v, f] of nomes) prog(n + 'U', v, f, U); prog('trigoZ', SH.wheatV, SH.depthF, '#define DEPTH\n'); prog('blur', SH.quadV, SH.blurF); prog('copy', SH.quadV, SH.copyF); for (const n of [...nomes.map(x => x[0] + 'U'), 'trigoZ', 'blur', 'copy']) finishProg(P[n]);
    B.folhas = quadras(folhas()); B.wheatU = trigoVao(wheatGeo(0, true));
    { const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array([-1, 0, 1, 0, -.8, .4, .8, .4, -.5, .75, .5, .75, 0, 1, /* de longe */ -1, 0, 1, 0, -.68, .56, .68, .56, 0, 1])), 2); B.grass = a; } gl.bindVertexArray(null); const er = gl.getError(); if (er) throw new Error('gl ' + er);
  }
  let RW = 0, RH = 0;
  function resize() {
    const dpr = (q === 3 ? clamp(devicePixelRatio || 1, 1.25, 2) : Math.min(devicePixelRatio || 1, [FONE ? 1.25 : .8, 1.25, 1.5][q])), w = Math.max(2, cv.clientWidth * dpr * scale | 0), h = Math.max(2, cv.clientHeight * dpr * scale | 0); if (w === RW && h === RH && FB.smp === samples && !!T.dep === ultra()) return; RW = w; RH = h; FB.smp = samples; cv.width = w; cv.height = h;
    for (const t of [T.res, ...(T.bl || [])]) t && gl.deleteTexture(t); for (const f of [FB.ms, FB.res, ...(FB.bl || [])]) f && gl.deleteFramebuffer(f); for (const r of [B.rc, B.rd]) r && gl.deleteRenderbuffer(r);
    const F = hdr ? gl.RGBA16F : gl.RGBA8, ty = hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, ms = Math.min(samples, gl.getInternalformatParameter(gl.RENDERBUFFER, F, gl.SAMPLES)?.[0] || 0);
    FB.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); B.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, B.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, F, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, B.rc);
    B.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, B.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, B.rd);
    T.res = tex(w, h, F, gl.RGBA, ty); FB.res = fbo(T.res); T.bl = []; FB.bl = []; T.bs = []; for (let i = 1; i <= 5; i++) { const a = Math.max(1, w >> i), b = Math.max(1, h >> i); T.bl.push(tex(a, b, F, gl.RGBA, ty)); FB.bl.push(fbo(T.bl[i - 1])); T.bs.push([a, b]); }
    for (const t of [T.dep, ...(T.aux || [])]) t && gl.deleteTexture(t); for (const f of [FB.dep, ...(FB.aux || [])]) f && gl.deleteFramebuffer(f); T.dep = T.aux = FB.dep = FB.aux = null;
    if (ultra()) { T.dep = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T.dep); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, w, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); FB.dep = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.dep); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T.dep, 0); gl.drawBuffers([gl.NONE]); T.aux = [0, 1].map(() => tex(w >> 1, h >> 1, F, gl.RGBA, ty)); FB.aux = T.aux.map(fbo); }
  }

  // ---------- céu em faixas ----------
  function bake(n) {
    const back = 1 - vol.cur; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sky[back]); const [PW, PH] = T.sz[back]; gl.viewport(0, 0, PW, PH); gl.enable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(B.none); const p = vol.pal;
    use('bake', { uN: T.n3, uSun: p.sun, uZen: p.zen, uHor: p.hor, uGlow: p.glow, uCl: p.cl, uCs: p.cs, uCT: vol.ct, uCov: p.cov, uNight: p.night });
    for (let i = 0; i < n && vol.strip < STR; i++) { const w = PW / STR; gl.scissor(vol.strip * w, 0, w, PH); gl.drawArrays(gl.TRIANGLES, 0, 3); vol.strip++; } gl.disable(gl.SCISSOR_TEST);
  }
  let filaCeu = Promise.resolve(); const skyNow = tick => filaCeu = filaCeu.then(() => assaCeu(tick)); // uma troca de cada vez
  async function assaCeu(tick) { // assa os dois panoramas em pedaços, para não travar a placa de vídeo
    vol.busy = true; vol.pal = pal; for (let k = 0; k < 2; k++) { vol.strip = 0; panorama(1 - vol.cur); while (vol.strip < STR) { bake(4); await tick((k * STR + vol.strip) / (2 * STR)); } vol.cur = 1 - vol.cur; vol.ct += .035; } vol.mix = 0; vol.busy = false; }
  function skyStep(dt) { // sempre em transição suave da textura atual para a próxima
    if (vol.busy) return;
    if (vol.strip < STR) { if (!vol.strip) { vol.pal = pal; } bake(1); vol.mix = 0; return; }
    vol.mix += dt / 9; if (vol.mix >= 1) { vol.cur = 1 - vol.cur; vol.mix = 0; vol.strip = 0; vol.ct += .035; }
  }

  const lavoura = (x, z, r) => { // o quadrado inteiro é terra plantada?
    const a = Math.floor((x - r + HALF) / CELL) - 1, b = Math.floor((x + r + HALF) / CELL) + 1, c = Math.floor((z - r + HALF) / CELL) - 1, d = Math.floor((z + r + HALF) / CELL) + 1; if (a < 1 || c < 1 || b > W - 2 || d > W - 2) return false; for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) if (field[(j * W + i) * 4 + 2]) return false; return true; };
  function setState(i, t, k, cx, cz) { iS[i * 2] = t; iS[i * 2 + 1] = k; dirty.add(i >> 8); const f = (cz * W + cx) * 4; field[f] = k ? 0 : 255; field[f + 1] = k === 2 ? 255 : 0; field[f + 2] = k === 3 ? 255 : 0; fieldDirty = true; }
  let fr = 0, sm = null, smPal = null;

  function frame(s) { // s: estado do quadro vindo de game.js
    resize(); fr++; const t = s.t;
    arrumaCampo(t, s.flor);
    if (fieldDirty && fr % 2) { gl.bindTexture(gl.TEXTURE_2D, T.field); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, W, gl.RGBA, gl.UNSIGNED_BYTE, field); fieldDirty = false; }
    skyStep(s.dt);
    // câmera
    const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch); cam.e = s.eye; cam.f = [sy * cp, sp, -cy * cp]; cam.r = [cy, 0, sy]; cam.u = V.cross(cam.r, cam.f);
    const asp = RW / RH, fov = (asp > 1 ? .98 : 1.15) * (s.zoom || 1); cam.tan = [Math.tan(fov / 2) * asp, Math.tan(fov / 2)]; const vp = cam.vp = M.mul(M.persp(fov, asp, .06, 900), M.view(cam.e, cam.r, cam.u, cam.f)), pl = planos(vp);
    // sombra
    const sl = pal.sun, sr = V.norm(V.cross([0, 1, 0], sl)).map(x => x), su = V.cross(sl, sr); const UL = ultra(), sombraJa = fr < 4 || !sm || fr % (q ? 3 : 4) === 1, sc = [sl[0] * 150, sl[1] * 150, sl[2] * 150]; if (sombraJa) sm = M.mul(M.ortho(88, 1, 330), M.view(sc, sr.map(x => -x), su, sl.map(x => -x)));
    const mill = M.mul(M.mul(M.tr(MILL.x, hgt(MILL.x, MILL.z), MILL.z), M.ry(.55)), M.mul(M.tr(0, 8, 2.95), M.rz(t * .32))), I = M.tr(0, 0, 0);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE);
    if (sombraJa) { // o mapa grande só muda com o sol e as pás: um quadro a cada três basta
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sh); gl.viewport(0, 0, T.shz, T.shz); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE); use('depth', { uSM: sm, uM: I }); gl.bindVertexArray(B.scene.a); gl.drawArrays(gl.TRIANGLES, 0, B.scene.n); use('depth', { uSM: sm, uM: mill }); gl.bindVertexArray(B.sails.a); gl.drawArrays(gl.TRIANGLES, 0, B.sails.n); if (UL) { use('depth', { uSM: sm, uM: I }); gl.bindVertexArray(B.folhas.a); gl.drawArrays(gl.TRIANGLES, 0, B.folhas.n); } gl.enable(gl.CULL_FACE); }
    if (UL && (!FONE || fr % 2 || fr < 4)) { // sombra de perto, com cada espiga (no celular, um quadro sim, outro não); o centro anda de texel em texel para não tremer
      const H = 21, tx = 2 * H / T.snz, c0 = [s.eye[0] + cam.f[0] * 12, hgt(s.eye[0], s.eye[2]), s.eye[2] + cam.f[2] * 12], a = Math.round(V.dot(c0, sr) / tx) * tx, b = Math.round(V.dot(c0, su) / tx) * tx, z = V.dot(c0, sl), C = [0, 1, 2].map(i => sr[i] * a + su[i] * b + sl[i] * (z + 70)); sn = M.mul(M.ortho(H, 1, 140), M.view(C, sr.map(x => -x), su, sl.map(x => -x)));
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sn); gl.viewport(0, 0, T.snz, T.snz); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE); const ps = planos(sn), so = Math.min(12, 1.5 * Math.hypot(sl[0], sl[2]) / Math.max(sl[1], .05)); use('depth', { uSM: sn, uM: I }); partes(B.scene, ps); partes(B.folhas, ps); for (const [g, m] of [[B.sails, mill], ...s.papers.map(m => [B.paper, m]), ...s.objs.map(([k, m]) => [B.obj[k], m || I])]) { use('depth', { uSM: sn, uM: m }); gl.bindVertexArray(g.a); gl.drawArrays(gl.TRIANGLES, 0, g.n); }
      use('trigoZ', { uVP: sn, uEye: cam.e, uT: t, uAim: s.aim, uGrow: s.grow, uFlor: s.flor, uRaj: s.raj, uFar: 0 }); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); let va = null; // fica o bloco cuja sombra cai no que se vê, mesmo com o trigo fora da tela
      for (let c = 0; c < CN * CN; c++) { const x = (c % CN + .5) * CH * CELL - HALF, z = ((c / CN | 0) + .5) * CH * CELL - HALF, y = hgt(x, z) + .5; if (!visto(ps, x, y, z, 4.5) || !visto(pl, x, y, z, 4.5 + so)) continue; const g = B.wheat[Math.hypot(x - cam.e[0], z - cam.e[2]) < (FONE ? leve ? 5 : 9 : 15) ? 1 : 2]; if (g !== va) { va = g; gl.bindVertexArray(g.a); } bloco(g, c, g === B.wheat[2]); } gl.enable(gl.CULL_FACE); }
    const com = { uVP: vp, uSM: sm, uEye: cam.e, uSun: pal.sun, uSunC: pal.sunC, uAmb: pal.amb, uFog: pal.fog, uT: t, uFogD: pal.fogD, uShadow: T.sh, uSN: sn, uShN: UL ? T.sn : T.sh, uAim: s.aim, uR: cam.r, uU: cam.u, uTree: pal.tree };
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); gl.viewport(0, 0, RW, RH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    use('mesh', { ...com, uM: I, uNoSh: 0 }); partes(B.scene, pl); use('mesh', { uM: mill }); gl.bindVertexArray(B.sails.a); gl.drawArrays(gl.TRIANGLES, 0, B.sails.n);
    gl.disable(gl.CULL_FACE); if (UL) { use('mesh', { uM: I }); partes(B.folhas, pl); }
    // trigo: blocos visíveis, do mais perto ao mais longe
    const cs = CH * CELL, L0 = [6, 10, 15, FONE ? leve ? 7 : 11 : 20][q], L1 = [18, 30, 44, FONE ? leve ? 20 : 36 : 62][q], list = [[], [], []];
    for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) { const x = (i + .5) * cs - HALF, z = (j + .5) * cs - HALF, y = hgt(x, z) + .5; if (!visto(pl, x, y, z, 4.3)) continue; const d = Math.hypot(x - cam.e[0], z - cam.e[2]), c = j * CN + i, l = d < L0 ? 0 : d < L1 ? 1 : 2; if (l === 2 && !cont[c * 4]) continue; list[l].push([d, c]); }
    use('wheat', { ...com, uW1: pal.w1, uW2: pal.w2, uW3: pal.w3, uSoil: pal.soil, uStem: pal.stem, uGr: pal.g2, uGold: s.gold, uGrow: s.grow, uFlor: s.flor, uRaj: s.raj, uCanto: s.canto, uFar: 0 });
    for (let l = 0; l < 3; l++) { const g = UL && !l ? B.wheatU : B.wheat[l]; if (!list[l].length) continue; if (l === 2) gl.uniform1f(uso.u.uFar[0], 1); list[l].sort((a, b) => a[0] - b[0]); gl.bindVertexArray(g.a); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); for (const [, c] of list[l]) bloco(g, c, l === 2); }
    if (UL) { // canteiros de 25 × 25 folhas, só os que estão na tela e fora da lavoura; antes do chão, que assim nem é calculado por baixo delas
      use('grass', { ...com, uField: T.field, uNoise: T.n2, uG1: pal.g1, uG2: pal.g2, uF: cam.f, uHalf: HALF, uRaj: s.raj }); gl.bindVertexArray(B.grass); const L = 25, S = .115, tl = L * S, ex = Math.floor(cam.e[0] / S / L), ez = Math.floor(cam.e[2] / S / L), ub = uso.u.uBase[0];
      for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const x = (ex + i + .5) * tl, z = (ez + j + .5) * tl, d = Math.hypot(x - cam.e[0], z - cam.e[2]); if (d > 25.1 || !visto(pl, x, hgt(x, z) + .2, z, 2.8) || lavoura(x, z, tl / 2)) continue; gl.uniform2f(ub, (ex + i) * L, (ez + j) * L); if (d < 11) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 7, 625); else gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 7, 5, 625); } }
    use('ground', { ...com, uField: T.field, uNoise: T.n2, uSoil: pal.soil, uG1: pal.g1, uG2: pal.g2, uW2: pal.w2, uHalf: HALF }); gl.bindVertexArray(B.ground.a); gl.drawElements(gl.TRIANGLES, B.ground.n, gl.UNSIGNED_SHORT, 0);
    if (s.birds) { gl.bindBuffer(gl.ARRAY_BUFFER, B.birdI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bd, 0, s.birds * 8); use('bird', { ...com, uFur: [.012, .010, .014] }); gl.bindVertexArray(B.bird.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, B.bird.n, s.birds); }
    if (s.rats) { gl.bindBuffer(gl.ARRAY_BUFFER, B.ratI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, rd, 0, s.rats * 8); use('bird', { ...com, uFur: [.30, .20, .15] }); gl.bindVertexArray(B.rat.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, B.rat.n, s.rats); }
    for (const m of s.papers) { use('mesh', { ...com, uM: m, uNoSh: 0 }); gl.bindVertexArray(B.paper.a); gl.drawArrays(gl.TRIANGLES, 0, B.paper.n); }
    for (const [k, m] of s.objs) { use('mesh', { ...com, uM: m || I, uNoSh: 0 }); gl.bindVertexArray(B.obj[k].a); gl.drawArrays(gl.TRIANGLES, 0, B.obj[k].n); }
    gl.depthFunc(gl.LEQUAL); gl.depthMask(false); use('sky', { uNev: pal.nev || 0, uA: T.sky[vol.cur], uB: T.sky[1 - vol.cur], uMix: vol.strip < STR || vol.busy ? 0 : vol.mix, uNight: pal.night, uEcl: pal.ecl, uF: cam.f, uR: cam.r, uU: cam.u, uSun: pal.sun, uSunC: pal.sunC, uFog: pal.fog, uTan: cam.tan }); gl.bindVertexArray(B.none); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
    // translúcidos (alfa pré-multiplicado)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const w of s.waves) { use('wave', { ...com, uWv: [w.x, w.z, w.r, w.a], uWd: [w.yaw, w.half] }); gl.bindVertexArray(B.wave.a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, B.wave.n); }
    use('mote', { ...com, uMote: pal.mote.map(x => x * .8), uFly: pal.night }); gl.bindVertexArray(B.mote); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, [110, 260, 260, 620][q]);
    if (s.parts) { gl.bindBuffer(gl.ARRAY_BUFFER, B.partI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pd, 0, s.parts * 9); use('part', com); gl.bindVertexArray(B.part); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.parts); }
    if (UL) { // oclusão e raios de sol, antes da foice entrar na frente
      const w = RW >> 1, h = RH >> 1; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, FB.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, FB.dep); gl.blitFramebuffer(0, 0, RW, RH, 0, 0, RW, RH, gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, w, h); gl.bindVertexArray(B.none);
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.aux[0]); use('aux', { ...com, uD: T.dep, uF: cam.f, uTan: cam.tan, uFeixe: .0042 }); gl.drawArrays(gl.TRIANGLES, 0, 3);
      for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, FB.aux[1 - i]); use('blur', { uS: T.aux[i], uD: T.dep, uPx: i ? [0, 1 / h] : [1 / w, 0] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); gl.viewport(0, 0, RW, RH); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.SRC_ALPHA, gl.ZERO, gl.ONE); use('copy', { uS: T.aux[0] }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
    }
    gl.disable(gl.BLEND); gl.depthMask(true);
    if (s.scythe) { gl.clear(gl.DEPTH_BUFFER_BIT); const C = new Float32Array([...cam.r, 0, ...cam.u, 0, ...cam.f.map(x => -x), 0, ...cam.e, 1]); use('mesh', { ...com, uM: M.mul(C, s.scythe), uNoSh: 1, uLam: s.foice.lam, uCabo: s.foice.cabo, uBri: s.foice.bri }); gl.bindVertexArray(B.scythe.a); gl.drawArrays(gl.TRIANGLES, 0, B.scythe.n); }
    // pós
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, FB.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, FB.res); gl.blitFramebuffer(0, 0, RW, RH, 0, 0, RW, RH, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(B.none); let src = T.res, sw = RW, sh = RH;
    for (let i = 0; i < 5; i++) { const [w, h] = T.bs[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.bl[i]); gl.viewport(0, 0, w, h); use('down', { uS: src, uPx: [.5 / sw * 2, .5 / sh * 2], uTh: i ? 0 : .62 + .5 * (1 - pal.night) }); gl.drawArrays(gl.TRIANGLES, 0, 3); src = T.bl[i];[sw, sh] = [w, h]; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = 4; i > 0; i--) { const [w, h] = T.bs[i - 1], [a, b] = T.bs[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.bl[i - 1]); gl.viewport(0, 0, w, h); use('up', { uS: T.bl[i], uPx: [1 / a, 1 / b], uGain: .85 }); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.disable(gl.BLEND);
    const e = cam.e, sp4 = project(e[0] + pal.sun[0] * 500, e[1] + pal.sun[1] * 500, e[2] + pal.sun[2] * 500), fz = sp4 ? sstep(1.5, .7, Math.max(Math.abs(sp4[0]), Math.abs(sp4[1]))) : 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, RW, RH); use('comp', { uS: T.res, uB: T.bl[0], uSunS: sp4 ? [sp4[0] * .5 + .5, sp4[1] * .5 + .5, fz] : [0, 0, 0], uTint: pal.tint, uT: t, uExp: pal.exp, uDim: s.dim, uAsp: asp, uHour: s.hour }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (UL && prova) { prova--; if (gl.getError() || gl.isContextLost()) ruim = true; } // os primeiros quadros do Ultra são conferidos
  }
  function project(x, y, z) { const m = cam.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return w > 0 ? [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w] : null; }
  return {
    init, frame, blocos: { cont, pk, arrumaCampo }, visto, planos, idx, iA, iS, field, chunkAlive, setState, pd, bd, rd, PMAX, cam, skyNow,
    setPal(p) { pal = p; }, get pal() { return pal; }, get size() { return [RW, RH]; },
    get scale() { return scale; }, set scale(v) { scale = v; }, get leve() { return leve; }, set leve(v) { leve = v; }, get q() { return q; }, get ruim() { return ruim; }, quality(n) { // 0 baixo, 1 médio, 2 alto, 3 ultra; devolve o nível que de fato ficou
      if (n === 3 && !pronto) { if (!hdr) n = 2; else try { montaUltra(); pronto = true; } catch (e) { console.warn('Ultra indisponível:', e.message); n = 2; } }
      q = n; samples = [0, 2, 4, FONE ? 2 : 4][n]; const z = Math.min([1024, 2048, 2048, FONE ? 2048 : 4096][n], gl.getParameter(gl.MAX_TEXTURE_SIZE)); if (T.shz !== z) sombra('sh', z); if (n === 3) { if (!T.sn) sombra('sn', FONE ? 2048 : 4096); for (let i = 0; i < 9 && gl.getError(); i++); prova = 3; ruim = false; } else if (T.sn) { gl.deleteTexture(T.sn); gl.deleteFramebuffer(FB.sn); T.sn = FB.sn = null; }
      return n; }, get ceuMudou() { return T.sz[vol.cur][0] !== ceuT()[0]; },
    markAll() { for (let i = 0; i < CN * CN; i++) dirty.add(i); fieldDirty = true; }, read() { const p = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); return gl.getError(); }
  };
})();
