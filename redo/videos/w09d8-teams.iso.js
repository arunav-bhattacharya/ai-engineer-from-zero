/* House 3D frames for "Teams of agents: CrewAI and AutoGen's successor" (w09d8-teams).
   draw(t) renders the frame at time t from window.TL alone. It mixes diagram kinds, one per scene:
   - Iso helper (ask, cap, rules, moral): a read-only tool, the clerk, the planner, a code checker, you and the payment
     tool in a zigzag (U, U, V, V, U). In cap a gauge beside the clerk is its step cap. In rules the helper fades into
     four receipts along V, one for each build.
   - Iso glue (glue): the clerk, your glue code and the planner, along V and U.
   - Iso analogy (meeting): four pairs on the grid, the meeting on top and the framework parts below.
   - Iso crew (crew): task 1, the clerk, task 2, the planner and the proposal in a zigzag; the read tool on V.
   - Iso chat (chat): the shared chat in the middle, one agent on each side, the selection rule and the stop rule.
   - Flowchart (pick): three questions, four answers. Three branches, more than iso can show clearly.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', glue: 'Glue by hand', meeting: 'A meeting, two ways', crew: 'A CrewAI crew', chat: 'A group chat',
    cap: 'Make a guess', rules: 'Two rules', pick: 'Team or one agent', moral: 'The moral' };
  var FLAT = { pick: 1 };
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
  var X = 290, ROW = [-130, -100, -70];                                                  // notes on the right
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // the helper (ask, cap, rules, moral): o.hi, o.open (the gate), o.cap (alpha of the gauge), o.dial, o.none, o.block,
  // o.off (the read link is cut). A short object gets no ring while an arrow lands on it (o.land), so the arrowhead shows.
  var W = { rt: G.tool(-308, -70), clerk: G.person(-196, -14), plan: G.person(-84, 42), gate: G.gate(28, -14), you: G.person(140, -70),
    pay: G.tool(252, -14), cap: G.gauge(-308, 42) };
  function helper(o) {
    var hi = o.hi || {}, land = o.land || {}, ring = function (k) { return hi[k] && !land[k]; };
    var L = { rc: D.Connect(W.rt, W.clerk, { heads: 'both', variant: o.off ? 'off' : 'solid' }), cp: D.Connect(W.clerk, W.plan, {}),
      pg: D.Connect(W.plan, W.gate, {}), gy: D.Connect(W.gate, W.you, { variant: o.block ? 'off' : 'solid' }), yp: D.Connect(W.you, W.pay, {}) };
    if (o.cap) L.gc = D.Connect(W.cap, W.clerk, { heads: 'none', variant: 'dashed' });
    var ents = D.Tool({ x: W.rt.x, y: W.rt.y, highlight: ring('rt') }) + D.Person({ x: W.you.x, y: W.you.y, role: 'customer', face: 'left', highlight: hi.you }) +
      bot(W.clerk, hi.clerk) + D.Gate({ x: W.gate.x, y: W.gate.y, state: o.open ? 'open' : 'closed', highlight: ring('gate') }) +
      D.Tool({ x: W.pay.x, y: W.pay.y, highlight: ring('pay') }) +
      (o.cap ? fade(D.Gauge({ x: W.cap.x, y: W.cap.y, value: o.dial == null ? .5 : o.dial, highlight: hi.cap }), o.cap) : '') + bot(W.plan, hi.plan);
    var over = name(W.rt, 'Read-only tool', 'server') + name(W.clerk, 'Clerk agent', 'zap', hi.clerk ? 'mint' : 'plain') +
      name(W.plan, o.none ? 'Planner: bill NONE' : 'Planner agent', 'zap', o.none ? 'danger' : hi.plan ? 'mint' : 'plain') +
      name(W.gate, o.block ? 'Checker: blocked' : 'Code checker', null, o.block ? 'danger' : hi.gate ? 'mint' : 'plain') +
      name(W.you, 'You', 'user', hi.you ? 'mint' : 'plain') + name(W.pay, 'Payment tool', 'server', hi.pay ? 'mint' : 'plain') +
      (o.cap ? fade(name(W.cap, o.full ? 'Step cap: 4 of 4' : 'Step cap: 4', null, o.full ? 'danger' : 'sand'), o.cap) : '');
    return { L: L, links: joined(L, { gc: o.cap }), ents: ents, over: over };
  }
  // a bubble for you: up and to the left, its tail down to your head
  var youSay = function (text, x, a) { return fade(Say({ x: x, y: -135, text: text, from: 'person', tail: 'br', max: 250 }), a); };

  // four builds (rules): o.a (alpha of the whole), o.n (receipts shown), o.hot (index of the hot one)
  var B = [G.receipt(-280, 84), G.receipt(-168, 28), G.receipt(-56, -28), G.receipt(56, -84)];
  var BN = ['Your own loop', 'LangGraph', 'CrewAI crew', 'Group chat'];
  function four(lt, t0, hot) {
    var ents = '', over = '';
    for (var i = 0; i < 4; i++) {
      var a = inA(lt, t0 + i * .6); if (a <= 0) continue;
      var h = hot === i;
      ents += fade(D.Receipt({ x: B[i].x, y: B[i].y, lines: i === 2 ? 6 : 3, total: '3 calls', highlight: h }), a);
      over += fade(name(B[i], BN[i] + ': 3 calls', null, h ? 'danger' : 'plain'), a);
    }
    return { ents: ents, over: over };
  }

  // the glue (glue): the clerk, your glue code, the planner
  var U = { clerk: G.person(-196, -14), app: G.app(-84, -70), plan: G.person(28, -14) };
  function glue(o) {
    var hi = o.hi || {};
    var L = { ca: D.Connect(U.clerk, U.app, {}), ap: D.Connect(U.app, U.plan, {}) };
    var ents = fade(D.App({ x: U.app.x, y: U.app.y, highlight: hi.app }), o.app == null ? 1 : o.app) + bot(U.clerk, hi.clerk) + bot(U.plan, hi.plan);
    var over = name(U.clerk, 'Clerk agent', 'zap') + name(U.plan, 'Planner agent', 'zap') + fade(name(U.app, 'Your glue code', null, hi.app ? 'danger' : 'plain'), o.app == null ? 1 : o.app);
    return { L: L, links: joined(L), ents: ents, over: over };
  }

  // the crew (crew)
  var C = { t1: G.form(-308, -70), clerk: G.person(-196, -14), t2: G.form(-84, -70), plan: G.person(28, -14), out: G.receipt(140, -70), rt: G.tool(-308, 42) };
  function crew(o) {
    var hi = o.hi || {};
    var L = { tc: D.Connect(C.t1, C.clerk, {}), rc: D.Connect(C.rt, C.clerk, { heads: 'both' }), ct: D.Connect(C.clerk, C.t2, {}),
      tp: D.Connect(C.t2, C.plan, {}), po: D.Connect(C.plan, C.out, {}) };
    var form = function (g, title, h, ctx) { return D.Form({ x: g.x, y: g.y, title: title, rows: ctx ? [{ mark: 'ok' }, {}, { short: true }] : [{}, {}, { short: true }], highlight: h }); };
    var ents = form(C.t1, 'Task 1', hi.t1) + form(C.t2, 'Task 2', hi.t2, o.ctx) + bot(C.clerk, hi.clerk) +
      D.Receipt({ x: C.out.x, y: C.out.y, lines: o.done ? 3 : 0, highlight: hi.out }) + bot(C.plan, hi.plan) + D.Tool({ x: C.rt.x, y: C.rt.y });
    var over = name(C.t1, 'Task 1: clerk', null, hi.t1 ? 'mint' : 'plain') + name(C.t2, 'Task 2: planner', null, hi.t2 ? 'mint' : 'plain') +
      name(C.clerk, 'Clerk agent', 'zap', hi.clerk ? 'mint' : 'plain') + name(C.plan, 'Planner agent', 'zap', hi.plan ? 'mint' : 'plain') +
      name(C.out, 'Proposal', null, hi.out ? 'mint' : 'plain') + name(C.rt, 'Read-only tool', 'server');
    return { L: L, links: joined(L), ents: ents, over: over };
  }

  // the group chat (chat): o.rows (lines in the chat), o.next (the planner board lit), o.dial, o.stop
  var H = { clerk: G.person(-168, -84), chat: G.ledger(-28, -14), sp: G.signpost(112, -84), plan: G.person(-168, 56), stop: G.gauge(112, 56) };
  function chat(o) {
    var hi = o.hi || {};
    var L = { kc: D.Connect(H.clerk, H.chat, { heads: 'both' }), pc: D.Connect(H.plan, H.chat, { heads: 'both' }),
      cs: D.Connect(H.chat, H.sp, { heads: 'none', variant: hi.sp ? 'solid' : 'dashed' }), cg: D.Connect(H.chat, H.stop, { heads: 'none', variant: hi.stop ? 'solid' : 'dashed' }) };
    var ents = bot(H.clerk, hi.clerk) +
      D.Signpost({ x: H.sp.x, y: H.sp.y, arms: [{ dir: 'V', label: 'clerk' }, { dir: 'U', label: 'planner', on: o.next }], highlight: hi.sp }) +
      D.Ledger({ x: H.chat.x, y: H.chat.y, rows: o.rows, highlight: hi.chat }) + bot(H.plan, hi.plan) +
      D.Gauge({ x: H.stop.x, y: H.stop.y, value: o.dial, highlight: hi.stop });
    var over = name(H.chat, 'Shared chat', null, hi.chat ? 'mint' : 'plain') + name(H.clerk, 'Clerk agent', 'zap', hi.clerk ? 'mint' : 'plain') +
      name(H.plan, 'Planner agent', 'zap', hi.plan ? 'mint' : 'plain') + name(H.sp, 'Selection rule', null, hi.sp ? 'mint' : 'plain') +
      name(H.stop, o.stop ? 'Stop: 6 messages' : 'Stop rule', null, hi.stop ? 'mint' : 'plain');
    return { L: L, links: joined(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var w = helper({ open: true, hi: { clerk: lt >= L[1] && lt < L[3], plan: lt >= L[1] && lt < L[3] } });
      var over = w.over + youSay('Pay my power bill in full.', 58, span(lt, L[0] + .3, L[2]));
      over += rail('Multi-agent setups: one agent for a payment', 'sand', span(lt, L[0], L[2]));
      over += note('CrewAI', 'mint', inA(lt, L[1] + 1.2), 0);
      over += note('AutoGen', 'sand', inA(lt, L[1] + 2.0), 1);
      over += rail('What does a team framework give you?', 'ink', inA(lt, L[2]));
      over += rail('And what does it hide?', 'sand', inA(lt, L[2] + 2.6), 1);
      over += note('We answer both at the end', 'violet', inA(lt, L[3]), 2);
      var pk = loop(w.L.cp.pts, lt, L[1] + .4, 99, 1.2, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    glue: function (lt, L) {
      var w = glue({ hi: { app: lt >= L[2] && lt < L[3], clerk: lt >= L[1] && lt < L[1] + 1.2, plan: lt >= L[1] + 2.4 && lt < L[2] } });
      var over = w.over;
      over += rail('By hand: you wire the team', 'sand', span(lt, L[0], L[3]));
      over += note('Paste the answer into a prompt', 'sand', inA(lt, L[1] + 1.2), 0);
      over += note('Who goes next? When to stop?', 'sand', inA(lt, L[1] + 3.2), 1);
      over += note('Five agents: a lot of glue', 'danger', inA(lt, L[2] + 1.6), 2);
      over += rail('The wish: roles, turns and a stop', 'mint', inA(lt, L[3]));
      var pk = ride(w.L.ca.pts, lt, L[1] + .2, 1.0, 'back') + ride(w.L.ap.pts, lt, L[1] + 1.4, 1.0, 'msg') +
        loop(w.L.ca.pts, lt, L[2] + .3, L[3], 1.0, 'back') + loop(w.L.ap.pts, lt, L[2] + .8, L[3], 1.0, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    meeting: function (lt, L) {
      // four pairs: the meeting on top (y -98), the framework parts below (y 70), one pill per thing
      var XS = [-252, -84, 84, 252], TOPY = -98, LOWY = 70;
      var top = [
        function (h) { return D.Person({ x: XS[0], y: TOPY, role: 'person', face: 'right', highlight: h }); },
        function (h) { return D.Form({ x: XS[1], y: TOPY, title: 'Ticket', rows: [{}, {}, { short: true }], highlight: h }); },
        function (h) { return D.Person({ x: XS[2], y: TOPY, role: 'teacher', face: 'left', highlight: h }); },
        function (h) { return D.Stopwatch({ x: XS[3], y: TOPY, value: .7, highlight: h }); }
      ];
      var geoTop = [G.person(XS[0], TOPY), G.form(XS[1], TOPY), G.person(XS[2], TOPY), G.stopwatch(XS[3], TOPY)];
      var topName = ['People with roles', 'A ticket', 'The chair', 'The timer'];
      var topAt = [L[1] + .3, L[1] + 2.2, L[2] + .3, L[2] + 3.2];
      var low = [
        function (h) { return bot({ x: XS[0], y: LOWY }, h); },
        function (h) { return D.Form({ x: XS[1], y: LOWY, title: 'Task', rows: [{}, {}, { short: true }], highlight: h }); },
        function (h) { return D.Signpost({ x: XS[2], y: LOWY, arms: [{ dir: 'V', label: 'next', on: true }], highlight: h }); },
        function (h) { return D.Gauge({ x: XS[3], y: LOWY, value: .9, highlight: h }); }
      ];
      var geoLow = [G.person(XS[0], LOWY), G.form(XS[1], LOWY), G.signpost(XS[2], LOWY), G.gauge(XS[3], LOWY)];
      var pairs = ['The agents', 'The tasks', 'Speaker selection', 'The stop rule'];
      var ents = '', over = '';
      for (var i = 0; i < 4; i++) {
        var at = L[3] + .4 + i * 1.5, mapped = lt >= at;
        ents += fade(top[i]((lt >= topAt[i] && lt < L[3]) || (mapped && lt < at + 1.5)), inA(lt, topAt[i]));
        over += fade(name(geoTop[i], topName[i], null, 'sand'), inA(lt, topAt[i]));
        ents += fade(low[i](mapped && lt < at + 1.5), inA(lt, at));
        over += fade(name(geoLow[i], pairs[i], null, 'violet'), inA(lt, at));
      }
      over += rail('Work that runs through a meeting', 'sand', span(lt, L[0], L[1]));
      over += rail('CrewAI: a project plan, tickets in order', 'sand', span(lt, L[1], L[2]));
      over += rail('A group chat: a chair and a timer', 'sand', span(lt, L[2], L[3]));
      over += rail('Now map it', 'ink', span(lt, L[3], L[4]));
      over += rail('Where it breaks: an agent remembers nothing', 'danger', inA(lt, L[4]));
      over += rail('It reads the whole chat again, and you pay', 'danger', inA(lt, L[4] + 2.6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    crew: function (lt, L) {
      var t2 = L[2] + 2.6;
      var w = crew({ ctx: lt >= t2, done: lt >= L[3] + 1.0,
        hi: { clerk: lt < L[2] || (lt >= L[2] && lt < t2), plan: lt < L[1] || (lt >= t2 && lt < L[3]), t1: lt >= L[2] && lt < t2, t2: lt >= t2 && lt < L[3], out: lt >= L[3] } });
      var over = w.over;
      over += note('Role, goal, backstory', 'sand', inA(lt, L[0] + 1.6), 0);
      over += note('They become the system prompt', 'violet', inA(lt, L[1]), 1);
      over += note('context: task 1, pasted in', 'violet', inA(lt, t2 + 1.0), 2);
      over += rail('Sequential: tasks in list order', 'ink', inA(lt, L[3]));
      over += rail('About 3 model calls', 'mint', inA(lt, L[3] + 2.6), 1);
      var pk = ride(w.L.tc.pts, lt, L[2] + .2, 1.0, 'req') + loop(w.L.rc.pts, lt, L[2] + 1.2, t2, 1.0, 'req', true) +
        ride(w.L.ct.pts, lt, t2 + .2, 1.0, 'msg') + ride(w.L.tp.pts, lt, t2 + 1.2, 1.0, 'msg') + ride(w.L.po.pts, lt, L[3] + .2, 1.0, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    chat: function (lt, L) {
      var turns = lt < L[1] ? 1 : Math.min(6, 1 + Math.floor((lt - L[1]) / 1.4));
      var w = chat({ rows: turns, next: lt >= L[2] + .8, stop: lt >= L[3] + .6, dial: lt < L[3] ? Math.min(.7, .1 + turns * .1) : .7 + .3 * cl((lt - L[3]) / 1.2),
        hi: { chat: lt >= L[1] && lt < L[2], sp: lt >= L[2] && lt < L[3], stop: lt >= L[3] } });
      var over = w.over;
      over += rail('AutoGen: maintenance mode', 'danger', inA(lt, L[0] + .6));
      over += note('New projects: Agent Framework', 'mint', inA(lt, L[0] + 3.4), 0);
      over += note('Each turn: read all, add one', 'violet', inA(lt, L[1] + 2.4), 1);
      over += note('Round robin: clerk, planner, clerk', 'sand', inA(lt, L[2] + 1.6), 2);
      over += rail('Every chat gets a hard stop', 'mint', inA(lt, L[3] + 2.4), 1);
      var pk = '';
      if (lt >= L[1] && lt < L[2]) {
        pk += loop(w.L.kc.pts, lt, L[1] + .3, L[2], 2.0, 'back', true) + loop(w.L.pc.pts, lt, L[1] + 1.4, L[2], 2.0, 'msg');
      }
      pk += ride(w.L.cs.pts, lt, L[2] + .2, 1.0, 'req') + ride(w.L.cg.pts, lt, L[3] + .2, 1.0, 'req');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    cap: function (lt, L) {
      var full = lt >= L[1], none = lt >= L[2] + 1.0, block = lt >= L[3] + .8;
      var w = helper({ cap: inA(lt, L[0] + .4), dial: full ? 1 : .35 + .55 * cl((lt - L[0]) / Math.max(1, L[1] - L[0])), full: full, off: full, none: none, block: block,
        land: { gate: true }, hi: { clerk: lt < L[1], cap: lt >= L[0] + .4 && lt < L[2], plan: lt >= L[2] && lt < L[3], gate: lt >= L[3] } });
      var over = w.over;
      over += rail('Pause and guess: what happens at the cap?', 'ink', span(lt, L[0] + (L[1] - L[0]) * .55, L[1]));
      over += rail('No error: a forced final answer', 'danger', inA(lt, L[1]));
      over += note('No tools for that answer', 'sand', inA(lt, L[1] + 1.6), 0);
      over += rail('Well. Confident, about nothing.', 'danger', inA(lt, L[2] + 2.6), 1);
      over += note('Proposal: bill NONE', 'danger', inA(lt, L[2] + 1.0), 1);
      over += note('The checker kept the money safe', 'mint', inA(lt, L[3] + .8), 2);
      var pk = loop(w.L.rc.pts, lt, L[0] + .3, L[1], .8, 'req', true) + ride(w.L.cp.pts, lt, L[2] + .2, 1.0, 'poison') + ride(w.L.pg.pts, lt, L[3] + .1, .8, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    rules: function (lt, L) {
      var out = 1 - inA(lt, L[3]);
      var w = helper({ open: true, land: { gate: true, pay: true }, hi: { gate: lt >= L[1] && lt < L[2], you: lt >= L[1] && lt < L[2], plan: lt >= L[2] } });
      var f = four(lt, L[3] + .3, lt >= L[3] + 4.2 ? 2 : -1);
      var over = fade(w.over, out) + f.over;
      over += rail('Two rules for any team framework', 'ink', span(lt, L[0], L[3]));
      over += note('Approval outside the framework', 'mint', inA(lt, L[1] + .3) * out, 0);
      over += note('On the exact arguments that run', 'mint', inA(lt, L[1] + 1.8) * out, 1);
      over += note('A cap forces an answer: check it', 'sand', inA(lt, L[2] + .3) * out, 2);
      over += rail('Four builds, about 3 calls each', 'ink', inA(lt, L[3] + .3));
      over += rail('Crew: about 2x the prompt text', 'danger', inA(lt, L[3] + 4.2), 1);
      over += note('For this job, the team saved nothing', 'sand', inA(lt, L[3] + 7.0), 0);
      var pk = out > .5 ? ride(w.L.gy.pts, lt, L[1] + .3, 1.0, 'msg') + ride(w.L.yp.pts, lt, L[1] + 1.5, 1.0, 'write') +
        ride(w.L.pg.pts, lt, L[2] + .2, 1.0, 'msg') : '';
      return { links: fade(w.links, out), ents: fade(w.ents, out) + f.ents, packets: pk, over: over };
    },
    pick: function (lt, L) {
      var FX = -170, EX = 70, Y = [-140, -46, 48, 142];
      var t4 = L[3] + 3.4;
      var stage = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : lt < t4 ? 3 : 4;
      var o = { upto: [-1, 1, 3, 4, 5][stage], hot: [[], ['a1', 'e1'], ['a2', 'e2'], ['a3', 'e3'], ['a3', 'e4']][stage],
        dim: [['a2', 'a3', 'e1', 'e2', 'e3', 'e4'], ['a3', 'e2', 'e3', 'e4'], ['e3', 'e4'], ['e4'], []][stage],
        nodes: [
          { id: 'a1', kind: 'ask', x: FX, y: Y[0], text: 'Steps depend on each other?' },
          { id: 'a2', kind: 'ask', x: FX, y: Y[1], text: 'Parts a checker can verify?' },
          { id: 'a3', kind: 'ask', x: FX, y: Y[2], text: 'Need roles and tasks?' },
          { id: 'e1', kind: 'end', x: EX, y: Y[0], text: 'One agent with tools' },
          { id: 'e2', kind: 'end', x: EX, y: Y[1], text: 'One agent: simpler' },
          { id: 'e3', kind: 'end', x: EX, y: Y[2], text: 'A CrewAI crew', mat: 'yellow' },
          { id: 'e4', kind: 'end', x: FX, y: Y[3], text: 'An Agent Framework chat', mat: 'yellow' }],
        edges: [{ from: 'a1', to: 'e1', label: 'yes' }, { from: 'a1', to: 'a2', label: 'no' }, { from: 'a2', to: 'e2', label: 'no' }, { from: 'a2', to: 'a3', label: 'yes' },
          { from: 'a3', to: 'e3', label: 'yes' }, { from: 'a3', to: 'e4', label: 'no' }] };
      var over = rail('When does a team help? Three questions', 'ink', inA(lt, L[0]));
      over += fade(P({ x: 270, y: Y[0], text: 'A payment: one agent', tone: 'sand' }), inA(lt, L[1] + .6));
      over += fade(P({ x: 270, y: Y[1], text: 'No checker: one agent', tone: 'sand' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 270, y: Y[2], text: 'Roles and tasks: a crew', tone: 'violet' }), inA(lt, L[3] + 1.0));
      over += fade(P({ x: 70, y: Y[3], text: 'Turns in one shared chat', tone: 'mint' }), inA(lt, t4 + .4));
      var pk = ride(G.flowEdge(o, 0), lt, L[1] + .3, 1.0, 'mine') + ride(G.flowEdge(o, 1), lt, L[2] + .1, .7, 'mine') + ride(G.flowEdge(o, 2), lt, L[2] + .9, 1.0, 'mine') +
        ride(G.flowEdge(o, 3), lt, L[3] + .1, .7, 'mine') + ride(G.flowEdge(o, 4), lt, L[3] + .9, 1.0, 'mine') + ride(G.flowEdge(o, 5), lt, t4, .9, 'mine');
      return { links: '', ents: D.Flowchart(o), packets: pk, over: over };
    },
    moral: function (lt, L) {
      var w = helper({ open: lt >= L[2] + 1.0, land: { gate: true, pay: true }, hi: { clerk: lt < L[1], plan: lt < L[1], gate: lt >= L[2] && lt < L[3], you: lt >= L[2] && lt < L[3] } });
      var over = w.over;
      over += rail('It gives you: roles, turns and stops', 'mint', inA(lt, L[0] + 2.4));
      over += rail('It hides: its prompts, a forced answer', 'danger', inA(lt, L[1] + .4), 1);
      over += note('Approval and checks: your code', 'mint', inA(lt, L[2] + .3), 0);
      over += note('Next: a team where the split pays', 'sand', inA(lt, L[3]), 1);
      var pk = ride(w.L.pg.pts, lt, L[2] + .2, .8, 'msg') + ride(w.L.gy.pts, lt, L[2] + 1.1, .8, 'msg') + ride(w.L.yp.pts, lt, L[2] + 2.0, .8, 'write');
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
