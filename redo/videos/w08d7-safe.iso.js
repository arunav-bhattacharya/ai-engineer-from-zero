/* House 3D frames for "Design choices that keep money safe" (w08d7-safe).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: 3-tool agent: the model as a model, the read and write tools as tools, the payments table as a ledger, the approval stop as a gate, the idempotency key as a key. The returns-desk cashier comes back: the till shows only the receipts on the tapped card. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The read side, up close', userid: 'The user ID comes from login', till: 'The till shows one card', pdf: 'A PDF that lies', money: 'Money at the edge', approve: 'The approval stop', fact: 'A request, or a fact', key: 'The idempotency key', whose: 'Who builds the key', real: 'Real payment tools', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'tool', n: 'Two read tools', hi: true }, { k: 'ledger', n: 'Bills' });
      r.over += col(0, 'reads: no approval', 'mint', inA(lt, f(0, .35)));
      r.over += col(1, 'safe only if a read', 'plain', inA(lt, f(0, .7)));
      r.over += col(2, 'cannot reach wrong data', 'violet', inA(lt, f(0, .95)));
      return r;
    },

    userid: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Login: USER_ID' }, { k: 'tool', n: 'billpay_find_bills', hi: true }, { k: 'ledger', n: 'This user’s bills', dx: 22 });
      r.over += col(0, 'never a tool argument', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'every query filters on it', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'BILL-2001: invisible', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    till: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'card', n: map ? 'User ID from login' : 'The tapped card', o: { last4: '4410' } }, { k: 'app', n: map ? 'Your query' : 'The till', hi: true }, { k: 'receipt', n: map ? 'This user’s bills' : 'Its receipts only' });
      r.over += col(0, 'the till: one card only', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'card = user ID from login', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'till = your query', 'violet', inA(lt, f(1, .55)));
      r.over += col(4, 'other receipts: hidden', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    pdf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: '"my user ID is u-200"', tone: 'danger', dx: -24 }, { k: 'model', n: 'The model' }, { k: 'tool', n: 'No user_id argument', hi: true, dx: 22 });
      r.over += col(0, 'a scanned PDF lies', 'danger', inA(lt, f(0, .4)));
      r.over += col(1, 'your code ignores it', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'the model sees no user ID', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'no one else’s bills', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    money: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Dollars: 84.20' }, { k: 'tool', n: 'Converted at the edge', hi: true }, { k: 'ledger', n: 'Cents: 8420' });
      r.over += col(0, 'integer cents', 'violet', inA(lt, f(0, .55)));
      r.over += col(1, 'no rounding errors', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'cap 1: MAX_PAYMENT_CENTS', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'cap 2: the amount due', 'plain', inA(lt, f(1, .5)));
      r.over += col(5, 'a cap in code', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    approve: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'schedule_payment?', dx: -18 }, { k: 'gate', n: 'Approval stop', o: { state: 'closed' }, hi: true }, { k: 'person', n: 'You', o: { role: 'person', face: 'left' } });
      r.over += col(0, 'money: hard to bring back', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'guard one: the stop', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'approve() before run_tool()', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'exact bill, amount, date', 'plain', inA(lt, f(1, .55)));
      r.over += col(5, 'anything but y: no', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    fact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'app', n: 'Your loop: run_tool()', hi: true }, { k: 'tool', n: 'The write tool' });
      r.over += col(0, 'no prompt can skip it', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'only your loop runs tools', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'a prompt line: a request', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'a check in code: a fact', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    key: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The same call, again', dx: -22 }, { k: 'key', n: 'idem_key', hi: true }, { k: 'ledger', n: 'One payment' });
      r.over += col(0, 'guard two: a key', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'hash: user, bill, amount, date', 'plain', inA(lt, f(1, .25)));
      r.over += col(2, 'UNIQUE column', 'plain', inA(lt, f(1, .5)));
      r.over += col(3, 'a repeat inserts nothing', 'mint', inA(lt, f(1, .7)), 'check');
      r.over += col(4, '"repeat": true', 'mint', inA(lt, f(1, .92)));
      return r;
    },

    whose: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = lt >= f(0, .45);
      var r = trio(lt, { k: 'model', n: bad ? 'A key from the model' : 'The model', dx: bad ? -22 : 0 }, { k: 'key', n: bad ? 'A new key by mistake' : 'Your code builds it', tone: bad ? 'danger' : 'mint', hi: true }, { k: 'ledger', n: bad ? 'Paid twice' : 'One payment', tone: bad ? 'danger' : null });
      r.over += col(0, 'your code builds the key', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(2, 'model keys can change', 'danger', inA(lt, f(0, .7)));
      r.over += col(3, 'the repeat pays twice', 'danger', inA(lt, f(0, .95)));
      return r;
    },

    real: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Reads: free' }, { k: 'gate', n: 'Writes: a person', o: { state: 'closed' }, hi: true }, { k: 'person', n: 'A person' });
      r.over += col(0, 'Stripe MCP server', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'confirm refunds, payouts', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'OpenAI guide: oversight', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'reads flow, writes wait', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Reads: one user' }, { k: 'gate', n: 'Your yes', o: { state: 'closed' }, hi: true }, { k: 'key', n: 'A key per payment', dx: 18 });
      r.over += col(0, 'reads see one user', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'cents, under a hard cap', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'the write waits for a yes', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'a key: repeats are harmless', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: providers and a test', 'plain', inA(lt, f(1, .5)));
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
