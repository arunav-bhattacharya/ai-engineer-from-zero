/* House 3D frames for "Why the same prompt gives different answers" (w01d2-vary).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a prize wheel at a fair: one slice per possible next token, a slice as big as its chance, the spin is the pick.
   The wheel lies flat on the floor: its slices are drawn in the floor plane (the top-face matrix), so a spin stays isometric.
   A small copy of the wheel stands for the pick in the later scenes, at the end of the odds. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = { ask: -112, zero: -112 };
  window.CEN = { ask: [-112, -23], fixed: [-41, 109], wheel: [11, 40], temp: [69, 80], steer: [-39, 41], zero: [-112, 60], batch: [-61, 48], moral: [8, 71] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 165, -179], fixed: [190, 208, -93], wheel: [190, 139, -86], temp: [190, 208, -121], steer: [190, 207, -93], zero: [190, 147, -55], batch: [190, 176, -109], moral: [190, 207, -93] };
  var SLOT = { ask: { 0: [0, 0] }, fixed: { 0: [1, 0], 1: [-1, 0], 2: [-1, 1], 3: [-1, 2], 4: [1, 1] }, wheel: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1], 5: [1, 2], 6: [-1, 2] }, temp: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 0], 4: [1, 1] }, steer: { 0: [-1, 0], 1: [1, 0] }, zero: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1], 5: [1, 2] }, batch: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 5: [1, 0], 6: [1, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Two answers', fixed: 'Fixed math', wheel: 'A prize wheel', temp: 'Temperature', steer: 'Make a guess', zero: 'The easy fix', batch: 'Why it drifts', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var easeOut = function (x) { x = cl(x); return 1 - Math.pow(1 - x, 3); };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a, max) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: max || 300 }), a); }
  var mix = function (a, b, f) { return a + (b - a) * f; };
  // a row of pills from the left edge x0, each fading in step seconds after the one before
  function row(words, x0, y, tones, lt, t0, step) {
    var s = '', x = x0;
    words.forEach(function (w, i) {
      var wd = (D.measure ? D.measure(w) : w.length * 6) + 26;
      s += fade(P({ x: x + wd / 2, y: y, text: w, tone: tones[i] || 'plain' }), cl((lt - t0 - i * step) / .3));
      x += wd + 6;
    });
    return s;
  }
  var rowW = function (words) { return words.reduce(function (t, w) { return t + (D.measure ? D.measure(w) : w.length * 6) + 32; }, -6); };

  /* ---------- the prize wheel ----------
     A disc of radius R (floor units) lying on a low stand. Slices follow the chances; rot turns them in the floor plane.
     The pointer sits over the far rim, at floor angle 135 degrees: the top of the ellipse on screen. */
  var INK = '#211e1b', SLICE = ['#a9c5e8', '#f3b47f', '#e9a59b', '#e7ddd0'];
  function slices(bars) { var f = bars.map(function (b) { return b.p; }), s = f.reduce(function (a, b) { return a + b; }, 0); return f.concat([Math.max(0, 1 - s)]); }
  function wheel(o, R, rot, fr, lit, labels) {
    var x = o.x, y = o.y, h = R > 40 ? 10 : 7, rx = R * Math.SQRT2, ry = rx / 2, s = '';
    s += '<ellipse cx="' + x + '" cy="' + (y + h + 3) + '" rx="' + (rx + 4) + '" ry="' + (ry + 2) + '" fill="#6b5236" opacity=".18"/>';
    s += '<path d="M' + (x - rx) + ',' + y + ' V' + (y + h) + ' A' + rx + ',' + ry + ' 0 0 0 ' + (x + rx) + ',' + (y + h) + ' V' + y + ' Z" fill="#d6ab72" stroke="' + INK + '" stroke-width="1.5"/>';
    var g = '<circle r="' + R + '" fill="#ecd2a6"/>', a0 = rot, mids = [];
    fr.forEach(function (f, i) {
      var a1 = a0 + f * 360, r0 = a0 * Math.PI / 180, r1 = a1 * Math.PI / 180, big = f > .5 ? 1 : 0;
      if (f > 0.0005) g += '<path d="M0,0 L' + (R * Math.cos(r0)).toFixed(2) + ',' + (R * Math.sin(r0)).toFixed(2) + ' A' + R + ',' + R + ' 0 ' + big + ' 1 ' + (R * Math.cos(r1)).toFixed(2) + ',' + (R * Math.sin(r1)).toFixed(2) + ' Z" fill="' + SLICE[i] + '" stroke="' + INK + '" stroke-width="' + (lit === i ? 2.6 : 1.1) + '" vector-effect="non-scaling-stroke"/>';
      mids.push((a0 + a1) / 2); a0 = a1;
    });
    g += '<circle r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
    s += '<g transform="matrix(1 .5 1 -.5 ' + x + ' ' + y + ')">' + g + '</g>';
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (R > 40 ? 7 : 4) + '" ry="' + (R > 40 ? 3.5 : 2) + '" fill="#3b3631"/>';
    var py = y - ry, ps = R > 40 ? 1 : .62;   // the pointer: a red flag that points down at the far rim
    s += '<path d="M' + x + ',' + (py + 3 * ps) + ' L' + (x - 8 * ps) + ',' + (py - 13 * ps) + ' L' + (x + 8 * ps) + ',' + (py - 13 * ps) + ' Z" fill="#e0574a" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    // slice names are printed on the slices, level on screen, with a thin paper outline so they read over a slice edge
    // (label cards on the disc would cover the wheel); a thin slice puts its name further out
    if (labels) labels.forEach(function (lb, i) {
      if (!lb) return; var m = mids[i] * Math.PI / 180, k = lb.out ? .78 : .58, u = R * k * Math.cos(m), v = R * k * Math.sin(m);
      s += '<text x="' + (x + u + v).toFixed(1) + '" y="' + (y + u / 2 - v / 2 + 3.5).toFixed(1) + '" class="ido-t-obj" text-anchor="middle" font-size="' + (R > 40 ? 10.5 : 7) + '" font-weight="700" fill="' + (lb.tone === 'danger' ? '#8f2a22' : INK) + '" stroke="#FAF5EA" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke">' + lb.text + '</text>';
    });
    return s;
  }
  function wheelBox(x, y, R) { return { x: x, y: y, a: 2 * R, t: R > 40 ? 10 : 7, hu: R, hv: R }; }
  // the turn that puts slice i under the pointer (off is degrees past the middle of the slice)
  function landOn(fr, i, off) { var a = 0; for (var k = 0; k < i; k++) a += fr[k] * 360; return 135 - (a + fr[i] * 180 + (off || 0)); }
  function spin(lt, t0, dur, from, to) { var f = easeOut((lt - t0) / dur), end = to; while (end < from + 720) end += 360; return lt < t0 ? from : mix(from, end, f); }

  // the next-token chances (made-up numbers from the lesson): text so far "Your bill is due"
  function bars(p0, p1, p2, pick, tags) {
    return [{ label: 'on', p: p0, t: tags ? Math.round(p0 * 100) + '%' : '' }, { label: 'tomorrow', p: p1, t: tags ? Math.round(p1 * 100) + '%' : '' }, { label: 'banana', p: p2, t: '' }];
  }
  var BASE = bars(.6, .3, .01, null, true);

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };                               // customer -U(10)-> bot -V(10)-> model
  var W = { o: { x: -112, y: 28 }, odds: G.odds(196, 42, 3, 4, 'U') };                                                     // the big wheel, and the chances beside it
  var F = { toks: G.docs(-252, 14), llm: G.model(-140, -42), odds: G.odds(14, 35, 3, 4, 'U'), pick: wheelBox(168, 112, 30), knob: G.gauge(280, 56) };
  //        tokens -V(8)-> model -U(11)-> chances (a falling row, along U) -U(11)-> the pick <-V(8)- temperature
  var Z = { knob: G.gauge(-252, -14), llm: G.model(-112, 56), out: G.docs(28, -14) };                                // temperature 0 -U(10)-> model -V(10)-> replies
  var B = { you: G.person(-308, -56), belt: G.conveyor(-168, 14, 8, 'U'), llm: G.model(-28, 84), odds: G.odds(140, 0, 2, 4) };
  //        you -U(10)-> the batch -U(10)-> model -V(12)-> two tied chances

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.cust, A.app, { heads: 'both' }), b = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'engineer', face: 'right', highlight: on(0) && !on(1) }) +
        D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.llm.x, y: A.llm.y, highlight: on(2), mat: on(2) ? 'orange' : 'blue' });
      var over = name(A.cust, 'You', 'user') + name(A.app, 'PayRiver assistant') + name(A.llm, 'The model', 'zap');
      over += chat(A.cust.x, A.cust.y - 86, 'When is my bill due?', 'ask', inA(lt, L[0] + .3));   // over the one who asks
      over += chat(A.llm.x, A.llm.y - 114, 'Your bill is due on the 5th.', 'good', inA(lt, L[1] + .4));   // over the model that answers
      over += chat(A.llm.x, A.llm.y - 64, 'Your bill is due tomorrow.', 'note', inA(lt, L[1] + 3.2));
      over += col(0, 'same question, two answers', 'sand', inA(lt, L[2]));
      over += rail('Is the model broken?', 'ink', inA(lt, L[2] + 1.2));
      var pk = ride(a.pts, lt, L[0] + .4, 1.1, 'req') + ride(b.pts, lt, L[0] + 1.5, 1.1, 'req') + ride(b.pts, lt, L[1], 1, 'back', true) +
        ride(b.pts, lt, L[1] + 1.6, 1.1, 'req') + ride(b.pts, lt, L[1] + 2.7, 1, 'back', true);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    fixed: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var t = D.Connect(F.toks, F.llm, {}), o = D.Connect(F.llm, F.odds, {}), k = D.Connect(F.odds, F.pick, {});
      var grow = cl((lt - L[0] - 2.2) / .8), fr = slices(BASE);
      var ents = D.Docs({ x: F.toks.x, y: F.toks.y, highlight: on(0) && !on(1) }) + D.Model({ x: F.llm.x, y: F.llm.y, glow: on(0) && !on(2), highlight: on(1) && !on(2) }) +
        D.Odds({ x: F.odds.x, y: F.odds.y, axis: 'U', bars: BASE.map(function (b) { return { label: b.label, p: b.p * grow, t: grow > .95 ? b.t : '' }; }), gap: 4, pct: true, highlight: on(1) && !on(2) }) +
        fade(wheel(F.pick, F.pick.hu, spin(lt, L[2] + 1, 2.4, -135, landOn(fr, 0, 20)), fr), on(2) ? 1 : .3);
      var over = name(F.toks, '"Your bill is due"', 'file') + name(F.llm, 'The model', 'zap') + fade(name(F.pick, 'The pick', 'zap', on(2) ? 'mint' : 'plain'), on(2) ? 1 : .3);
      over += col(0, 'a score for every possible next token', 'violet', inA(lt, L[0] + 2.4));
      over += col(1, 'run 1: on 60% · tomorrow 30%', 'plain', inA(lt, L[1] + .4));
      over += col(2, 'run 2: on 60% · tomorrow 30%', 'plain', inA(lt, L[1] + 2));
      over += col(3, 'same tokens, same scores', 'mint', inA(lt, L[1] + 3), 'check');
      over += col(4, 'the randomness: at the pick', 'sand', inA(lt, L[2] + 1));
      var pk = ride(t.pts, lt, L[0] + .4, 1.1, 'msg') + ride(t.pts, lt, L[1] + .2, 1.1, 'msg') + ride(t.pts, lt, L[1] + 1.8, 1.1, 'msg') + ride(k.pts, lt, L[2] + .2, .9, 'msg');
      return { links: t.svg + o.svg + fade(k.svg, on(2) ? 1 : .3), ents: ents, packets: pk, over: over };
    },
    wheel: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, fr = slices(BASE);
      var lit = on(1) && lt < L[1] + 2.6 ? 0 : (on(1) && !on(2) ? 2 : null);
      var rot = spin(lt, L[2] + .2, 2.6, -135, landOn(fr, 0, 20));
      var lab = [{ text: 'on' }, { text: 'tomorrow' }, on(1) ? { text: 'banana', out: true, tone: 'danger' } : null, null];
      var ents = wheel(W.o, 80, rot, fr, lit, lab) +
        fade(D.Odds({ x: W.odds.x, y: W.odds.y, axis: 'U', bars: BASE, gap: 4, pct: true, pick: lt >= L[2] + 2.9 ? 0 : null }), inA(lt, L[3]));
      var over = rail('a prize wheel at a fair', 'plain', inA(lt, L[0]));
      over += rail('one slice per possible next token', 'plain', inA(lt, L[0] + 2), 1);
      over += col(0, 'big chance: big slice', 'mint', inA(lt, L[1] + .3));
      over += col(1, 'tiny chance: thin slice', 'danger', inA(lt, L[1] + 2.6));
      over += col(2, 'spin: the pointer stops on one slice', 'sand', inA(lt, L[2] + .3) * (on(3) ? 0 : 1));
      over += col(3, 'slices = the chances', 'violet', inA(lt, L[3] + 1));
      over += col(4, 'the spin = the pick', 'violet', inA(lt, L[3] + 2.6));
      over += col(5, 'slice under the pointer = the next token', 'violet', inA(lt, L[3] + 4));
      over += col(6, 'always the biggest slice: flat, repetitive', 'danger', inA(lt, L[4] + 1.4));   // in the place of note 2, gone by then
      return { links: '', ents: ents, packets: '', over: over };
    },
    temp: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      // the chances by phase: as given, low temperature, high temperature (made-up numbers from the lesson)
      var ph = [[.6, .3, .01, .5], [.95, .05, .002, .12], [.45, .35, .03, .88]];
      var f2 = cl((lt - L[2] - .6) / 1), f3 = cl((lt - L[3] - .6) / 1);
      var cur = [0, 1, 2, 3].map(function (i) { return f3 > 0 ? mix(ph[1][i], ph[2][i], f3) : mix(ph[0][i], ph[1][i], f2); });
      var settled = (f2 === 0 || f2 === 1) && (f3 === 0 || f3 === 1), bs = bars(cur[0], cur[1], cur[2], null, settled), fr = slices(bs);
      var o = D.Connect(F.llm, F.odds, {}), k = D.Connect(F.odds, F.pick, {}), g = D.Connect(F.knob, F.pick, {});
      var ents = D.Model({ x: F.llm.x, y: F.llm.y }) + D.Odds({ x: F.odds.x, y: F.odds.y, axis: 'U', bars: bs, gap: 4, pct: true, highlight: on(2) && !on(4) }) +
        wheel(F.pick, F.pick.hu, landOn(fr, 0, 0), fr) + D.Gauge({ x: F.knob.x, y: F.knob.y, value: cur[3], highlight: on(0) && !on(1) || on(2) && !on(4) });
      var over = name(F.llm, 'The model', 'zap') + name(F.pick, 'The pick', 'zap') + name(F.knob, 'Temperature');
      over += col(0, '"Your bill is due" + ?', 'plain', inA(lt, L[1]));
      over += col(1, 'made-up numbers', 'sand', inA(lt, L[1] + 3));
      over += col(2, on(3) ? 'high: the slices even out' : 'low: the big slice grows', on(3) ? 'violet' : 'mint', inA(lt, L[2]) * (on(4) ? 0 : 1));
      over += col(3, 'low: labels and extraction', 'mint', inA(lt, L[4] + .3));   // in the place of note 2, gone by then
      over += col(4, 'higher: brainstorming', 'violet', inA(lt, L[4] + 2));
      var pk = loop(g.pts, lt, L[0] + .3, L[4], 1.2, 'msg');
      return { links: o.svg + k.svg + g.svg, ents: ents, packets: pk, over: over };
    },
    steer: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, fr = slices(BASE);
      var pick = on(2) ? 1 : (lt >= L[1] + 2.8 ? 0 : null);
      var rot = on(2) ? spin(lt, L[2], 2.4, landOn(fr, 0, 20), landOn(fr, 1, -8)) : spin(lt, L[1] + .2, 2.4, -135, landOn(fr, 0, 20));
      var t = D.Connect(F.toks, F.llm, {}), o = D.Connect(F.llm, F.odds, {}), k = D.Connect(F.odds, F.pick, {});
      var ents = D.Docs({ x: F.toks.x, y: F.toks.y }) + D.Model({ x: F.llm.x, y: F.llm.y, glow: on(1) }) +
        D.Odds({ x: F.odds.x, y: F.odds.y, axis: 'U', bars: BASE, gap: 4, pct: true, pick: pick }) + wheel(F.pick, F.pick.hu, rot, fr, null);
      var over = name(F.toks, 'The text so far', 'file') + name(F.llm, 'The model', 'zap') + name(F.pick, 'The pick', 'zap', pick != null ? 'mint' : 'plain');
      over += rail('How much of the reply does one spin change?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      var r1 = ['run 1:', 'Your bill is due', 'on', 'the', '5th.'], r2 = ['run 2:', 'Your bill is due', 'tomorrow', '.'], x0 = CX - Math.max(rowW(r1), rowW(r2)) / 2;   // the two runs in the rail rows, one left edge
      over += '<g class="sym-note">' + row(r1, x0, RY() - 34, ['ink', 'plain', 'mint', 'sand', 'sand'], lt, L[1] + 2.8, .6);
      over += row(r2, x0, RY(), ['ink', 'plain', 'mint', 'sand'], lt, L[2] + 2.6, .6) + '</g>';
      over += col(0, 'every later token builds on the pick', 'sand', inA(lt, L[2] + 4.2));
      over += col(1, 'one early pick steers the rest', 'violet', inA(lt, L[3]));
      var pk = loop(t.pts, lt, L[1] + 3.4, L[2], 1.1, 'msg') + loop(t.pts, lt, L[2] + 3, 99, 1.1, 'msg');
      return { links: t.svg + o.svg + k.svg, ents: ents, packets: pk, over: over };
    },
    zero: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Z.knob, Z.llm, {}), b = D.Connect(Z.llm, Z.out, {});
      var ents = D.Gauge({ x: Z.knob.x, y: Z.knob.y, value: .02, highlight: on(0) && !on(1) }) + D.Model({ x: Z.llm.x, y: Z.llm.y, glow: on(2) && !on(3) }) +
        fade(D.Docs({ x: Z.out.x, y: Z.out.y, count: on(3) ? 80 : 1000, highlight: on(3) }), on(2) ? 1 : .3);
      var over = name(Z.knob, 'Temperature 0') + name(Z.llm, 'A large open model', 'zap') + fade(P({ x: Z.out.x, y: Z.out.y - 44, text: on(3) ? 'Different replies: 80' : 'Runs: 1,000', icon: 'file', tone: on(3) ? 'danger' : 'plain' }), on(2) ? 1 : .3);
      over += col(0, 'always the biggest slice', 'mint', inA(lt, L[0] + .4));
      over += col(1, 'the same reply every time?', 'ink', inA(lt, L[0] + 2.4));
      over += col(2, 'Anthropic glossary: not fully repeatable', 'sand', inA(lt, L[1] + .4), 'file');
      over += col(3, 'Thinking Machines, September 2025', 'plain', inA(lt, L[2] + .3));
      over += col(4, 'one prompt, 1,000 runs', 'plain', inA(lt, L[2] + 3));
      over += col(5, 'the same first 102 tokens, then a split', 'danger', inA(lt, L[3] + 2.4));
      over += rail('Well. So much for the easy fix.', 'ink', inA(lt, L[4]));
      var pk = ride(a.pts, lt, L[0] + .4, 1.1, 'msg') + loop(b.pts, lt, L[2] + .6, L[3], .45, 'msg');
      return { links: a.svg + fade(b.svg, on(2) ? 1 : .3), ents: ents, packets: pk, over: over };
    },
    batch: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(B.you, B.belt, {}), b = D.Connect(B.belt, B.llm, {}), c = D.Connect(B.llm, B.odds, {});
      var heavy = on(1) && Math.floor((lt - L[1]) / 1.6) % 2 === 0;
      var items = on(1) ? (heavy ? ['green', 'blue', 'blue', 'blue'] : ['green', 'blue']) : ['green', 'blue', 'blue'];
      var flip = lt >= L[2] + 2.2, tie = flip ? [.49, .5] : [.5, .49];
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'person', face: 'right', highlight: on(0) && !on(1) }) +
        D.Conveyor({ x: B.belt.x, y: B.belt.y, cells: 8, axis: 'U', items: items, highlight: on(0) && !on(2) }) + D.Model({ x: B.llm.x, y: B.llm.y }) +
        D.Odds({ x: B.odds.x, y: B.odds.y, gap: 4, bars: [{ label: 'on', p: tie[0], t: '' }, { label: 'tomorrow', p: tie[1], t: '' }], pick: on(2) ? (flip ? 1 : 0) : null, highlight: on(2) && !on(3) });
      var over = name(B.you, 'You', 'user') + name(B.belt, 'One batch', 'server') + name(B.llm, 'The model', 'zap');
      over += col(0, 'requests of many users, in one batch', 'plain', inA(lt, L[0] + .4));
      over += col(1, on(1) ? (heavy ? 'busy: a big batch' : 'quiet: a small batch') : '', 'sand', inA(lt, L[1] + .3));
      over += col(2, 'the batch size shifts the math, very slightly', 'violet', inA(lt, L[1] + 2.4));
      over += pill(140, 66, 'almost tied', 'sand', inA(lt, L[2] + .4));
      over += pill(140, 98, 'a tiny shift flips the pick', 'danger', inA(lt, L[2] + 2.4));
      over += col(5, 'current Claude: no temperature setting', 'plain', inA(lt, L[3] + .4));
      over += col(6, 'GPT-6: effort, not temperature', 'plain', inA(lt, L[3] + 2.6));
      over += rail('Temperature 0 is no promise. Never test for an exact string.', 'danger', inA(lt, L[4] + .6));
      var pk = loop(a.pts, lt, L[0] + .2, 99, 1.2, 'req') + loop(b.pts, lt, L[0] + 1, 99, 1.2, 'msg') + loop(c.pts, lt, L[2] - .6, 99, 1.2, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, fr = slices(BASE);
      var t = D.Connect(F.toks, F.llm, {}), o = D.Connect(F.llm, F.odds, {}), k = D.Connect(F.odds, F.pick, {}), g = D.Connect(F.knob, F.pick, {});
      var ents = D.Docs({ x: F.toks.x, y: F.toks.y }) + D.Model({ x: F.llm.x, y: F.llm.y, highlight: on(1) && lt < L[1] + 2 }) +
        D.Odds({ x: F.odds.x, y: F.odds.y, axis: 'U', bars: BASE, gap: 4, pct: true, highlight: on(1) && lt < L[1] + 2 }) +
        wheel(F.pick, F.pick.hu, spin(lt, L[1] + 2, 2.4, landOn(fr, 1, -8), landOn(fr, 0, 20)), fr, null) +
        fade(D.Gauge({ x: F.knob.x, y: F.knob.y, value: .5, highlight: on(1) && lt >= L[1] + 3.6 && !on(2) }), on(1) ? 1 : .3);
      var over = name(F.toks, 'The text so far', 'file') + name(F.llm, 'The model', 'zap') + name(F.pick, 'The pick', 'zap') + fade(name(F.knob, 'Temperature'), on(1) ? 1 : .3);
      over += rail('Is the model broken? No.', 'ink', inA(lt, L[0]));
      over += col(0, 'same tokens, same scores', 'mint', inA(lt, L[1] + .3), 'check');
      over += col(1, 'the pick adds the randomness', 'sand', inA(lt, L[1] + 2));
      over += col(2, 'temperature sets how much', 'violet', inA(lt, L[1] + 3.6));
      over += col(3, 'one early pick steers the rest', 'violet', inA(lt, L[2] + .3));
      over += col(4, 'temperature 0 can drift on a busy server', 'danger', inA(lt, L[2] + 2.6));
      over += rail('next: a late fee PayRiver never published', 'sand', inA(lt, L[3]), 1);
      var pk = loop(t.pts, lt, L[1], 99, 1.3, 'msg') + loop(k.pts, lt, L[1] + 1.4, 99, 1.3, 'msg');
      return { links: t.svg + o.svg + k.svg + fade(g.svg, on(1) ? 1 : .3), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = s.id === 'temp' && lt < L[1] ? '<div class="big" style="top:30px;font-size:34px;opacity:' + cl(lt / .4).toFixed(2) + '">Temperature</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
