/* House 3D frames for "Why full fine-tuning is heavy" (w11d4-memory).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A brick stud is one byte, as in the library: a weight in fp32 is a brick of 4 studs. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Serving, as you know it', break: 'The same 4 GB?', analogy: 'Two cooks', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, a, tail) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail || 'bl', max: 200 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // M: the model -V-> the memory tray (the GPU share, about 27 GB, one cell = 1 GB); the teammate stands to the left
  var ML = { mate: G.person(-336, 28), model: G.model(-168, 98), tray: G.budget(70, -21, 27) };
  // C: cook 1 <-(-V)- card 1; cook 2 <-(-V)- card 2, <-(-U)- notes <-(-V)- the tally ledger; tasting cups by cook 2
  var CL = { cook1: G.person(-308, 28), card1: G.form(-196, -28), cook2: G.person(0, 56), card2: G.form(112, 0), notes: G.form(112, 112), ledger: G.ledger(224, 56) };
  var CUPS = [[-140, 126], [-98, 147], [-56, 168]];
  // B: one weight as bricks along U (one stud = one byte): weight, gradient, two Adam averages; the tray to the right
  var BR = [[-196, -112], [-140, -84], [-84, -56], [-28, -28]], BRM = ['blue', 'orange', 'purple', 'purple'];
  var BRL = ['weight, fp32: 4 bytes', 'gradient: 4 bytes', 'Adam average 1: 4 bytes', 'Adam average 2: 4 bytes'];
  var PT = G.budget(140, 42, 27), SERVE = [-252, 98];

  var SERVING = [{ n: 4, label: 'weights', mat: 'blue' }, { n: 1, mat: 'yellow' }];
  var FULL = [{ n: 8, label: 'weights', mat: 'blue' }, { n: 8, label: 'gradients', mat: 'orange' }, { n: 16, label: 'Adam state', mat: 'purple' }];
  function mscene(lt, parts, o) {  // the model, the memory tray and the teammate
    o = o || {};
    var L = { mt: D.Connect(ML.model, ML.tray, { variant: 'solid' }) };
    var ents = D.Model({ x: ML.model.x, y: ML.model.y, mat: o.mat || 'blue', highlight: o.hiM }) +
      D.Budget({ x: ML.tray.x, y: ML.tray.y, cap: 27, parts: parts, highlight: o.hiT }) +
      D.Person({ x: ML.mate.x, y: ML.mate.y, role: 'engineer', face: 'right' });
    var over = name(ML.mate, 'teammate', 'user') + name(ML.model, '2B model', 'file') + P({ x: 300, y: -182, text: 'GPU share: about 27 GB', tone: 'plain' });
    return { L: L, links: links(L), ents: ents, over: over };
  }
  function bricks(lt, t0, step, hi) {  // the four bricks of one weight, popping in one by one
    var out = '';
    BR.forEach(function (p, i) { out += fade(D.Brick({ x: p[0], y: p[1], n: 4, mat: BRM[i], highlight: hi === i }), inA(lt, t0 + step * i)); });
    return out;
  }
  function cooks(lt, o) {  // the two cooks and what each one holds
    var L = { c1: D.Connect(CL.card1, CL.cook1, { variant: 'solid' }), c2: D.Connect(CL.card2, CL.cook2, { variant: 'solid' }),
      nc: o.notes ? D.Connect(CL.notes, CL.cook2, { variant: 'solid' }) : null, ln: o.ledger ? D.Connect(CL.ledger, CL.notes, { variant: 'solid' }) : null };
    var ents = D.Form({ x: CL.card1.x, y: CL.card1.y, title: 'recipe', highlight: o.hi1 }) + D.Person({ x: CL.cook1.x, y: CL.cook1.y, role: 'person', face: 'right' }) +
      fade(D.Form({ x: CL.card2.x, y: CL.card2.y, title: 'recipe', mat: o.frozen ? 'slab' : null, highlight: o.hiC }), o.a2) +
      fade(D.Person({ x: CL.cook2.x, y: CL.cook2.y, role: 'person', shirt: 'green', face: 'right' }), o.a2) +
      fade(D.Form({ x: CL.notes.x, y: CL.notes.y, title: 'notes', rows: [{ mark: 'ok' }, { mark: 'bad' }, {}, { mark: 'ok' }], highlight: o.hiN }), o.notes) +
      fade(D.Ledger({ x: CL.ledger.x, y: CL.ledger.y, rows: 9, highlight: o.hiL }), o.ledger);
    CUPS.forEach(function (c, i) { ents += fade(D.Cylinder({ x: c[0], y: c[1], rx: 10, h: 12, mat: 'yellow', icon: false }), o.cups ? inA(o.lt, o.cupT + .3 * i) : 0); });
    var over = name(CL.cook1, 'cook 1: follows', 'user') + fade(name(CL.cook2, 'cook 2: improves', 'user'), o.a2);
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var m = mscene(lt, SERVING, { hiT: lt < L[1] });
      var over = m.over;
      over += bub(-250, -60, 'It runs in 4 GB, so it trains too!', 'person', inA(lt, L[1]));
      over += rail('Will the training run fit on the same laptop?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: 260, y: 150, text: 'count where the memory goes', tone: 'violet' }), inA(lt, L[3] + .3));
      var pk = loop(m.L.mt.pts, lt, 0.4, 99, 1.3, 'write', false, 'rect');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mscene(lt, on(1) ? SERVING : [], { hiT: on(1) && lt < L[3], hiM: lt < L[1] });
      var over = m.over;
      over += col([['serving: hold the weights', 'mint'], ['bf16: 2 bytes per weight', 'mint']], 260, 90, lt, L[1] + .3, 1.2);
      over += fade(P({ x: 110, y: 175, text: '2 billion × 2 bytes = 4 GB, plus a little cache', tone: 'sand' }), inA(lt, L[2] + .3));
      over += rail('Plenty of room: 22 GB free', 'mint', inA(lt, L[3] + .3));
      var pk = on(1) ? loop(m.L.mt.pts, lt, L[1] + .3, 99, 1.3, 'write', false, 'rect') : '';
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mscene(lt, on(1) ? FULL : SERVING, { hiT: on(1) });
      var over = m.over;
      over += fade(P({ x: -260, y: 150, text: 'the guess: the same 4 GB', tone: 'sand' }), span(lt, 0.3, L[1]));
      over += fade(P({ x: 280, y: 110, text: 'out of memory at step 1', tone: 'danger' }), inA(lt, L[1] + .4));
      over += rail('Not the number we hoped for', 'ink', inA(lt, L[2]));
      over += rail('What does training keep, and how much?', 'violet', inA(lt, L[3]), 1);
      var pk = loop(m.L.mt.pts, lt, 0.3, 99, on(1) ? 0.8 : 1.3, 'write', false, 'rect');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = cooks(lt, { lt: lt, a2: inA(lt, L[1]), notes: inA(lt, L[1] + 2.5), ledger: inA(lt, L[1] + 4.5), cups: on(2), cupT: L[2] + .3,
        hi1: lt < L[1], hiC: on(3) && lt < L[3] + 1.6, hiN: on(3) && lt >= L[3] + 1.6 && lt < L[3] + 3.4, hiL: on(3) && lt >= L[3] + 3.4 && lt < L[3] + 5.2 });
      var over = c.over;
      if (on(3)) {
        over += fade(P({ x: 200, y: -56, text: 'the card = the weights', tone: 'violet' }), inA(lt, L[3] + .2));
        over += fade(P({ x: 260, y: 168, text: 'the notes = the gradients', tone: 'violet' }), inA(lt, L[3] + 1.8));
        over += fade(P({ x: 300, y: 108, text: 'the tallies = optimizer state', tone: 'violet' }), inA(lt, L[3] + 3.6));
        over += fade(P({ x: -98, y: 205, text: 'the tasting cups = activations', tone: 'violet' }), inA(lt, L[3] + 5.4));
      }
      over += rail('Where it breaks: training changes every weight at every step', 'ink', inA(lt, L[4]));
      var pk = loop(c.L.c1.pts, lt, 0.3, 99, 1.3, 'msg', false, 'rect') + (on(1) ? loop(c.L.c2.pts, lt, L[1] + .4, 99, 1.3, 'msg', false, 'rect') : '') +
        (c.L.nc && lt > L[1] + 2.9 ? loop(c.L.nc.pts, lt, L[1] + 2.9, 99, 1.3, 'mine') : '') + (c.L.ln && lt > L[1] + 4.9 ? loop(c.L.ln.pts, lt, L[1] + 4.9, 99, 1.3, 'mine') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = bricks(lt, 0.4, L[1] - 0.4, null), over = '';
      BR.forEach(function (p, i) { over += fade(P({ x: p[0] + 160, y: p[1] - 22, text: BRL[i], tone: 'plain' }), inA(lt, i === 0 ? 0.8 : L[1] + .3 * i)); });
      over += fade(P({ x: 0, y: 150, text: 'pause: bytes per weight? GB for 2 billion?', tone: 'violet' }), span(lt, L[2] + .2, L[3]));
      over += fade(P({ x: -60, y: 40, text: '4 + 4 + 8 = 16 bytes per weight', tone: 'mint' }), inA(lt, L[3] + .3));
      var parts = on(3) ? FULL : [];
      ents += fade(D.Budget({ x: PT.x, y: PT.y, cap: 27, parts: parts, highlight: on(4) }), inA(lt, L[3]));
      over += fade(P({ x: 230, y: 150, text: '× 2 billion: about 32 GB', tone: 'sand' }), inA(lt, L[3] + 2.5));
      over += fade(P({ x: 300, y: -90, text: 'about 5 GB spill over', tone: 'danger' }), inA(lt, L[4] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = bricks(lt, -9, 0, null) + fade(D.Brick({ x: SERVE[0], y: SERVE[1], n: 2, mat: 'green', highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      ents += D.Budget({ x: PT.x, y: PT.y, cap: 27, parts: FULL });
      var over = rail('Full fine-tuning: about 16 bytes per parameter', 'ink', inA(lt, 0.3));
      over += fade(P({ x: -150, y: 10, text: 'training: 16 bytes', tone: 'violet' }), inA(lt, 0.8));
      over += fade(name({ x: SERVE[0], y: SERVE[1], a: 37, t: 15 }, 'serving: 2 bytes in bf16, about 0.5 at 4-bit', null, 'mint'), inA(lt, L[1] + .3));
      over += fade(P({ x: 230, y: 150, text: '8 times or more: gradients and optimizer state', tone: 'sand' }), inA(lt, L[2] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var parts = FULL.concat(on(1) ? [{ n: 8, label: 'activations', mat: 'green' }] : []);
      var m = mscene(lt, parts, { hiT: on(1) && lt < L[2] });
      var over = m.over;
      over += rail('Is 16 bytes the whole bill? Not quite.', 'ink', inA(lt, 0.3));
      over += col([['1. activations: batch and length', 'danger'], ['a 4B model at batch 16: about 85 GB', 'sand']], 230, 60, lt, L[1] + .3, L[2] - L[1]);
      over += col([['2. mixed precision: a similar total', 'plain'], ['3. a full new copy per fine-tune', 'danger']], 230, 128, lt, L[3] + .3, 2.6);
      var pk = loop(m.L.mt.pts, lt, 0.3, 99, 0.8, 'write', false, 'rect');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = cooks(lt, { lt: lt, a2: 1, notes: on(2) ? .25 : 1, ledger: on(2) ? .25 : 1, cups: true, cupT: -9, frozen: on(2), hi1: on(1) && lt < L[2], hiC: on(2) });
      var over = c.over;
      over += rail('Serving: 4 GB. Full training: 32 GB, plus activations.', 'ink', inA(lt, 0.3));
      over += fade(P({ x: -252, y: -98, text: 'serving: the card', tone: 'mint' }), inA(lt, L[1] + .3));
      over += fade(P({ x: -230, y: -64, text: 'training: card, notes, tallies, cups', tone: 'sand' }), inA(lt, L[1] + 2));
      if (on(2)) {
        over += fade(D.Brick({ x: 238, y: -49, n: 1, mat: 'green', highlight: true }), inA(lt, L[2] + .6));
        over += fade(P({ x: 112, y: -84, text: 'freeze the card', tone: 'plain' }), inA(lt, L[2] + .3));
        over += fade(P({ x: 300, y: -16, text: 'train a tiny patch', tone: 'mint' }), inA(lt, L[2] + 1));
      }
      over += rail('Its name: LoRA', 'mint', inA(lt, L[3] + .4), 1);
      var pk = loop(c.L.c2.pts, lt, 0.3, 99, 1.3, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
