/* House 3D frames for "Why the same prompt gives different answers" (w01d2-vary).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a prize wheel at a fair: one slice per possible next token, a slice as big as its chance, the spin is the pick.
   The wheel lies flat on the floor: its slices are drawn in the floor plane (the top-face matrix), so a spin stays isometric.
   A small copy of the wheel stands for the pick in the later scenes, at the end of the odds. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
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
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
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
    if (labels) labels.forEach(function (lb, i) {
      if (!lb) return; var m = mids[i] * Math.PI / 180, k = lb.out ? 1.3 : .6, u = R * k * Math.cos(m), v = R * k * Math.sin(m);
      s += P({ x: x + u + v, y: y + u / 2 - v / 2, text: lb.text, tone: lb.tone || 'plain' });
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
      over += chat(-300, -100, 'When is my bill due?', 'ask', inA(lt, L[0] + .3));
      over += chat(150, -128, 'Your bill is due on the 5th.', 'good', inA(lt, L[1] + .4));
      over += chat(150, -78, 'Your bill is due tomorrow.', 'note', inA(lt, L[1] + 3.2));
      over += pill(-112, 150, 'same question, two answers', 'sand', inA(lt, L[2]));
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
      over += pill(-60, 120, 'a score for every possible next token', 'violet', inA(lt, L[0] + 2.4));
      over += pill(-200, -150, 'run 1: on 60% · tomorrow 30%', 'plain', inA(lt, L[1] + .4));
      over += pill(-200, -118, 'run 2: on 60% · tomorrow 30%', 'plain', inA(lt, L[1] + 2));
      over += pill(-200, -86, 'same tokens, same scores', 'mint', inA(lt, L[1] + 3), 'check');
      over += pill(290, 60, 'the randomness: at the pick', 'sand', inA(lt, L[2] + 1));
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
      var over = pill(-112, 150, 'a prize wheel at a fair', 'plain', inA(lt, L[0]));
      over += pill(-112, 182, 'one slice per possible next token', 'plain', inA(lt, L[0] + 2));
      over += pill(-290, -110, 'big chance: big slice', 'mint', inA(lt, L[1] + .3));
      over += pill(-290, -78, 'tiny chance: thin slice', 'danger', inA(lt, L[1] + 2.6));
      over += pill(80, -60, 'spin: the pointer stops on one slice', 'sand', inA(lt, L[2] + .3) * (on(3) ? 0 : 1));
      over += pill(250, -150, 'slices = the chances', 'violet', inA(lt, L[3] + 1));
      over += pill(250, -118, 'the spin = the pick', 'violet', inA(lt, L[3] + 2.6));
      over += pill(250, -86, 'slice under the pointer = the next token', 'violet', inA(lt, L[3] + 4));
      over += pill(220, 120, 'always the biggest slice: flat, repetitive', 'danger', inA(lt, L[4] + 1.4));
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
      over += pill(-210, -150, '"Your bill is due" + ?', 'plain', inA(lt, L[1]));
      over += pill(-210, -118, 'made-up numbers', 'sand', inA(lt, L[1] + 3));
      over += pill(-60, 120, on(3) ? 'high: the slices even out' : 'low: the big slice grows', on(3) ? 'violet' : 'mint', inA(lt, L[2]) * (on(4) ? 0 : 1));
      over += pill(-200, 160, 'low: labels and extraction', 'mint', inA(lt, L[4] + .3));
      over += pill(-200, 192, 'higher: brainstorming', 'violet', inA(lt, L[4] + 2));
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
      over += row(['run 1:', 'Your bill is due', 'on', 'the', '5th.'], -330, -150, ['ink', 'plain', 'mint', 'sand', 'sand'], lt, L[1] + 2.8, .6);
      over += row(['run 2:', 'Your bill is due', 'tomorrow', '.'], -330, -118, ['ink', 'plain', 'mint', 'sand'], lt, L[2] + 2.6, .6);
      over += pill(-200, 160, 'every later token builds on the pick', 'sand', inA(lt, L[2] + 4.2));
      over += pill(-200, 192, 'one early pick steers the rest', 'violet', inA(lt, L[3]));
      var pk = loop(t.pts, lt, L[1] + 3.4, L[2], 1.1, 'msg') + loop(t.pts, lt, L[2] + 3, 99, 1.1, 'msg');
      return { links: t.svg + o.svg + k.svg, ents: ents, packets: pk, over: over };
    },
    zero: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Z.knob, Z.llm, {}), b = D.Connect(Z.llm, Z.out, {});
      var ents = D.Gauge({ x: Z.knob.x, y: Z.knob.y, value: .02, highlight: on(0) && !on(1) }) + D.Model({ x: Z.llm.x, y: Z.llm.y, glow: on(2) && !on(3) }) +
        fade(D.Docs({ x: Z.out.x, y: Z.out.y, count: on(3) ? 80 : 1000, highlight: on(3) }), on(2) ? 1 : .3);
      var over = name(Z.knob, 'Temperature 0') + name(Z.llm, 'A large open model', 'zap') + fade(P({ x: 140, y: -14, text: on(3) ? 'Different replies: 80' : 'Runs: 1,000', icon: 'file', tone: on(3) ? 'danger' : 'plain' }), on(2) ? 1 : .3);
      over += pill(-150, -150, 'always the biggest slice', 'mint', inA(lt, L[0] + .4));
      over += pill(-150, -118, 'the same reply every time?', 'ink', inA(lt, L[0] + 2.4));
      over += pill(230, -150, 'Anthropic glossary: not fully repeatable', 'sand', inA(lt, L[1] + .4), 'file');
      over += pill(230, -100, 'Thinking Machines, September 2025', 'plain', inA(lt, L[2] + .3));
      over += pill(230, 60, 'one prompt, 1,000 runs', 'plain', inA(lt, L[2] + 3));
      over += pill(230, 92, 'the same first 102 tokens, then a split', 'danger', inA(lt, L[3] + 2.4));
      over += pill(-150, 160, 'Well. So much for the easy fix.', 'ink', inA(lt, L[4]));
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
      over += pill(-150, -150, 'requests of many users, in one batch', 'plain', inA(lt, L[0] + .4));
      over += pill(-150, -118, on(1) ? (heavy ? 'busy: a big batch' : 'quiet: a small batch') : '', 'sand', inA(lt, L[1] + .3));
      over += pill(-150, -86, 'the batch size shifts the math, very slightly', 'violet', inA(lt, L[1] + 2.4));
      over += pill(140, 66, 'almost tied', 'sand', inA(lt, L[2] + .4));
      over += pill(140, 98, 'a tiny shift flips the pick', 'danger', inA(lt, L[2] + 2.4));
      over += pill(250, -160, 'current Claude: no temperature setting', 'plain', inA(lt, L[3] + .4));
      over += pill(250, -128, 'GPT-6: only with reasoning off', 'plain', inA(lt, L[3] + 2.6));
      over += pill(-150, 170, 'Temperature 0 is no promise. Never test for an exact string.', 'danger', inA(lt, L[4] + .6));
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
      over += pill(-210, -150, 'same tokens, same scores', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(-210, -118, 'the pick adds the randomness', 'sand', inA(lt, L[1] + 2));
      over += pill(-210, -86, 'temperature sets how much', 'violet', inA(lt, L[1] + 3.6));
      over += pill(-200, 160, 'one early pick steers the rest', 'violet', inA(lt, L[2] + .3));
      over += pill(-200, 192, 'temperature 0 can drift on a busy server', 'danger', inA(lt, L[2] + 2.6));
      over += pill(250, -150, 'next: a late fee PayRiver never published', 'sand', inA(lt, L[3]));
      var pk = loop(t.pts, lt, L[1], 99, 1.3, 'msg') + loop(k.pts, lt, L[1] + 1.4, 99, 1.3, 'msg');
      return { links: t.svg + o.svg + k.svg + fade(g.svg, on(1) ? 1 : .3), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = s.id === 'temp' && lt < L[1] ? '<div class="big" style="top:30px;font-size:34px;opacity:' + cl(lt / .4).toFixed(2) + '">Temperature</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
