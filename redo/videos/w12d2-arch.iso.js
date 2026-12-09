/* House 3D frames for "Workflow first, and where the money rules live" (w12d2-arch).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the agent proposes $9,000 (U) to the executor; the executor pays (V); the prompt (-V, dashed)
     asks the agent.
   - The prompt (prompt): the same floor; the prompt holds the rule; dice beside the agent show that it predicts.
   - Say it louder (louder): three prompt copies; an odd document (U) sends text to the agent, and the payment goes through.
   - The bank branch (branch): a customer (U) meets the greeter; the greeter sends to the information desk (V) and the
     account desk (U); the account desk sends the form (V) to the back office.
   - Three messages (paths): the user (U) sends to the router; policy (V), account (U) with its tools (V), other (-V).
   - Name it (exec): prompt (-V, dashed), agent (U) to the executor, the rules (-U), the gate (V), the approver (-V),
     the payments (U).
   - Is an agent ever right? (guard): one agent with tools (V) and the gate (U); a second agent (U, cut).
   - The moral (moral): the executor floor again, every part named.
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
  var BEAT = { ask: 'The question', prompt: 'The rule in the prompt', louder: 'Say it louder?', branch: 'A bank branch',
    paths: 'Three messages', exec: 'Name it: maker-checker', guard: 'Is an agent ever right?', moral: 'The moral' };

  // ---- the question, the prompt, say it louder: one floor
  var Q = { prompt: G.docs(-56, -98), agent: G.person(-196, -28), exec: G.app(-56, 42), pay: dbAt(84, -28), dice: G.dice(-280, 84), odd: G.docs(-336, -98) };
  function floor(lt, o) {
    var Lk = { pa: D.Connect(Q.prompt, Q.agent, { variant: 'dashed' }), ae: D.Connect(Q.agent, Q.exec, {}), ep: D.Connect(Q.exec, Q.pay, {}),
      oa: D.Connect(Q.odd, Q.agent, { variant: 'dashed' }) };
    var ents = D.Docs({ x: Q.prompt.x, y: Q.prompt.y, count: o.copies || 1, highlight: o.hiPrompt }) + bot(Q.agent, o.hiAgent) +
      D.App({ x: Q.exec.x, y: Q.exec.y, highlight: o.hiExec }) + db(Q.pay, o.hiPay) +
      fade(D.Dice({ x: Q.dice.x, y: Q.dice.y, value: o.die || 4, highlight: true }), o.dice || 0) +
      fade(D.Docs({ x: Q.odd.x, y: Q.odd.y, count: 1, mat: 'orange', highlight: true }), o.odd || 0);
    var over = name(Q.prompt, o.promptName || 'Prompt', null, o.promptTone) + name(Q.agent, 'Agent') + name(Q.exec, o.execName || 'Executor', null, o.execTone) +
      name(Q.pay, 'Payments', null, o.payTone) + fade(name(Q.dice, 'It predicts'), o.dice || 0) + fade(name(Q.odd, 'Text in a bill', null, 'danger'), o.odd || 0);
    return { Lk: Lk, links: joined(Lk, { pa: 1, ae: 1, ep: 1, oa: o.odd || 0 }), ents: ents, over: over };
  }
  // ---- the bank branch
  var Bk = { cust: G.person(-308, -42), greet: G.signpost(-168, 28), info: G.shelf(-28, -42), desk: G.form(-28, 98), back: G.vault(112, 28) };
  // ---- three messages
  var Pt = { user: G.person(-252, -28), route: G.signpost(-112, 42), docs: G.shelf(28, -28), agent: G.person(28, 112), tools: G.tool(168, 42), hand: G.person(-224, 98) };
  // ---- maker-checker (also the moral)
  var E = { prompt: G.docs(-112, -98), agent: G.person(-252, -28), exec: G.app(-112, 42), rules: G.form(-28, 84), gate: G.gate(28, -28), ok: G.person(140, -84), pay: dbAt(168, 42) };
  function checker(lt, o) {
    var at = function (k) { return o.all ? 1 : inA(lt, o.at[k]); };
    var Lk = { pa: D.Connect(E.prompt, E.agent, { variant: 'dashed' }), ae: D.Connect(E.agent, E.exec, {}), re: D.Connect(E.rules, E.exec, {}),
      eg: D.Connect(E.exec, E.gate, {}), og: D.Connect(E.ok, E.gate, {}), gp: D.Connect(E.gate, E.pay, {}) };
    var hi = o.hi || {}, rows = [{ label: 'amount', mark: 'ok' }, { label: 'date', mark: 'ok' }, { label: 'owner', mark: 'ok' }];
    var ents = D.Docs({ x: E.prompt.x, y: E.prompt.y, count: 1, dim: true }) + bot(E.agent, hi.agent) + D.App({ x: E.exec.x, y: E.exec.y, highlight: hi.exec }) +
      fade(D.Form({ x: E.rules.x, y: E.rules.y, title: 'rules', rows: rows, highlight: hi.rules }), at(0)) +
      fade(D.Gate({ x: E.gate.x, y: E.gate.y, state: o.open ? 'open' : 'closed', highlight: hi.gate }) + D.Person({ x: E.ok.x, y: E.ok.y, role: 'customer', face: 'left', highlight: hi.ok }), at(1)) +
      fade(db(E.pay, hi.pay), at(2));
    var over = name(E.prompt, 'Prompt') + name(E.agent, o.maker ? 'Maker: the model' : 'Agent: proposes', null, o.maker ? 'violet' : 'plain') +
      name(E.exec, 'Executor', null, hi.exec ? 'mint' : 'plain') + fade(name(E.rules, 'Money rules, in code', null, 'mint'), at(0)) +
      fade(name(E.gate, 'Approval gate') + name(E.ok, o.maker ? 'Checker: a person' : 'A person says yes', null, o.maker ? 'violet' : 'plain'), at(1)) +
      fade(name(E.pay, 'Payments: once', null, hi.pay ? 'mint' : 'plain'), at(2));
    return { Lk: Lk, links: joined(Lk, { pa: 1, ae: 1, re: at(0), eg: at(1), og: at(1), gp: at(2) }), ents: ents, over: over };
  }
  // ---- is an agent ever right?
  var Gd = { agent: G.person(-140, 0), tools: G.tool(0, -70), gate: G.gate(0, 70), two: G.person(-280, -70), cap: G.gauge(-280, 84) };

  var S = {
    ask: function (lt, L) {
      var g = floor(lt, { hiAgent: lt < L[1], hiExec: lt >= L[1], hiPrompt: lt >= L[1] });
      var over = g.over + fade(Say({ x: -236, y: -150, text: 'Pay $9,000 to the power company', from: 'bot', tail: 'bl', max: 220 }), span(lt, L[0] + .3));
      over += rail('Which line of code says no?', 'ink', inA(lt, L[1]));
      over += rail('Pick a file', 'sand', inA(lt, L[1] + 1.8), 1);
      var pk = ride(g.Lk.ae.pts, lt, L[0] + 1.4, 1.2, 'req');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    prompt: function (lt, L) {
      var g = floor(lt, { hiPrompt: lt < L[2], hiAgent: lt >= L[2], dice: inA(lt, L[2] + 1), die: lt < L[3] ? 3 : 5, promptName: 'Prompt: max $10,000', promptTone: 'sand' });
      var over = g.over;
      over += note('Most days: followed', 'mint', inA(lt, L[1] + .3), 0);
      over += note('A prompt is a request', 'sand', inA(lt, L[2] + .3), 1);
      over += note('The model predicts the next words', 'violet', inA(lt, L[2] + 2), 2);
      over += rail('Most of the time is not a rule', 'danger', inA(lt, L[3] + .4));
      var pk = ride(g.Lk.pa.pts, lt, L[0] + 1, 1.2, 'msg') + ride(g.Lk.ae.pts, lt, L[1] + .4, 1.1, 'req');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    louder: function (lt, L) {
      var brk = lt >= L[2] + 1.2;
      var g = floor(lt, { copies: 3, hiPrompt: lt < L[1], promptName: 'NEVER PAY OVER $10,000', promptTone: 'sand', odd: inA(lt, L[2]), hiAgent: lt >= L[2],
        hiPay: brk, payTone: brk ? 'danger' : 'plain', execName: brk ? 'Executor: no check' : 'Executor', execTone: brk ? 'danger' : 'plain' });
      var over = g.over + rail('Say it louder: three times, in capitals', 'sand', inA(lt, L[0] + .3));
      over += note('Refuses every time?', 'ink', inA(lt, L[1] + .3), 0);
      over += note('Not for sure', 'danger', inA(lt, L[2] + .3), 1);
      over += rail('A louder request is still a request', 'danger', inA(lt, L[3]), 1);
      over += note('The check lives outside the model', 'mint', inA(lt, L[3] + 2.2), 2);
      var pk = ride(g.Lk.oa.pts, lt, L[2] + .4, 1.0, 'poison') + ride(g.Lk.ae.pts, lt, L[2] + 1.4, 1.0, 'req') + ride(g.Lk.ep.pts, lt, L[2] + 2.4, 1.0, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    branch: function (lt, L) {
      var Lk = { cg: D.Connect(Bk.cust, Bk.greet, {}), gi: D.Connect(Bk.greet, Bk.info, {}), gd: D.Connect(Bk.greet, Bk.desk, {}), db: D.Connect(Bk.desk, Bk.back, {}) };
      var a = [inA(lt, L[1]), inA(lt, L[2]), inA(lt, L[3]), inA(lt, L[4])], m = function (k, d) { return lt >= L[k] + (d || 1.4); };
      var ents = D.Person({ x: Bk.cust.x, y: Bk.cust.y, role: 'customer', face: 'right' }) +
        fade(D.Signpost({ x: Bk.greet.x, y: Bk.greet.y, highlight: lt >= L[1] && lt < L[2], arms: [{ dir: 'V', label: 'info' }, { dir: 'U', label: 'account' }] }), a[0]) +
        fade(D.Shelf({ x: Bk.info.x, y: Bk.info.y, highlight: lt >= L[2] && lt < L[3] }), a[1]) +
        fade(D.Form({ x: Bk.desk.x, y: Bk.desk.y, title: 'payment', rows: [{ label: 'payee' }, { label: 'amount' }, { label: 'date' }], highlight: lt >= L[3] && lt < L[4] }), a[2]) +
        fade(D.Vault({ x: Bk.back.x, y: Bk.back.y, highlight: lt >= L[4] && lt < L[5] }), a[3]);
      var over = name(Bk.cust, 'Customer') + fade(name(Bk.greet, m(1) ? 'Greeter = the router' : 'A greeter', null, m(1) ? 'violet' : 'plain'), a[0]) +
        fade(name(Bk.info, m(2) ? 'Info desk = the policy path' : 'Information desk', null, m(2) ? 'violet' : 'plain'), a[1]) +
        fade(name(Bk.desk, m(3) ? 'Account desk = the agent' : 'Account desk', null, m(3) ? 'violet' : 'plain'), a[2]) +
        fade(name(Bk.back, m(4, 2.6) ? 'Back office = the executor' : 'Back office', null, m(4, 2.6) ? 'violet' : 'plain'), a[3]);
      over += rail('A bank branch', 'ink', inA(lt, L[0] + .3));
      over += note('Your signature = the approval', 'violet', inA(lt, L[4] + 4), 0);
      over += note('The break: a clerk understands', 'sand', inA(lt, L[5] + .3), 1);
      over += note('The model only predicts text', 'danger', inA(lt, L[5] + 1.8), 2);
      var pk = ride(Lk.cg.pts, lt, L[1] + .4, 1, 'req') + ride(Lk.gi.pts, lt, L[2] + .3, 1, 'req') + ride(Lk.gd.pts, lt, L[3] + .3, 1, 'req') + ride(Lk.db.pts, lt, L[4] + .5, 1, 'write');
      return { links: joined(Lk, { cg: a[0], gi: a[1], gd: a[2], db: a[3] }), ents: ents, packets: pk, over: over };
    },
    paths: function (lt, L) {
      var Lk = { ur: D.Connect(Pt.user, Pt.route, {}), rd: D.Connect(Pt.route, Pt.docs, {}), ra: D.Connect(Pt.route, Pt.agent, {}),
        at: D.Connect(Pt.agent, Pt.tools, { heads: 'both' }), rh: D.Connect(Pt.route, Pt.hand, {}) };
      var a = [inA(lt, L[1]), inA(lt, L[2]), inA(lt, L[3])];
      var ents = D.Person({ x: Pt.user.x, y: Pt.user.y, role: 'customer', face: 'right' }) +
        D.Signpost({ x: Pt.route.x, y: Pt.route.y, arms: [{ dir: 'V', label: 'policy', on: lt >= L[1] && lt < L[2] }, { dir: 'U', label: 'account', on: lt >= L[2] && lt < L[3] }, { dir: '-V', label: 'other', on: lt >= L[3] }] }) +
        fade(D.Shelf({ x: Pt.docs.x, y: Pt.docs.y, highlight: lt >= L[1] && lt < L[2] }), a[0]) +
        fade(bot(Pt.agent, lt >= L[2] && lt < L[3]) + D.Tool({ x: Pt.tools.x, y: Pt.tools.y }), a[1]) +
        fade(D.Person({ x: Pt.hand.x, y: Pt.hand.y, role: 'person', face: 'right', highlight: lt >= L[3] }), a[2]);
      var over = name(Pt.user, 'User') + name(Pt.route, 'Router: one cheap call') +
        fade(name(Pt.docs, 'Policy: a workflow', null, 'mint'), a[0]) + fade(name(Pt.agent, 'Account: a small agent', null, 'violet') + name(Pt.tools, 'Read tools'), a[1]) +
        fade(name(Pt.hand, 'Other: a handoff', null, 'sand'), a[2]);
      over += fade(Say({ x: -300, y: -140, text: 'When is the late fee charged?', from: 'person', tail: 'bl', max: 220 }), span(lt, L[1], L[2]));
      over += fade(Say({ x: -300, y: -140, text: 'Did PAY-0042 clear?', from: 'person', tail: 'bl', max: 220 }), span(lt, L[2], L[3]));
      over += fade(Say({ x: -300, y: -140, text: 'Tell me a joke', from: 'person', tail: 'bl', max: 220 }), span(lt, L[3]));
      over += note('Retrieve, answer, check', 'mint', inA(lt, L[1] + 1.4), 0);
      over += note('Steps depend on the tools', 'violet', inA(lt, L[2] + 1.4), 1);
      over += note('No model call at all', 'sand', inA(lt, L[3] + 1.2), 2);
      over += rail('Map the decision tree? Use a workflow', 'ink', inA(lt, L[0] + .3));
      var pk = ride(Lk.ur.pts, lt, L[1] + .1, .9, 'req') + ride(Lk.rd.pts, lt, L[1] + 1.0, .9, 'req') + ride(Lk.ur.pts, lt, L[2] + .1, .9, 'req') +
        ride(Lk.ra.pts, lt, L[2] + 1.0, .9, 'req') + ride(Lk.at.pts, lt, L[2] + 2.0, .9, 'req') + ride(Lk.ur.pts, lt, L[3] + .1, .9, 'req') + ride(Lk.rh.pts, lt, L[3] + 1.0, .9, 'msg');
      return { links: joined(Lk, { ur: 1, rd: a[0], ra: a[1], at: a[1], rh: a[2] }), ents: ents, packets: pk, over: over };
    },
    exec: function (lt, L) {
      var g = checker(lt, { at: [L[1], L[2], L[2] + 2], open: lt >= L[2] + 1.6, maker: lt >= L[3],
        hi: { agent: lt < L[1], exec: lt >= L[1] && lt < L[2], rules: lt >= L[1] && lt < L[2], ok: lt >= L[2] && lt < L[3], pay: lt >= L[2] + 2 && lt < L[3] } });
      var over = g.over + rail('The agent only proposes', 'ink', inA(lt, L[0] + .3));
      over += note('Amount, date, owner: in code', 'mint', inA(lt, L[1] + 1.2), 0);
      over += note('Then a person says yes', 'mint', inA(lt, L[2] + .3), 1);
      over += note('Then pay exactly once', 'violet', inA(lt, L[2] + 2), 2);
      over += rail('Maker-checker', 'violet', inA(lt, L[3]), 1);
      var pk = ride(g.Lk.ae.pts, lt, L[0] + 1, 1.1, 'req') + ride(g.Lk.re.pts, lt, L[1] + .4, 1, 'back') + ride(g.Lk.eg.pts, lt, L[2] + .1, .9, 'req') +
        ride(g.Lk.og.pts, lt, L[2] + .8, .9, 'msg') + ride(g.Lk.gp.pts, lt, L[2] + 2.1, 1, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var Lk = { at: D.Connect(Gd.agent, Gd.tools, { heads: 'both' }), ag: D.Connect(Gd.agent, Gd.gate, {}), ta: D.Connect(Gd.two, Gd.agent, { variant: lt >= L[2] + 1 ? 'cut' : 'dashed' }) };
      var c = inA(lt, L[1]), t = inA(lt, L[2]);
      var ents = bot(Gd.agent, lt < L[1]) + D.Tool({ x: Gd.tools.x, y: Gd.tools.y, highlight: lt < L[1] }) +
        fade(D.Gate({ x: Gd.gate.x, y: Gd.gate.y, state: 'closed', highlight: lt >= L[1] && lt < L[2] }) + D.Gauge({ x: Gd.cap.x, y: Gd.cap.y, value: .6, highlight: lt >= L[1] && lt < L[2] }), c) +
        fade(bot(Gd.two, false, lt >= L[2] + 1), t);
      var over = name(Gd.agent, 'One small agent') + name(Gd.tools, 'Tools: results vary') + fade(name(Gd.gate, 'Approval: one more tool', null, 'mint') + name(Gd.cap, 'Step cap: 6', null, 'mint'), c) +
        fade(name(Gd.two, 'A second agent?', null, 'danger'), t);
      over += rail('An agent: where the steps depend on the tools', 'ink', inA(lt, L[0] + .3));
      over += note('A handoff to test', 'danger', inA(lt, L[2] + 1.4), 0);
      over += note('A new way to fail', 'danger', inA(lt, L[2] + 2.2), 1);
      over += note('No new ability', 'sand', inA(lt, L[2] + 3.4), 2);
      var pk = ride(Lk.at.pts, lt, L[0] + 1.6, 1, 'req') + ride(Lk.at.pts, lt, L[0] + 2.7, 1, 'back', true) + ride(Lk.ag.pts, lt, L[1] + 1.6, 1, 'req');
      return { links: joined(Lk, { at: 1, ag: c, ta: t }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var g = checker(lt, { all: true, open: true, hi: { exec: lt < L[2], rules: lt < L[2] } });
      var over = g.over;
      over += note('A prompt asks', 'sand', inA(lt, L[1] + .2), 0);
      over += note('Code decides', 'mint', inA(lt, L[1] + 1), 1);
      over += note('Router, workflow, one agent', 'violet', inA(lt, L[2] + .3), 2);
      over += note('Every money rule in code', 'violet', inA(lt, L[2] + 2.6), 3);
      over += rail('Next: build the core, one layer at a time', 'ink', inA(lt, L[3]), 1);
      var pk = ride(g.Lk.re.pts, lt, L[0] + 1.2, 1, 'back') + ride(g.Lk.gp.pts, lt, L[2] + 1, 1, 'write');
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
