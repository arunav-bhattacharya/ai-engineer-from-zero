/* House 3D frames for "Score a team of agents, and find who failed" (w09d10-measure).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The team (ask, places, guess, blame): you ask the coordinator; the help agent sits faded on its V; the billing agent
     on its U, with the find-bills tool on V, the approve node on U, the payment tool past the node and the payments
     table past the tool. A gauge beside the coordinator counts the model calls. In guess and blame a form of code
     checks takes the place of you, and its link to the coordinator is the blame.
   - The judge alone (one): the coordinator answers, a judge reads only the answer and fills the scorecard; the payments
     table sits on the far side of the judge, with a cut link: the judge never reads it.
   - The analogy (review): the flight recorder and the checklist feed a reviewer, who points at a crew member; the
     radio calls go to a balance.
   - The scoring (checks): the trace and the payments table feed the code checks; the notes feed the judge; both feed
     the scorecard.
   - The gate (moral): a belt of pull requests through the routing gate, a belt of nightly runs through the full suite,
     both into the main branch, with the bar on a gauge.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   A short object (a tool or the gate) gets no ring while an arrow lands on it, so the arrowhead shows. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', one: 'One judge, one answer', review: 'A flight review', places: 'Six places to check',
    checks: 'Code for paths, a judge for words', guess: 'Make a guess', blame: 'The first bad event', moral: 'The moral' };
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // ---- the team: o.hi, o.land (no ring), o.open (the gate), o.checks (form rows in place of you), o.dial (gauge value),
  //      o.nm (names, with tones), o.act (solid links; the rest dashed)
  var T = { you: G.person(-308, -42), coord: G.person(-196, 14), help: G.person(-84, -42), bill: G.person(-56, 84), find: G.tool(56, 28),
    gate: G.gate(56, 140), pay: G.tool(168, 84), db: dbAt(280, 28), calls: G.gauge(-308, 70), checks: G.form(-308, -42) };
  function team(o) {
    var hi = o.hi || {}, land = o.land || {}, nm = o.nm || {}, act = o.act, ring = function (k) { return hi[k] && !land[k]; };
    var v = function (k) { return !act || act[k] ? 'solid' : 'dashed'; };
    var tone = function (k) { return nm[k + 'Tone'] || (hi[k] ? 'mint' : 'plain'); };
    var L = {
      uc: o.checks ? D.Connect(T.checks, T.coord, { variant: v('uc') }) : D.Connect(T.you, T.coord, { heads: 'both', variant: v('uc') }),
      ch: D.Connect(T.coord, T.help, { heads: 'both', variant: 'dashed' }), cb: D.Connect(T.coord, T.bill, { heads: 'both', variant: v('cb') }),
      bf: D.Connect(T.bill, T.find, { heads: 'both', variant: v('bf') }), bg: D.Connect(T.bill, T.gate, { variant: v('bg') }),
      gp: D.Connect(T.gate, T.pay, { variant: v('gp') }), pd: D.Connect(T.pay, T.db, { variant: v('pd') }),
      gc: D.Connect(T.calls, T.coord, { heads: 'none', variant: 'dashed' }) };
    var ents = (o.checks ? D.Form({ x: T.checks.x, y: T.checks.y, title: 'checks', rows: o.checks, highlight: hi.checks }) :
        D.Person({ x: T.you.x, y: T.you.y, role: 'customer', face: 'right', highlight: hi.you })) +
      fade(bot(T.help, false), .35) + bot(T.coord, hi.coord) + D.Tool({ x: T.find.x, y: T.find.y, highlight: ring('find') }) +
      D.Gauge({ x: T.calls.x, y: T.calls.y, value: o.dial || .3, highlight: hi.calls }) +
      bot(T.bill, hi.bill) + D.Gate({ x: T.gate.x, y: T.gate.y, state: o.open ? 'open' : 'closed', highlight: ring('gate') }) +
      D.Tool({ x: T.pay.x, y: T.pay.y, mat: 'blue', highlight: ring('pay') }) + db(T.db, hi.db);
    var over = (o.checks ? name(T.checks, nm.checks || 'Code checks', null, tone('checks')) : name(T.you, 'You', 'user')) +
      name(T.coord, nm.coord || 'Coordinator', 'zap', tone('coord')) + fade(name(T.help, 'Help agent', 'zap'), .35) +
      name(T.bill, nm.bill || 'Billing agent', 'zap', tone('bill')) + name(T.find, nm.find || 'Find-bills tool', 'server', tone('find')) +
      name(T.gate, nm.gate || 'Approve node', null, tone('gate')) + name(T.pay, nm.pay || 'Payment tool', 'server', tone('pay')) +
      name(T.db, nm.db || 'Payments table', null, tone('db')) + name(T.calls, nm.calls || 'Model calls', null, nm.callsTone || 'sand');
    return { L: L, links: joined(L, { ch: .35 }), ents: ents, over: over };
  }
  var youSay = function (text, a) { return fade(Say({ x: -200, y: -128, text: text, from: 'person', tail: 'bl', max: 300 }), a); };
  var botSay = function (text, a, x, y, tail) { return fade(Say({ x: x == null ? -110 : x, y: y == null ? -104 : y, text: text, from: 'bot', tail: tail || 'bl', max: 250 }), a); };

  // ---- the judge alone
  var J1 = { coord: G.person(-252, -28), judge: G.scales(-112, 42), card: G.form(28, -28), db: dbAt(28, 112) };
  // ---- the analogy
  var R = { rec: G.ledger(-308, -56), list: G.form(-280, 70), rev: G.person(-168, 14), crew: G.person(-28, 84), mic: G.mic(0, -56), judge: G.scales(112, 0) };
  // ---- the scoring
  var Q = { trace: G.ledger(-196, -56), db: dbAt(-196, 56), checks: G.form(-84, 0), card: G.form(28, 56), judge: G.scales(140, 0), notes: G.docs(280, 70) };
  // ---- the gate in two layers
  var W = { prs: G.conveyor(-196, -84, 6, 'U'), g1: G.gate(-84, -28), main: G.app(28, 28), g2: G.gate(-84, 84), night: G.conveyor(-196, 140, 6, 'V'), bar: G.gauge(140, -28) };

  var S = {
    ask: function (lt, L) {
      var paid = lt >= L[0] + 4.6;
      var w = team({ open: true, land: { find: true, gate: true, pay: true }, hi: { coord: lt < L[1], db: lt >= L[2] && lt < L[3] },
        nm: { db: paid ? 'Paid: BILL-1001' : 'Payments table', dbTone: lt >= L[2] ? 'danger' : null } });
      var over = w.over + youSay('Did PAY-0043 go through? If not, pay that bill again in full.', span(lt, L[0] + .2, L[1]));
      over += botSay('PAY-0043 failed, so I paid its bill again. Done.', span(lt, L[1], L[3]), -110, -128);
      over += note('The answer says: done', 'sand', inA(lt, L[1] + .3), 0);
      over += note('The table: the wrong bill', 'danger', inA(lt, L[2] + .3), 1);
      over += rail('How do you score a team of agents?', 'ink', inA(lt, L[3]));
      over += rail('Which agent do you fix?', 'ink', inA(lt, L[3] + 2.4), 1);
      var pk = ride(w.L.uc.pts, lt, L[0] + .4, 1.0, 'req') + ride(w.L.cb.pts, lt, L[0] + 1.4, .9, 'msg') + ride(w.L.bf.pts, lt, L[0] + 2.3, .7, 'req') +
        ride(w.L.bg.pts, lt, L[0] + 3.0, .7, 'msg') + ride(w.L.gp.pts, lt, L[0] + 3.7, .7, 'write') + ride(w.L.pd.pts, lt, L[0] + 4.3, .7, 'write') +
        ride(w.L.uc.pts, lt, L[1] + .1, 1.0, 'back', true) + ride(w.L.pd.pts, lt, L[2] + .3, 1.0, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    one: function (lt, L) {
      var L1 = { cj: D.Connect(J1.coord, J1.judge, {}), jc: D.Connect(J1.judge, J1.card, {}), jd: D.Connect(J1.judge, J1.db, { variant: lt >= L[2] ? 'cut' : 'off' }) };
      var pass = lt >= L[1] + 1.4;
      var ents = bot(J1.coord, lt < L[1]) + D.Scales({ x: J1.judge.x, y: J1.judge.y, tilt: pass ? -1 : 0, highlight: lt >= L[1] && lt < L[2] }) +
        D.Form({ x: J1.card.x, y: J1.card.y, title: 'score', rows: [{ label: 'answer', mark: pass ? 'ok' : null }, {}, { short: true }], highlight: pass && lt < L[2] }) +
        db(J1.db, lt >= L[2] && lt < L[3]);
      var over = name(J1.coord, 'The team', 'zap') + name(J1.judge, 'Judge: reads the answer', null, lt >= L[1] ? 'mint' : 'plain') +
        name(J1.card, pass ? 'Score: pass' : 'Score', null, pass ? 'mint' : 'plain') + name(J1.db, lt >= L[2] ? 'Paid: BILL-1001' : 'Payments table', null, lt >= L[2] ? 'danger' : 'plain');
      over += botSay('PAY-0043 failed, so I paid its bill again. Done.', inA(lt, L[0] + .4), -196, -128);
      over += rail('So far: one bot, one grade on the answer', 'sand', span(lt, L[0], L[2]));
      over += note('The judge sees the words', 'violet', inA(lt, L[1] + .3), 0);
      over += note('Not the ticket', 'danger', inA(lt, L[2] + .3), 1);
      over += note('Not the tools', 'danger', inA(lt, L[2] + 1.0), 2);
      over += note('Not the table', 'danger', inA(lt, L[2] + 1.7), 3);
      over += rail('A pass for a wrong payment', 'danger', span(lt, L[2] + 2.6, L[3]), 1);
      over += rail('We want every step, in order, and a check on each', 'mint', inA(lt, L[3]));
      var pk = ride(L1.cj.pts, lt, L[1] + .1, 1.0, 'msg') + ride(L1.jc.pts, lt, L[1] + 1.1, .9, 'back');
      return { links: joined(L1), ents: ents, packets: pk, over: over };
    },
    review: function (lt, L) {
      var L2 = { rr: D.Connect(R.rec, R.rev, {}), lr: D.Connect(R.list, R.rev, {}), rc: D.Connect(R.rev, R.crew, { variant: lt >= L[4] ? 'solid' : 'dashed' }),
        mj: D.Connect(R.mic, R.judge, {}) };
      var al = { rr: inA(lt, L[2]), lr: inA(lt, L[2] + 2.6), rc: inA(lt, L[4]), mj: inA(lt, L[3]) };
      var ents = fade(D.Ledger({ x: R.rec.x, y: R.rec.y, rows: 9, highlight: lt >= L[2] && lt < L[3] }), .3 + .7 * inA(lt, L[2])) +
        fade(D.Form({ x: R.list.x, y: R.list.y, title: 'checklist', rows: [{ label: 'flaps', mark: 'ok' }, { label: 'fuel', mark: 'ok' }, { label: 'brief', mark: lt >= L[2] + 3.4 ? 'bad' : null }],
          highlight: lt >= L[2] + 2.6 && lt < L[3] }), .3 + .7 * inA(lt, L[2] + 2.6)) +
        D.Person({ x: R.rev.x, y: R.rev.y, role: 'teacher', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Mic({ x: R.mic.x, y: R.mic.y, highlight: false }), .3 + .7 * inA(lt, L[3])) +
        fade(D.Scales({ x: R.judge.x, y: R.judge.y, tilt: lt >= L[3] + 1.6 ? 1 : 0, highlight: lt >= L[3] && lt < L[4] }), .3 + .7 * inA(lt, L[3])) +
        D.Person({ x: R.crew.x, y: R.crew.y, role: 'person', face: 'left', highlight: lt >= L[4] });
      var over = name(R.rev, 'Reviewer', 'user') + fade(name(R.rec, 'Flight recorder = trace', null, 'violet'), inA(lt, L[2])) +
        fade(name(R.list, 'Checklist = code checks', null, 'violet'), inA(lt, L[2] + 2.6)) + fade(name(R.mic, 'Radio calls'), inA(lt, L[3])) +
        fade(name(R.judge, 'Clear words? = judge', null, 'violet'), inA(lt, L[3])) +
        name(R.crew, lt >= L[4] ? 'First wrong call = blame' : 'Crew member', 'user', lt >= L[4] ? 'violet' : 'plain');
      over += rail('A review after a flight with a problem', 'sand', span(lt, L[0], L[4]));
      over += note('Landed safely? = end state', 'mint', inA(lt, L[1] + .3), 0);
      over += note('Read in order', 'violet', inA(lt, L[2] + .3), 1);
      over += note('Skipped steps', 'violet', inA(lt, L[2] + 3.4), 2);
      over += note('Only the words', 'violet', inA(lt, L[3] + 1.6), 3);
      over += rail('A function called blame', 'mint', inA(lt, L[4] + 2.4));
      var pk = ride(L2.rr.pts, lt, L[2] + .6, 1.1, 'msg') + ride(L2.lr.pts, lt, L[2] + 3.0, 1.0, 'msg') + ride(L2.mj.pts, lt, L[3] + .4, 1.0, 'req') +
        ride(L2.rc.pts, lt, L[4] + .4, 1.1, 'poison');
      return { links: joined(L2, al), ents: ents, packets: pk, over: over };
    },
    places: function (lt, L) {
      var w = team({ open: true, dial: .45, land: { find: true, gate: true, pay: true },
        act: lt < L[1] ? null : lt < L[2] ? { uc: 1, cb: 1 } : lt < L[3] ? { cb: 1, bf: 1, bg: 1, gp: 1 } : lt < L[4] ? { uc: 1, pd: 1 } : { pd: 1 },
        hi: { coord: lt >= L[1] && lt < L[2], bill: lt >= L[2] && lt < L[3], calls: lt >= L[3] + 2.4 && lt < L[4], db: lt >= L[4] },
        nm: { db: lt >= L[4] ? 'End state: the anchor' : 'Payments table', calls: lt >= L[3] + 2.4 ? 'Cost: calls, $, s' : 'Model calls' } });
      var over = w.over;
      over += rail('Check each place where a team can fail', 'sand', span(lt, L[0], L[4]));
      over += note('Routing: the right workers?', 'violet', inA(lt, L[1] + .3), 0);
      over += note('Handoff: every ID in the ticket?', 'violet', inA(lt, L[1] + 2.4), 1);
      over += note('Each agent: did its part?', 'violet', inA(lt, L[2] + .3), 2);
      over += note('Trajectory: tools in order?', 'violet', inA(lt, L[2] + 2.8), 3);
      over += note('Whole run: pass on 3 of 3', 'violet', inA(lt, L[3] + .3), 4);
      over += rail('The end state comes first', 'mint', inA(lt, L[4]));
      var pk = ride(w.L.uc.pts, lt, L[1] + .2, 1.0, 'req') + ride(w.L.cb.pts, lt, L[1] + 2.4, 1.0, 'msg') +
        ride(w.L.bf.pts, lt, L[2] + .4, .8, 'req') + ride(w.L.bf.pts, lt, L[2] + 1.3, .8, 'back', true) + ride(w.L.bg.pts, lt, L[2] + 2.8, .8, 'msg') +
        ride(w.L.gp.pts, lt, L[2] + 3.7, .8, 'write') + ride(w.L.pd.pts, lt, L[4] + .3, 1.0, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var L3 = { tc: D.Connect(Q.trace, Q.checks, {}), dc: D.Connect(Q.db, Q.checks, {}), cc: D.Connect(Q.checks, Q.card, {}),
        jc: D.Connect(Q.judge, Q.card, {}), nj: D.Connect(Q.notes, Q.judge, {}) };
      var al = { tc: inA(lt, L[1]), dc: inA(lt, L[1]), cc: inA(lt, L[1] + 2.4), jc: inA(lt, L[2]), nj: inA(lt, L[2]) };
      var code = lt >= L[1] + 2.4, words = lt >= L[2] + 2.4;
      var ents = D.Form({ x: Q.card.x, y: Q.card.y, title: 'score', rows: [{ label: 'paths', mark: code ? 'ok' : null }, { label: 'end', mark: code ? 'ok' : null }, { label: 'words', mark: words ? 'ok' : null }],
          highlight: lt >= L[3] }) +
        fade(D.Ledger({ x: Q.trace.x, y: Q.trace.y, rows: 7, highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, L[1])) +
        fade(db(Q.db, lt >= L[1] && lt < L[2]), .3 + .7 * inA(lt, L[1])) +
        D.Form({ x: Q.checks.x, y: Q.checks.y, title: 'case', rows: [{ label: 'route', mark: lt >= L[0] + 2.6 ? 'ok' : null }, { label: 'tools', mark: lt >= L[0] + 4.0 ? 'ok' : null }, { label: 'pays', mark: lt >= L[0] + 5.4 ? 'ok' : null }],
          highlight: lt < L[2] }) +
        fade(D.Scales({ x: Q.judge.x, y: Q.judge.y, tilt: words ? -1 : 0, highlight: lt >= L[2] && lt < L[3] }), .3 + .7 * inA(lt, L[2])) +
        fade(D.Docs({ x: Q.notes.x, y: Q.notes.y, count: 2 }), .3 + .7 * inA(lt, L[2]));
      var over = name(Q.checks, lt >= L[1] ? 'Code checks: paths' : 'A test case', null, lt < L[2] ? 'mint' : 'plain') + name(Q.card, 'Scorecard', null, lt >= L[3] ? 'mint' : 'plain') +
        fade(name(Q.trace, 'Trace') + name(Q.db, 'Payments table'), inA(lt, L[1])) +
        fade(name(Q.judge, 'Judge: words only', null, lt >= L[2] && lt < L[3] ? 'mint' : 'plain') + name(Q.notes, 'Notes of the workers'), inA(lt, L[2]));
      over += rail('What a good run must show', 'sand', span(lt, L[0], L[1]));
      over += note('route: billing', 'ink', inA(lt, L[0] + 2.6), 0);
      over += note('must_call: status, then payment', 'ink', inA(lt, L[0] + 4.0), 1);
      over += note('new_payments: BILL-1002', 'ink', inA(lt, L[0] + 5.4), 2);
      over += rail('Code: the same way every time', 'violet', span(lt, L[1] + 2.4, L[3]));
      over += botSay('PAY-0043 failed, so I paid its bill again.', span(lt, L[2] + .3, L[3]), 60, -112, 'br');
      over += rail('Check paths and end states in code', 'mint', inA(lt, L[3] + .8));
      over += rail('Let a judge score only the wording', 'mint', inA(lt, L[3] + 2.6), 1);
      var pk = ride(L3.tc.pts, lt, L[1] + .3, 1.0, 'msg') + ride(L3.dc.pts, lt, L[1] + .9, 1.0, 'back') + ride(L3.cc.pts, lt, L[1] + 2.4, .9, 'back') +
        ride(L3.nj.pts, lt, L[2] + .6, 1.0, 'msg') + ride(L3.jc.pts, lt, L[2] + 1.8, .9, 'back');
      return { links: joined(L3, al), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var w = team({ open: true, land: { find: true, gate: true, pay: true },
        checks: [{ label: 'ticket', mark: 'bad' }, { label: 'tools', mark: 'bad' }, { label: 'end', mark: 'bad' }],
        act: lt < L[2] ? { pd: 1 } : lt < L[3] ? { cb: 1 } : { cb: 1, bf: 1, bg: 1, gp: 1, pd: 1 },
        hi: { checks: lt < L[1], bill: lt >= L[1] && lt < L[2], coord: lt >= L[2] && lt < L[3], db: lt >= L[3] },
        nm: { checks: 'Checks: 3 fail', checksTone: 'danger', bill: lt >= L[1] && lt < L[3] ? 'Billing: guilty?' : 'Billing agent', billTone: lt >= L[1] && lt < L[2] ? 'danger' : null,
          coord: lt >= L[2] ? 'Coordinator: wrote it first' : 'Coordinator', coordTone: lt >= L[2] ? 'danger' : null, db: 'Paid: BILL-1001', dbTone: 'danger' } });
      var over = w.over;
      over += rail('Pause and guess: which agent do you fix?', 'ink', span(lt, L[0] + 2.2, L[2]));
      over += note('1. ticket: no PAY-0043', 'danger', inA(lt, L[2] + 1.8), 0);
      over += note('2. billing lists every bill', 'sand', inA(lt, L[3] + .3), 1);
      over += note('3. billing pays the next one due', 'sand', inA(lt, L[3] + 1.6), 2);
      over += rail('Read the trace in order', 'violet', inA(lt, L[2]), 1);
      var pk = ride(w.L.cb.pts, lt, L[2] + .6, 1.1, 'poison') + ride(w.L.bf.pts, lt, L[3] + .2, .8, 'req') + ride(w.L.bf.pts, lt, L[3] + 1.0, .8, 'back', true) +
        ride(w.L.bg.pts, lt, L[3] + 1.9, .7, 'msg') + ride(w.L.gp.pts, lt, L[3] + 2.6, .7, 'write') + ride(w.L.pd.pts, lt, L[3] + 3.3, .7, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    blame: function (lt, L) {
      var w = team({ open: true, dial: lt >= L[2] ? .16 : .3, land: { find: true, gate: true, pay: true },
        checks: [{ label: 'ticket', mark: 'bad' }, { label: 'tools', mark: 'bad' }, { label: 'end', mark: 'bad' }],
        act: lt < L[2] ? { uc: 1 } : {},
        hi: { coord: lt < L[2], checks: lt >= L[1] && lt < L[2], calls: lt >= L[2] && lt < L[3], gate: lt >= L[3] },
        nm: { checks: lt >= L[1] ? 'First fail: the ticket' : 'Checks: 3 fail', checksTone: 'danger', coord: 'Coordinator: fix here', coordTone: 'violet',
          calls: lt >= L[2] ? 'Prompts: at most +15.6%' : 'Model calls', callsTone: 'sand', gate: lt >= L[3] ? 'Plus a check in code' : 'Approve node', gateTone: lt >= L[3] ? 'mint' : null,
          db: 'Paid: BILL-1001', dbTone: 'danger' } });
      var over = w.over;
      over += rail('Fix the first bad event', 'mint', inA(lt, L[0]));
      over += note('blame -> coordinator', 'ink', inA(lt, L[1] + 1.2), 0);
      over += note('Billing did its job', 'mint', inA(lt, L[1] + 2.4), 1);
      over += note('MAST: over 1,600 traces', 'sand', inA(lt, L[2] + .3), 2);
      over += note('A prompt is a request', 'sand', inA(lt, L[3] + 2.0), 3);
      over += note('A check in code is a rule', 'mint', inA(lt, L[3] + 3.2), 4);
      var pk = ride(w.L.uc.pts, lt, L[1] + .3, 1.2, 'poison') + ride(w.L.bg.pts, lt, L[3] + .4, .8, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var gate = lt >= L[3];
      var L4 = { p1: D.Connect(W.prs, W.g1, {}), g1m: D.Connect(W.g1, W.main, {}), n2: D.Connect(W.night, W.g2, {}), g2m: D.Connect(W.g2, W.main, {}),
        mb: D.Connect(W.main, W.bar, { heads: 'none', variant: 'dashed' }) };
      var ents = fade(D.Conveyor({ x: W.prs.x, y: W.prs.y, cells: 6, axis: 'U', items: ['blue', 'green'], highlight: gate && lt < L[3] + 3.4 }), .3 + .7 * inA(lt, L[3])) +
        fade(D.Conveyor({ x: W.night.x, y: W.night.y, cells: 6, axis: 'V', items: ['purple'], highlight: lt >= L[3] + 3.4 && lt < L[4] }), .3 + .7 * inA(lt, L[3])) +
        D.Gate({ x: W.g1.x, y: W.g1.y, state: 'open', highlight: lt < L[3] }) + D.Gauge({ x: W.bar.x, y: W.bar.y, value: .8 }) +
        D.App({ x: W.main.x, y: W.main.y, highlight: lt >= L[4] }) + D.Gate({ x: W.g2.x, y: W.g2.y, state: 'open', highlight: lt >= L[1] && lt < L[3] });
      var over = fade(name(W.prs, 'Each pull request') + name(W.night, 'Every night'), inA(lt, L[3])) +
        name(W.g1, 'Routing gate', null, lt < L[3] ? 'mint' : 'plain') + name(W.g2, 'Full suite: 3 tries', null, lt >= L[1] && lt < L[3] ? 'mint' : 'plain') +
        name(W.main, 'Main branch', null, lt >= L[4] ? 'mint' : 'plain') + name(W.bar, 'Bar: 80%', null, 'sand');
      over += note('Score: each place, end state first', 'mint', inA(lt, L[0] + 2.6), 0);
      over += note('Code: paths and the table', 'violet', inA(lt, L[1] + .3), 1);
      over += note('Judge: only the words', 'violet', inA(lt, L[1] + 1.8), 2);
      over += note('Fix: the first check that fails', 'mint', inA(lt, L[2] + 1.4), 3);
      over += rail('Next: an agent that runs as a separate service', 'sand', inA(lt, L[4]));
      var pk = ride(L4.p1.pts, lt, L[3] + 1.0, 1.0, 'req') + ride(L4.g1m.pts, lt, L[3] + 2.1, .9, 'back') +
        ride(L4.n2.pts, lt, L[3] + 3.6, 1.0, 'req') + ride(L4.g2m.pts, lt, L[3] + 4.7, .9, 'back');
      return { links: joined(L4, { p1: .3 + .7 * inA(lt, L[3]), n2: .3 + .7 * inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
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
