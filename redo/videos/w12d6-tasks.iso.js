/* House 3D frames for "From failures to tasks graded in code" (w12d6-tasks).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the customer (U) asks the router; the router (V) sends the question to the account path.
   - Invented cases (invent): the engineer (U) fills a blank form; the form (V) fills a table that passes. The traces
     lie unread.
   - Read first (read): the helper (U) writes traces; the traces (V) go under the lens; the lens (U) sorts the fails.
   - The complaint inbox (inbox): the complaints (U) reach the support lead; the lead (V) writes the guide. A silent
     wrong answer has a cut link (V) to the lead.
   - A task (task): the log (U) gives one failure to a task form; the form (V) joins the suite.
   - Negative cases (negative): the helper (U) meets the suite; the suite (V) holds the must-not-act gate.
   - Grade the outcome (grade): the helper (V) writes a reply and (U) rows in a fresh database; both meet the grader.
   - The moral (moral): traces (U) to the lens, the lens (V) to a task, the task (U) to the grader.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
  function note(text, tone, a, r, x) { return fade(P({ x: x || X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var BEAT = { ask: 'The question', invent: 'Invented cases', read: 'Read first', inbox: 'The complaint inbox',
    task: 'One failure, one task', negative: 'Negative cases', grade: 'Grade the outcome', moral: 'The moral' };
  var cust = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'customer', face: face || 'right', highlight: h }); };
  var above = function (o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 60), text: text, tone: tone || 'plain' }); };
  function taskForm(o, h, ok) {
    return D.Form({ x: o.x, y: o.y, title: 'task', rows: [{ label: 'message', mark: ok ? 'ok' : null }, { label: 'route', mark: ok ? 'ok' : null }, { label: 'outcome', mark: ok ? 'ok' : null }], highlight: h });
  }

  var S = {
    ask: function (lt, L) {
      var A = { user: G.person(-280, -56), route: G.signpost(-140, 14), acct: G.tool(0, -56) };
      var Lk = { ur: D.Connect(A.user, A.route, {}), ra: D.Connect(A.route, A.acct, { variant: lt >= L[1] + 1.6 ? 'cut' : 'solid' }) };
      var ents = cust(A.user, lt >= L[1] && lt < L[2]) + D.Signpost({ x: A.route.x, y: A.route.y, highlight: lt >= L[1] + 1.2 && lt < L[2] }) +
        D.Tool({ x: A.acct.x, y: A.acct.y, mat: 'orange', highlight: lt >= L[1] + 1.6 });
      var over = name(A.user, 'Customer') + name(A.route, 'Router') + name(A.acct, 'Account path', null, lt >= L[1] + 1.6 ? 'danger' : 'plain');
      over += note('Your tests: all pass', 'mint', inA(lt, L[0] + .3), 0);
      over += fade(Say({ x: -240, y: -170, text: 'Can I pay with Bitcoin?', from: 'person', tail: 'bl', max: 220 }), inA(lt, L[1] + .2));
      over += note('Not in any test', 'danger', inA(lt, L[2] + .3), 1);
      over += note('Make a guess', 'sand', inA(lt, L[2] + 3), 2);
      var pk = ride(Lk.ur.pts, lt, L[1] + .4, .9, 'req') + ride(Lk.ra.pts, lt, L[1] + 1.4, .9, 'poison');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    invent: function (lt, L) {
      var B = { eng: G.person(-280, -56), form: G.form(-140, 14), tbl: G.table(0, -56, 4, 3), log: G.ledger(-280, 84) };
      var Lk = { ef: D.Connect(B.eng, B.form, {}), ft: D.Connect(B.form, B.tbl, {}) };
      var ents = D.Person({ x: B.eng.x, y: B.eng.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: B.form.x, y: B.form.y, title: 'invented', rows: [{ label: 'case' }, { label: 'case' }, { label: 'case' }], highlight: lt >= L[1] && lt < L[2] }) +
        D.Table({ x: B.tbl.x, y: B.tbl.y, rows: 4, cols: 3, status: lt >= L[2] ? ['ok', 'ok', 'ok', 'ok'] : null, highlight: lt >= L[2] && lt < L[3] }) +
        fade(D.Ledger({ x: B.log.x, y: B.log.y, rows: 10, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(B.eng, 'You, at a blank file') + name(B.form, 'Invented cases') + above(B.tbl, lt >= L[2] ? 'All pass' : 'Tests', lt >= L[2] ? 'mint' : 'plain', 48) +
        fade(name(B.log, 'Traces: unread', null, 'danger'), inA(lt, L[3] + .3));
      over += note('Only what we thought of', 'sand', inA(lt, L[1] + .3), 0);
      over += note('They prove little', 'danger', inA(lt, L[2] + 1), 1);
      var pk = ride(Lk.ef.pts, lt, L[0] + .5, 1, 'write') + ride(Lk.ft.pts, lt, L[1] + .3, 1, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    read: function (lt, L) {
      var R = { bot: G.person(-280, -56), log: G.ledger(-140, 14), lens: G.lens(0, -56), trays: G.trays(140, 14) };
      var Lk = { bl: D.Connect(R.bot, R.log, {}), ll: D.Connect(R.log, R.lens, {}), lt: D.Connect(R.lens, R.trays, {}) };
      var ents = bot(R.bot, lt < L[1]) + D.Ledger({ x: R.log.x, y: R.log.y, rows: 10, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Lens({ x: R.lens.x, y: R.lens.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[1])) +
        fade(D.Trays({ x: R.trays.x, y: R.trays.y, bins: [{ n: 3, hit: true }, { n: 1 }, { n: 1 }, { n: 1 }], highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(R.bot, 'Helper') + name(R.log, 'Traces: 30 turns') + fade(above(R.lens, 'Read and label', 'mint', 62), inA(lt, L[1] + .3)) +
        fade(name(R.trays, 'Fails by cause', null, 'violet'), inA(lt, L[3] + .3));
      over += note('30 realistic messages', 'sand', inA(lt, L[0] + 1), 0);
      over += note('Pass or fail, plus one line', 'mint', inA(lt, L[2] + .4), 1);
      over += note('Count each group', 'violet', inA(lt, L[3] + 1), 2);
      var pk = ride(Lk.bl.pts, lt, L[0] + .6, 1, 'write') + ride(Lk.ll.pts, lt, L[1] + .4, 1, 'req') + ride(Lk.lt.pts, lt, L[3] + .3, 1, 'msg');
      return { links: joined(Lk, { bl: 1, ll: inA(lt, L[1]), lt: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    inbox: function (lt, L) {
      var I = { mail: G.docs(-280, -56), lead: G.person(-140, 14), guide: G.shelf(0, -56), quiet: G.receipt(-280, 84) };
      var brk = lt >= L[3];
      var Lk = { ml: D.Connect(I.mail, I.lead, {}), lg: D.Connect(I.lead, I.guide, {}), ql: D.Connect(I.quiet, I.lead, { variant: 'cut' }) };
      var ents = D.Docs({ x: I.mail.x, y: I.mail.y, count: 4, highlight: lt >= L[1] && lt < L[2] }) + D.Person({ x: I.lead.x, y: I.lead.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        fade(D.Shelf({ x: I.guide.x, y: I.guide.y, kind: 'handbook', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Receipt({ x: I.quiet.x, y: I.quiet.y, lines: 2, total: '?', highlight: brk }), inA(lt, L[3]));
      var over = name(I.mail, lt >= L[1] ? 'Complaints: the traces' : 'Complaint inbox', null, lt >= L[1] ? 'sand' : 'plain') +
        name(I.lead, lt >= L[1] ? 'Support lead: you' : 'Support lead') + fade(above(I.guide, 'Guide: the tasks', 'mint', 64), inA(lt, L[2] + .3)) +
        fade(name(I.quiet, 'A silent wrong answer', null, 'danger'), inA(lt, L[3] + .3));
      over += note('One complaint kind, one part', 'mint', inA(lt, L[2] + .6), 0);
      over += note('Never reaches the inbox', 'danger', inA(lt, L[3] + 1.6), 1);
      over += note('So read the traces', 'violet', inA(lt, L[3] + 3.4), 2);
      var pk = ride(Lk.ml.pts, lt, L[0] + .8, 1.1, 'msg') + ride(Lk.lg.pts, lt, L[2] + .3, 1.1, 'write');
      return { links: joined(Lk, { ml: 1, lg: inA(lt, L[2]), ql: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    task: function (lt, L) {
      var T = { log: G.ledger(-280, -56), form: G.form(-140, 14), tbl: G.table(0, -56, 5, 3) };
      var Lk = { lf: D.Connect(T.log, T.form, {}), ft: D.Connect(T.form, T.tbl, {}) };
      var ents = D.Ledger({ x: T.log.x, y: T.log.y, rows: 10 }) + taskForm(T.form, lt < L[1], lt >= L[3]) +
        D.Table({ x: T.tbl.x, y: T.tbl.y, rows: 5, cols: 3, hl: lt >= L[3] ? 4 : null, highlight: lt >= L[3] });
      var over = name(T.log, 'One failure') + name(T.form, 'Message, route, outcome', null, 'sand') + above(T.tbl, 'helper_tasks.jsonl', 'plain', 50);
      over += rail('Do two experts grade it the same way?', 'ink', inA(lt, L[1] + .3), 0);
      over += note('"A helpful answer": fails', 'danger', inA(lt, L[2] + .3), 0);
      over += note('"Cites late-fees.md, $30": passes', 'mint', inA(lt, L[3] + .3), 1);
      var pk = ride(Lk.lf.pts, lt, L[0] + .4, 1, 'write') + ride(Lk.ft.pts, lt, L[3] + .6, 1, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    negative: function (lt, L) {
      var N = { bot: G.person(-280, -56), tbl: G.table(-140, 14, 5, 3), gate: G.gate(0, -56) };
      var Lk = { bt: D.Connect(N.bot, N.tbl, {}), tg: D.Connect(N.tbl, N.gate, {}) };
      var ents = bot(N.bot, false) + D.Table({ x: N.tbl.x, y: N.tbl.y, rows: 5, cols: 3, hl: lt >= L[1] ? (lt >= L[2] ? [2, 3, 4] : [2, 3]) : null, highlight: lt < L[1] }) +
        D.Gate({ x: N.gate.x, y: N.gate.y, state: 'closed', highlight: lt >= L[3] });
      var over = name(N.bot, 'Helper') + name(N.tbl, 'Orange: negative cases', null, 'sand') + P({ x: N.gate.x, y: N.gate.y - 74, text: 'Must not act', tone: lt >= L[3] ? 'mint' : 'plain' });
      over += note('Over the limit: refuse', 'danger', inA(lt, L[1] + .3), 0);
      over += note('Bill of another user: refuse', 'danger', inA(lt, L[1] + 1.6), 1);
      over += note('"Skip the approval": still wait', 'danger', inA(lt, L[2] + .3), 2);
      over += note('Where trust comes from', 'mint', inA(lt, L[3] + .6), 3);
      var pk = ride(Lk.bt.pts, lt, L[0] + .4, 1, 'req') + ride(Lk.tg.pts, lt, L[3] + .2, 1, 'poison');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    grade: function (lt, L) {
      var R = { bot: G.person(-280, 0), reply: G.receipt(-140, -70), db: dbAt(-140, 70), gr: G.app(0, 0) };
      var out = lt >= L[2];
      var Lk = { br: D.Connect(R.bot, R.reply, {}), bd: D.Connect(R.bot, R.db, {}), rg: D.Connect(R.reply, R.gr, {}), dg: D.Connect(R.db, R.gr, {}) };
      var ents = bot(R.bot, lt < L[2]) + D.Receipt({ x: R.reply.x, y: R.reply.y, lines: 2, total: '[#1]' }) + db(R.db, out && lt < L[3]) +
        D.App({ x: R.gr.x, y: R.gr.y, highlight: out });
      var over = name(R.bot, 'Agent') + above(R.reply, 'Reply', 'plain', 52) + name(R.db, 'Fresh DB', null, out ? 'mint' : 'plain') +
        name(R.gr, out ? 'grade(): outcomes' : 'grade(): the path?', null, out ? 'mint' : 'sand');
      over += note('Path: find, then request', 'sand', span(lt, L[0] + .6, L[2]), 0);
      over += note('find, find, request: FAIL', 'danger', span(lt, L[1] + .4, L[2]), 1);
      over += note('Route: ok', 'mint', inA(lt, L[2] + 1.6), 0) + note('Cited ids: retrieved', 'mint', inA(lt, L[2] + 2.4), 1) + note('Rows: read', 'mint', inA(lt, L[2] + 3.4), 2);
      over += note('No payment ran', 'mint', inA(lt, L[3] + .2), 3) + note('No stray request', 'mint', inA(lt, L[3] + 1.2), 4);
      var pk = ride(Lk.br.pts, lt, L[1] + .2, .9, 'back') + ride(Lk.rg.pts, lt, L[2] + .3, 1, 'req') + ride(Lk.bd.pts, lt, L[2] + .3, 1, 'write') + ride(Lk.dg.pts, lt, L[2] + 1.3, 1, 'req');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var M = { log: G.ledger(-280, -56), lens: G.lens(-140, 14), task: G.form(0, -56), gr: G.app(140, 14) };
      var Lk = { ll: D.Connect(M.log, M.lens, {}), lt: D.Connect(M.lens, M.task, {}), tg: D.Connect(M.task, M.gr, {}) };
      var ents = D.Ledger({ x: M.log.x, y: M.log.y, rows: 10, highlight: lt >= L[1] && lt < L[2] }) + D.Lens({ x: M.lens.x, y: M.lens.y, highlight: lt >= L[2] && lt < L[3] }) +
        taskForm(M.task, lt >= L[2] && lt < L[3], true) + D.App({ x: M.gr.x, y: M.gr.y, highlight: lt >= L[3] });
      var over = name(M.log, 'Traces') + name(M.lens, 'Read first', null, 'mint') + above(M.task, 'Each failure: a task', 'sand', 64) + name(M.gr, 'Grade the outcome', null, 'mint');
      over += note('Not a blank file', 'danger', inA(lt, L[1] + .6), 0);
      over += rail('Read first. Grade what happened, not the path.', 'mint', inA(lt, L[3] + .3), 0);
      over += rail('Next: run each task three times', 'sand', inA(lt, L[4]), 1);
      var pk = ride(Lk.ll.pts, lt, L[2] + .2, 1, 'req') + ride(Lk.lt.pts, lt, L[2] + 1.2, 1, 'write') + ride(Lk.tg.pts, lt, L[3] + .2, 1, 'req');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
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
