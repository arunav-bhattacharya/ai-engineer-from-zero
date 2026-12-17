/* House 3D frames for "Two gates in code" (w06d4-gates).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Citations and grounding: the customer, the bot, and the expense report that finance checks. Gate 1 sits between search and the model; gate 2 sits between the model and the customer. Each gate is a Gate component on the usual zigzag. The threshold scene shows made-up best cosines for in-scope and out-of-scope questions as bars. Citation laundering returns to the expense report: a real receipt with the wrong amount. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Checks in code', france: 'Search always returns something', gate1: 'Gate 1', tune: 'Tune the threshold', frameworks: 'Check your framework', reply: 'Gate 2, on one reply', rules: 'Three rules', laundering: 'Citation laundering', display: 'Show sources with care', moral: 'The moral' };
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


  // gate 1 -(U)-> the model -(V)-> gate 2
  var Two = { g1: G.gate(-252, -14), m: G.model(-112, 56), g2: G.gate(28, -14) };
  // the question -(U)-> search -(V)-> the chunks
  var Fr = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), docs: G.docs(28, -14) };
  // search -(U)-> gate 1 -(V)-> the model
  var G1 = { vdb: G.vdb(-252, -14), gate: G.gate(-112, 56), m: G.model(28, -14) };
  // the questions -(U)-> their best cosines
  var Tn = { tab: G.table(-252, -14, 4, 2), odds: { x: -84, y: 70, a: 70, t: 12 } };
  // the reply -(U)-> the id parser -(V)-> the ids that you sent
  var Rp = { rec: G.receipt(-252, -14), tool: G.tool(-112, 56), tab: G.table(28, -14, 3, 1) };
  // the model -(U)-> gate 2 -(V)-> the customer
  var G2 = { m: G.model(-252, -14), gate: G.gate(-112, 56), app: G.app(28, -14) };
  // the receipt -(U)-> finance -(V)-> the payout
  var Ex = { rec: G.receipt(-252, -14), fin: G.person(-112, 56), coins: G.coins(28, -14, 2) };
  // the answer -(U)-> the sources shown -(V)-> the refusal log
  var Ds = { app: G.app(-252, -14), dev: G.device(-112, 56), led: G.ledger(28, -14) };

  function two(lt, o) {
    var a = D.Connect(Two.g1, Two.m, {}), b = D.Connect(Two.m, Two.g2, {});
    var ents = D.Gate({ x: Two.g1.x, y: Two.g1.y, state: 'open', highlight: o.hi === 1 }) + D.Model({ x: Two.m.x, y: Two.m.y, highlight: o.hi === 0 }) +
      D.Gate({ x: Two.g2.x, y: Two.g2.y, state: 'open', highlight: o.hi === 2 });
    var over = name(Two.g1, 'Gate 1: before') + name(Two.m, 'The model', null, 'plain', -24) + name(Two.g2, 'Gate 2: after');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function gate2(lt, o) {
    var a = D.Connect(G2.m, G2.gate, {}), b = D.Connect(G2.gate, G2.app, { variant: o.shut ? 'dashed' : undefined });
    var ents = D.Model({ x: G2.m.x, y: G2.m.y }) + D.Gate({ x: G2.gate.x, y: G2.gate.y, state: o.shut ? 'closed' : 'open', highlight: o.hiG }) + D.App({ x: G2.app.x, y: G2.app.y, highlight: o.hiA });
    var over = name(G2.m, 'The reply') + name(G2.gate, 'Gate 2', null, 'plain', -24) + name(G2.app, o.out || 'The customer', 'user');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.shut ? 'poison' : 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { hi: lt < L[1] ? 0 : lt < f(1, .6) ? 1 : 2 });
      r.over += col(0, 'small models break rules', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'checks in code, like finance', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'a gate: can stop an answer', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'gate 1: before the model', 'plain', inA(lt, f(1, .55)));
      r.over += col(5, 'gate 2: after the model', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    france: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Fr.q, Fr.vdb, {}), b = D.Connect(Fr.vdb, Fr.docs, {});
      var ents = D.Person({ x: Fr.q.x, y: Fr.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Fr.vdb.x, y: Fr.vdb.y, highlight: lt < L[1] }) +
        D.Docs({ x: Fr.docs.x, y: Fr.docs.y, count: 4, highlight: lt >= f(0, .6) });
      var over = name(Fr.q, 'Capital of France?', 'user') + name(Fr.vdb, 'Hybrid search', 'database') + name(Fr.docs, 'Four unrelated chunks', null, 'plain', 40);
      over += col(0, 'search always returns chunks', 'sand', inA(lt, f(0, .2)));
      over += col(1, 'something is always closest', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'the model: its own knowledge', 'danger', inA(lt, f(1, .3)));
      over += col(4, 'fluent, nothing behind it', 'danger', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    gate1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shut = lt >= f(0, .55);
      var a = D.Connect(G1.vdb, G1.gate, {}), b = D.Connect(G1.gate, G1.m, { variant: shut ? 'dashed' : undefined });
      var ents = D.VectorDB({ x: G1.vdb.x, y: G1.vdb.y }) + D.Gate({ x: G1.gate.x, y: G1.gate.y, state: shut ? 'closed' : 'open', highlight: true }) +
        D.Model({ x: G1.m.x, y: G1.m.y, dim: shut });
      var over = name(G1.vdb, 'Four chunks', 'database') + name(G1.gate, shut ? 'Refuse at once' : 'Gate 1', null, 'plain', -24) + name(G1.m, shut ? 'No model call' : 'The model');
      over += col(0, 'best cosine of the chunks', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'below the threshold: refuse', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'and save a model call', 'mint', inA(lt, f(0, .9)));
      over += col(4, 'reuses MIN_SCORE', 'plain', inA(lt, f(1, .3)), 'file');
      over += col(5, 'from your first RAG bot', 'plain', inA(lt, f(1, .55)));
      over += col(6, 'set with your questions', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (shut ? '' : loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    tune: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = Math.min(6, Math.floor(Math.max(0, lt - L[0]) / .7));
      var BARS = [{ label: 'in', p: .90 }, { label: 'in', p: .62 }, { label: 'out', p: .71 }, { label: 'out', p: .43 }];
      var ents = D.Table({ x: Tn.tab.x, y: Tn.tab.y, rows: 4, cols: 2, highlight: lt < f(0, .3) }) +
        D.Odds({ x: Tn.odds.x, y: Tn.odds.y, gap: 3, max: 70, pct: false, bars: BARS.slice(0, n), highlight: lt >= f(0, .5) });
      var over = name(Tn.tab, '10 in scope, 10 out') + P({ x: Tn.odds.x + 70, y: Tn.odds.y + 62, text: 'Highest and lowest, test Mac', tone: 'plain' });
      over += col(0, 'print the best cosine', 'violet', inA(lt, f(0, .2)));
      over += col(1, '10 in scope, 10 out of scope', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'the two groups overlap', 'sand', inA(lt, f(0, .72)));
      over += col(3, 'go below every in-scope score', 'mint', inA(lt, f(0, .88)), 'check');
      over += col(4, 'too high: refuses real ones', 'danger', inA(lt, f(1, .3)));
      over += col(5, 'too low: junk gets through', 'danger', inA(lt, f(1, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    frameworks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, spring = lt >= L[1];
      var a = D.Connect(G1.vdb, G1.gate, {}), b = D.Connect(G1.gate, G1.m, {});
      var ents = D.VectorDB({ x: G1.vdb.x, y: G1.vdb.y }) + D.Tool({ x: G1.gate.x, y: G1.gate.y, mat: spring ? 'green' : 'orange', highlight: true }) + D.Model({ x: G1.m.x, y: G1.m.y });
      var over = name(G1.vdb, 'Search', 'database') + name(G1.gate, spring ? 'Spring AI' : 'LangChain4j', null, 'plain', -24) + name(G1.m, 'The model');
      over += col(0, 'frameworks differ: check', 'sand', inA(lt, f(0, .2)));
      over += col(1, 'LangChain4j: minScore 0', 'danger', inA(lt, f(0, .55)), 'file');
      over += col(2, 'always returns chunks', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'Spring AI: nothing, no answer', 'mint', inA(lt, f(1, .3)), 'file');
      over += col(5, 'reranker score: a gate too', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    reply: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = lt >= L[2];
      var a = D.Connect(Rp.rec, Rp.tool, {}), b = D.Connect(Rp.tool, Rp.tab, {});
      var ents = D.Receipt({ x: Rp.rec.x, y: Rp.rec.y, lines: 3, total: '[ids]', highlight: lt >= L[1] && lt < f(1, .5) }) + D.Tool({ x: Rp.tool.x, y: Rp.tool.y, highlight: lt >= f(1, .5) && !bad }) +
        D.Table({ x: Rp.tab.x, y: Rp.tab.y, rows: 3, cols: 1, hl: lt < L[1] ? [0, 1, 2] : [], highlight: lt < L[1] || bad });
      var over = name(Rp.rec, 'Three sentences, three ids', 'file') + name(Rp.tool, 'Pull the ids', null, 'plain', -24) + name(Rp.tab, 'The ids you sent');
      over += col(0, '"off the day before it runs?"', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'search sent 3 chunks', 'violet', inA(lt, f(0, .6)));
      over += col(2, 'only those ids are allowed', 'mint', inA(lt, f(0, .9)), 'check');
      over += col(4, 'each sentence ends with an id', 'plain', inA(lt, f(1, .25)));
      over += col(5, 'brackets, split on commas', 'plain', inA(lt, f(1, .7)));
      over += col(7, 'autopay.md#4: never sent', 'danger', inA(lt, f(2, .3)));
      over += col(8, 'not even in the index', 'danger', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, bad ? 'poison' : 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = gate2(lt, { shut: lt < L[2], hiG: lt < L[2], hiA: lt >= L[2], out: lt < L[2] ? 'The refusal' : 'The customer' });
      r.over += col(0, 'return the refusal + a note', 'violet', inA(lt, f(0, .3)));
      r.over += col(2, 'refusal sentence: refuse', 'plain', inA(lt, f(1, .15)));
      r.over += col(3, 'no citations: refuse', 'plain', inA(lt, f(1, .45)));
      r.over += col(4, 'an id never sent: refuse', 'danger', inA(lt, f(1, .8)));
      r.over += col(6, 'log the raw reply first', 'mint', inA(lt, f(2, .3)), 'check');
      return r;
    },

    laundering: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[2]) {
        var a = D.Connect(Ex.rec, Ex.fin, {}), b = D.Connect(Ex.fin, Ex.coins, {});
        var ents = D.Receipt({ x: Ex.rec.x, y: Ex.rec.y, lines: 3, total: '$30', highlight: lt < f(2, .5) }) + D.Person({ x: Ex.fin.x, y: Ex.fin.y, role: 'staff', face: 'right', highlight: lt >= f(2, .5) }) +
          D.Coins({ x: Ex.coins.x, y: Ex.coins.y, stacks: [4, 6] });
        var over = name(Ex.rec, 'A real receipt', 'file') + name(Ex.fin, 'Finance', 'user') + name(Ex.coins, 'The wrong amount');
        over += col(0, 'real receipt, wrong amount', 'danger', inA(lt, f(2, .3)));
        over += col(1, 'a support check catches it', 'mint', inA(lt, f(2, .6)), 'check');
        over += col(2, 'the evals lessons build it', 'plain', inA(lt, f(2, .85)));
        var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
        return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
      }
      var r = gate2(lt, { hiG: lt < L[1], hiA: lt >= L[1], out: 'Off at any time?' });
      r.over += col(0, 'cites autopay.md#3 instead', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'a real chunk: gate 2 passes', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'the chunk: 3 days ahead', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'the sentence: any time', 'danger', inA(lt, f(1, .45)));
      r.over += col(5, 'citation laundering', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    display: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ds.app, Ds.dev, {}), b = D.Connect(Ds.dev, Ds.led, {});
      var ents = D.App({ x: Ds.app.x, y: Ds.app.y }) + D.Device({ x: Ds.dev.x, y: Ds.dev.y, highlight: lt < L[1] }) + D.Ledger({ x: Ds.led.x, y: Ds.led.y, rows: 6, highlight: lt >= L[1] });
      var over = name(Ds.app, 'Your bot', 'user') + name(Ds.dev, 'The sources shown') + name(Ds.led, 'Refusals per day', null, 'plain', 36);
      over += col(0, 'show only the cited chunks', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'not every chunk from search', 'danger', inA(lt, f(0, .55)));
      over += col(2, 'a refusal: no sources', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'count refusals per day', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'a jump: a missing doc?', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'or a stale index?', 'sand', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { hi: lt < f(0, .35) ? 1 : lt < f(0, .65) ? 2 : 0 });
      r.over += col(0, 'gate 1: not similar? refuse', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'gate 2: check the ids after', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'a valid pointer is not proof', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'next: Claude cites for you', 'plain', inA(lt, f(1, .4)));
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
