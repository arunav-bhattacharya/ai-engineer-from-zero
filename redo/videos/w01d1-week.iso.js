/* House 3D frames for "A typical week on an AI team" (w01d1-week).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a car mechanic's week: listen to the complaints, find the common fault, fix it, test drive, hand back the keys.
   The last scene is the one flat step: the five days as numbered tiles. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A week with the team', team: 'A team and a mechanic', read: 'Monday and Tuesday', fix: 'Wednesday and Thursday', ship: 'Friday, and all week', guess: 'Make a guess', gap: 'Ads lag the work', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }

  // An object drawn k times larger about its top-face centre: it stays on its grid node and its edges stay on the axes.
  // Stroke widths are divided by k, so the lines keep the house weight.
  function big(svg, o, k) {
    svg = svg.replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w / k).toFixed(2) + '"'; });
    return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(' + k + ') translate(' + (-o.x) + ' ' + (-o.y) + ')">' + svg + '</g>';
  }
  var TK = 1.5, WK = 1.6;
  function trayBox(x, y) { var g = G.trays(x, y); return { x: x, y: y, a: g.a * TK, t: g.t * TK, hu: 21 * TK, hv: 9 * TK }; }
  function watchBox(x, y) { return { x: x, y: y, r: 16 * WK }; }
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f';

  // layouts (top-face centres on grid nodes)
  var J = { ads: G.docs(-224, -28), you: G.person(-84, 42), watch: G.stopwatch(56, -28) };                           // ads -U(10)-> you -V(10)-> the hours
  var T = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), tool: G.tool(196, -56) };          // customer -U(10)-> assistant -V(10)-> model
  var C = { log: G.ledger(-252, -14), lens: G.lens(-112, 56), trays: trayBox(28, -14) };                               // conversations -U(10)-> you read -V(10)-> groups
  var F = { docs: G.docs(-336, 70), chunks: G.chunks(-196, 0, 3), gate: G.gate(-28, -84), sc: G.scales(84, -28) };   // docs -V(10)-> pieces -V(12)-> evals -U(8)-> compare
  var S5 = { app: G.app(-196, -14), cust: G.person(-56, 56), log: G.ledger(-56, -84), dash: G.gauge(84, -14), prod: G.person(140, 98), legal: G.person(252, 42) };
  var Q = { you: G.person(-140, 42), watch: watchBox(0, -28) };                                                         // you -V(10)-> the hours
  var O = { ads: G.docs(-210, -42), odds: G.odds(0, 63, 2, 5, 'U') };                                                  // the ads -U(15)-> the chart (a falling row, along U)

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(J.ads, J.you, {}), b = D.Connect(J.you, J.watch, {});
      var ents = D.Docs({ x: J.ads.x, y: J.ads.y, count: 889, highlight: on(0) && !on(1) }) + D.Person({ x: J.you.x, y: J.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        fade(D.Stopwatch({ x: J.watch.x, y: J.watch.y, value: .3, highlight: on(2) }), on(2) ? 1 : .35);
      var over = name(J.ads, 'The ads: apps on models', 'file') + name(J.you, 'An AI engineer', 'user') + name(J.watch, 'Their hours: ?', 'clock');
      over += rail('One week with the PayRiver assistant team', 'ink', inA(lt, L[0] + .3) * (on(2) ? 0 : 1), 0);
      over += chat(-150, -110, 'Prompts, all day long?', 'ask', inA(lt, L[1] + 1.6), 'you');
      over += pill(240, -110, 'no study measures the hours', 'danger', inA(lt, L[2] + .3));
      over += pill(240, -78, 'a sketch: job ads + practitioners', 'sand', inA(lt, L[2] + 3));
      var pk = ride(a.pts, lt, L[0] + .4, 1.2, 'write') + loop(b.pts, lt, L[2] + .3, 99, 1.2, 'msg');
      return { links: a.svg + fade(b.svg, on(2) ? 1 : .35), ents: ents, packets: pk, over: over };
    },
    team: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T.cust, T.app, {}), b = D.Connect(T.app, T.llm, { heads: 'both' });
      var ents = D.Person({ x: T.cust.x, y: T.cust.y, role: 'customer', face: 'right', highlight: on(1) && !on(2) }) + D.App({ x: T.app.x, y: T.app.y, highlight: on(0) && !on(1) }) +
        D.Model({ x: T.llm.x, y: T.llm.y }) + fade(D.Tool({ x: T.tool.x, y: T.tool.y, highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(T.cust, 'Customers', 'user') + name(T.app, 'PayRiver support assistant', 'server') + name(T.llm, 'A model', 'zap') + fade(name(T.tool, 'A car mechanic'), inA(lt, L[2]));
      over += rail('A support assistant for a bill-payment app', 'ink', inA(lt, L[0] + .4) * (on(2) ? 0 : 1), 0);
      over += chat(-290, -110, 'When is my bill due?', 'ask', inA(lt, L[1]), 'customer');
      over += pill(-112, -40, 'not always right', 'danger', inA(lt, L[1] + 3.8));
      over += pill(270, 30, 'listen to the complaints', 'sand', inA(lt, L[2] + 2.2));
      over += pill(270, 62, 'find the most common fault', 'sand', inA(lt, L[2] + 3.6));
      over += pill(270, 94, 'fix it, test drive it', 'sand', inA(lt, L[2] + 5));
      over += pill(270, 126, 'hand back the keys', 'sand', inA(lt, L[2] + 6.6));
      over += rail('The AI team works the same way', 'mint', inA(lt, L[3] + .3), 0);
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.3, 'req') + loop(b.pts, lt, L[0] + 1.3, 99, 1.3, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    read: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(C.log, C.lens, {}), b = D.Connect(C.lens, C.trays, {});
      var k = on(2) ? Math.min(5, Math.floor((lt - L[2]) / .7)) : 0, B = [{ n: 4 }, { n: 2 }, { n: 1 }, { n: 1 }, { n: 1 }];
      var bins = B.map(function (x, i) { return { n: i < k ? x.n : 0, hit: i === 0 && lt >= L[2] + 4.5 }; });
      var ents = D.Ledger({ x: C.log.x, y: C.log.y, rows: 12, highlight: during(0, 2) }) + D.Lens({ x: C.lens.x, y: C.lens.y, highlight: during(0, 2) }) +
        big(D.Trays({ x: C.trays.x, y: C.trays.y, bins: bins, highlight: on(2) }), C.trays, TK);
      var over = name(C.log, '40 real conversations', 'file') + name(C.lens, 'You read', 'eye') + name(C.trays, 'Groups of failures', null, on(3) ? 'mint' : 'plain');
      over += pill(-200, -130, 'Monday · read 40 real conversations', 'sand', inA(lt, L[0] + .2));
      over += pill(-200, -98, 'note each place it went wrong', 'sand', inA(lt, L[0] + 4.4));
      over += pill(-210, 150, 'conversations = the complaints', 'violet', inA(lt, L[1] + .4));
      over += pill(240, -130, 'Tuesday · group the notes', 'sand', inA(lt, L[2] + .2));
      over += pill(-210, 182, 'biggest group = the common fault', 'violet', inA(lt, L[2] + 2.4));
      over += pill(240, -98, 'biggest: found the wrong document', 'danger', inA(lt, L[2] + 4.5));
      over += pill(240, 130, 'focus of the week: retrieval, the R in RAG', 'mint', inA(lt, L[3] + .4));
      over += pill(240, 162, 'retrieval finds the right document', 'plain', inA(lt, L[3] + 3.4));
      var pk = loop(a.pts, lt, L[0] + .5, L[2], 1.2, 'write') + loop(b.pts, lt, L[2] + .2, L[3], 0.9, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    fix: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(F.docs, F.chunks, {}), b = D.Connect(F.chunks, F.gate, {}), c = D.Connect(F.gate, F.sc, {});
      var cards = [{ c: BLUE, head: true, n: 1 }, { c: GREEN, head: true, n: 2, lit: on(1) }, { c: ORANGE, head: true, n: 3 }];
      var ents = D.Docs({ x: F.docs.x, y: F.docs.y, count: 3, highlight: during(0, 1) }) + D.Chunks({ x: F.chunks.x, y: F.chunks.y, cards: cards, highlight: during(0, 1) }) +
        D.Gate({ x: F.gate.x, y: F.gate.y, state: on(1) ? 'open' : 'closed' }) +
        fade(D.Scales({ x: F.sc.x, y: F.sc.y, tilt: 0, left: 'purple', right: 'green', highlight: on(3) }), inA(lt, L[3]));
      var over = name(F.docs, 'Help documents', 'file') + name(F.chunks, 'Small pieces') + name(F.gate, 'Eval suite', null, during(1, 3) ? 'mint' : 'plain') +
        fade(name(F.sc, 'Two models, the same evals'), inA(lt, L[3]));
      over += pill(-200, -130, 'Wednesday · change how the documents split', 'sand', inA(lt, L[0] + .2));
      over += pill(-200, -98, 'search finds the one piece that answers', 'plain', inA(lt, L[0] + 3.4));
      over += pill(220, -150, '+ 10 test cases', 'sand', inA(lt, L[1] + .2));
      over += pill(220, -118, 'saved questions, a check on each answer', 'plain', inA(lt, L[1] + 2.4));
      over += pill(220, -86, 'evals = the test drive, after every change', 'violet', inA(lt, L[2] + .2));
      over += pill(220, 110, 'Thursday · a cheaper model', 'sand', inA(lt, L[3] + .2));
      over += pill(220, 142, 'compare quality and cost', 'mint', inA(lt, L[3] + 2.6));
      var pk = ride(a.pts, lt, L[0] + .6, 1.2, 'write') + loop(b.pts, lt, L[1] + .4, L[3], 1.1, 'msg') + loop(c.pts, lt, L[3] + .4, 99, 1.1, 'msg');
      return { links: a.svg + b.svg + fade(c.svg, inA(lt, L[3])), ents: ents, packets: pk, over: over };
    },
    ship: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(S5.app, S5.cust, { variant: on(0) ? 'solid' : 'dashed' }), b = D.Connect(S5.app, S5.log, {}), c = D.Connect(S5.log, S5.dash, {});
      var ents = D.App({ x: S5.app.x, y: S5.app.y, highlight: during(0, 1) }) + D.Person({ x: S5.cust.x, y: S5.cust.y, role: 'customer', face: 'left' }) +
        fade(D.Ledger({ x: S5.log.x, y: S5.log.y, rows: 9, highlight: during(1, 3) }), inA(lt, L[1])) + fade(D.Gauge({ x: S5.dash.x, y: S5.dash.y, value: .4, highlight: during(1, 3) }), inA(lt, L[1] + 2)) +
        fade(D.Person({ x: S5.prod.x, y: S5.prod.y, role: 'person', face: 'left', highlight: on(3) }) + D.Person({ x: S5.legal.x, y: S5.legal.y, role: 'teacher', face: 'left', highlight: on(3) }), inA(lt, L[3]));
      var over = name(S5.app, 'The change', 'server') + name(S5.cust, 'Customers', 'user') + fade(name(S5.log, 'Traces', 'file'), inA(lt, L[1])) +
        fade(name(S5.dash, 'Cost dashboard'), inA(lt, L[1] + 2)) + fade(name(S5.prod, 'Product', 'user') + name(S5.legal, 'Legal', 'user'), inA(lt, L[3]));
      over += pill(-250, -130, 'Friday · ship behind a feature flag', 'sand', inA(lt, L[0] + .2));
      over += pill(-250, -98, 'traces: step-by-step logs of each request', 'plain', inA(lt, L[1] + 1.2));
      over += pill(240, -150, 'hand back the keys, keep listening', 'violet', inA(lt, L[2] + .3));
      over += chat(150, -98, 'It can say this. It must never say that.', 'note', inA(lt, L[3] + 2.6), 'all week');
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.3, 'msg') + loop(b.pts, lt, L[1] + .3, 99, 1.2, 'write') + loop(c.pts, lt, L[1] + 2.3, 99, 1.2, 'write');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])) + fade(c.svg, inA(lt, L[1] + 2)), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.you, Q.watch, {});
      var v = on(2) ? .02 + .68 * ease((lt - L[2] - 3) / 1.6) : .02;
      var ents = D.Person({ x: Q.you.x, y: Q.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        big(D.Stopwatch({ x: Q.watch.x, y: Q.watch.y, value: v, highlight: on(2) }), Q.watch, WK);
      var over = name(Q.you, 'An AI engineer', 'user') + P({ x: 150, y: 4, text: on(2) ? '60 to 80% of development time' : 'The week', icon: 'clock', tone: on(2) ? 'mint' : 'plain' });
      over += rail('How much of the week was prompt writing? Pause and guess.', 'violet', inA(lt, L[0] + .3) * (on(1) ? 0 : 1), 0);
      over += pill(-230, -110, 'prompt writing: very little', 'sand', inA(lt, L[1]));
      over += pill(-230, -78, 'read, measure, fix: most of the week', 'mint', inA(lt, L[1] + 1.6));
      over += pill(240, -110, 'Hamel Husain and Shreya Shankar', 'plain', inA(lt, L[2] + .4));
      over += pill(240, -78, 'on error analysis and evaluation', 'mint', inA(lt, L[2] + 4.2));
      over += pill(0, 190, 'error analysis: read real outputs, sort the failures into types', 'violet', inA(lt, L[3] + .4));
      var pk = loop(a.pts, lt, L[1], 99, 1.3, 'write');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    gap: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var g1 = ease((lt - L[1] - 3.4) / .8), g0 = ease((lt - L[0] - .3) / .8);
      var bars = [{ label: 'practice', p: Math.max(.02, .7 * g0), t: '60 to 80%' }, { label: 'job ads', p: Math.max(.02, .045 * g1), t: lt < L[1] + 3.4 ? '?' : '4.5%' }];
      var a = D.Connect(O.ads, O.odds, {});
      var ents = D.Docs({ x: O.ads.x, y: O.ads.y, count: 889, highlight: on(1) && !on(2) }) + D.Odds({ x: O.odds.x, y: O.odds.y, axis: 'U', gap: 5, max: 160, pct: true, bars: bars, pick: 0, highlight: on(2) && !on(3) });
      var over = P({ x: O.ads.x, y: O.ads.y - 50, text: 'January 2026 ads', icon: 'file', tone: 'plain' }) + P({ x: 120, y: 140, text: 'Time on evals, and the ads that ask for them' });
      over += rail('The skill that barely showed up in the ads: evals', 'ink', inA(lt, L[0] + .2) * (on(3) ? 0 : 1), 0);
      over += pill(230, -100, 'only 4.5% mentioned evaluation', 'danger', inA(lt, L[1] + 3.4));
      over += pill(230, -68, 'the ads lag the real work', 'sand', inA(lt, L[2] + .2));
      over += pill(230, -36, 'good news: few candidates prepare', 'mint', inA(lt, L[2] + 2.8));
      over += rail('Guardrail: the week is a sketch. No study measures it.', 'danger', inA(lt, L[3] + .2), 0);
      var pk = loop(a.pts, lt, L[1], L[3], 1.4, 'write');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var steps = [{ title: 'Monday', text: 'read 40 real conversations' }, { title: 'Tuesday', text: 'group the failures' }, { title: 'Wednesday', text: 'split the docs, add 10 tests' },
        { title: 'Thursday', text: 'try a cheaper model' }, { title: 'Friday', text: 'ship behind a flag' }, { title: 'All week', text: 'agree on what it can say' }];
      var act = on(2) ? Math.min(5, Math.floor((lt - L[2]) / 1.1)) : null;
      var ents = fade(D.Tiles({ x: 0, y: -134, w: 172, h: 78, gap: 46, gapY: 48, cols: 3, idp: 't', steps: steps, active: act, fade: false }), inA(lt, L[0]));
      var over = rail('Prompts all day? No.', 'ink', inA(lt, L[0] + .3) * (on(1) ? 0 : 1), 0);
      over += rail('Read the outputs, measure, and fix', 'mint', inA(lt, L[1] + .2), 0);
      over += pill(0, 150, 'like the mechanic: listen, find the fault, fix, test, watch', 'violet', inA(lt, L[2] + .3));
      over += pill(0, 186, 'next: which of your skills carry over', 'sand', inA(lt, L[3] + 3.6));
      return { links: '', ents: ents, packets: '', over: over, grid: false };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = spec.grid !== false; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
