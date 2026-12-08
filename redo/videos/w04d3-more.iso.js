/* House 3D frames for "Steps first, or several tries" (w04d3-more).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is five clerks who work out the same late fee: the majority answer is the vote of self-consistency. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Steps in the prompt', order: 'Reasoning first, answer last', wharton: 'How much steps help', compute: 'Test-time compute', clerks: 'Five clerks',
    tries: 'Several tries', when: 'When tries pay off', limit: 'The limit', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the model -(U)-> the reply -(V)-> your code, which parses the answer
  var R = { llm: G.model(-252, -14), reply: G.form(-112, 56), app: G.app(28, -14) };
  function reply(o) {
    var a = D.Connect(R.llm, R.reply, {}), b = D.Connect(R.reply, R.app, {});
    var ents = D.Model({ x: R.llm.x, y: R.llm.y, glow: true, highlight: o.hiLlm }) +
      D.Form({ x: R.reply.x, y: R.reply.y, title: 'Reply', rows: o.rows, mat: 'purple', highlight: o.hiReply }) + D.App({ x: R.app.x, y: R.app.y, highlight: o.hiApp });
    var over = name(R.llm, 'The model') + name(R.reply, 'The reply', 'file') + name(R.app, 'Your code: parse');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  var BAD = [{ label: 'answer' }, { label: 'steps', mark: 'bad' }, { label: 'steps', mark: 'bad' }];
  var GOOD = [{ label: 'steps' }, { label: 'steps' }, { label: '<answer>', mark: 'ok' }];
  // three readings along U: two gauges and a stopwatch
  var W = { g1: G.gauge(-210, -35), g2: G.gauge(-70, 35), sw: G.stopwatch(70, 105) };
  // the question -(U)-> the model -(U)-> one long chain; an accuracy gauge stands apart
  var Cm = { q: G.docs(-252, -14), llm: G.model(-112, 56), chain: G.ledger(28, 126), gauge: G.gauge(56, -28) };
  // five clerks on one U line, and a tray of votes
  var CK = [G.person(-252, -14), G.person(-196, 14), G.person(-140, 42), G.person(-84, 70), G.person(-28, 98)], VT = G.trays(84, 14);
  var FEES = ['$25', '$25', '$35', '$25', '$25'];
  // the model -(U)-> N answers -(V)-> a scorer
  var Tr = { llm: G.model(-252, -14), ans: G.docs(-112, 56), score: G.scales(28, -14) };
  // your code -(U)-> the model, called N times; a pile of tokens stands apart
  var Wh = { app: G.app(-252, -14), llm: G.model(-112, 56), coins: G.coins(56, -28) };
  // the votes -(U)-> a person; a gauge for the gain stands apart
  var Lm = { votes: G.trays(-252, -14), person: G.person(-112, 56), gauge: G.gauge(56, -28) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, on = lt >= L[1];
      var c = reply({ rows: on ? BAD.map(function (r) { return { label: r.label }; }) : [{ label: '' }], hiLlm: lt < L[1], hiReply: on });
      var over = c.over + rail('No built-in thinking: ask for steps', 'ink', inA(lt, f(0, .5)) * (lt < L[1] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'answer first', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(2).x, COL(2).y, 'then the steps', 'sand', inA(lt, f(1, .3)));
      over += rail('Do those steps help? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)));
      var pk = loop(c.a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, good = lt >= L[1];
      var c = reply({ rows: good ? GOOD : BAD, hiReply: lt < L[2], hiApp: lt >= L[2] && lt < L[3] });
      var over = c.over + pill(COL(0).x, COL(0).y, 'left to right: answer fixed', 'danger', inA(lt, f(0, .3)) * (good ? .4 : 1));
      over += pill(COL(1).x, COL(1).y, 'steps after: only defend it', 'danger', inA(lt, f(0, .7)) * (good ? .4 : 1));
      over += pill(COL(3).x, COL(3).y, 'reasoning first, answer last', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, '<answer> … </answer>', 'sand', inA(lt, f(1, .65)));
      over += pill(COL(5).x, COL(5).y, 'parse only the answer', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(7).x, COL(7).y, 'JSON: "reasoning" field first', 'sand', inA(lt, L[3] + .3));
      var pk = loop(c.a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (lt >= L[2] ? loop(c.b.pts, lt, L[2], 99, 1.3, 'mine') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    wharton: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = D.Gauge({ x: W.g1.x, y: W.g1.y, value: lt >= L[1] + .5 ? .62 : .5, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Stopwatch({ x: W.sw.x, y: W.sw.y, value: lt >= L[2] ? .8 : .2, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Gauge({ x: W.g2.x, y: W.g2.y, value: lt >= L[3] + .8 ? .52 : .5, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(W.g1, 'No built-in reasoning') + fade(name(W.sw, 'Time per call'), inA(lt, L[2])) + fade(name(W.g2, 'Reasoning models'), inA(lt, L[3]));
      over += pill(COL(0).x, COL(0).y, 'Wharton: 198 hard questions', 'plain', inA(lt, f(0, .5)), 'file');
      over += pill(COL(1).x, COL(1).y, '25 runs of each', 'plain', inA(lt, f(0, .8)));
      over += pill(COL(2).x, COL(2).y, '+11.7% and +13.5%', 'mint', inA(lt, L[1] + .4));
      over += pill(COL(3).x, COL(3).y, 'less consistent', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(4).x, COL(4).y, '35% to 600% longer', 'danger', inA(lt, f(2, .6)));
      over += pill(COL(5).x, COL(5).y, 'reasoning: about 3% or less', 'sand', inA(lt, L[3] + .4));
      over += pill(COL(6).x, COL(6).y, 'one model: −3.3%', 'danger', inA(lt, f(3, .35)));
      over += rail('Not universally optimal', 'ink', inA(lt, f(3, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    compute: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, long = lt >= L[1], worse = lt >= L[2];
      var q = D.Connect(Cm.q, Cm.llm, {}), h = D.Connect(Cm.llm, Cm.chain, { variant: 'dashed' });
      var ents = D.Docs({ x: Cm.q.x, y: Cm.q.y }) + D.Model({ x: Cm.llm.x, y: Cm.llm.y, glow: true, highlight: lt < L[1] }) +
        fade(D.Ledger({ x: Cm.chain.x, y: Cm.chain.y, rows: worse ? 12 : 9, highlight: long }), inA(lt, L[1])) +
        fade(D.Gauge({ x: Cm.gauge.x, y: Cm.gauge.y, value: worse && lt >= f(2, .4) ? .3 : .6, highlight: worse }), inA(lt, L[2]));
      var over = name(Cm.q, 'A counting problem', 'file') + name(Cm.llm, 'The model') + fade(name(Cm.chain, 'One longer chain', 'file'), inA(lt, L[1])) +
        fade(name(Cm.gauge, 'Accuracy'), inA(lt, L[2]));
      over += rail('Test-time compute: work at answer time', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(2).x, COL(2).y, 'effort spends it on one chain', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'longer, and less accurate', 'danger', inA(lt, f(2, .45)));
      over += pill(COL(5).x, COL(5).y, 'details that distract', 'sand', inA(lt, f(2, .75)));
      var pk = loop(q.pts, lt, .3, 99, 1.3, 'req') + (long ? loop(h.pts, lt, L[1], 99, 1.4, 'mine') : '');
      return { links: q.svg + fade(h.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    clerks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, said = lt >= L[1], vote = lt >= L[2] + 1;
      var ents = CK.map(function (p, i) { return D.Person({ x: p.x, y: p.y, role: 'staff', face: 'right', highlight: said && FEES[i] === '$35' && !vote }); }).join('') +
        fade(D.Trays({ x: VT.x, y: VT.y, bins: [{ n: 4, hit: true }, { n: 1 }], mat: 'green', highlight: vote }), inA(lt, L[2] + 1));
      var over = CK.map(function (p, i) { return fade(P({ x: p.x, y: G.under(p), text: FEES[i], tone: FEES[i] === '$35' ? 'danger' : 'plain' }), inA(lt, L[1] + .2 * i)); }).join('') +
        fade(name(VT, 'The vote: $25'), inA(lt, L[2] + 1));
      over += rail('Five clerks, one late fee', 'sand', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'you trust the four', 'mint', inA(lt, f(1, .6)) * (lt < L[2] ? 1 : 0), 'check');
      over += rail('Map it, part by part', 'violet', inA(lt, L[2] + .1) * (lt < L[3] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'a clerk = one run', 'violet', inA(lt, f(2, .3)));
      over += pill(COL(2).x, COL(2).y, 'with some randomness', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(3).x, COL(3).y, 'the count = a vote', 'violet', inA(lt, f(2, .8)));
      over += rail('Self-consistency: ask N times, take the majority', 'ink', inA(lt, L[3] + .2));
      return { links: '', ents: ents, packets: '', over: over };
    },

    tries: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, best = lt >= L[1], tree = lt >= L[2];
      var a = D.Connect(Tr.llm, Tr.ans, {}), b = D.Connect(Tr.ans, Tr.score, {});
      var ents = D.Model({ x: Tr.llm.x, y: Tr.llm.y, glow: true }) + D.Docs({ x: Tr.ans.x, y: Tr.ans.y, count: 5, highlight: !best }) +
        fade(D.Scales({ x: Tr.score.x, y: Tr.score.y, tilt: best && lt >= f(1, .4) ? -1 : 0, left: 'green', right: 'orange', highlight: best && !tree }), inA(lt, L[1]));
      var over = name(Tr.llm, 'The model') + name(Tr.ans, tree ? 'Several next steps' : 'N answers', 'file') + fade(name(Tr.score, 'A scorer picks'), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, 'Wang: +17.9 points', 'mint', inA(lt, f(0, .5)), 'file');
      over += pill(COL(1).x, COL(1).y, 'over plain chain of thought', 'plain', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y, 'best-of-N: a scorer picks', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'code, reward model, judge', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'tree of thoughts', 'violet', inA(lt, L[2] + .2));
      over += pill(COL(7).x, COL(7).y, 'Game of 24: 4% to 74%', 'mint', inA(lt, L[3] + .4), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + (best ? loop(b.pts, lt, L[1], 99, 1.2, 'mine') : '');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    when: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, waste = lt >= L[2];
      var a = D.Connect(Wh.app, Wh.llm, {});
      var n = 1 + Math.floor(cl(lt / 8) * 4);
      var ents = D.App({ x: Wh.app.x, y: Wh.app.y }) + D.Model({ x: Wh.llm.x, y: Wh.llm.y, glow: true }) +
        D.Coins({ x: Wh.coins.x, y: Wh.coins.y, stacks: [n, Math.max(0, n - 1)], highlight: waste });
      var over = name(Wh.app, 'Your code: a loop') + name(Wh.llm, 'One answer per call') + name(Wh.coins, 'N times the tokens');
      over += pill(COL(0).x, COL(0).y, 'a short answer to compare', 'mint', inA(lt, f(0, .55)), 'check');
      over += pill(COL(1).x, COL(1).y, 'a cheap, reliable check', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(2).x, COL(2).y, 'code beats a model judge', 'plain', inA(lt, f(1, .35)));
      over += pill(COL(3).x, COL(3).y, 'a costly wrong answer', 'mint', inA(lt, f(1, .6)), 'check');
      over += pill(COL(5).x, COL(5).y, 'lookups, simple labels: waste', 'danger', inA(lt, L[2] + .2));
      var pk = loop(a.pts, lt, .2, 99, .9, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    limit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, route = lt >= L[2];
      var a = D.Connect(Lm.votes, Lm.person, {});
      var ents = D.Trays({ x: Lm.votes.x, y: Lm.votes.y, bins: route ? [{ n: 3, hit: true }, { n: 2 }] : [{ n: 4, hit: true }, { n: 1 }], mat: 'green', highlight: route }) +
        fade(D.Person({ x: Lm.person.x, y: Lm.person.y, role: 'staff', face: 'left', highlight: route }), inA(lt, f(2, .5))) +
        D.Gauge({ x: Lm.gauge.x, y: Lm.gauge.y, value: lt >= L[1] ? .7 : cl(lt / 4) * .7, highlight: lt >= L[1] && !route });
      var over = name(Lm.votes, route ? 'Votes: 3 of 5' : 'Votes', 'file') + fade(name(Lm.person, 'A person reviews', 'user'), inA(lt, f(2, .5))) + name(Lm.gauge, 'Gain from more samples');
      over += pill(COL(0).x, COL(0).y, 'Brown and colleagues', 'plain', inA(lt, L[0] + .3), 'file');
      over += pill(COL(1).x, COL(1).y, 'many samples: one often right', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'votes stop gaining', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'the hard part: the pick', 'sand', inA(lt, f(1, .65)));
      over += pill(COL(6).x, COL(6).y, '3 of 5 agree? a person', 'mint', inA(lt, f(2, .55)), 'check');
      var pk = route ? loop(a.pts, lt, f(2, .55), 99, 1.3, 'poison') : '';
      return { links: fade(a.svg, inA(lt, f(2, .5))), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = reply({ rows: GOOD, hiReply: lt < L[1] });
      var over = c.over + rail('Reasoning first, answer last', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'several tries: a cheap check', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'and a costly wrong answer', 'violet', inA(lt, f(1, .55)));
      over += rail('Next: are the written steps the real reason?', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.b.pts, lt, 1, 99, 1.3, 'mine');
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
