'use strict';
// Trilha generativa e efeitos: tudo sintetizado aqui, nenhum arquivo de som.
// É uma valsa lenta com seções escritas à mão (A, A', B, C), tocada por piano de feltro, harpa, flauta e cordas.
const Snd = (() => {
  let ac, out, music, fx, verb, amb, timer, noiseBuf;
  let nextBar = 0, bar = 0, step = 0, chord = null, season = 0, on = false, mood = 0;
  const vol = { music: .8, fx: .8 };
  const mtof = m => 440 * 2 ** ((m - 69) / 12);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const KEY = [0, -3, -5, 2, -2], BPM = [84, 77, 69, 88, 64];

  // baixo, vozes
  const C = {
    D: [38, [50, 57, 62, 66]], Ac: [37, [52, 57, 61, 64]], Bm: [35, [50, 54, 59, 62]], G: [43, [50, 55, 59, 62]],
    Em: [40, [52, 55, 59, 62]], Fs: [42, [49, 54, 57, 61]], A: [45, [52, 57, 61, 64]], GM: [43, [54, 59, 62, 66]],
    Df: [42, [50, 57, 62, 66]], As: [45, [52, 57, 62, 64]]
  };
  // cada compasso: lista de [nota, tempos]; 0 = pausa
  const S = {
    I: { c: ['D', 'GM', 'D', 'GM', 'Bm', 'GM', 'Em', 'As'], m: [] },
    A: { c: ['D', 'Ac', 'Bm', 'G', 'D', 'Em', 'GM', 'A'],
      m: [[[66, 2], [69, 1]], [[64, 1], [66, 1], [64, 1]], [[62, 2], [66, 1]], [[71, 3]], [[69, 2], [66, 1]], [[67, 1], [66, 1], [64, 1]], [[62, 2], [64, 1]], [[64, 3]]] },
    A2: { c: ['D', 'Ac', 'Bm', 'G', 'Df', 'G', 'A', 'D'],
      m: [[[66, 1.5], [67, .5], [69, 1]], [[73, 2], [71, 1]], [[69, 1], [66, 2]], [[67, 1], [71, 2]], [[69, 1.5], [67, .5], [66, 1]], [[67, 1], [66, 1], [62, 1]], [[64, 2], [61, 1]], [[62, 3]]] },
    B: { c: ['Bm', 'Fs', 'G', 'D', 'Bm', 'Fs', 'Em', 'A'],
      m: [[[74, 2], [73, 1]], [[69, 2], [73, 1]], [[71, 1], [69, 1], [67, 1]], [[66, 2], [69, 1]], [[74, 2], [76, 1]], [[73, 2], [69, 1]], [[71, 1], [67, 1], [64, 1]], [[69, 3]]] },
    C: { c: ['GM', 'Df', 'Em', 'Bm', 'GM', 'D', 'As', 'A'],
      m: [[[78, 3]], [[76, 1], [74, 2]], [[71, 2], [74, 1]], [[73, 1], [71, 1], [66, 1]], [[74, 3]], [[69, 2], [66, 1]], [[69, 3]], [[64, 2], [0, 1]]] }
  };
  // seção, instrumento da melodia, arpejo, cordas (0..1), contracanto
  const FORM = [['I', '', 'harp', .5], ['A', 'piano', 'harp', .5], ['A2', 'piano', 'harp', .8], ['B', 'flute', 'harp', 1], ['A2', 'piano', 'piano', .7],
    ['I', '', 'piano', .6], ['C', 'flute', 'harp', 1], ['B', 'piano', 'harp', 1, 1], ['A2', 'harp', 'piano', .8], ['C', 'piano', '', .9], ['A', 'flute', 'harp', .9], ['A2', 'piano', 'harp', .8, 1]];

  // ---- instrumentos pré-calculados por nota ----
  const cache = {};
  function piano(m) {
    const k = 'p' + m; if (cache[k]) return cache[k];
    const sr = ac.sampleRate, f = mtof(m), len = sr * 4.5 | 0, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    for (let h = 1; h <= 8; h++) for (const det of [-.35, .35]) {
      const fh = h * f * Math.sqrt(1 + .0004 * h * h) + det * (.5 + h * .1); if (fh > 9000) continue;
      const w = 2 * Math.PI * fh / sr, amp = .5 / h ** 1.75 * (h === 2 ? .75 : 1), tau = sr * 2.1 / (1 + .55 * h) * (300 / f) ** .35;
      const c = 2 * Math.cos(w), dec = Math.exp(-1 / tau); let y1 = 0, y2 = -Math.sin(w), e = amp;
      for (let i = 0; i < len; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; d[i] += y * e; e *= dec; }
    }
    const at = sr * .009; let lp = 0;
    for (let i = 0; i < sr * .03; i++) { lp += ((Math.random() * 2 - 1) - lp) * .06; d[i] += lp * .35 * (1 - i / (sr * .03)); }
    for (let i = 0; i < at; i++) d[i] *= i / at;
    for (let i = 0; i < 4000; i++) d[len - 1 - i] *= i / 4000;
    return cache[k] = { b, r: 1 };
  }
  function harp(m) {
    const k = 'h' + m; if (cache[k]) return cache[k];
    const sr = ac.sampleRate, f = mtof(m), N = Math.max(2, Math.round(sr / f - .5)), len = sr * 3.2 | 0, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    const l = new Float32Array(N); let p = 0; const soft = .28;
    for (let i = 0; i < N; i++) { p += ((Math.random() * 2 - 1) - p) * soft; l[i] = p; }
    let avg = 0; for (const x of l) avg += x / N; let mx = 0; for (let i = 0; i < N; i++) { l[i] -= avg; mx = Math.max(mx, Math.abs(l[i])); }
    const g = .9985 ** (220 / f) ; let i0 = 0;
    for (let i = 0; i < len; i++) { const j = (i0 + 1) % N, v = l[i0]; d[i] = v / mx * .6; l[i0] = g * .5 * (v + l[j]); i0 = j; }
    for (let i = 0; i < 90; i++) d[i] *= i / 90;
    for (let i = 0; i < 4000; i++) d[len - 1 - i] *= i / 4000;
    return cache[k] = { b, r: f * (N + .5) / sr };
  }
  function hit(kind, m, t, v, pan = 0, dest = music, wet = .35) {
    const s = (kind === 'harp' ? harp : piano)(m), n = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(), w = ac.createGain();
    n.buffer = s.b; n.playbackRate.value = s.r; g.gain.value = v; p.pan.value = pan; w.gain.value = wet;
    n.connect(g).connect(p); p.connect(dest); p.connect(w).connect(dest === music ? verb : amb.fxVerb); n.start(Math.max(t, ac.currentTime));
    n.onended = () => { p.disconnect(); w.disconnect(); };
  }
  function flute(m, t, dur, v) {
    const f = mtof(m), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain(), vb = ac.createOscillator(), vg = ac.createGain(), w = ac.createGain();
    o.frequency.setValueAtTime(f * .985, t); o.frequency.exponentialRampToValueAtTime(f, t + .09); o2.frequency.value = f * 2; g2.gain.value = .13;
    vb.frequency.value = 4.9; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .0055, t + Math.min(.7, dur)); vb.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    const n = ac.createBufferSource(), bp = ac.createBiquadFilter(), ng = ac.createGain(); n.buffer = noiseBuf; n.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 1.5; bp.Q.value = 2.5; ng.gain.value = .05;
    n.connect(bp).connect(ng).connect(g); o.connect(g); o2.connect(g2).connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .13); g.gain.linearRampToValueAtTime(v * .8, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur + .22);
    w.gain.value = .75; g.connect(music); g.connect(w).connect(verb);
    for (const x of [o, o2, vb, n]) { x.start(t); x.stop(t + dur + .3); } o.onended = () => { g.disconnect(); w.disconnect(); };
  }
  function strings(notes, t, dur, v) {
    const g = ac.createGain(), lp = ac.createBiquadFilter(), w = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = .3;
    const br = [820, 640, 520, 950, 480][season] * (1 - .45 * mood); lp.frequency.setValueAtTime(br * .55, t); lp.frequency.linearRampToValueAtTime(br, t + dur * .5); lp.frequency.linearRampToValueAtTime(br * .5, t + dur + 1);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 1.1); g.gain.setValueAtTime(v, t + dur - .2); g.gain.linearRampToValueAtTime(0, t + dur + 1.3);
    lp.connect(g); w.gain.value = .8; g.connect(music); g.connect(w).connect(verb);
    let last; for (const m of notes) for (const d of [-6, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d + rnd(-2, 2); o.connect(lp); o.start(t); o.stop(t + dur + 1.4); last = o; }
    last.onended = () => { g.disconnect(); w.disconnect(); };
  }
  function bass(m, t, dur, v) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), h = ac.createGain(), g = ac.createGain(); o.frequency.value = mtof(m); o2.frequency.value = mtof(m) * 2; h.gain.value = .22;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.exponentialRampToValueAtTime(v * .25, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + .15);
    o.connect(g); o2.connect(h).connect(g); g.connect(music); o.start(t); o2.start(t); o.stop(t + dur + .2); o2.stop(t + dur + .2); o.onended = () => g.disconnect();
  }

  function scheduleBar() {
    const [sec, lead, arp, str, counter] = FORM[step], s = S[sec], tr = KEY[season], q = 60 / BPM[season] * (1 + .14 * mood) * (bar === 7 ? 1.045 : 1), t = nextBar;
    const [b, v] = C[s.c[bar]]; chord = { v, tr, at: t }; if (mood > .45 && bar % 2 === 0) bass(b + tr - 12, t, q * 5.6, .13 * mood); // o campo escurece, o grave cresce
    bass(b + tr, t, q * 2.8, .16);
    if (bar % 2 === 0 || s.c[bar] !== s.c[bar - 1]) strings(v.map((x, i) => x + tr + (i === 0 && str > .7 ? 12 : 0)), t, q * 3, .017 * str + .006);
    if (arp) {
      const pat = [[0, 1, 2, 3, 2, 1], [0, 2, 3, 2, 1, 2], [0, 1, 3, 1, 2, 1]][(bar + step) % 3];
      pat.forEach((k, i) => { if (i && Math.random() < .09 + .34 * mood) return; hit(arp, v[k] + tr + (arp === 'harp' ? 12 : 0), t + i * q / 2 + rnd(0, .016), (arp === 'harp' ? .17 : .12) * (i ? .72 : 1) * rnd(.82, 1.08), arp === 'harp' ? -.3 + i * .06 : .15, music, .5); });
    }
    if (lead && s.m[bar]) {
      let at = t; for (const [n, d] of s.m[bar]) {
        if (n) {
          if (lead === 'flute') flute(n + tr, at, d * q, .075);
          else { hit(lead, n + tr, at + rnd(0, .012), (lead === 'piano' ? .34 : .36) * rnd(.88, 1.05), .08); if (lead === 'piano' && d >= 2) hit('piano', n + tr - 12, at + .01, .10, -.1); }
        } at += d * q;
      }
    }
    if (counter && bar % 2) flute(v[2] + tr + 12, t + q, q * 1.8, .032);
    if (!lead && bar % 2) hit('piano', v[3] + tr + 12, t + q * 2, .13, .3, music, .8);
    nextBar += q * 3; if (++bar === 8) { bar = 0; step = step + 1 === FORM.length ? 1 : step + 1; }
  }

  function impulse(sec, dk) {
    const sr = ac.sampleRate, n = sr * sec | 0, b = ac.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const t = i / n; l += ((Math.random() * 2 - 1) - l) * (.55 * (1 - t) ** 2 + .05); d[i] = l * Math.exp(-t * dk) * Math.min(1, i / (sr * .012)); } }
    return b;
  }

  function init() {
    if (ac) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); build();
  }
  function build() {
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = .02; comp.release.value = .3;
    out = ac.createGain(); out.gain.value = 1.15; out.connect(comp).connect(ac.destination);
    music = ac.createGain(); fx = ac.createGain(); music.connect(out); fx.connect(out);
    const mv = ac.createGain(); verb = ac.createConvolver(); verb.buffer = impulse(3.8, 5.5); verb.connect(mv).connect(music); mv.gain.value = .9;
    const fv = ac.createConvolver(); fv.buffer = impulse(2.2, 5); const fg = ac.createGain(); fg.gain.value = .8; fv.connect(fg).connect(fx);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // vento no trigal
    const w = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), lf = ac.createGain();
    w.buffer = noiseBuf; w.loop = true; f.type = 'bandpass'; f.frequency.value = 480; f.Q.value = .5; g.gain.value = .022; l.frequency.value = .085; lg.gain.value = .011; lf.gain.value = 190;
    l.connect(lg).connect(g.gain); l.connect(lf).connect(f.frequency); w.connect(f).connect(g).connect(fx); w.start(); l.start();
    const ch = ac.createBufferSource(), hp = ac.createBiquadFilter(), cg = ac.createGain(); ch.buffer = noiseBuf; ch.loop = true; hp.type = 'highpass'; hp.frequency.value = 2600; cg.gain.value = 0; ch.connect(hp).connect(cg).connect(fx); ch.start();
    amb = { chuva: cg, fxVerb: fv, next: ac.currentTime + 4 }; setVol(vol.music, vol.fx);
  }
  function nature(t) { // passarinhos de dia, grilos à noite
    const night = season === 2 || season === 4 || mood > .8, pan = ac.createStereoPanner(), g = ac.createGain(); pan.pan.value = rnd(-.8, .8); g.gain.value = 1; g.connect(pan); pan.connect(fx); pan.connect(amb.fxVerb);
    const n = night ? 9 : 2 + (Math.random() * 4 | 0), f0 = night ? 4100 : rnd(2300, 3400); let o;
    for (let i = 0; i < n; i++) { o = ac.createOscillator(); const e = ac.createGain(), a = t + i * (night ? .062 : rnd(.13, .17)), v = night ? .006 : .010;
      o.frequency.setValueAtTime(f0 * (night ? 1 : rnd(.92, 1.15)), a); if (!night) o.frequency.exponentialRampToValueAtTime(f0 * rnd(.8, 1.25), a + .09);
      e.gain.setValueAtTime(0, a); e.gain.linearRampToValueAtTime(v, a + .015); e.gain.linearRampToValueAtTime(0, a + (night ? .045 : .10)); o.connect(e).connect(g); o.start(a); o.stop(a + .12); }
    o.onended = () => { g.disconnect(); pan.disconnect(); };
  }
  function tick() { if (!on || ac.state !== 'running') return; if (nextBar < ac.currentTime) nextBar = ac.currentTime + .12; while (nextBar < ac.currentTime + 1.2) scheduleBar();
    if (ac.currentTime > amb.next) { nature(ac.currentTime + .05); amb.next = ac.currentTime + (season === 2 ? rnd(1.2, 3.5) : rnd(6, 14)); } }

  function setVol(m, f) { vol.music = m; vol.fx = f; if (ac) { music.gain.setTargetAtTime(m * m * 1.3, ac.currentTime, .08); fx.gain.setTargetAtTime(f * f * 1.3, ac.currentTime, .08); } }
  function start(s) { init(); if (!ac) return; season = s; ac.resume(); on = true; nextBar = ac.currentTime + .4; clearInterval(timer); timer = setInterval(tick, 120); tick(); }

  // ---- efeitos: sempre afinados com o acorde que está tocando ----
  const last = {};
  const gate = (k, s) => { if (!ac || ac.state !== 'running' || ac.currentTime - (last[k] || -9) < s) return true; last[k] = ac.currentTime; };
  const tone = (oct = 12) => { const c = chord || { v: C.D[1], tr: 0 }; return c.v[Math.random() * 4 | 0] + c.tr + oct; };
  function swish(f0, f1, dur, v, pan = 0) {
    const t = ac.currentTime, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); n.buffer = noiseBuf; f.type = 'bandpass'; f.Q.value = .9; p.pan.value = pan;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + dur * .25); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    n.connect(f).connect(g).connect(p).connect(fx); n.start(t, Math.random() * 2); n.stop(t + dur); n.onended = () => p.disconnect();
  }
  return {
    start, setVol, vol,
    season(s) { season = s; step = 0; bar = 0; mood = 0; },
    mood(m) { mood = m; },
    chuva(v) { if (ac && amb) amb.chuva.gain.setTargetAtTime(v * .022, ac.currentTime, 2.2); },
    rajada() { if (gate('r', 2)) return; swish(190, 620, 4.5, .20); },
    page() { if (gate('p', .3)) return; swish(2600, 900, .3, .06); const c = chord || { v: C.D[1], tr: 0 }; [3, 2, 1].forEach((k, i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + .1 + i * .16, .16, 0, fx, 1)); },
    piano() { if (gate('pi', 4)) return; const c = chord || { v: C.D[1], tr: 0 }; [[0, 0], [2, .32], [3, .64], [1, 1.15], [2, 1.47], [3, 1.95], [2, 2.6], [0, 3.1]].forEach(([k, t], i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + .1 + t, .24 - i * .012, 0, fx, 1.1)); },
    nibble() { if (gate('n', .5)) return; swish(3200, 2200, .06, .028, rnd(-.6, .6)); },
    pause(p) { if (ac) p ? ac.suspend() : ac.resume(); },
    cut(n) { if (gate('c', .09)) return; swish(1500, 3800, .24, .10, rnd(-.25, .25)); if (n && !gate('cn', .17)) hit('harp', tone(12), ac.currentTime + .03, .15 + Math.min(.10, n * .003), rnd(-.4, .4), fx, .7); },
    spore() { if (gate('s', .22)) return; swish(420, 170, .7, .13, rnd(-.4, .4)); hit('piano', tone(0), ac.currentTime + .05, .10, rnd(-.5, .5), fx, .9); },
    crow() { if (gate('k', .45)) return; swish(900, 500, .16, .05, rnd(-.7, .7)); },
    gold() { if (gate('g', .12)) return; const c = chord || { v: C.D[1], tr: 0 }; [0, 2, 3].forEach((k, i) => hit('harp', c.v[k] + c.tr + 24, ac.currentTime + i * .07, .17, .2, fx, 1)); },
    buy() { if (gate('b', .03)) return; const c = chord || { v: C.D[1], tr: 0 }; [1, 2, 3].forEach((k, i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + i * .075, .20, 0, fx, .9)); },
    wind() { if (gate('w', .2)) return; swish(260, 1700, 1.9, .34); },
    bell() { if (gate('l', .2)) return; const c = chord || { v: C.D[1], tr: 0 }; c.v.forEach((n, i) => { hit('piano', n + c.tr + 12, ac.currentTime + i * .11, .22, 0, fx, 1); hit('harp', n + c.tr + 24, ac.currentTime + .4 + i * .11, .14, 0, fx, 1); }); },
    // grava alguns segundos fora do tempo real, para medir volume e clipping
    async probe(sec = 40, s = 0) {
      const keep = [ac, out, music, fx, verb, amb, noiseBuf, nextBar, bar, step, season, chord]; const c0 = { ...cache }; for (const k in cache) delete cache[k];
      ac = new OfflineAudioContext(2, 44100 * sec, 44100); build(); season = s; bar = step = 0; nextBar = .1; while (nextBar < sec - 1) scheduleBar();
      const p = ac.startRendering(); [ac, out, music, fx, verb, amb, noiseBuf, nextBar, bar, step, season, chord] = keep; for (const k in cache) delete cache[k]; Object.assign(cache, c0); return p;
    }
  };
})();
