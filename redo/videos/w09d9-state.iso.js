/* House 3D frames for "A small team: shared state and handoffs" (w09d9-state).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The team (ask, handoff, loop, limits, moral): you ask the coordinator; the help agent sits on its V with the help
     docs, and the billing agent on its U, with the find-bills tool on V, the approve node on U and the payment tool past
     the node. In loop and limits the help agent fades and a gauge beside the coordinator counts the model calls.
   - One agent (one): one agent with every tool: the help docs on V, the find-bills tool on U, the payment tool on -V.
   - The analogy (dispatch): a customer, a dispatcher, the job sheet in the middle and two technicians on it.
   - The shared state (state): the state form in the middle, one agent on each side, the private scratchpad of billing
     and the config key on the V of billing, which gives it the user id.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   A short object (a tool or the gate) gets no ring while an arrow lands on it, so the arrowhead shows. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', one: 'One agent, every tool', dispatch: 'A dispatcher', state: 'The job sheet', handoff: 'A handoff',
    loop: 'Make a guess', limits: 'Stacked limits', moral: 'The moral' };
  var FLAT = {};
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // ---- the team: o.hi, o.land (no ring), o.open (the gate), o.help (alpha of the help side), o.gauge (alpha), o.dial,
  //      o.nm (names: coord, bill, calls, with tones)
  var T = { you: G.person(-308, -42), coord: G.person(-196, 14), help: G.person(-84, -42), docs: G.shelf(28, -98),
    bill: G.person(-56, 84), find: G.tool(56, 28), gate: G.gate(56, 140), pay: G.tool(168, 84), calls: G.gauge(-308, 70) };
  function team(o) {
    var hi = o.hi || {}, land = o.land || {}, nm = o.nm || {}, ring = function (k) { return hi[k] && !land[k]; };
    var ha = o.help == null ? 1 : o.help, ga = o.gauge || 0;
    var L = { uc: D.Connect(T.you, T.coord, { heads: 'both' }), ch: D.Connect(T.coord, T.help, { heads: 'both' }), hd: D.Connect(T.help, T.docs, { heads: 'both' }),
      cb: D.Connect(T.coord, T.bill, { heads: 'both' }), bf: D.Connect(T.bill, T.find, { heads: 'both' }), bg: D.Connect(T.bill, T.gate, {}),
      gp: D.Connect(T.gate, T.pay, { variant: o.open ? 'solid' : 'dashed' }), gc: D.Connect(T.calls, T.coord, { heads: 'none', variant: 'dashed' }) };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var ents = fade(D.Shelf({ x: T.docs.x, y: T.docs.y, highlight: hi.docs }), ha) +
      D.Person({ x: T.you.x, y: T.you.y, role: 'customer', face: 'right', highlight: hi.you }) + fade(bot(T.help, hi.help), ha) + bot(T.coord, hi.coord) +
      D.Tool({ x: T.find.x, y: T.find.y, highlight: ring('find') }) + fade(D.Gauge({ x: T.calls.x, y: T.calls.y, value: o.dial || 0, highlight: hi.calls }), ga) +
      bot(T.bill, hi.bill) + D.Gate({ x: T.gate.x, y: T.gate.y, state: o.open ? 'open' : 'closed', highlight: ring('gate') }) +
      D.Tool({ x: T.pay.x, y: T.pay.y, mat: 'blue', highlight: ring('pay') });
    var over = name(T.you, 'You', 'user') + name(T.coord, nm.coord || 'Coordinator', 'zap', nm.coordTone || tone('coord')) +
      fade(name(T.help, 'Help agent', 'zap', tone('help')) + name(T.docs, 'Help docs', null, tone('docs')), ha) +
      name(T.bill, nm.bill || 'Billing agent', 'zap', nm.billTone || tone('bill')) + name(T.find, 'Find-bills tool', 'server', tone('find')) +
      name(T.gate, nm.gate || 'Approve node', null, tone('gate')) + name(T.pay, 'Payment tool', 'server', tone('pay')) +
      fade(name(T.calls, nm.calls || 'Model calls', null, 'sand'), ga);
    return { L: L, links: joined(L, { ch: ha, hd: ha, gc: ga }), ents: ents, over: over };
  }
  // a bubble for you, up and to the right of your head; one for the coordinator, above it
  var youSay = function (text, a, x) { return fade(Say({ x: x == null ? -196 : x, y: -128, text: text, from: 'person', tail: 'bl', max: 300 }), a); };
  var botSay = function (text, a) { return fade(Say({ x: -110, y: -104, text: text, from: 'bot', tail: 'bl', max: 270 }), a); };

  // ---- one agent with every tool
  var O = { you: G.person(-224, -56), one: G.person(-84, 14), docs: G.shelf(56, -56), find: G.tool(56, 84), pay: G.tool(-224, 84) };
  // ---- the analogy
  var A = { cust: G.person(-224, -98), disp: G.person(-112, -42), sheet: G.form(0, 14), t1: G.person(140, -56), t2: G.person(140, 84) };
  // ---- the shared state
  var M = { coord: G.person(-140, -42), state: G.form(0, 28), help: G.person(-140, 98), bill: G.person(140, 98), pad: G.ledger(28, 154), key: G.key(252, 42) };

  var S = {
    ask: function (lt, L) {
      var w = team({ hi: { help: lt >= L[1] + .8 && lt < L[2], bill: lt >= L[1] + 2.0 && lt < L[2], coord: lt < L[1] } });
      var over = w.over + youSay('How much is the late fee, and pay my power bill in full on its due date.', span(lt, L[0] + .3, L[2]));
      over += rail('Two jobs in one message', 'sand', span(lt, L[1], L[2]));
      over += note('Job 1: read the help docs', 'violet', inA(lt, L[1] + .8), 0);
      over += note('Job 2: move money', 'sand', inA(lt, L[1] + 2.0), 1);
      over += rail('How do two agents share one run?', 'ink', inA(lt, L[2]));
      over += rail('Who stops the ping-pong?', 'danger', inA(lt, L[2] + 2.8), 1);
      over += note('We answer both at the end', 'violet', inA(lt, L[3]), 2);
      var pk = ride(w.L.uc.pts, lt, L[0] + .4, 1.1, 'req') + ride(w.L.ch.pts, lt, L[1] + .8, 1.0, 'msg') + ride(w.L.cb.pts, lt, L[1] + 2.0, 1.0, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    one: function (lt, L) {
      var wish = lt >= L[3] + 2.4, danger = lt >= L[2] && !wish;
      var hi = { one: lt < L[1], docs: lt >= L[1] && lt < L[2], pay: lt >= L[1] + 1.6 && !wish };
      var Ls = { yo: D.Connect(O.you, O.one, { heads: 'both' }), od: D.Connect(O.one, O.docs, { heads: 'both' }), of: D.Connect(O.one, O.find, { heads: 'both' }),
        op: D.Connect(O.one, O.pay, { variant: wish ? 'off' : 'solid' }) };
      var ents = D.Person({ x: O.you.x, y: O.you.y, role: 'customer', face: 'right' }) + D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) + bot(O.one, hi.one) +
        D.Tool({ x: O.find.x, y: O.find.y }) + D.Tool({ x: O.pay.x, y: O.pay.y, mat: 'blue', highlight: hi.pay && !danger });
      var over = name(O.you, 'You', 'user') + name(O.one, 'One agent: every tool', 'zap', hi.one ? 'mint' : 'plain') + name(O.docs, 'Help docs', null, hi.docs ? 'mint' : 'plain') +
        name(O.find, 'Find-bills tool', 'server') + name(O.pay, danger ? 'Payment tool: in reach' : 'Payment tool', 'server', danger ? 'danger' : hi.pay ? 'mint' : 'plain');
      over += note('It reads the docs', 'mint', inA(lt, L[1] + .3), 0);
      over += note('It holds the payment tool', 'sand', inA(lt, L[1] + 1.6), 1);
      over += rail('A late-fee question, in a loop that can pay', 'danger', span(lt, L[2] + .3, L[3] + 2.4));
      over += note('"Do not pay" is only a request', 'sand', inA(lt, L[3]), 2);
      over += rail('The wish: only the part that pays can pay', 'mint', inA(lt, L[3] + 2.4), 1);
      var pk = ride(Ls.yo.pts, lt, L[0] + .4, 1.0, 'req') + ride(Ls.od.pts, lt, L[1] + .3, 1.0, 'req') + ride(Ls.od.pts, lt, L[1] + 1.4, 1.0, 'back', true) +
        loop(Ls.op.pts, lt, L[2] + .6, L[3] + 2.4, 1.0, 'poison');
      return { links: joined(Ls), ents: ents, packets: pk, over: over };
    },
    dispatch: function (lt, L) {
      var mapAt = [L[3] + .6, L[3] + 2.6, L[3] + 4.6], m = function (i) { return lt >= mapAt[i]; };
      var hi = { cust: lt >= L[1] && lt < L[1] + 1.2, disp: (lt >= L[1] + 1.2 && lt < L[2]) || (lt >= L[2] + 1.6 && lt < L[3]), sheet: lt >= L[2] && lt < L[2] + 1.6, t1: lt >= L[1] + 2.4 && lt < L[2] + 1.6 };
      var Ls = { cd: D.Connect(A.cust, A.disp, {}), ds: D.Connect(A.disp, A.sheet, { heads: 'both' }), s1: D.Connect(A.sheet, A.t1, { heads: 'both' }), s2: D.Connect(A.sheet, A.t2, { heads: 'both' }) };
      var note1 = lt >= L[2] + .8;
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
        D.Person({ x: A.disp.x, y: A.disp.y, role: 'person', face: 'right', highlight: hi.disp || (m(0) && lt < mapAt[1]) }) +
        D.Form({ x: A.sheet.x, y: A.sheet.y, title: 'Job sheet', rows: [{ mark: lt >= L[1] + 1.6 ? 'ok' : null }, { mark: note1 ? 'ok' : null }, { short: true }], highlight: hi.sheet || (m(2) && lt < L[4]) }) +
        D.Person({ x: A.t1.x, y: A.t1.y, role: 'engineer', face: 'left', highlight: hi.t1 || (m(1) && lt < mapAt[2]) }) +
        D.Person({ x: A.t2.x, y: A.t2.y, role: 'engineer', face: 'left', highlight: m(1) && lt < mapAt[2] });
      var over = name(A.cust, m(0) ? 'You' : 'Customer', 'user', m(0) ? 'violet' : 'plain') + name(A.disp, m(0) ? 'Dispatcher = coordinator' : 'Dispatcher', null, m(0) ? 'violet' : 'sand') +
        name(A.t1, m(1) ? 'Technician = help agent' : 'Technician', null, m(1) ? 'violet' : 'sand') + name(A.t2, m(1) ? 'Technician = billing agent' : 'Technician', null, m(1) ? 'violet' : 'sand') +
        name(A.sheet, m(2) ? 'Job sheet = shared state' : 'Job sheet', null, m(2) ? 'violet' : 'sand');
      over += rail('A dispatcher at a repair company', 'sand', span(lt, L[0], L[3]));
      over += note('A work ticket, one technician', 'sand', inA(lt, L[1] + 1.6), 0);
      over += note('A note on the job sheet', 'sand', inA(lt, L[2] + .8), 1);
      over += note('The dispatcher picks what is next', 'sand', inA(lt, L[2] + 2.2), 2);
      over += rail('Now map it', 'ink', span(lt, L[3], L[4]));
      over += rail('Where it breaks: a technician remembers', 'danger', inA(lt, L[4]));
      over += rail('An agent knows only the ticket and the state', 'danger', inA(lt, L[4] + 2.4), 1);
      var pk = ride(Ls.cd.pts, lt, L[1] + .1, 1.0, 'req') + ride(Ls.ds.pts, lt, L[1] + 1.2, .9, 'write') + ride(Ls.s1.pts, lt, L[1] + 2.2, .9, 'msg') +
        ride(Ls.s1.pts, lt, L[2] + .1, .9, 'back', true) + ride(Ls.ds.pts, lt, L[2] + 1.3, .9, 'back', true);
      return { links: joined(Ls), ents: ents, packets: pk, over: over };
    },
    state: function (lt, L) {
      var hi = { state: lt < L[2], coord: lt >= L[2] && lt < L[3], bill: lt >= L[3] && lt < L[4] + 1.6, pad: lt >= L[3] && lt < L[4], key: lt >= L[4] };
      var marks = lt >= L[2] + .8;
      var Ls = { cs: D.Connect(M.coord, M.state, { heads: 'both' }), hs: D.Connect(M.help, M.state, { heads: 'both' }), bs: D.Connect(M.bill, M.state, { heads: 'both' }),
        bp: D.Connect(M.bill, M.pad, { heads: 'both' }), kb: D.Connect(M.key, M.bill, {}) };
      var ents = bot(M.coord, hi.coord) + D.Form({ x: M.state.x, y: M.state.y, title: 'state', rows: [{ label: 'task', mark: marks ? 'ok' : null }, { label: 'notes', mark: lt >= L[2] + 2.2 ? 'ok' : null }, { label: 'hops' }], highlight: hi.state }) +
        bot(M.help, false) + bot(M.bill, hi.bill, 'left') + D.Ledger({ x: M.pad.x, y: M.pad.y, rows: 4, highlight: hi.pad }) + D.Key({ x: M.key.x, y: M.key.y, highlight: hi.key && lt > L[4] + 1.4 });
      var over = name(M.coord, 'Coordinator', 'zap', hi.coord ? 'mint' : 'plain') + name(M.state, 'Shared state', null, hi.state ? 'mint' : 'plain') + name(M.help, 'Help agent', 'zap') +
        name(M.bill, 'Billing agent', 'zap', hi.bill ? 'mint' : 'plain') + name(M.pad, 'billing_msgs: private', null, hi.pad ? 'mint' : 'plain') + name(M.key, 'config: user_id', null, hi.key ? 'mint' : 'plain');
      over += rail('Every agent reads one state', 'ink', span(lt, L[0], L[2]));
      over += note('Every key: one owner', 'violet', inA(lt, L[1] + 1.4), 0);
      over += rail('Coordinator: the ticket and the answer', 'violet', inA(lt, L[2]));
      over += rail('Each worker: one note', 'mint', inA(lt, L[2] + 2.2), 1);
      over += note('The coordinator never reads it', 'sand', inA(lt, L[3] + 1.6), 1);
      over += note('No agent can change user_id', 'mint', inA(lt, L[4] + 2.4), 2);
      var pk = ride(Ls.cs.pts, lt, L[2] + .2, 1.0, 'write') + ride(Ls.hs.pts, lt, L[2] + 2.0, 1.0, 'msg') + ride(Ls.bs.pts, lt, L[2] + 2.0, 1.0, 'msg') +
        loop(Ls.bp.pts, lt, L[3] + .3, L[4], 1.0, 'msg') + ride(Ls.kb.pts, lt, L[4] + 1.4, 1.1, 'req');
      return { links: joined(Ls), ents: ents, packets: pk, over: over };
    },
    handoff: function (lt, L) {
      var yes = L[2] + 3.2, open = lt >= L[3];
      var w = team({ open: open, land: { find: true, gate: true, pay: true },
        hi: { coord: lt < L[2] || lt >= L[4], bill: lt >= L[2] && lt < L[4], gate: lt >= L[2] + 2.4 && lt < L[3] + 1, pay: lt >= L[3] && lt < L[3] + 1.4 },
        nm: { gate: open ? 'Approve node: yes' : 'Approve node' } });
      var over = w.over;
      over += rail('How does control move?', 'ink', span(lt, L[0], L[1]));
      over += rail('A node returns Command(goto, update)', 'ink', span(lt, L[1], L[4]));
      over += note('goto: the next node', 'violet', inA(lt, L[1] + 1.6), 0);
      over += note('update: what to write', 'violet', inA(lt, L[1] + 3.2), 1);
      over += youSay('Yes.', span(lt, yes, L[3] + 1.2), -252);
      over += rail('This shape: a supervisor', 'mint', inA(lt, L[4]));
      over += note('One extra model call', 'sand', inA(lt, L[4] + 1.6), 2);
      over += note('One place to audit', 'mint', inA(lt, L[4] + 3.0), 3);
      var pk = ride(w.L.cb.pts, lt, L[2] + .1, 1.0, 'msg') + ride(w.L.bf.pts, lt, L[2] + 1.2, .8, 'req') + ride(w.L.bf.pts, lt, L[2] + 2.0, .8, 'back', true) +
        ride(w.L.bg.pts, lt, L[2] + 2.4, .8, 'msg') + ride(w.L.gp.pts, lt, L[3] + .1, .9, 'write') + ride(w.L.cb.pts, lt, L[3] + 1.2, 1.0, 'back', true) +
        loop(w.L.cb.pts, lt, L[4] + .3, 99, 1.2, 'back', true);
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var none = lt >= L[1] + 1.4, again = lt >= L[2] + 1.0;
      var w = team({ help: .3, gauge: 1, dial: .08 + .5 * cl((lt - L[1]) / Math.max(1, L[3] - L[1])), land: { find: true },
        hi: { bill: lt >= L[1] && lt < L[2], coord: lt >= L[2] && lt < L[3], calls: lt >= L[3] },
        nm: { bill: none ? 'Billing: no gas bill' : 'Billing agent', billTone: none ? 'danger' : null, coord: again ? 'Coordinator: try again' : 'Coordinator', coordTone: again ? 'danger' : null,
          calls: lt >= L[3] ? 'Model calls: no stop yet' : 'Model calls' } });
      var over = w.over + youSay('Pay my gas bill.', span(lt, L[0] + .3, L[1] + 1));
      over += rail('Pause and guess: what happens?', 'ink', span(lt, L[0] + (L[1] - L[0]) * .5, L[1]));
      over += note('An error, then a note: no bill', 'danger', inA(lt, L[1] + 1.4), 0);
      over += note('The same ticket, with Try again', 'danger', inA(lt, L[2] + 1.0), 1);
      over += note('Nothing changed: the same error', 'danger', inA(lt, L[2] + 3.4), 2);
      over += rail('Ping-pong', 'danger', inA(lt, L[3]));
      over += rail('Default limit of LangGraph: 10,007 steps', 'danger', inA(lt, L[3] + 1.4), 1);
      var pk = ride(w.L.uc.pts, lt, L[0] + .4, 1.0, 'req') + ride(w.L.cb.pts, lt, L[1] - .2, .9, 'msg') + ride(w.L.bf.pts, lt, L[1] + .5, .7, 'req') + ride(w.L.bf.pts, lt, L[1] + 1.2, .7, 'poison', true) +
        ride(w.L.cb.pts, lt, L[2] + .1, .9, 'back', true) + ride(w.L.cb.pts, lt, L[2] + 1.2, .9, 'msg') + ride(w.L.bf.pts, lt, L[2] + 2.2, .7, 'req') + ride(w.L.bf.pts, lt, L[2] + 2.9, .7, 'poison', true) +
        loop(w.L.cb.pts, lt, L[3] + .2, 99, .9, 'msg') + loop(w.L.bf.pts, lt, L[3] + .7, 99, .7, 'poison', true);
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var stop = lt >= L[1] + 1.2;
      var w = team({ help: .3 * (1 - inA(lt, L[4])), gauge: 1, dial: .58, land: { find: true },
        hi: { bill: lt >= L[1] && lt < L[2], calls: lt >= L[2] + 1.6 && lt < L[3], coord: lt >= L[4] },
        nm: { bill: lt >= L[1] ? 'Billing: 2 of 2 tickets' : 'Billing agent', billTone: lt >= L[1] ? 'danger' : null, coord: stop ? 'Coordinator: stop' : 'Coordinator',
          coordTone: stop ? 'mint' : null, calls: lt >= L[1] + 2.4 ? 'Model calls: up to 16' : 'Model calls' } });
      var over = w.over;
      over += rail('Stack your limits in code', 'mint', inA(lt, L[0]));
      over += rail('A model does not stop itself', 'sand', span(lt, L[0] + 2.2, L[4]), 1);
      over += note('MAX_VISITS = 2', 'ink', inA(lt, L[1] + .3), 0);
      over += note('MAX_HOPS = 4', 'ink', inA(lt, L[2] + .2), 1);
      over += note('MAX_MODEL_CALLS = 16', 'ink', inA(lt, L[2] + 1.6), 2);
      over += note('BILLING_STEPS = 6', 'ink', inA(lt, L[2] + 3.2), 3);
      over += note('RECURSION_LIMIT = 40', 'ink', inA(lt, L[3] + .3), 4);
      over += botSay('Sorry, I could not finish this. Billing found no gas bill.', inA(lt, L[4] + .4));  // lint: example output (the give_up text of the lesson code)
      over += rail('A plain sorry, plus what it found', 'mint', inA(lt, L[4] + 1.6), 1);
      var pk = ride(w.L.cb.pts, lt, L[1] + .1, .9, 'msg') + ride(w.L.uc.pts, lt, L[4] + .2, 1.0, 'back', true);
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var w = team({ open: lt >= L[3], land: { gate: true, pay: true },
        hi: { coord: lt >= L[1] && lt < L[3], bill: lt >= L[3] && lt < L[4], pay: lt >= L[3] + .6 && lt < L[4] } });
      var over = w.over;
      over += rail('One state: every key has one owner', 'mint', inA(lt, L[0] + 2.6));
      over += note('A command routes and writes', 'violet', inA(lt, L[1] + .3), 0);
      over += note('Every result comes back', 'violet', inA(lt, L[1] + 2.8), 1);
      over += note('Stacked limits stop ping-pong', 'mint', inA(lt, L[2] + .3), 2);
      over += note('Only billing can pay', 'mint', inA(lt, L[3] + .3), 3);
      over += rail('Next: a paused run, and a process that stops', 'sand', inA(lt, L[4]), 1);
      var pk = ride(w.L.cb.pts, lt, L[1] + .3, 1.0, 'msg') + ride(w.L.cb.pts, lt, L[1] + 1.5, 1.0, 'back', true) +
        ride(w.L.bg.pts, lt, L[3] + .1, .8, 'msg') + ride(w.L.gp.pts, lt, L[3] + 1.0, .8, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
