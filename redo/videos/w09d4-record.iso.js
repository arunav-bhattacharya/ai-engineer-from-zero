/* House 3D frames for "The record is part of the product" (w09d4-record).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The MCP server asks through the host (socket, app, person), then the record: the audit log as a ledger. The hotel comes back: the bill at check-out, with every line, is the evidence in a dispute. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One level down', ask: 'The server asks for itself', hidden: 'Hidden from the model', dispute: 'A dispute', proof: 'Who said buy?', records: 'The records to keep', folio: 'The bill at check-out', mandate: 'Signed mandates', log: 'One request, five lines', store: 'Append-only storage', moral: 'The moral' };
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
      var r = trio(lt, { k: 'app', n: 'Host' }, { k: 'gate', n: 'Always allow', o: { state: 'open' }, tone: 'sand' }, { k: 'socket', n: 'Payment MCP server', hi: true, o: { ports: 2 } });
      r.over += col(0, 'one level down: the server', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'hosts must ask first', 'violet', inA(lt, f(1, 0.25)));
      r.over += col(3, 'users click always allow', 'sand', inA(lt, f(1, 0.6)));
      r.over += col(4, 'the server never sees it', 'danger', inA(lt, f(1, 0.9)));
      return r;
    },

    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'socket', n: 'Payment MCP server', hi: true, o: { ports: 2 } }, { k: 'app', n: 'Host' }, { k: 'person', n: 'The user' });
      r.over += col(0, 'input required + a question', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the host asks the user', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'the call again, with answer', 'mint', inA(lt, f(0, 0.95)));
      r.over += col(3, 'Pay $84.20 for BILL-1001?', 'plain', inA(lt, f(1, 0.8)));
      return r;
    },

    hidden: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'form', n: 'Schema: no answer field', hi: true, o: { lines: 3 } }, { k: 'socket', n: 'Payment MCP server', o: { ports: 2 } });
      r.over += col(0, 'answer: hidden', 'mint', inA(lt, f(0, 0.4)), 'check');
      r.over += col(1, 'the model cannot say yes', 'mint', inA(lt, f(0, 0.85)));
      r.over += col(3, 'it still trusts the host', 'sand', inA(lt, f(1, 0.35)));
      r.over += col(4, 'keep your own record too', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    dispute: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A customer', tone: 'sand' }, { k: 'receipt', n: 'A payment', hi: true }, { k: 'ledger', n: 'Your records?' });
      r.over += col(0, 'three months later', 'plain', inA(lt, f(0, 0.2)));
      r.over += col(1, '"I did not approve that"', 'danger', inA(lt, f(0, 0.6)));
      r.over += col(2, 'what do you show?', 'violet', inA(lt, f(0, 0.9)));
      return r;
    },

    proof: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Who said buy? (a paper)' }, { k: 'scales', n: 'The question moves', hi: true }, { k: 'ledger', n: 'Proof of permission' });
      r.over += col(0, 'a law firm paper', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(2, 'old: was it authorized?', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(3, 'new: can anyone prove it?', 'violet', inA(lt, f(1, 0.8)));
      return r;
    },

    records: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Request + exact payment', o: { lines: 3 } }, { k: 'ledger', n: 'The record', hi: true }, { k: 'key', n: 'Agent identity' });
      r.over += col(0, '1. request, exact payment', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, '2. scope of authority', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, '3. agent credentials', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(3, '4. transaction + log', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    folio: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You: a dispute' }, (lt >= f(1, 0) ? { k: 'ledger', n: 'The audit log', hi: true } : { k: 'receipt', n: 'Hotel bill, every line', hi: true }), { k: 'person', n: 'The hotel' });
      r.over += col(0, 'hold, capture, signature', 'plain', inA(lt, f(0, 0.45)));
      r.over += col(1, 'each charge with its time', 'plain', inA(lt, f(0, 0.75)));
      r.over += col(2, 'the bill is the evidence', 'mint', inA(lt, f(0, 0.95)));
      r.over += col(3, 'bill = the audit log', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(4, 'line = one step', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    mandate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The user' }, { k: 'card', n: 'A mandate + signature', hi: true }, { k: 'lens', n: 'Anyone can check it' });
      r.over += col(0, 'AP2: over 60 companies', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(1, 'a record of what is allowed', 'violet', inA(lt, f(1, 0.3)));
      r.over += col(2, 'who made it, no change', 'mint', inA(lt, f(1, 0.9)));
      r.over += col(3, 'intent: the rules', 'plain', inA(lt, f(2, 0.3)));
      r.over += col(4, 'cart: what you see you pay', 'mint', inA(lt, f(2, 0.85)));
      return r;
    },

    log: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One request ID', o: { lines: 2 } }, { k: 'ledger', n: 'audit.jsonl', hi: true }, { k: 'receipt', n: 'The payment' });
      r.over += col(0, 'one line for each step', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(1, 'how many lines?', 'violet', inA(lt, f(1, 0.85)));
      r.over += col(2, 'proposed; refused; refused', 'plain', inA(lt, f(2, 0.55)));
      r.over += col(3, 'approved; executed', 'mint', inA(lt, f(2, 0.9)), 'check');
      return r;
    },

    store: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Approval records' }, { k: 'shelf', n: 'Append-only storage', hi: true }, { k: 'receipt', n: 'Each payment' });
      r.over += col(0, 'add, never change or delete', 'violet', inA(lt, f(0, 0.7)));
      r.over += col(2, 'link each to its payment', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(3, 'keep: retention rules', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Code pauses the call', o: { state: 'open' } }, { k: 'key', n: 'Yes: one exact request', hi: true }, { k: 'ledger', n: 'Every step logged' });
      r.over += col(0, 'a prompt can be ignored', 'sand', inA(lt, f(0, 0.25)));
      r.over += col(1, 'code pauses the call', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(2, 'yes binds one request', 'mint', inA(lt, f(0, 0.65)), 'check');
      r.over += col(3, 'silence = no; log it all', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(5, 'next: durable agents', 'plain', inA(lt, f(1, 0.5)));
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
