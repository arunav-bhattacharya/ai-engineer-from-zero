/* House 3D frames for "Temperature 0 is not a promise" (w02d2-temp0).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the loaded die of "Next-token prediction and temperature": at temperature 0 the model takes the biggest face,
   and when two faces are nearly tied, a hair of paint (one rounded digit) decides which face is biggest. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say, B = D.Brick;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The same prompt, twice', promise: 'A pure function?', batch: 'Batching', die: 'The loaded die, again', fix: 'Can you remove the wobble?', local: 'Best effort', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function row(x0, y0, toks, a) {
    var s = '', p = 0;
    toks.forEach(function (t) { var c = G.move(x0, y0, 'V', 2 * p + t[1]); s += B({ x: c[0], y: c[1], n: t[1], label: t[0], mat: t[2] || 'yellow', highlight: t[3] }); p += t[1]; });
    return fade(s, a == null ? 1 : a);
  }
  // two nearly tied bars; w (from -1 to 1) is the wobble of one run
  function tie(o, w, a, hi) {
    var q = .5 + .012 * w, n = .49 - .012 * w;
    return fade(D.Odds({ x: o.x, y: o.y, gap: 5, max: 120, pct: false, bars: [{ label: 'Queens', p: q }, { label: 'New', p: n }], pick: q >= n ? 0 : 1, highlight: hi }), a);
  }

  // layouts (top-face centres on grid nodes)
  var A = { app: G.app(-252, 14), llm: G.model(-112, -56) };                                                    // app -V(10)-> model
  var Pr = { r1: [-336, 56], r2: [-252, 98] };                                                                     // r2 starts 6 cells along U from r1
  var Bt = { you: G.person(-308, -42), belt: G.conveyor(-224, 0, 4, 'U'), llm: G.model(-84, 70), odds: G.odds(56, 0, 2, 5) }; // you -U(6)-> batch -U(10)-> model -V(10)-> odds
  var Di = { die: G.dice(-252, 0), painter: G.person(-112, 56), odds: G.odds(28, -14, 2, 5) };                  // painter -V(10)-> odds
  var Fx = { app: G.app(-266, 21), llm: G.model(-140, -42), tab: G.table(-14, 21, 4, 3), watch: G.stopwatch(126, -49) }; // app -V(9)-> model -U(9)-> results
  var Lc = { you: G.person(-280, 14), llm: G.model(-168, -42), store: G.ledger(-56, 14), test: G.form(56, -42), seed: G.dice(-168, 70) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.llm.x, y: A.llm.y, highlight: on(0) && !on(1) });
      var over = name(A.app, 'Your code', 'server') + name(A.llm, 'The model', 'zap');
      over += pill(-252, -60, 'temperature: 0', 'violet', inA(lt, L[0] + .4));
      over += pill(160, -40, 'run 1: an answer', 'plain', inA(lt, L[0] + 2.6));
      over += pill(160, -6, 'run 2: the same answer?', 'sand', inA(lt, L[0] + 4));
      over += rail('Same prompt, same model, twice: the same answer?', 'ink', inA(lt, L[1]));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, L[1] + 2.4), 1);
      var pk = ride(a.pts, lt, L[0] + 1, 1, 'req') + ride(a.pts, lt, L[0] + 2.2, 1, 'back', true) + ride(a.pts, lt, L[0] + 3.2, 1, 'req') + ride(a.pts, lt, L[0] + 4.2, 1, 'back', true);
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    promise: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var split = on(3);
      var r1 = [['tokens 1 to 102', 5, 'green'], [' Queens, New York', 5, 'purple', split && !on(4)]];
      var r2 = [['tokens 1 to 102', 5, 'green'], [' New York City', 5, 'orange', split && !on(4)]];
      var ents = row(Pr.r1[0], Pr.r1[1], r1, inA(lt, L[2])) + row(Pr.r2[0], Pr.r2[1], r2, inA(lt, L[2] + .8));
      var over = rail('Temperature 0 = a pure function?', 'ink', inA(lt, L[0] + .4) * (on(1) ? 0 : 1));
      over += rail('Thinking Machines, 2025: one prompt, 1,000 runs, temperature 0', 'ink', inA(lt, L[1] + .3));
      over += pill(236, -110, 'a large open Qwen model', 'plain', inA(lt, L[1] + 4));
      over += pill(236, -76, '80 different completions', 'danger', inA(lt, L[2] + .3));
      over += pill(-60, 160, 'the same for the first 102 tokens', 'mint', inA(lt, L[3] + .3));
      over += pill(-60, 194, 'token 103: they split', 'sand', inA(lt, L[3] + 3));
      over += pill(60, -104, '992 runs', 'violet', inA(lt, L[4] + .3));
      over += pill(130, -24, '8 runs', 'sand', inA(lt, L[4] + 2.6));
      return { links: '', ents: ents, packets: '', over: over };
    },

    batch: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Bt.you, Bt.belt, {}), b = D.Connect(Bt.belt, Bt.llm, {}), c = D.Connect(Bt.llm, Bt.odds, {});
      var w = on(2) ? Math.sin(lt * 2.6) : 1;
      var ents = D.Person({ x: Bt.you.x, y: Bt.you.y, role: 'customer', face: 'right' }) +
        D.Conveyor({ x: Bt.belt.x, y: Bt.belt.y, cells: 4, axis: 'U', items: ['orange', 'blue', 'green', 'blue'], highlight: on(0) && !on(1) }) +
        D.Model({ x: Bt.llm.x, y: Bt.llm.y, highlight: on(1) && !on(2) }) + tie(Bt.odds, w, inA(lt, L[2]), on(3));
      var over = name(Bt.you, 'Your request', 'user') + P({ x: Bt.belt.x, y: Bt.belt.y - 40, text: 'One batch' }) + name(Bt.llm, 'Hosted model', 'zap');
      over += pill(-200, -110, 'with the requests of other people', 'plain', inA(lt, L[0] + 2.6));
      over += pill(236, -110, 'batch size: the order of tiny math steps', 'sand', inA(lt, L[1] + .3));
      over += pill(236, -76, 'rounding: the last digit changes', 'sand', inA(lt, L[1] + 4.4));
      over += pill(Bt.odds.x + 40, Bt.odds.y + 80, 'scores shift, very slightly', 'violet', inA(lt, L[2] + .3));
      over += pill(236, 140, 'a near tie: a tiny shift flips the pick', 'danger', inA(lt, L[3] + .3));
      over += pill(236, 174, 'the rest of the text follows', 'plain', inA(lt, L[3] + 3.6));
      var pk = ride(a.pts, lt, L[0] + .4, 1, 'req') + loop(b.pts, lt, L[0] + 1.6, 99, 1.2, 'msg') + loop(c.pts, lt, L[1], 99, 1.2, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    die: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Di.painter, Di.odds, {});
      var w = on(1) ? Math.sin(lt * 2.2) : 1;
      var ents = D.Dice({ x: Di.die.x, y: Di.die.y, value: 6, highlight: on(0) && !on(1) }) +
        fade(D.Person({ x: Di.painter.x, y: Di.painter.y, role: 'person', shirt: 'yellow', face: 'right', highlight: on(1) && !on(2) }), inA(lt, L[1])) + tie(Di.odds, w, 1, on(2));
      var over = name(Di.die, 'The loaded die', 'chart') + fade(name(Di.painter, 'The painter', 'user'), inA(lt, L[1]));
      over += rail('Temperature 0: no roll, the biggest face', 'ink', inA(lt, L[0] + .4));
      over += pill(Di.odds.x + 40, Di.odds.y + 80, 'two faces, almost the same size', 'sand', inA(lt, L[1] + .4));
      over += pill(-250, -110, 'a hair more paint here, a hair less there', 'violet', inA(lt, L[1] + 5));
      over += pill(Di.odds.x + 40, Di.odds.y + 114, 'the biggest face can change', 'danger', inA(lt, L[2] + .3));
      var MAP = [['the painter = the math on the server', L[3] + 1], ['a hair of paint = one rounded digit', L[3] + 3.4], ['two equal faces = a near tie', L[3] + 6]];
      MAP.forEach(function (m, i) { over += pill(236, -110 + i * 34, m[0], 'violet', inA(lt, m[1])); });
      var pk = on(1) ? loop(a.pts, lt, L[1] + .6, 99, 1.4, 'mine') : '';
      return { links: on(1) ? a.svg : '', ents: ents, packets: pk, over: over };
    },

    fix: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Fx.app, Fx.llm, {}), b = D.Connect(Fx.llm, Fx.tab, {});
      var ents = D.App({ x: Fx.app.x, y: Fx.app.y }) + D.Model({ x: Fx.llm.x, y: Fx.llm.y, label: 'fixed', highlight: on(0) && !on(1) }) +
        fade(D.Table({ x: Fx.tab.x, y: Fx.tab.y, rows: 4, cols: 3, status: ['ok', 'ok', 'ok', 'ok'] }), inA(lt, L[0] + 3)) +
        fade(D.Stopwatch({ x: Fx.watch.x, y: Fx.watch.y, highlight: on(1) }), inA(lt, L[1]));
      var over = name(Fx.app, 'Your code', 'server') + P({ x: Fx.llm.x, y: Fx.llm.y - 46, text: 'Batch-invariant code', icon: 'zap' }) + fade(name(Fx.tab, 'All 1,000 runs match'), inA(lt, L[0] + 3)) +
        fade(name(Fx.watch, 'About 1.6 times slower', 'clock', 'danger'), inA(lt, L[1]));
      over += rail('Can you remove the wobble?', 'ink', inA(lt, L[0] + .3));
      over += pill(-200, 130, 'a hosted server: not your code', 'sand', inA(lt, L[1] + 3.4), 'x');
      var pk = loop(a.pts, lt, L[0] + 1, 99, 1.1, 'msg') + loop(b.pts, lt, L[0] + 2, 99, 1.1, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    local: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Lc.you, Lc.llm, { heads: 'both' }), b = D.Connect(Lc.llm, Lc.store, {}), c = D.Connect(Lc.store, Lc.test, {});
      var ents = D.Person({ x: Lc.you.x, y: Lc.you.y, role: 'engineer', face: 'right', hold: 'laptop' }) + D.Model({ x: Lc.llm.x, y: Lc.llm.y, highlight: on(0) && !on(1) }) +
        fade(D.Dice({ x: Lc.seed.x, y: Lc.seed.y, value: 3, highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Ledger({ x: Lc.store.x, y: Lc.store.y, highlight: on(2) && !on(3) }), inA(lt, L[2] + 2)) +
        fade(D.Form({ x: Lc.test.x, y: Lc.test.y, title: 'test', rows: [{ label: 'meaning', mark: 'ok' }, { label: 'schema', mark: 'ok' }], highlight: on(3) }), inA(lt, L[3]));
      var over = name(Lc.you, 'Your laptop', 'user') + P({ x: Lc.llm.x + 20, y: Lc.llm.y - 46, text: 'Ollama: your request alone', icon: 'zap' }) +
        fade(name(Lc.seed, 'A fixed seed'), inA(lt, L[1])) + fade(name(Lc.store, 'Stored answers', 'file'), inA(lt, L[2] + 2)) + fade(name(Lc.test, 'Tests', 'check'), inA(lt, L[3]));
      over += pill(-250, -120, 'temperature 0: often repeats here', 'mint', inA(lt, L[0] + 3), 'check');
      over += pill(236, 60, 'best effort, on one machine', 'sand', inA(lt, L[2] + .3));
      over += pill(236, 94, 'need it twice? Store it, reuse it.', 'mint', inA(lt, L[2] + 2.4), 'check');
      over += pill(236, 150, 'never compare exact strings', 'danger', inA(lt, L[3] + 4), 'x');
      var pk = ride(a.pts, lt, L[0] + .6, 1, 'req') + ride(a.pts, lt, L[0] + 1.8, 1, 'back', true) + (on(2) ? ride(b.pts, lt, L[2] + 2.2, 1, 'mine') : '') + (on(3) ? ride(c.pts, lt, L[3] + .4, 1, 'mine') : '');
      return { links: a.svg + (on(2) ? b.svg : '') + (on(3) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = D.Connect(Bt.llm, Bt.odds, {});
      var w = Math.sin(lt * 2.4);
      var ents = D.Model({ x: Bt.llm.x, y: Bt.llm.y }) + tie(Bt.odds, w, 1, on(1)) + fade(D.Ledger({ x: -252, y: -14 }), inA(lt, L[2]));
      var over = name(Bt.llm, 'Temperature 0', 'zap') + fade(name(G.ledger(-252, -14), 'Store what must repeat', 'file', 'mint'), inA(lt, L[2]));
      over += rail('The same prompt twice: the same answer? Often, not always.', 'ink', inA(lt, L[0] + .4));
      over += pill(236, -96, 'steadier, not identical', 'violet', inA(lt, L[1] + .3));
      over += pill(236, -62, 'a near tie + a tiny wobble: one token flips', 'sand', inA(lt, L[1] + 3));
      over += pill(236, 150, 'test the meaning', 'mint', inA(lt, L[2] + 1.6), 'check');
      var pk = loop(c.pts, lt, .6, 99, 1.2, 'mine');
      return { links: c.svg, ents: ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
