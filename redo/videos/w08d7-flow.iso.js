/* House 3D frames for "A 3-tool bill-pay agent, end to end" (w08d7-flow).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', desk: 'The returns desk', read: 'The read side', stop: 'The approval stop',
    twice: 'Make a guess', prompt: 'Why not the prompt?', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a, row) { return fade(Say({ x: -200, y: row ? -104 : -150, text: text, tone: tone, tail: 'bl', max: 240 }), a); }
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function col(items, x, y0, lt, gap) {  // a column of pills, each [text, tone, start, end?]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * (gap || 32), text: it[0], tone: it[1] }), span(lt, it[2], it[3])); }).join('');
  }

  // an X of axis lines through your loop: you 8 cells up -U, the model 10 along V, the read tools 7 along -V,
  // and down the U line the approval stop (6), schedule_payment (12) and the payments table (18)
  var Sy = { app: G.app(-112, -14), user: G.person(-224, -70), llm: G.model(28, -84), read: G.tool(-210, 35),
    gate: G.gate(-28, 28), write: G.tool(56, 70), db: G.ledger(140, 112) };
  // the analogy on the same nodes: the customer, the cashier, the till, the manager, the key, the drawer, the stamped receipts
  var Ds = { cust: G.person(-224, -70), cash: G.person(-112, -14), till: G.receipt(-210, 35), mgr: G.person(28, -84),
    key: G.key(-28, 28), drawer: G.vault(56, 70), book: G.ledger(140, 112) };
  var USER_NAME = { x: -288, y: -50 }, GATE_NAME = { x: 54, y: 13 }, WRITE_NAME = { x: -30, y: 115 }, DRAWER_NAME = { x: -10, y: 108 };
  var TOP = { x: 60, y: -188 }, RX = 262, RY = -60, LOW = { x: 40, y: 206 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };

  // the system floor; o: gate ('closed' | 'open' | 'none'), rows, fresh, hi {app, user, llm, read, gate, write, db}, prompt (a sign instead of the stop)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, gate = o.gate || 'closed';
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both' }), r = D.Connect(Sy.app, Sy.read, { heads: 'both' });
    var g, w, l = D.Connect(Sy.write, Sy.db, { heads: 'both' });
    if (gate === 'none') { g = D.Connect(Sy.app, Sy.write, { heads: 'end' }); w = g; }
    else { g = D.Connect(Sy.app, Sy.gate, { heads: 'end' }); w = D.Connect(Sy.gate, Sy.write, { heads: 'end' }); }
    var links = c.svg + m.svg + r.svg + g.svg + (gate === 'none' ? '' : w.svg) + l.svg;
    var ents = D.Ledger({ x: Sy.db.x, y: Sy.db.y, rows: o.rows == null ? 2 : o.rows, fresh: !!o.fresh, highlight: hi.db }) +
      D.Tool({ x: Sy.write.x, y: Sy.write.y, mat: 'orange', highlight: hi.write }) +
      (gate === 'none' ? '' : D.Gate({ x: Sy.gate.x, y: Sy.gate.y, state: gate, highlight: hi.gate })) +
      D.Tool({ x: Sy.read.x, y: Sy.read.y, highlight: hi.read }) + D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hi.app }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = name(Sy.app, 'Your loop', 'server', tone('app')) + P({ x: USER_NAME.x, y: USER_NAME.y, text: 'You', icon: 'user', tone: tone('user') }) +
      name(Sy.llm, 'The model', 'zap', tone('llm')) + name(Sy.read, '2 read tools', null, tone('read')) +
      P({ x: WRITE_NAME.x, y: WRITE_NAME.y, text: 'schedule_payment', tone: tone('write') }) + name(Sy.db, 'billpay.db: payments', 'database', tone('db'));
    if (gate !== 'none') over += P({ x: GATE_NAME.x, y: GATE_NAME.y, text: 'Approval stop', tone: o.danger ? 'danger' : tone('gate') });
    return { links: links, ents: ents, over: over, c: c, m: m, r: r, g: g, w: w, l: l };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hi: { read: lt >= L[0] + 1.6 && lt < L[0] + 4.4, write: lt >= L[0] + 4.4 && lt < L[1], llm: lt >= L[2] } });
      var over = col([['2 tools look things up', 'mint', L[0] + 1.6], ['1 tool moves money', 'sand', L[0] + 4.4]], RX, RY, lt);
      over += pill(R(2), 'pay twice?', 'danger', inA(lt, L[1] + .4)) + pill(R(3), 'pay with nobody’s yes?', 'danger', inA(lt, L[1] + 2.4));
      over += pill(LOW, 'today: build it, and find out', 'ink', inA(lt, L[2]));
      var pk = ride(F.r.pts, lt, L[0] + 1.8, .9, 'msg') + ride(F.r.pts, lt, L[0] + 2.7, .9, 'back', true) +
        ride(F.g.pts, lt, L[0] + 4.6, .9, 'msg') + ride(F.w.pts, lt, L[0] + 5.5, .9, 'msg') + ride(F.l.pts, lt, L[0] + 6.4, .8, 'mine') +
        ride(F.g.pts, lt, L[1] + 2.4, .8, 'poison') + ride(F.w.pts, lt, L[1] + 3.2, .8, 'poison') + ride(F.l.pts, lt, L[1] + 4.0, .8, 'poison');
      return out(F, pk, over);
    },
    desk: function (lt, L) {
      var c = D.Connect(Ds.cust, Ds.cash, { heads: 'both' }), t = D.Connect(Ds.cash, Ds.till, { heads: 'both' }),
        m = D.Connect(Ds.cash, Ds.mgr, { heads: 'both' }), k = D.Connect(Ds.cash, Ds.key, { heads: 'end' }),
        v = D.Connect(Ds.key, Ds.drawer, { heads: 'end' }), s = D.Connect(Ds.drawer, Ds.book, { heads: 'both' });
      var aT = inA(lt, L[1]), aK = inA(lt, L[2]), aB = inA(lt, L[3]);
      var links = c.svg + fade(t.svg, aT) + fade(m.svg + k.svg + v.svg, aK) + fade(s.svg, aB);
      var turned = lt >= L[2] + 4.0;
      var ents = fade(D.Ledger({ x: Ds.book.x, y: Ds.book.y, rows: lt >= L[3] + 3.0 ? 4 : 3, fresh: lt >= L[3] + 3.0, highlight: lt >= L[3] }), aB) +
        fade(D.Vault({ x: Ds.drawer.x, y: Ds.drawer.y, highlight: turned && lt < L[3] }), aK) +
        fade(D.Key({ x: Ds.key.x, y: Ds.key.y, highlight: lt >= L[2] && lt < L[3] }), aK) +
        fade(D.Receipt({ x: Ds.till.x, y: Ds.till.y, lines: 3, total: 'card • 4321', highlight: lt >= L[1] && lt < L[2] }), aT) +
        D.Person({ x: Ds.cash.x, y: Ds.cash.y, role: 'agent', face: 'right', highlight: lt >= L[0] + 3.0 && lt < L[1] }) +
        fade(D.Person({ x: Ds.mgr.x, y: Ds.mgr.y, role: 'person', shirt: 'green', face: 'left', highlight: lt >= L[2] && lt < L[2] + 4.0 }), aK) +
        D.Person({ x: Ds.cust.x, y: Ds.cust.y, role: 'customer', face: 'right' });
      var over = P({ x: USER_NAME.x, y: USER_NAME.y, text: 'Customer', icon: 'user' }) + name(Ds.cash, 'Cashier', 'user', lt >= L[0] + 3.0 && lt < L[1] ? 'mint' : 'plain');
      over += fade(name(Ds.till, 'Till', null), aT) + fade(name(Ds.mgr, 'Manager', 'user') + name(Ds.key, 'Key', null, lt >= L[2] && lt < L[3] ? 'mint' : 'plain') +
        P({ x: DRAWER_NAME.x, y: DRAWER_NAME.y, text: 'Refund drawer' }), aK) + fade(name(Ds.book, 'Stamped receipts', null, lt >= L[3] ? 'mint' : 'plain'), aB);
      over += pill(TOP, 'a new cashier at the returns desk', 'sand', inA(lt, L[0]));
      over += col([['cashier = the model', 'violet', L[0] + 3.0], ['card = the user ID from login', 'violet', L[1] + 3.6],
        ['key = the approval stop', 'violet', L[2] + 4.0], ['stamp = the idempotency key', 'violet', L[3] + 3.0]], RX, RY, lt);
      over += pill(LOW, 'a sign that says "ask the manager" opens nothing', 'danger', span(lt, L[2] + 5.6, L[3]));
      var pk = ride(c.pts, lt, L[0] + .8, .9, 'req') + ride(c.pts, lt, L[1] + .6, .9, 'mine') + ride(t.pts, lt, L[1] + 1.6, .9, 'msg') + ride(t.pts, lt, L[1] + 2.5, .9, 'back', true) +
        ride(m.pts, lt, L[2] + 1.0, .9, 'msg') + ride(m.pts, lt, L[2] + 2.0, .9, 'back', true) + ride(k.pts, lt, L[2] + 3.0, .9, 'msg') + ride(v.pts, lt, L[2] + 3.9, .9, 'msg') +
        ride(s.pts, lt, L[3] + 1.2, .9, 'mine') + ride(s.pts, lt, L[3] + 4.4, .9, 'mine') + ride(s.pts, lt, L[3] + 5.3, .9, 'back', true);
      return { links: links, ents: ents, packets: pk, over: over };
    },
    read: function (lt, L) {
      var F = floor(lt, { hi: { user: lt < L[1], read: lt >= L[1] && lt < L[3], app: lt >= L[3] } });
      var over = chat('Pay my power bill in full on its due date.', 'ask', inA(lt, L[0] + .4));
      over += pill(R(0), 'model: find_bills("power")', 'violet', inA(lt, L[1] + .6));
      over += pill(R(1), 'a read: no approval', 'mint', inA(lt, L[1] + 3.0));
      over += pill(R(2), 'BILL-1001 · City Power · $84.20', 'mint', inA(lt, L[2] + .4));
      over += pill(R(3), 'WHERE user_id = u-100, from login', 'sand', inA(lt, L[2] + 3.6));
      over += pill(LOW, 'BILL-2001 of u-200: never found · the model never sees a user ID', 'sand', inA(lt, L[3]));
      var pk = ride(F.c.pts, lt, L[0] + 2.0, .9, 'req') + ride(F.m.pts, lt, L[0] + 2.9, .9, 'msg') +
        ride(F.m.pts, lt, L[1] + .2, .9, 'msg', true) + ride(F.r.pts, lt, L[1] + 1.2, .9, 'msg') + ride(F.r.pts, lt, L[2] + .2, .9, 'back', true) +
        ride(F.m.pts, lt, L[2] + 1.2, .9, 'back');
      return out(F, pk, over);
    },
    stop: function (lt, L) {
      var open = lt >= L[2] + 1.6, ran = lt >= L[2] + 3.4;
      var F = floor(lt, { gate: open ? 'open' : 'closed', rows: ran ? 3 : 2, fresh: ran, hi: { gate: lt >= L[0] + 2.0 && lt < L[2] + 1.6, user: lt >= L[1] && lt < L[2] + 1.0, write: open && !ran, db: ran } });
      var over = pill(R(0), 'model: schedule_payment(BILL-1001, 84.20)', 'violet', inA(lt, L[0] + .6));
      over += pill(R(1), 'APPROVAL NEEDED · approve? [y/N]', 'danger', inA(lt, L[1] + 2.0));
      over += chat('y', 'ask', inA(lt, L[2] + .6));
      over += pill(R(2), 'only then: the tool runs', 'mint', inA(lt, L[2] + 1.6));
      over += pill(R(3), 'PAY-7F3A21 · SCHEDULED · 1 row', 'mint', inA(lt, L[2] + 3.6));
      var pk = ride(F.m.pts, lt, L[0] + .4, .9, 'msg', true) + ride(F.g.pts, lt, L[0] + 1.3, .8, 'msg') +
        ride(F.c.pts, lt, L[1] + 1.0, 1.0, 'msg', true) + ride(F.c.pts, lt, L[2] + .3, .9, 'req') +
        ride(F.g.pts, lt, L[2] + 1.2, .6, 'msg') + ride(F.w.pts, lt, L[2] + 1.8, .8, 'msg') + ride(F.l.pts, lt, L[2] + 2.6, .8, 'mine');
      return out(F, pk, over);
    },
    twice: function (lt, L) {
      var open = lt >= L[0] + 5.2 && lt < L[1] + 1.0;
      var F = floor(lt, { gate: open || lt >= L[2] ? 'open' : 'closed', rows: 3, hi: { llm: lt < L[0] + 2.4, gate: open, db: lt >= L[3] } });
      var over = pill(R(0), 'the same call, sent again', 'sand', inA(lt, L[0] + .6));
      over += chat('y', 'ask', span(lt, L[0] + 4.6, L[1]));
      over += pill(R(1), 'approved again, by mistake', 'danger', inA(lt, L[0] + 5.2));
      over += pill(TOP, lt < L[2] ? 'payments for BILL-1001: ?' : 'payments for BILL-1001: 1', lt < L[2] ? 'ink' : 'mint', inA(lt, L[1]));
      over += pill(R(2), 'key = hash(u-100, BILL-1001, 8420, date)', 'violet', inA(lt, L[2] + 1.0));
      over += pill(R(3), 'UNIQUE key · insert: nothing · repeat: true', 'mint', inA(lt, L[3] + 2.4));
      var pk = ride(F.m.pts, lt, L[0] + .6, .9, 'msg', true) + ride(F.g.pts, lt, L[0] + 1.5, .8, 'msg') + ride(F.c.pts, lt, L[0] + 4.4, .8, 'req') +
        ride(F.w.pts, lt, L[0] + 5.4, .8, 'msg') + ride(F.l.pts, lt, L[3] + .6, .9, 'poison') + ride(F.l.pts, lt, L[3] + 1.6, .9, 'back', true);
      return out(F, pk, over);
    },
    prompt: function (lt, L) {
      var code = lt >= L[2];
      var F = floor(lt, { gate: code ? 'closed' : 'none', rows: lt >= L[1] + 1.4 && !code ? 3 : 2, fresh: lt >= L[1] + 1.4 && !code,
        hi: { llm: lt < L[1], write: lt >= L[1] && !code, app: lt >= L[2] && lt < L[2] + 3.0, gate: lt >= L[2] + 3.0 }, danger: false });
      var over = pill(TOP, 'system prompt: "Always ask before you pay."', 'sand', span(lt, L[0] + .4, L[2]));
      over += pill(R(0), 'most of the time: it asks', 'sand', span(lt, L[1], L[2]));
      over += pill(R(1), 'one miss = one payment that nobody approved', 'danger', span(lt, L[1] + 1.4, L[2]));
      over += pill(R(0), 'the model never runs a tool', 'mint', inA(lt, L[2]));
      over += pill(R(1), 'your loop does', 'mint', inA(lt, L[2] + 1.6));
      over += pill(R(2), 'approval in code, before the write tool', 'mint', inA(lt, L[2] + 3.0));
      var pk = code ? ride(F.m.pts, lt, L[2] + .6, .9, 'msg', true) + ride(F.g.pts, lt, L[2] + 1.5, .8, 'msg') :
        ride(F.m.pts, lt, L[1] + .2, .9, 'msg', true) + ride(F.g.pts, lt, L[1] + 1.1, 1.0, 'poison') + ride(F.l.pts, lt, L[1] + 2.1, .8, 'poison');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { rows: 3, hi: { app: lt >= L[0] + 2.4 && lt < L[1], read: lt >= L[1] && lt < L[1] + 2.0, gate: lt >= L[1] + 2.0 && lt < L[2], db: lt >= L[2] } });
      var over = pill(TOP, 'what stops it? your code, not the model', 'ink', inA(lt, L[0] + .4));
      over += col([['reads: run freely', 'mint', L[1]], ['the write: waits at a stop', 'sand', L[1] + 2.0], ['a key: a repeat is harmless', 'mint', L[1] + 3.6]], RX, RY, lt);
      over += pill(R(3), 'check the data, not the chat', 'mint', inA(lt, L[2]));
      over += pill(LOW, 'Next: the read side, up close', 'sand', inA(lt, L[2] + 3.6));
      var pk = ride(F.r.pts, lt, L[1] + .2, .8, 'msg') + ride(F.r.pts, lt, L[1] + 1.0, .8, 'back', true) +
        ride(F.g.pts, lt, L[1] + 2.0, .8, 'msg') + ride(F.l.pts, lt, L[2] + .4, .9, 'mine', true);
      return out(F, pk, over);
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
