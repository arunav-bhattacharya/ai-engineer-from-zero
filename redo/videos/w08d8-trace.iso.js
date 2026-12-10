/* House 3D frames for "The agent writes its own searches" (w08d8-trace).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Agentic RAG: the router as a signpost, Claude as a model, the policy docs as a vector database, the account as a ledger, the docs as a shelf. The reference librarian comes back: each trip to the shelf is a search, and the first book decides the next trip. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The model writes the queries', tool: 'One to three queries', weak: 'A WEAK note, then one retry', shelf: 'Back to the shelf', route: 'A multi-hop question', status: 'Status first', cite: 'Two queries, two citations', gap: 'What the old bot misses', ircot: 'Search after each step', moral: 'The moral' };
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' runs the chart base down-right, for a falling series; the default 'V' runs it up-right.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The conversation' }, { k: 'model', n: 'Claude', hi: true }, { k: 'form', n: 'Queries as arguments', o: { lines: 2 } });
      r.over += col(0, 'before: a fixed rewrite', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'now: the model writes them', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, '"and on weekends?"', 'plain', inA(lt, f(1, .4)));
      r.over += col(4, 'a full query, no extra call', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    tool: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'tool', n: 'docs_search_policies', hi: true }, { k: 'vdb', n: 'Policy chunks' });
      r.over += col(0, '1 to 3 queries', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'one per part, help-doc words', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'hybrid search per query', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'fused with RRF', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'high in several lists: top', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    weak: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Weak matches' }, { k: 'receipt', n: 'WEAK: no chunks', tone: 'sand', hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'before: refuse under a score', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'weak chunks invite guesses', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'one retry, other words', 'mint', inA(lt, f(1, .35)));
      r.over += col(4, 'weak again: the refusal', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    shelf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The agent' : 'The librarian', hi: true }, { k: 'shelf', n: map ? 'Search 1' : 'Trip 1: a book' }, { k: 'shelf', n: map ? 'Search 2' : 'Trip 2: fee schedule' });
      r.over += col(0, '"returned payment"', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'back for the fee schedule', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'a trip = a search', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'book 1 decides trip 2', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    route: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Customer' }, { k: 'signpost', n: 'Router', hi: true }, { k: 'model', n: 'Claude: 5 tools' });
      r.over += col(0, 'one result, then the next', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, '"PAY-0043 failed. Retry?"', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'own payment: account', 'violet', inA(lt, f(1, .45)));
      r.over += col(4, 'the loop gets all 5 tools', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    status: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, got = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'tool', n: 'Payment status', hi: true }, { k: 'ledger', n: got ? 'PAY-0043: FAILED' : 'This user only', tone: got ? 'danger' : null });
      r.over += col(0, 'first call: the status tool', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'user ID from login', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'FAILED', 'danger', inA(lt, f(1, .25)));
      r.over += col(4, 'next: search returned payments', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    cite: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'form', n: 'Draft: 2 chunk IDs', o: { lines: 3 }, hi: true }, { k: 'gate', n: 'finish(), checker', o: { state: lt >= f(1, .4) ? 'open' : 'closed' } });
      r.over += col(0, 'two queries, one call', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'cites two chunk IDs', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'IDs seen; checker: YES', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'no retry for a return', 'plain', inA(lt, f(1, .7)));
      r.over += col(5, 'fee: $25', 'plain', inA(lt, f(1, .92)));
      return r;
    },

    gap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Raw question' }, { k: 'model', n: 'The old bot' }, { k: 'vdb', n: 'One search', hi: true });
      r.over += col(0, 'one search, raw question', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'no payment lookup', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'quotes the retry rule', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'cannot say: it failed', 'danger', inA(lt, f(1, .55)));
      r.over += col(5, 'the gap the agent pays for', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    ircot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 0 : (lt < f(1, .7) ? 1 : 2);
      var B = [{ label: 'retrieval', p: .84, t: 'up to +21' }, { label: 'answers', p: .6, t: 'up to +15' }];
      var r = bars(lt, { n: 'IRCoT: 4 multi-hop sets', rows: 4 }, B.slice(0, n), n ? 'points gained' : '', lt < L[1], 'U');
      r.over += col(0, 'one search: one half found', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'search after each step', 'violet', inA(lt, f(0, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'tool', n: 'Its own queries', hi: true }, { k: 'vdb', n: 'Policy chunks' });
      r.over += col(0, 'the model writes the queries', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'weak: one retry', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'hop 2 depends on hop 1', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'next: evidence and limits', 'plain', inA(lt, f(1, .5)));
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
