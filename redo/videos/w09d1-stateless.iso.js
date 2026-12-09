/* House 3D frames for "The 2026 spec has no sessions" (w09d1-stateless).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The late-fee server as three copies (a socket with three ports) behind a load balancer (signpost). The analogy is a bank with three counters: the old way needs the same teller every time, the new way is a form that carries everything. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Three copies, one balancer', old: 'The old handshake', socket: 'Same teller, or any counter', removed: 'No handshake, no session', quote: 'Any request, any instance', input: 'Input required', state: 'State travels in handles', headers: 'Two new errors', old_docs: 'Older tutorials', moral: 'The moral' };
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Many agents' }, { k: 'signpost', n: 'Load balancer', hi: true }, { k: 'socket', n: 'Three copies', o: { ports: 3 } });
      r.over += col(0, 'three copies of one server', 'plain', inA(lt, f(0, 0.8)));
      r.over += col(2, 'old spec: awkward', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(3, 'current spec: easy', 'mint', inA(lt, f(1, 0.6)));
      return r;
    },

    old: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Client' }, { k: 'form', n: 'initialize', hi: true, o: { lines: 2 } }, { k: 'socket', n: 'Server copy 1', o: { ports: 1 } });
      r.over += col(0, 'a handshake first', 'plain', inA(lt, f(0, 0.2)));
      r.over += col(1, 'one session after it', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(2, 'Mcp-Session-Id header', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'same copy every time', 'sand', inA(lt, f(1, 0.35)));
      r.over += col(4, 'load balancer: awkward', 'danger', inA(lt, f(1, 0.85)));
      return r;
    },

    socket: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You' }, (lt >= f(1, 0) ? { k: 'form', n: 'A form with everything', hi: true, o: { lines: 3 } } : { k: 'person', n: 'The same teller', hi: true }), { k: 'table', n: 'Three counters', o: { rows: 3 } });
      r.over += col(0, 'old: the teller remembers', 'sand', inA(lt, f(0, 0.5)));
      r.over += col(1, 'queue at one counter', 'sand', inA(lt, f(0, 0.9)));
      r.over += col(3, 'new: the form says it all', 'mint', inA(lt, f(1, 0.3)));
      r.over += col(4, 'counter = server copy', 'violet', inA(lt, f(1, 0.7)));
      r.over += col(5, 'form = one request', 'violet', inA(lt, f(1, 0.9)));
      return r;
    },

    removed: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Client' }, { k: 'form', n: 'Request with _meta', hi: true, o: { lines: 3 } }, { k: 'socket', n: 'Any server copy', o: { ports: 3 } });
      r.over += col(0, 'no initialize', 'mint', inA(lt, f(0, 0.4)), 'check');
      r.over += col(1, 'no session ID', 'mint', inA(lt, f(0, 0.8)), 'check');
      r.over += col(3, '_meta: version + features', 'violet', inA(lt, f(1, 0.35)));
      r.over += col(4, 'new: server/discover', 'plain', inA(lt, f(1, 0.8)));
      return r;
    },

    quote: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Any request' }, { k: 'signpost', n: 'Round robin', hi: true }, { k: 'socket', n: 'Any instance', o: { ports: 3 } });
      r.over += col(0, 'any request, any instance', 'mint', inA(lt, f(0, 0.5)));
      r.over += col(1, 'a plain load balancer', 'plain', inA(lt, f(0, 0.85)));
      return r;
    },

    input: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'socket', n: 'Server', o: { ports: 1 } }, { k: 'app', n: 'Client', hi: true }, { k: 'person', n: 'The user' });
      r.over += col(0, 'input required', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the client asks the user', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'sent again, with the answer', 'mint', inA(lt, f(0, 0.95)));
      return r;
    },

    state: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'key', n: 'Handle: PAY-0042', hi: true }, { k: 'tool', n: 'A tool' });
      r.over += col(0, 'needs a session?', 'danger', inA(lt, f(0, 0.3)));
      r.over += col(1, 'no: a handle', 'mint', inA(lt, f(0, 0.85)));
      r.over += col(3, 'passed back as an argument', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(4, 'like an order ID in REST', 'violet', inA(lt, f(1, 0.8)));
      return r;
    },

    headers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Client' }, { k: 'form', n: 'Mcp-Name header', hi: true, o: { lines: 2 } }, { k: 'socket', n: 'Server', o: { ports: 1 } });
      r.over += col(0, 'required on every request', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'missing: error -32020', 'danger', inA(lt, f(0, 0.85)));
      r.over += col(3, 'old version: error -32022', 'danger', inA(lt, f(1, 0.5)));
      r.over += col(4, 'the reply lists versions', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    old_docs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Old tutorial', tone: 'sand' }, { k: 'lens', n: 'Check the version', hi: true }, { k: 'docs', n: 'Current spec' });
      r.over += col(0, 'the biggest release yet', 'violet', inA(lt, f(0, 0.35)));
      r.over += col(1, 'old tutorials: wrong in places', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(3, 'initialize? old spec', 'danger', inA(lt, f(1, 0.35)));
      r.over += col(4, 'check the version string', 'mint', inA(lt, f(1, 0.85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One request' }, { k: 'signpost', n: 'Any copy', hi: true }, { k: 'table', n: 'Shared storage', o: { rows: 3 } });
      r.over += col(0, 'every request stands alone', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'version in every request', 'mint', inA(lt, f(0, 0.45)), 'check');
      r.over += col(2, 'state: handles or a database', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(4, 'easy to share, bad ones too', 'sand', inA(lt, f(1, 0.45)));
      r.over += col(5, 'next: who keeps tools safe', 'plain', inA(lt, f(1, 0.85)));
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
