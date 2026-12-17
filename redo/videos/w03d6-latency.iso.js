/* House 3D frames for "Where the time goes" (w03d6-latency).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a callback to the translation agency: quick to read, slow to write. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Which half to cut?', parts: 'Two parts of the wait', agency: 'Back to the agency', numbers: 'The numbers', levers: 'The levers, in order',
    cap: 'max_tokens is a blunt cap', measure: 'Measure your own', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the core: your input -(V, 10)-> the model -(U, 10)-> the output belt -(U, 10)-> the user; a stopwatch on its own spot
  var C = { inp: G.docs(-308, 56), model: G.model(-168, -14), belt: G.conveyor(-28, 56, 8, 'U'), user: G.person(112, 126), watch: G.stopwatch(-28, -84) };
  function core(o) {
    var i = D.Connect(C.inp, C.model, {}), m = D.Connect(C.model, C.belt, {}), u = D.Connect(C.belt, C.user, {});
    var items = []; for (var k = 0; k < (o.items == null ? 4 : o.items); k++) items.push('green');
    var ents = D.Docs({ x: C.inp.x, y: C.inp.y, highlight: o.hiIn }) + D.Model({ x: C.model.x, y: C.model.y, mat: o.mat || 'blue', label: o.label, glow: true, highlight: o.hiModel }) +
      D.Conveyor({ x: C.belt.x, y: C.belt.y, cells: 8, axis: 'U', items: items, highlight: o.hiBelt }) + D.Person({ x: C.user.x, y: C.user.y, role: 'customer', face: 'left', highlight: o.hiUser }) +
      (o.watch == null ? '' : D.Stopwatch({ x: C.watch.x, y: C.watch.y, value: o.watch }));
    var over = name(C.inp, 'Your input', 'file') + name(C.model, o.modelName || 'The model') + P({ x: C.belt.x - 44, y: G.under(C.belt), text: 'Output tokens, one by one', tone: 'plain' }) + name(C.user, 'The user', 'user') +
      (o.watch == null ? '' : name(C.watch, 'The wait', 'clock'));
    return { i: i, m: m, u: u, links: i.svg + m.svg + u.svg, ents: ents, over: over };
  }
  function out(c, lt, t0, t1, gap) { var s = ''; for (var t = t0; t <= Math.min(lt, t1); t += gap) s += ride(c.m.pts, lt, t, .6, 'back', false, 'rect') + ride(c.u.pts, lt, t + .6, .7, 'back', false, 'rect'); return s; }
  // the agency: the document -(U, 10)-> the translator -(V, 10)-> the translation
  var A = { doc: G.docs(-252, 14), who: G.person(-112, 84), tr: G.form(28, 14) };
  // the numbers: two stopwatches on their own spots
  var N = { a: G.stopwatch(-196, 0), b: G.stopwatch(84, 0) };
  // measure: the model -(U, 10)-> the log
  var M = { model: G.model(-168, -14), log: G.ledger(-28, 56) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ hiIn: lt >= f(0, .3) && lt < f(0, .65), hiBelt: lt >= f(0, .65) && lt < L[1], hiUser: lt < f(0, .3) });
      var over = c.over + say(196, 40, 'Still waiting...', 'person', 'bl', inA(lt, L[0] + .3) * (lt < f(0, .3) ? 1 : 0), 140);
      over += pill(-308, -20, 'cut the input in half?', 'sand', inA(lt, f(0, .3)));
      over += pill(84, -20, 'or cut the output in half?', 'sand', inA(lt, f(0, .65)));
      over += rail('Which cut makes the answer arrive sooner? Pause, and make a guess.', 'violet', inA(lt, f(1, .25)), 1);
      var pk = loop(c.i.pts, lt, .3, 99, 1, 'msg', false, 'rect') + out(c, lt, .8, 99, .45);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    parts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, w = lt < L[1] ? .12 * cl((lt - L[0]) / (E[0] - L[0])) : .12 + .76 * cl((lt - L[1]) / (E[1] - L[1]));
      var c = core({ watch: w, hiIn: lt < L[1], hiModel: lt < L[1], hiBelt: lt >= L[1], items: lt < L[1] ? 0 : 1 + Math.min(3, Math.floor((lt - L[1]) / .8)) });
      var over = c.over + pill(-168, -76, 'reads the input, starts to write', 'plain', inA(lt, L[0] + .4));
      over += pill(COL(1).x, COL(1).y, 'part 1: time to first token', 'violet', inA(lt, f(0, .7)));
      over += pill(COL(2).x, COL(2).y, 'part 2: the output, one by one', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'usually most of the time', 'danger', inA(lt, f(1, .6)));
      var pk = (lt < L[1] ? ride(c.i.pts, lt, L[0] + .3, 1, 'msg', false, 'rect') : '') + (lt >= L[1] ? out(c, lt, L[1] + .2, 99, .5) : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    agency: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[2];
      var a = D.Connect(A.doc, A.who, {}), b = D.Connect(A.who, A.tr, {});
      var ents = D.Docs({ x: A.doc.x, y: A.doc.y, highlight: lt < f(0, .4) }) + D.Person({ x: A.who.x, y: A.who.y, role: 'agent', face: 'right', hold: 'book', highlight: !map }) +
        D.Form({ x: A.tr.x, y: A.tr.y, title: 'translation', rows: [{}, {}, {}].slice(0, lt < f(0, .5) ? 0 : 1 + Math.min(2, Math.floor((lt - f(0, .5)) / 1.2))), mat: 'green', highlight: lt >= f(0, .5) && !map });
      var over = name(A.doc, 'Your document', 'file') + name(A.who, 'The agency', 'user') + name(A.tr, 'The translation');
      over += rail('Back to the translation agency', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += pill(-252, -50, 'reads it all at once: quick', 'mint', inA(lt, f(0, .3)));
      over += pill(84, -50, 'writes word by word: slow', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(4).x, COL(4).y, 'shorter document: a bit faster', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(5).x, COL(5).y, 'shorter translation: most of it', 'mint', inA(lt, f(1, .55)), 'check');
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(0).x, COL(0).y, 'reading = time to first token', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(1).x, COL(1).y, 'writing = the output', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(2).x, COL(2).y, 'the output sets the wait', 'violet', inA(lt, f(2, .75)));
      var pk = ride(a.pts, lt, L[0] + .4, .8, 'msg', false, 'rect') + loop(b.pts, lt, f(0, .5), 99, 1.6, 'back', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    numbers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var va = lt < L[1] ? 0 : .84 * cl((lt - L[1] - .3) / 1.2), vb = lt < L[2] ? 0 : .07 * cl((lt - L[2] - .3) / 1.2);
      var ents = fade(D.Stopwatch({ x: N.a.x, y: N.a.y, value: va, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[0] + .2)) + fade(D.Stopwatch({ x: N.b.x, y: N.b.y, value: vb, highlight: lt >= L[2] }), inA(lt, L[0] + .5));
      var over = fade(name(N.a, 'One output token'), inA(lt, L[0] + .2)) + fade(name(N.b, 'One input token'), inA(lt, L[0] + .5));
      over += rail('On the test Mac, with the local model', 'ink', inA(lt, L[0] + .2));
      over += pill(N.a.x, 120, 'about 14 ms', 'mint', inA(lt, f(1, .5)));
      over += pill(N.b.x, 120, 'about 1.2 ms', 'plain', inA(lt, f(2, .3)));
      over += rail('1 output token = the time of about 12 input tokens', 'mint', inA(lt, f(2, .6)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    levers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[4] ? 4 : lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var c = core({ items: k === 0 ? 2 : 4, mat: k === 1 ? 'green' : 'blue', modelName: k === 1 ? 'Haiku 5.5, effort: "low"' : null, hiBelt: k === 0, hiModel: k === 1, hiUser: k === 2 });
      var T = ['1. ask for shorter output', '2. a faster model for easy work', '3. stream the answer', '4. parallel calls, fewer calls', '5. no model? a regex, SQL'];
      var over = c.over + rail('The levers, roughly in this order', 'ink', inA(lt, L[0] + .2));
      T.forEach(function (t, i) { over += pill(COL(i).x, COL(i).y, t, i === k ? 'mint' : 'plain', inA(lt, L[i] + .3)); });
      over += pill(-28, 152, 'ask for sentences, not words', 'sand', inA(lt, f(0, .6)) * (k === 0 ? 1 : 0));
      over += pill(112, 40, 'reads while the rest is written', 'sand', inA(lt, L[2] + .4) * (k === 2 ? 1 : 0));
      var pk = loop(c.i.pts, lt, .3, 99, 1, 'msg', false, 'rect') + out(c, lt, .6, 99, k === 1 ? .3 : .5) + (k === 3 ? loop(c.i.pts, lt, L[3] + .4, 99, .6, 'req') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    cap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cut = lt >= L[1];
      var c = core({ items: cut ? 1 : 3, hiBelt: lt < L[2], hiUser: cut && lt < L[2] });
      var over = c.over + rail('max_tokens set low', 'ink', inA(lt, L[0] + .3) * (cut ? 0 : 1));
      over += say(200, -44, cut ? 'Your refund goes to your acc' : 'Your refund goes to your', 'bot', 'bl', inA(lt, f(0, .5)), 190);
      over += pill(COL(4).x, COL(4).y, 'cut in the middle of a word', 'danger', inA(lt, f(1, .45)));
      over += rail('A guard against runaway output', 'mint', inA(lt, L[2] + .2));
      over += rail('Set the length that you want in the prompt', 'violet', inA(lt, f(2, .5)), 1);
      var pk = out(c, lt, .4, cut ? L[1] + .2 : 99, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    measure: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var l = D.Connect(M.model, M.log, {});
      var ents = D.Model({ x: M.model.x, y: M.model.y, glow: true, highlight: lt < L[1] }) + D.Ledger({ x: M.log.x, y: M.log.y, rows: lt < L[1] ? 2 : 2 + Math.min(6, Math.floor((lt - L[1]) / .8)), highlight: lt >= L[1] });
      var over = name(M.model, 'Your prompts') + name(M.log, 'Your log', 'file');
      over += pill(COL(1).x, COL(1).y, 'no TTFT numbers per model', 'danger', inA(lt, L[0] + .3));
      over += pill(COL(2).x, COL(2).y, 'from either provider', 'plain', inA(lt, f(0, .6)));
      over += rail('Measure with your own prompts', 'mint', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'log: time to first token', 'violet', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, 'log: total time', 'violet', inA(lt, f(1, .75)));
      var pk = lt >= L[1] ? loop(l.pts, lt, L[1] + .2, 99, .9, 'write', false, 'rect') : '';
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ items: 2, hiBelt: true, watch: lt < L[1] ? .8 - .4 * cl((lt - L[0] - .5) / 1.5) : .4 });
      var over = c.over + rail('Half the output: about half the wait', 'mint', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('Output drives the wait', 'ink', inA(lt, L[1] + .2));
      over += rail('Cut the output first, then reach for the other levers', 'violet', inA(lt, f(1, .45)), 1);
      var pk = loop(c.i.pts, lt, .3, 99, 1, 'msg', false, 'rect') + out(c, lt, .6, 99, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
