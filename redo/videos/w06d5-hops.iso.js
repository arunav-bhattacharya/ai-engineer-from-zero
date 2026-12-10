/* House 3D frames for "Multi-hop questions and agentic search" (w06d5-hops).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The two-hop question fans out into a diamond: one hop is the R01 chunk, the other is the pause rule, and both meet at the answer. Decomposition uses the same diamond with one search per sub-question; the chef analogy reuses it with two shops (shelves) and one dinner (a cake). The evidence scene puts the studies on scales, as in the earlier extras. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two facts at once', hops: 'Two hops', rank: 'One hop falls out', fixes: 'Wider, or split it', trips: 'Two shops, one dinner', agent: 'An agent', evidence: 'Mixed evidence', choose: 'Which one, when', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the question -(U)-> search -(V)-> the top four
  var Mn = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), docs: G.docs(28, -14), lens: G.lens(-112, 56), tab: G.table(28, -14, 5, 1) };
  // the question -(V)-> hop 1, -(U)-> hop 2; both -> the answer
  var Dm = { q: G.person(-252, 56), a: G.docs(-112, -14), b: G.docs(-112, 126), la: G.lens(-112, -14), lb: G.lens(-112, 126), sa: G.shelf(-112, -14), sb: G.shelf(-112, 126), out: G.model(28, 56), cake: G.cake(28, 56) };
  // the agent -(U)-> a lookup -(V)-> what it found
  var Ag = { bot: G.person(-252, -14), tool: G.tool(-112, 56), docs: G.docs(28, -14) };
  // study 1 -(U)-> the scales <-(V)- study 2; the scales -(V)-> your data
  var Ev = { a: G.podium(-252, -14), b: G.podium(-252, 126), sc: G.scales(-112, 56), you: G.docs(28, -14) };
  // your bot -(V)-> an agent, -(U)-> RAG; both -> one system
  var Ch = { app: G.app(-252, 56), ag: G.person(-112, -14), vdb: G.vdb(-112, 126), out: G.model(28, 56) };

  function main(lt, o) {
    var mid = o.lens ? Mn.lens : Mn.vdb, right = o.tab ? Mn.tab : Mn.docs;
    var a = D.Connect(Mn.q, mid, {}), b = D.Connect(mid, right, {});
    var ents = D.Person({ x: Mn.q.x, y: Mn.q.y, role: 'customer', face: 'right' }) + (o.lens ? D.Lens({ x: mid.x, y: mid.y, highlight: o.hiM }) : D.VectorDB({ x: mid.x, y: mid.y, highlight: o.hiM })) +
      (o.tab ? D.Table({ x: right.x, y: right.y, rows: 5, cols: 1, hl: o.hl || [], highlight: o.hiR }) : D.Docs({ x: right.x, y: right.y, count: o.k || 4, highlight: o.hiR }));
    var over = name(Mn.q, 'R01. AutoPay next month?', 'user') + name(mid, o.mName || 'Search', o.lens ? null : 'database') + name(right, o.out || 'The top four');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function diamond(lt, o) {
    var t = o.kind === 'shop' ? ['sa', 'sb'] : o.kind === 'split' ? ['la', 'lb'] : ['a', 'b'], out = o.kind === 'shop' ? Dm.cake : Dm.out;
    var A = Dm[t[0]], B = Dm[t[1]];
    var a = D.Connect(Dm.q, A, {}), b = D.Connect(Dm.q, B, {}), c = D.Connect(A, out, {}), d = D.Connect(B, out, { variant: o.missB ? 'dashed' : undefined });
    var obj = function (p, hi) { return o.kind === 'shop' ? D.Shelf({ x: p.x, y: p.y, highlight: hi }) : o.kind === 'split' ? D.Lens({ x: p.x, y: p.y, highlight: hi }) : D.Docs({ x: p.x, y: p.y, highlight: hi }); };
    var ents = D.Person({ x: Dm.q.x, y: Dm.q.y, role: o.kind === 'shop' ? 'person' : 'customer', face: 'right' }) + obj(A, o.hi === 'a') + obj(B, o.hi === 'b') +
      (o.kind === 'shop' ? D.Cake({ x: out.x, y: out.y, highlight: o.hi === 'out' }) : D.Model({ x: out.x, y: out.y, highlight: o.hi === 'out' }));
    var over = name(Dm.q, o.q || 'R01. AutoPay next month?', 'user') + P({ x: A.x, y: A.y - 46, text: o.aName, tone: 'plain' }) + name(B, o.bName) + name(out, o.out || 'The answer', null, null, o.outDx);
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + (o.missB ? '' : loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect'));
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = main(lt, { hiM: lt >= L[1] });
      r.over += col(0, 'missing, stale: one fact', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'some need two facts', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, '"AutoPay came back with R01"', 'plain', inA(lt, f(1, .35)));
      r.over += col(4, '"will it run next month?"', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    hops: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: lt < f(0, .55) ? 'a' : lt < f(0, .85) ? 'b' : 'out', aName: 'Hop 1: the R01 chunk', bName: 'Hop 2: the pause rule' });
      r.over += col(0, 'multi-hop: 2+ chunks', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'hop 1: what R01 means', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'hop 2: a return pauses AutoPay', 'plain', inA(lt, f(0, .85)));
      return r;
    },

    rank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = main(lt, { lens: true, tab: true, mName: 'BM25 alone', hiM: lt < L[1], hiR: lt >= L[1], hl: lt >= f(1, .55) ? [4] : lt >= L[1] ? [3] : [], out: 'Ranks 1 to 5' });
      r.over += col(0, 'each chunk vs whole question', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'one hop can fall out', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'return codes file: rank 4', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'the R01 chunk: rank 5', 'danger', inA(lt, f(1, .6)));
      r.over += col(5, 'the model sees the top 4', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    fixes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt < L[1]) {
        var r = main(lt, { hiR: true, k: lt >= f(0, .3) ? 8 : 4, out: lt >= f(0, .3) ? 'A wider pool' : 'The top four' });
        r.over += col(0, 'quick fix: raise k a little', 'sand', inA(lt, f(0, .25)));
        r.over += col(1, 'or retrieve wide, rerank', 'sand', inA(lt, f(0, .55)));
        r.over += col(2, 'better fix: decompose', 'mint', inA(lt, f(0, .85)), 'check');
        return r;
      }
      var r2 = diamond(lt, { kind: 'split', hi: lt < f(1, .6) ? 'a' : 'out', aName: 'Search: what is R01?', bName: 'Search: does a return pause it?', out: 'Answer from all chunks', outDx: 36 });
      r2.over += col(4, 'split into sub-questions', 'violet', inA(lt, f(1, .2)));
      r2.over += col(5, 'retrieve for each one', 'violet', inA(lt, f(1, .5)));
      r2.over += col(6, 'answer with all the chunks', 'mint', inA(lt, f(1, .85)), 'check');
      return r2;
    },

    trips: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .1);
      var r = diamond(lt, { kind: 'shop', q: map ? 'The question' : 'The chef', hi: lt < f(0, .35) ? 'a' : lt < f(0, .7) ? 'b' : 'out', aName: map ? 'Hop 1, its own search' : 'The bakery: bread', bName: map ? 'Hop 2, its own search' : 'The market: fish', out: map ? 'Both in the top k' : 'Dinner' });
      r.over += col(0, 'bread and fish: two shops', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'one trip: half a meal', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'so: two trips', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'dinner: the question', 'violet', inA(lt, f(1, .25)));
      r.over += col(5, 'each shop: one hop', 'violet', inA(lt, f(1, .45)));
      r.over += col(6, 'each trip: a sub-question', 'violet', inA(lt, f(1, .65)));
      r.over += col(7, 'each hop: its own chance', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    agent: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = Math.floor(Math.max(0, lt - L[0]) / 2.2) % 2;
      var a = D.Connect(Ag.bot, Ag.tool, {}), b = D.Connect(Ag.tool, Ag.docs, {});
      var ents = D.Person({ x: Ag.bot.x, y: Ag.bot.y, role: 'agent', face: 'right', highlight: k === 1 }) + D.Tool({ x: Ag.tool.x, y: Ag.tool.y, highlight: k === 0 }) + D.Docs({ x: Ag.docs.x, y: Ag.docs.y });
      var over = name(Ag.bot, 'An agent', 'user') + name(Ag.tool, k ? 'Decide the next step' : 'Look something up', null, 'plain', -24) + name(Ag.docs, 'What it found');
      over += col(0, 'longer chains: an agent', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'look up, then decide', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'what to look up next', 'plain', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.1, 'req') + loop(b.pts, lt, .9, 99, 1.1, 'msg', false, 'rect') + loop(b.pts, lt, 1.6, 99, 1.1, 'mine', true, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    evidence: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, li = lt >= L[2];
      var a = D.Connect(Ev.a, Ev.sc, {}), b = D.Connect(Ev.b, Ev.sc, {}), c = D.Connect(Ev.sc, Ev.you, { variant: 'dashed' });
      var ents = D.Podium({ x: Ev.a.x, y: Ev.a.y, highlight: lt < L[1] }) + D.Podium({ x: Ev.b.x, y: Ev.b.y, highlight: lt >= L[1] }) +
        D.Scales({ x: Ev.sc.x, y: Ev.sc.y, tilt: lt < L[1] ? 1 : li ? 0 : -1, left: 'blue', right: 'blue' }) + D.Docs({ x: Ev.you.x, y: Ev.you.y, highlight: li && lt >= f(2, .6) });
      var over = name(Ev.a, 'Claude Code: grep', 'file') + name(Ev.b, li ? 'LlamaIndex: it depends' : 'Cursor: semantic search', 'file') + name(Ev.sc, 'Mixed') + name(Ev.you, 'Your own data');
      over += col(0, 'Claude Code: dropped vectors', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'agentic search with grep', 'plain', inA(lt, f(0, .4)));
      over += col(2, '"by a lot", and "just vibes"', 'sand', inA(lt, f(0, .8)));
      over += col(3, 'Cursor: +12.5% accuracy', 'mint', inA(lt, f(1, .45)), 'check');
      over += col(4, 'grep + semantic: best', 'mint', inA(lt, f(1, .85)));
      over += col(6, '5 long PDFs: agent wins', 'plain', inA(lt, f(2, .3)));
      over += col(7, '100 to 1,000 docs: RAG wins', 'plain', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    choose: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, both = lt >= L[1];
      var a = D.Connect(Ch.app, Ch.ag, {}), b = D.Connect(Ch.app, Ch.vdb, {}), c = D.Connect(Ch.ag, Ch.out, {}), d = D.Connect(Ch.vdb, Ch.out, {});
      var ents = D.App({ x: Ch.app.x, y: Ch.app.y }) + D.Person({ x: Ch.ag.x, y: Ch.ag.y, role: 'agent', face: 'right', highlight: lt < f(0, .5) }) +
        D.VectorDB({ x: Ch.vdb.x, y: Ch.vdb.y, highlight: lt >= f(0, .5) && !both }) + D.Model({ x: Ch.out.x, y: Ch.out.y, highlight: both });
      var over = name(Ch.app, 'Your system', 'user') + P({ x: Ch.ag.x, y: Ch.ag.y - 52, text: 'Agent: small, changing', tone: 'plain' }) + name(Ch.vdb, 'RAG: large, real time', 'database') +
        name(Ch.out, both ? 'Retrieval as a tool' : 'Pick by the job');
      over += col(0, 'agents: small, fast-changing', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'and background work', 'plain', inA(lt, f(0, .45)));
      over += col(2, 'RAG: large collections', 'violet', inA(lt, f(0, .7)));
      over += col(3, 'and real-time chat', 'plain', inA(lt, f(0, .9)));
      over += col(5, 'many systems combine them', 'mint', inA(lt, f(1, .5)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { kind: 'split', hi: 'out', aName: 'Sub-question 1', bName: 'Sub-question 2', out: 'Both hops found' });
      r.over += col(0, 'retrieve wider', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'decompose', 'violet', inA(lt, f(0, .4)));
      r.over += col(2, 'or use an agent', 'plain', inA(lt, f(0, .6)));
      r.over += col(3, 'mixed evidence: measure', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: the wrong person', 'plain', inA(lt, f(1, .4)));
      return r;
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
