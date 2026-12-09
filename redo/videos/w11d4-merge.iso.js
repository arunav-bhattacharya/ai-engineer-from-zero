/* House 3D frames for "The thin patch: merge it or keep it separate" (w11d4-merge).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How tiny a patch?', idea: 'Two thin matrices', predict: 'Make a guess', shrink: 'Rank one, by hand', rank: 'What rank means', analogy: 'A note on the card', ways: 'Merge it, or keep it apart', break: 'A different base?', moral: 'The moral' };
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // P: the frozen recipe card -V-> the cook; a sticky note -U-> the card
  var PL = { cook: G.person(-196, 42), card: G.form(-56, -28), note: G.form(84, 42) };
  // M: the frozen matrix W, the thin matrix A (one row), the thin matrix B (one column); no links: arithmetic
  var ML = { W: G.table(-154, 7, 6, 6), A: G.table(42, -63, 1, 6), B: G.table(42, 77, 6, 1) };
  // R: B (a column of 4), A (a row of 4), and their product (4 by 4)
  var RL = { B: G.table(-238, 7, 4, 1), A: G.table(-98, -91, 1, 4), P: G.table(-84, 42, 4, 4) };
  // N: the card -V-> the note -U-> the adapter file
  var NL = { card: G.form(-140, 14), note: G.form(0, -56), file: G.docs(140, 14) };
  // S: one card in the middle; notes on the axis lines into it
  var SL = { card: G.form(0, 0), n: [G.form(140, -70), G.form(-140, -70), G.form(-140, 70)] };
  // B: a note -V-> base 1 (left, back along V) and -U-> base 2
  var BL = { note: G.form(0, -56), b1: G.form(-140, 14), b2: G.form(140, 14) };

  function card(o, at, opt) { opt = opt || {}; return D.Form({ x: at.x, y: at.y, title: opt.title || 'recipe', mat: opt.mat || 'slab', highlight: opt.hi, dim: opt.dim }); }
  function note(at, opt) { opt = opt || {}; return D.Form({ x: at.x, y: at.y, title: opt.title || 'note', mat: 'yellow', rows: [{ label: '+', mark: 'ok' }, { label: '-' }], highlight: opt.hi, dim: opt.dim }); }
  function mats(lt, o) {  // W, A and B
    return D.Table({ x: ML.W.x, y: ML.W.y, rows: 6, cols: 6, header: false, highlight: o.hiW, dim: o.dimW }) +
      fade(D.Table({ x: ML.A.x, y: ML.A.y, rows: 1, cols: 6, header: false, hl: o.hiA ? 0 : null, highlight: o.hiA }), o.a) +
      fade(D.Table({ x: ML.B.x, y: ML.B.y, rows: 6, cols: 1, header: false, hl: o.hiB ? [0, 1, 2, 3, 4, 5] : null, highlight: o.hiB }), o.a);
  }

  var S = {
    pickup: function (lt, L) {
      var Lk = { cc: D.Connect(PL.card, PL.cook, { variant: 'solid' }), nc: lt > 2.4 ? D.Connect(PL.note, PL.card, { variant: 'dashed' }) : null };
      var ents = D.Person({ x: PL.cook.x, y: PL.cook.y, role: 'person', face: 'right' }) + card(0, PL.card, { hi: lt < 2.4 }) + fade(note(PL.note, { hi: lt > 2.6 }), inA(lt, 2.4));
      var over = name(PL.cook, 'the model at work') + name(PL.card, 'the recipe card: frozen', 'lock') + fade(name(PL.note, 'a tiny patch beside it', null, 'sand'), inA(lt, 2.6));
      over += rail('How tiny can the patch be, and still change a big model?', 'ink', inA(lt, 4.4));
      var pk = loop(Lk.cc.pts, lt, .6, 99, 1.4, 'req') + (Lk.nc ? loop(Lk.nc.pts, lt, 3, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    idea: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = mats(lt, { hiW: lt < L[1], a: inA(lt, L[1] + .2), hiA: on(1) && lt < L[1] + 3, hiB: on(1) && lt < L[1] + 3 });
      var over = name(ML.W, 'W: a weight matrix, frozen', 'lock') + fade(name(ML.A, 'A: thin', null, 'violet') + name(ML.B, 'B: thin', null, 'violet'), inA(lt, L[1] + .4));
      over += rail('LoRA: low-rank adaptation', 'ink', inA(lt, .3));
      over += pill(200, 160, 'output = W·x + B·A·x', 'mint', inA(lt, L[1] + 4));
      over += pill(-170, 160, 'B × A: the same shape as W', 'violet', inA(lt, L[1] + 3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = mats(lt, { a: inA(lt, L[1]), hiA: on(2), hiB: on(2) });
      var over = name(ML.W, '4,096 × 4,096: 16.8 million numbers') + fade(name(ML.A, 'A: 8 × 4,096 = 32,768') + name(ML.B, 'B: 4,096 × 8 = 32,768'), inA(lt, L[1] + .4));
      over += rail('Pause and guess: what share of W?', 'violet', span(lt, L[1] + 5, L[2]));
      over += rail('Together: 65,536 numbers, about 0.4% of W', 'ink', inA(lt, L[2]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    shrink: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var rows = on(1) ? Math.min(4, Math.floor((lt - L[1]) / 1.6) + 1) : 0;
      var hl = [0, 1, 3].filter(function (r) { return r < rows; });
      var ents = D.Table({ x: RL.B.x, y: RL.B.y, rows: 4, cols: 1, header: false, highlight: lt < L[1] && lt > 3 }) + fade(D.Table({ x: RL.A.x, y: RL.A.y, rows: 1, cols: 4, header: false, highlight: lt > 6 && lt < L[1] }), inA(lt, 5.6)) +
        fade(D.Table({ x: RL.P.x, y: RL.P.y, rows: 4, cols: 4, header: false, hl: hl, highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = name(RL.B, 'B: 1, 2, 0, -1', null, 'violet') + fade(name(RL.A, 'A: 0.1, 0, -0.1, 0.2', null, 'violet'), inA(lt, 5.8));
      over += rail('A 4 × 4 change at rank 1', 'ink', inA(lt, .3));
      over += col([['row 1 = A', 'sand'], ['row 2 = 2 × A', 'sand'], ['row 3 = all zeros', 'plain'], ['row 4 = -1 × A', 'sand']], 220, -40, lt, L[1] + .2, 1.6);
      over += pill(220, 120, '8 stored numbers describe 16', 'mint', inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    rank: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = mats(lt, { a: 1, hiA: on(1) && lt < L[1] + 4, hiB: on(1) && lt > L[1] + 2.4 && lt < L[1] + 6 });
      var over = name(ML.W, 'W: frozen', 'lock') + name(ML.A, on(1) ? 'A: starts random' : 'A', null, on(1) ? 'violet' : 'plain') + name(ML.B, on(1) ? 'B: starts as all zeros' : 'B', null, on(1) ? 'violet' : 'plain');
      over += col([['rank = independent patterns in the change', 'plain'], ['rank 8: eight patterns', 'plain'], ['a label set or a format: often enough', 'mint']], -190, -150, lt, .6, 2.4);
      over += pill(200, 160, 'B × A = 0: the patch starts as no change', 'mint', inA(lt, L[1] + 5));
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cn: D.Connect(NL.card, NL.note, { variant: 'dashed' }), nf: on(1) ? D.Connect(NL.note, NL.file, { variant: 'solid' }) : null };
      var ents = card(0, NL.card) + note(NL.note, { hi: lt < L[1] }) + fade(D.Docs({ x: NL.file.x, y: NL.file.y, count: 1, highlight: on(1) }), inA(lt, L[1] + .2));
      var over = name(NL.card, 'the card stays the same', 'lock') + name(NL.note, 'LoRA: a sticky note', null, 'sand');
      over += fade(name(NL.file, 'the adapter: a small file', 'file', 'violet'), inA(lt, L[1] + .4));
      over += pill(220, 120, 'its size: the rank and the layers', 'plain', inA(lt, L[1] + 3));
      over += pill(220, 154, 'Build: small fine-tune: about 67 MB', 'mint', inA(lt, L[1] + 6));
      var pk = on(1) ? loop(Lk.nf.pts, lt, L[1] + .6, 99, 1.4, 'write') : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    ways: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var merged = !on(1) && lt > 3.4, sep = on(1);
      var Lk = {};
      if (!sep) Lk.m = D.Connect(SL.n[0], SL.card, { variant: 'solid' });
      else SL.n.forEach(function (n, i) { Lk['n' + i] = D.Connect(n, SL.card, { variant: 'solid' }); });
      var ents = card(0, SL.card, { title: merged ? 'recipe + note' : 'recipe', hi: merged || (sep && lt < L[1] + 3) }) +
        (sep ? SL.n.map(function (n, i) { return note(n, { title: 'note ' + (i + 1) }); }).join('') : fade(note(SL.n[0]), merged ? cl((4.4 - lt) / .6) : 1));
      var over = pill(SL.card.x + 40, G.under(SL.card), merged ? 'merged: a normal model' : 'the base: one copy in memory', merged ? 'mint' : 'plain', 1, merged ? null : 'lock');
      over += rail(sep ? '2. Keep it separate: the server picks a note per request' : '1. Merge it: copy the note into the card, one time', 'ink', 1);
      if (!sep) over += pill(-200, 120, 'no extra latency', 'mint', inA(lt, 4.4));
      if (sep) {
        over += pill(250, 90, 'a small extra multiply per token', 'sand', inA(lt, L[2] + .3));
        over += pill(250, 124, '50 customers: 50 notes, 1 model', 'mint', inA(lt, L[2] + 4));
      }
      var pk = sep ? Object.keys(Lk).map(function (k, i) { return loop(Lk[k].pts, lt, L[1] + .4 + .5 * i, 99, 1.6, 'write'); }).join('') : (merged ? '' : loop(Lk.m.pts, lt, .6, 3.4, 1.4, 'write'));
      return { links: sep ? links(Lk) : (merged ? '' : links(Lk)), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { n1: D.Connect(BL.note, BL.b1, { variant: 'solid' }), n2: lt > 3.2 ? D.Connect(BL.note, BL.b2, { variant: on(1) ? 'beat' : 'solid' }) : null };
      var ents = note(BL.note) + card(0, BL.b1, { title: 'base 1' }) + fade(card(0, BL.b2, { title: 'base 2', hi: on(1) }), inA(lt, 3));
      var over = name(BL.b1, 'trained on base 1') + fade(name(BL.b2, 'served on base 2: same shapes', null, 'sand'), inA(lt, 3.2));
      over += rail('The loader checks only the shapes', 'ink', inA(lt, 5.4));
      over += pill(-280, -40, 'loads with no error', 'plain', inA(lt, L[1] + .2));
      over += pill(220, 120, 'behavior: unpredictable', 'danger', inA(lt, L[1] + 1.6));
      over += col([['a note: exact and readable', 'plain'], ['an adapter: a learned blur of numbers', 'violet'], ['it works only on its exact base', 'danger']], 0, 140, lt, L[1] + 4.6, 1.8);
      var pk = loop(Lk.n1.pts, lt, .4, 3, 1.4, 'write') + (Lk.n2 ? loop(Lk.n2.pts, lt, 3.6, 99, 1.4, 'poison') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {}; SL.n.forEach(function (n, i) { Lk['n' + i] = D.Connect(n, SL.card, { variant: 'solid' }); });
      var ents = card(0, SL.card, { hi: true }) + SL.n.map(function (n, i) { return note(n, { title: 'note ' + (i + 1) }); }).join('');
      var over = name(SL.card, 'the exact same base', 'lock', 'mint');
      over += col([['merge it: one model', 'mint'], ['keep it separate: many fine-tunes', 'mint']], 220, 90, lt, 1.2, 2);
      over += rail('Two thin matrices can change a big model', 'ink', inA(lt, L[1]));
      over += rail('Next: QLoRA shrinks the frozen card too', 'violet', inA(lt, L[1] + 4.6), 1);
      return { links: links(Lk), ents: ents, packets: '', over: over };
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
