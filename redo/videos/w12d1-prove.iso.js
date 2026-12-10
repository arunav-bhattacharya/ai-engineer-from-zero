/* House 3D frames for "What the capstone has to prove, and why small" (w12d1-prove).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the hiring manager (-U) reads the README; a stopwatch on the V of the README runs down.
   - The thin wrapper (wrapper): a user asks a chat app (U); the app makes one model call (V); a PDF feeds the app (-V).
   - What they look for (readme): the README in the middle of a diamond: eval numbers (V), latency (U), a failure
     story (-V); the reviewer reads it (-U); a cost stack beside the stopwatch.
   - Build more? (big): a big plan on one V line, and bars for the share of turns that work after 1 to 12 steps.
   - The analogy (release): read-only screens (a laptop) ship first; the money button (a gate and a card) comes later.
   - Name it (limits): the helper reaches the docs (V), the read tools (U) and the gate (-V); the gate pays (U).
   - Is bigger ever right? (guard): the helper, an open payment gate (U), a closed refund gate (V), a safety test
     set (U of the gate) and the scope form with its out-of-scope rows.
   - The moral (moral): the README diamond again, every part named.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', wrapper: 'A thin wrapper', readme: 'What they look for', big: 'Build more?',
    release: 'The first release', limits: 'Name it: the scope', guard: 'Is bigger ever right?', moral: 'The moral' };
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

  // ---- the question
  var A = { boss: G.person(-224, -14), readme: G.docs(-84, 56), watch: G.stopwatch(56, -14) };
  // ---- the thin wrapper
  var W = { user: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), pdf: G.docs(-252, 126) };
  // ---- the README diamond (also the moral)
  var R = { boss: G.person(-224, -56), readme: G.docs(-84, 14), evals: G.table(56, -56, 4, 3), watch: G.stopwatch(56, 84),
    log: G.ledger(-224, 84), coins: G.coins(168, 28, 2) };
  // ---- build more?
  var Bg = { a1: G.person(-308, -56), a2: G.person(-252, -84), srv: srvAt(-196, -112), mic: G.mic(-140, -140), odds: G.odds(56, 42, 5, 3, 'U') };
  // ---- the analogy
  var Rl = { dev: G.device(-196, -14), gate: G.gate(-28, 70), card: G.card(84, 14) };
  // ---- name it: the scope
  var Lm = { user: G.person(-252, -70), helper: G.app(-112, 0), docs: G.shelf(28, -70), tools: G.tool(28, 70), gate: G.gate(-252, 70), pay: dbAt(-140, 126) };
  // ---- is bigger ever right?
  var Gd = { helper: G.app(-84, -28), pay: G.gate(56, 42), refund: G.gate(56, -98), tests: G.table(168, 98, 4, 2), scope: G.form(-252, 42) };

  function diamond(lt, o) {        // the README and what feeds it; o.at = arrival times [evals, watch+coins, log], o.hi = lit parts
    var at = function (k) { return o.all ? 1 : inA(lt, o.at[k]); };
    var Lk = { rb: D.Connect(R.readme, R.boss, {}), er: D.Connect(R.evals, R.readme, {}), wr: D.Connect(R.watch, R.readme, {}), lr: D.Connect(R.log, R.readme, {}) };
    var hi = o.hi || {};
    var ents = D.Person({ x: R.boss.x, y: R.boss.y, role: 'person', face: 'right', highlight: hi.boss }) + D.Docs({ x: R.readme.x, y: R.readme.y, count: 3, highlight: hi.readme }) +
      fade(D.Table({ x: R.evals.x, y: R.evals.y, rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'], highlight: hi.evals }), at(0)) +
      fade(D.Stopwatch({ x: R.watch.x, y: R.watch.y, value: .3, highlight: hi.watch }) + D.Coins({ x: R.coins.x, y: R.coins.y, stacks: [1, 2], highlight: hi.watch }), at(1)) +
      fade(D.Ledger({ x: R.log.x, y: R.log.y, rows: 3, highlight: hi.log }), at(2));
    var over = name(R.boss, 'Hiring manager', 'user') + name(R.readme, 'README', null, hi.readme ? 'mint' : 'plain') +
      fade(name(R.evals, 'Eval numbers', null, hi.evals ? 'mint' : 'plain'), at(0)) +
      fade(name(R.watch, 'p95 latency', null, hi.watch ? 'mint' : 'plain') + name(R.coins, 'Cost per request', null, hi.watch ? 'mint' : 'plain'), at(1)) +
      fade(name(R.log, 'A failure, fixed', null, hi.log ? 'mint' : 'plain'), at(2));
    return { Lk: Lk, links: joined(Lk, { rb: 1, er: at(0), wr: at(1), lr: at(2) }), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var Lk = { rb: D.Connect(A.readme, A.boss, {}), rw: D.Connect(A.readme, A.watch, { heads: 'none', variant: 'dashed' }) };
      var v = cl(.1 + .85 * lt / Math.max(1, (SC.ask.end - SC.ask.start)));
      var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'person', face: 'right', highlight: lt < L[1] }) + D.Docs({ x: A.readme.x, y: A.readme.y, count: 3, highlight: lt >= L[1] }) +
        D.Stopwatch({ x: A.watch.x, y: A.watch.y, value: v, highlight: true });
      var over = name(A.boss, 'Hiring manager', 'user') + name(A.readme, 'Your capstone README', null, lt >= L[1] ? 'mint' : 'plain') + name(A.watch, 'Five minutes');
      over += fade(Say({ x: -262, y: -150, text: 'What did you measure?', from: 'person', tail: 'bl', max: 180 }), span(lt, L[1] + .3));
      over += rail('Five minutes, one README', 'ink', inA(lt, L[0] + .4));
      over += rail('Make a guess', 'sand', inA(lt, L[2]), 1);
      var pk = ride(Lk.rb.pts, lt, L[0] + 1.2, 1.2, 'msg') + ride(Lk.rb.pts, lt, L[1] + 1.4, 1.2, 'msg');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    wrapper: function (lt, L) {
      var Lk = { ua: D.Connect(W.user, W.app, { heads: 'both' }), am: D.Connect(W.app, W.llm, { heads: 'both' }), pa: D.Connect(W.pdf, W.app, {}) };
      var ents = D.Person({ x: W.user.x, y: W.user.y, role: 'customer', face: 'right' }) + D.App({ x: W.app.x, y: W.app.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: W.llm.x, y: W.llm.y, mat: 'orange', highlight: lt >= L[1] && lt < L[2] }) + D.Docs({ x: W.pdf.x, y: W.pdf.y, count: 2 });
      var over = name(W.user, 'User', 'user') + name(W.app, 'Chat app', null, lt >= L[1] ? 'danger' : 'plain') + name(W.llm, 'One model call') + name(W.pdf, 'A PDF');
      over += rail('The usual first project', 'sand', inA(lt, L[0] + .3));
      over += rail('A thin wrapper: one call, nothing around it', 'danger', inA(lt, L[1] + 1.2), 1);
      ['No eval numbers', 'No cost', 'No latency', 'No failure story'].forEach(function (t, i) { over += note(t, 'danger', inA(lt, L[2] + 1.2 + i * .7), i); });
      over += note('Good system or lucky demo?', 'ink', inA(lt, L[3]), 4);
      var pk = ride(Lk.ua.pts, lt, L[0] + 1, 1, 'req') + ride(Lk.am.pts, lt, L[0] + 2.1, .9, 'req') + ride(Lk.am.pts, lt, L[0] + 3.1, .9, 'back', true) +
        ride(Lk.ua.pts, lt, L[1] + .3, 1, 'back', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    readme: function (lt, L) {
      var cur = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : 3;
      var g = diamond(lt, { at: [L[1], L[2], L[3]], hi: { boss: cur === 0, evals: cur === 1, watch: cur === 2, log: cur === 3, readme: cur === 3 } });
      var over = g.over + rail('Opinion from people who hire', 'sand', inA(lt, L[0] + .4));
      over += note('Metric, baseline, result', 'mint', inA(lt, L[1] + .8), 0);
      over += note('Written down: cost and p95', 'mint', inA(lt, L[2] + .8), 1);
      over += note('One failure, found and fixed', 'mint', inA(lt, L[3] + .4), 2);
      over += rail('The README carries all of it', 'ink', inA(lt, L[3] + 2.4), 1);
      var pk = ride(g.Lk.er.pts, lt, L[1] + .4, 1.1, 'back') + ride(g.Lk.wr.pts, lt, L[2] + .4, 1.1, 'back') + ride(g.Lk.lr.pts, lt, L[3] + .3, 1.1, 'write') +
        ride(g.Lk.rb.pts, lt, L[3] + 2.4, 1.2, 'msg');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    big: function (lt, L) {
      var shown = lt < L[2] ? 0 : lt < L[3] ? 2 : 5;
      var RATES = [['95%', .95], ['86%', .86], ['77%', .77], ['66%', .66], ['54%', .54]].map(function (r, i) {
        return { label: ' ' + [1, 3, 5, 8, 12][i], p: i < shown ? r[1] : .08, t: i < shown ? r[0] : '?' }; });
      var plan = inA(lt, L[0] + .4);
      var ents = fade(bot(Bg.a1, false) + bot(Bg.a2, false) + D.Server({ x: Bg.srv.x, y: Bg.srv.y, units: 2 }) + D.Mic({ x: Bg.mic.x, y: Bg.mic.y }), plan) +
        fade(D.Odds({ x: Bg.odds.x, y: Bg.odds.y, axis: 'U', gap: 3, max: 90, pct: true, bars: RATES, mat: lt >= L[3] ? 'orange' : 'blue', highlight: lt >= L[1] && lt < L[4] }), inA(lt, L[1]));
      var over = rail('Build more: 5 agents, a cluster, voice', 'sand', plan) +
        fade(P({ x: Bg.odds.x - 30, y: Bg.odds.y + 76, text: 'Turns that work, by steps', tone: 'plain' }), inA(lt, L[1]));
      over += note('Each step: 95%', 'sand', inA(lt, L[1] + .6), 0);
      over += note('3 steps: about 86%', 'sand', inA(lt, L[2] + .2), 1);
      over += note('12 steps: about 54%', 'danger', inA(lt, L[3] + .2), 2);
      over += note('An example, a rough model', 'ink', inA(lt, L[4]), 3);
      over += rail('Every step: one more place to fail', 'danger', inA(lt, L[4] + 2.6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    release: function (lt, L) {
      var Lk = { dg: D.Connect(Rl.dev, Rl.gate, { variant: lt >= L[2] ? 'solid' : 'dashed' }), gc: D.Connect(Rl.gate, Rl.card, {}) };
      var a1 = inA(lt, L[1]), a2 = inA(lt, L[2]);
      var ents = fade(D.Device({ x: Rl.dev.x, y: Rl.dev.y, highlight: lt >= L[1] && lt < L[2] }), a1) +
        fade(D.Gate({ x: Rl.gate.x, y: Rl.gate.y, state: lt >= L[2] + 2.5 ? 'open' : 'closed' }) + D.Card({ x: Rl.card.x, y: Rl.card.y, last4: '4242', highlight: lt >= L[2] && lt < L[3] }), a2);
      var over = fade(name(Rl.dev, 'Read-only screens: ship first', null, 'plain'), a1) +
        fade(P({ x: Rl.dev.x, y: G.under(Rl.dev) + 30, text: '= policy answers, bill lookups', tone: 'violet' }), inA(lt, L[1] + 2.4)) +
        fade(name(Rl.gate, 'A flag and an approval', null, 'plain'), a2) + fade(name(Rl.card, 'The money button: later'), a2) +
        fade(P({ x: Rl.card.x, y: G.under(Rl.card) + 30, text: '= the one payment', tone: 'violet' }), inA(lt, L[2] + 3.2));
      over += rail('Release one of a payments feature', 'ink', inA(lt, L[0] + .3));
      over += note('Refunds: not in release one', 'danger', inA(lt, L[3] + .3), 0);
      over += note('Disputes: not in release one', 'danger', inA(lt, L[3] + .9), 1);
      over += note('The break: a reviewer reads the README', 'sand', inA(lt, L[4] + 1.6), 3);
      var pk = ride(Lk.gc.pts, lt, L[2] + 3.4, 1.0, 'write');
      return { links: joined(Lk, { dg: a2, gc: a2 }), ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var Lk = { uh: D.Connect(Lm.user, Lm.helper, { heads: 'both' }), hd: D.Connect(Lm.helper, Lm.docs, { heads: 'both' }), ht: D.Connect(Lm.helper, Lm.tools, { heads: 'both' }),
        hg: D.Connect(Lm.helper, Lm.gate, {}), gp: D.Connect(Lm.gate, Lm.pay, {}) };
      var j = inA(lt, L[1]), w = inA(lt, L[2]), src = lt >= L[3];
      var ents = D.Person({ x: Lm.user.x, y: Lm.user.y, role: 'customer', face: 'right' }) + D.App({ x: Lm.helper.x, y: Lm.helper.y, highlight: lt < L[1] }) +
        fade(D.Shelf({ x: Lm.docs.x, y: Lm.docs.y, highlight: lt >= L[1] && lt < L[2] }) + D.Tool({ x: Lm.tools.x, y: Lm.tools.y }), j) +
        fade(D.Gate({ x: Lm.gate.x, y: Lm.gate.y, state: lt >= L[2] + 2 ? 'open' : 'closed' }) + db(Lm.pay, lt >= L[2] && lt < L[3]), w);
      var over = name(Lm.user, 'User', 'user') + name(Lm.helper, 'Bill-pay helper', null, lt < L[1] ? 'mint' : 'plain') +
        fade(name(Lm.docs, src ? 'From the RAG bot' : 'Answer from the docs', null, src ? 'mint' : 'plain') + name(Lm.tools, src ? 'From the 3-tool agent' : 'Look up bills', null, src ? 'mint' : 'plain'), j) +
        fade(name(Lm.gate, src ? 'From approvals' : 'Prepare one payment', null, src ? 'mint' : 'plain') + name(Lm.pay, 'Payments table'), w);
      over += rail('The scope: a written size', 'ink', inA(lt, L[0] + .3));
      over += note('At most 3 jobs', 'violet', inA(lt, L[1] + .3), 0);
      over += note('Exactly 1 write action', 'violet', inA(lt, L[2] + .3), 1);
      over += note('After the user says yes', 'mint', inA(lt, L[2] + 2), 2);
      over += note('Imported in place', 'mint', inA(lt, L[3] + .6), 3);
      var pk = ride(Lk.hd.pts, lt, L[1] + 1, .9, 'req') + ride(Lk.ht.pts, lt, L[1] + 2.4, .9, 'req') + ride(Lk.hg.pts, lt, L[2] + .6, 1, 'req') + ride(Lk.gp.pts, lt, L[2] + 2.3, 1, 'write');
      return { links: joined(Lk, { uh: 1, hd: j, ht: j, hg: w, gp: w }), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var Lk = { hp: D.Connect(Gd.helper, Gd.pay, {}), hr: D.Connect(Gd.helper, Gd.refund, { variant: 'dashed' }) };
      var r = inA(lt, L[2]), t = inA(lt, L[3]);
      var rows = [{ label: '4th job: out', mark: 'bad' }, { label: 'refunds: out', mark: 'bad' }, { label: 'voice: out', mark: 'bad' }];
      var ents = D.App({ x: Gd.helper.x, y: Gd.helper.y }) + D.Gate({ x: Gd.pay.x, y: Gd.pay.y, state: 'open' }) +
        fade(D.Form({ x: Gd.scope.x, y: Gd.scope.y, title: 'out of scope', rows: rows, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Gate({ x: Gd.refund.x, y: Gd.refund.y, state: 'closed', highlight: lt >= L[2] && lt < L[3] }), r) +
        fade(D.Table({ x: Gd.tests.x, y: Gd.tests.y, rows: 4, cols: 2, status: ['ok', 'ok', 'ok', 'ok'], highlight: lt >= L[3] }), t);
      var over = name(Gd.helper, 'Bill-pay helper') + name(Gd.pay, 'The payment') + fade(name(Gd.scope, 'Out of scope, with reasons', null, 'sand'), inA(lt, L[1])) +
        fade(name(Gd.refund, 'A refund: a 2nd write', null, 'danger'), r) + fade(name(Gd.tests, 'Safety cases: all pass', null, 'mint'), t);
      over += rail('Bigger? Yes, later', 'ink', inA(lt, L[0] + .3));
      over += note('A 4th job waits for numbers', 'sand', inA(lt, L[1] + .3), 0);
      over += note('Its own limits and approval', 'sand', inA(lt, L[2] + 1.2), 1);
      over += note('Its own eval cases', 'sand', inA(lt, L[2] + 2.4), 2);
      return { links: joined(Lk, { hp: 1, hr: r }), ents: ents, packets: ride(Lk.hp.pts, lt, L[3] + .4, 1, 'write'), over: over };
    },
    moral: function (lt, L) {
      var g = diamond(lt, { all: true, hi: { readme: lt < L[1], evals: lt < L[1], watch: lt < L[1], log: lt < L[1] } });
      var over = g.over;
      over += note('Numbers, cost, latency', 'mint', inA(lt, L[0] + 1.6), 0);
      over += note('A failure that you fixed', 'mint', inA(lt, L[0] + 3), 1);
      over += note('A small scope buys the time', 'violet', inA(lt, L[1] + .3), 2);
      over += note('3 jobs, 1 write, the rest: out', 'violet', inA(lt, L[2] + .3), 3);
      over += rail('Next: one canvas, metrics that can fail', 'ink', inA(lt, L[3]), 1);
      var pk = ride(g.Lk.er.pts, lt, L[0] + .5, 1, 'back') + ride(g.Lk.wr.pts, lt, L[0] + 1, 1, 'back') + ride(g.Lk.lr.pts, lt, L[0] + 1.5, 1, 'write') + ride(g.Lk.rb.pts, lt, L[0] + 2.6, 1.2, 'msg');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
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
