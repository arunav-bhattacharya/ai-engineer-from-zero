/* House 3D frames for "Six parts to cover, and workflow first" (w14d3-workflow).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The prompt: an interviewer -V-> the prompt -U-> one big agent. Payments: a card -V-> check -U-> authorize -V-> settle.
   The obvious plan: a customer -V-> one agent -U-> its tools (both ways), the agent -V-> the bill. The hospital: a patient
   -V-> the sign -U-> a clinic, the sign -V-> the triage doctor. The platform: the customer -U-> the router -V-> a fixed
   flow, the router -U-> the agent. Numbers (Anthropic, 2025): an agent uses about 4x the tokens of a chat, many agents
   about 15x; w14/agent_tokens.py: $2,400 a day with every request on the agent, $960 with 1 in 5. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'One agent for all?', analogy: 'The triage desk', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  var A = { who: G.person(-280, 56), card: G.form(-168, 0), bot: G.person(-56, 56) };
  var F = { card: G.card(-280, 56), check: G.form(-168, 0), auth: G.gate(-56, 56), settle: G.ledger(56, 0) };
  var B = { cust: G.person(-280, 56), bot: G.person(-168, 0), tool: G.tool(-56, 56), bill: G.coins(-56, -56) };
  var CLINIC = { x: -56, y: 56, a: 40, t: 30 };
  var C = { pat: G.person(-280, 56), sign: G.signpost(-168, 0), clinic: CLINIC, doc: G.person(-56, -56) };
  // tokens per request as an iso bar chart: a slab along V with three bars in proportion 1 : 4 : 15 (8 px per 1x)
  var Q = { base: { x: -112, y: 84 }, chat: { x: -224, y: 140, v: 1 }, one: { x: -112, y: 84, v: 4 }, many: { x: 0, y: 28, v: 15 } };
  var R = { cust: G.person(-280, -28), router: G.signpost(-168, 28), fixed: G.app(-56, -28), agent: G.person(-56, 84) };
  var E = { bot: G.person(-168, 28), caps: G.gauge(-280, 84), gate: G.gate(-56, -28), hist: G.ledger(-56, 84) };

  function platform(lt, o) {  // the router picture: customer -U-> router -V-> fixed flow, router -U-> agent
    o = o || {}; var hi = o.hi || {};
    var L = { cr: D.Connect(R.cust, R.router, { variant: 'solid' }), rf: D.Connect(R.router, R.fixed, { variant: 'solid' }),
      ra: D.Connect(R.router, R.agent, { variant: 'solid' }) };
    var ents = D.Person({ x: R.cust.x, y: R.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Signpost({ x: R.router.x, y: R.router.y, arms: [{ dir: 'V', label: 'flow', on: hi.fixed }, { dir: 'U', label: 'agent', on: hi.agent }], highlight: hi.router }) +
      D.App({ x: R.fixed.x, y: R.fixed.y, highlight: hi.fixed }) +
      D.Person({ x: R.agent.x, y: R.agent.y, role: 'bot', face: 'right', highlight: hi.agent });
    var over = name(R.cust, 'customer') + name(R.router, 'router') + above(R.fixed, 'fixed flow: most requests', hi.fixed ? 'mint' : 'plain') +
      name(R.agent, 'agent: the unclear ones', hi.agent ? 'mint' : 'plain');
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wc: D.Connect(A.who, A.card, { variant: 'solid' }), cb: D.Connect(A.card, A.bot, { variant: 'solid' }) };
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: A.card.x, y: A.card.y, title: 'prompt', rows: [{ label: 'agents' }, { label: 'at scale' }], highlight: lt < L[1] }) +
        fade(D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'left', highlight: on(1) }), inA(lt, L[1]));
      var over = name(A.who, 'interviewer') + above(A.card, 'the prompt', 'plain', 60) + fade(name(A.bot, 'one big agent', 'danger'), inA(lt, L[1] + .3));
      over += rail('Design a platform for AI agents', 'ink', inA(lt, .3));
      over += col([['many teams · many agents', 'sand'], ['some agents move money', 'sand']], 230, -64, lt, .8, .8);
      over += col([['one agent for every request?', 'danger']], 230, 4, lt, L[1] + .6);
      over += rail('Is that the right start?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.wc.pts, lt, .6, L[1], 1.2, 'msg', false, .6) + loop(Lk.cb.pts, lt, L[1] + .5, 99, 1.1, 'req', false, .4);
      return { links: Lk.wc.svg + fade(Lk.cb.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cc: D.Connect(F.card, F.check, { variant: 'solid' }), ca: D.Connect(F.check, F.auth, { variant: 'solid' }), as: D.Connect(F.auth, F.settle, { variant: 'solid' }) };
      var ents = D.Card({ x: F.card.x, y: F.card.y, last4: '4242', highlight: lt < L[1] }) +
        D.Form({ x: F.check.x, y: F.check.y, title: 'check', rows: [{ label: 'limit' }, { label: 'fraud' }], highlight: on(1) && lt < L[1] + 1.2 }) +
        D.Gate({ x: F.auth.x, y: F.auth.y, state: 'open', highlight: on(1) && lt >= L[1] + 1.2 && lt < L[1] + 2.4 }) +
        D.Ledger({ x: F.settle.x, y: F.settle.y, rows: 6, highlight: on(1) && lt >= L[1] + 2.4 && !on(2) });
      var over = name(F.card, 'a payment') + above(F.check, 'check', 'plain', 60) + name(F.auth, 'authorize') + above(F.settle, 'settle', 'plain', 30);
      over += rail('What you know: payment orchestration', 'ink', inA(lt, .3));
      over += col([['each step: timeout · retry · limit', 'sand']], 250, -64, lt, L[2] + .3);
      over += col([['most payments: the same path, in code', 'mint']], 250, -30, lt, L[3] + .3);
      var pk = loop(Lk.cc.pts, lt, .6, 99, 1, 'req', false, .3) + loop(Lk.ca.pts, lt, L[1] + .4, 99, 1, 'req', false, .3) + loop(Lk.as.pts, lt, L[1] + 1.4, 99, 1, 'write', false, .3);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cb: D.Connect(B.cust, B.bot, { variant: 'solid' }), bt: D.Connect(B.bot, B.tool, { heads: 'both', variant: 'solid' }), bb: D.Connect(B.bot, B.bill, { variant: 'solid' }) };
      var grow = on(3) ? cl((lt - L[3]) / 1.5) : 0;
      var st = on(2) ? [2 + Math.round(4 * grow), 4 + Math.round(6 * grow)] : [1, 2];
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Person({ x: B.bot.x, y: B.bot.y, role: 'bot', face: 'right', highlight: on(2) && !on(3) }) +
        D.Tool({ x: B.tool.x, y: B.tool.y, highlight: on(2) && !on(3) }) +
        D.Coins({ x: B.bill.x, y: B.bill.y, stacks: st, highlight: on(3) });
      var over = name(B.cust, 'customer') + above(B.bot, 'one agent for all', 'sand', 52) + name(B.tool, 'tools') + name(B.bill, 'the bill', on(3) ? 'danger' : 'plain');
      over += rail('The obvious plan: one agent picks every step', 'sand', inA(lt, .3));
      over += chat(-250, -100, 'Pay my power bill on the due date.', 'person', inA(lt, L[1] + .3), { max: 240 });
      over += col([['plan · call tools · check · repeat', 'sand'], ['a fixed flow: one call', 'mint']], 250, -30, lt, L[2] + .4, 1.4);
      over += rail('Every request on the agent: the bill grows fast', 'danger', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.cb.pts, lt, L[1] + .6, 99, 1.1, 'req', false, .8) + loop(Lk.bt.pts, lt, L[2] + .2, 99, .9, 'mine', false, .1) +
        loop(Lk.bt.pts, lt, L[2] + .7, 99, .9, 'back', true, .1) + loop(Lk.bb.pts, lt, L[3] + .2, 99, 1, 'write', false, .3);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ps: D.Connect(C.pat, C.sign, { variant: 'solid' }), sc: D.Connect(C.sign, C.clinic, { variant: 'solid' }), sd: D.Connect(C.sign, C.doc, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Person({ x: C.pat.x, y: C.pat.y, role: 'customer', face: 'right', highlight: lt < L[1] }) +
        D.Signpost({ x: C.sign.x, y: C.sign.y, arms: [{ dir: 'V', label: 'triage', on: on(2) && !on(3) }, { dir: 'U', label: 'clinic', on: on(1) && !on(2) }], highlight: on(3) }) +
        D.Block({ x: CLINIC.x, y: CLINIC.y, a: CLINIC.a, t: CLINIC.t, icon: 'check', mat: 'green', highlight: on(1) && !on(2) }) +
        fade(D.Person({ x: C.doc.x, y: C.doc.y, role: 'person', face: 'left', hold: 'book', highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(C.pat, 'a patient') + name(C.sign, 'the sign at the door') + name(CLINIC, 'a clinic: broken arms') +
        fade(above(C.doc, 'the triage doctor', 'plain', 52), inA(lt, L[2] + .3));
      over += rail('A hospital', 'ink', inA(lt, .3));
      over += col([['the sign = the router', 'violet'], ['a clinic = a fixed flow', 'violet'], ['the triage doctor = the agent', 'mint']], 250, -30, lt, L[3] + .3, 1.4);
      over += rail('Where it breaks: an agent can pick any step', 'danger', inA(lt, L[4] + .3), 1);
      var pk = loop(Lk.ps.pts, lt, .6, 99, 1.1, 'req', false, .5) + loop(Lk.sc.pts, lt, L[1] + .3, L[2], 1.1, 'req', false, .4) +
        loop(Lk.sd.pts, lt, L[2] + .5, 99, 1.1, 'req', false, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var grow = { chat: ease((lt - .4) / .8), one: ease((lt - L[2]) / 1.2), many: ease((lt - L[2] - 1.6) / 1.6) };
      var MAT = { chat: 'green', one: 'yellow', many: 'orange' };
      var bar = function (k) {
        var b = Q[k], h = 8 * b.v * grow[k]; if (h <= .5) return '';
        return D.prism(b.x, b.y - h, 16, 16, h, MAT[k], { sw: 1.2 });
      };
      var ents = D.prism(Q.base.x, Q.base.y, 30, 150, 10, 'slab', { sw: 1.2 }) + bar('many') + bar('one') + bar('chat');
      var tag = function (k, text, tone) { return fade(P({ x: Q[k].x, y: Q[k].y - 8 * Q[k].v * grow[k] - 40, text: text, tone: tone }), cl(grow[k] * 1.5 - .5)); };
      var over = tag('chat', 'chat: 1x', 'mint') + tag('one', 'one agent: about 4x', 'sand') + tag('many', 'many agents: about 15x', 'danger');
      over += rail('Tokens per request (Anthropic)', 'ink', inA(lt, .3));
      over += rail('Pause and guess: one agent?', 'sand', span(lt, L[1] + .3, L[2]), 1);
      over += col([['every request on the agent: $2,400 a day', 'danger']], 200, -64, lt, L[3] + .3);
      over += col([['1 in 5 on the agent: $960 a day', 'mint']], 200, -30, lt, L[4] + .3);
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var p = platform(lt, { hi: on(1) && !on(2) ? { fixed: true, router: true } : on(2) ? { agent: true } : {} });
      var over = rail('Workflow first, agent where it pays', 'ink', inA(lt, .3)) + p.over;
      over += col([['workflow: your code picks the path', 'mint']], 230, -64, lt, L[1] + .3);
      over += col([['agent: the model picks the path', 'violet']], 230, -30, lt, L[2] + .3);
      var pk = loop(p.L.cr.pts, lt, .6, 99, 1, 'req', false, .3) + loop(p.L.rf.pts, lt, L[1] + .4, L[2], 1, 'req', false, .3) +
        loop(p.L.ra.pts, lt, L[2] + .4, 99, 1, 'req', false, .8);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cb: D.Connect(E.caps, E.bot, { variant: 'solid' }), bg: D.Connect(E.bot, E.gate, { variant: 'solid' }), bh: D.Connect(E.bot, E.hist, { variant: 'solid' }) };
      var ents = D.Person({ x: E.bot.x, y: E.bot.y, role: 'bot', face: 'right', highlight: on(1) && !on(2) }) +
        D.Gauge({ x: E.caps.x, y: E.caps.y, value: on(2) ? .9 : .3, highlight: on(2) && !on(3) }) +
        D.Gate({ x: E.gate.x, y: E.gate.y, state: 'open', highlight: on(1) && !on(2) }) +
        D.Ledger({ x: E.hist.x, y: E.hist.y, rows: 6, highlight: on(1) && !on(2) });
      var over = rail('Three limits come with it', 'ink', inA(lt, .3)) + name(E.bot, 'the agent') + above(E.gate, 'tool gateway', 'plain', 34) +
        name(E.hist, 'history') + P({ x: E.caps.x - 64, y: E.caps.y + 22, text: 'caps', tone: on(2) ? 'mint' : 'plain' });
      over += col([['1. a platform around it: six parts', 'sand'], ['2. caps checked in code', 'sand'], ['3. many agents: broad research only', 'sand']], 250, -64, lt, L[1] + .2, 0);
      var pk = loop(Lk.cb.pts, lt, L[2] + .3, 99, 1, 'req', false, .5) + loop(Lk.bg.pts, lt, L[1] + .3, 99, 1, 'mine', false, .5) + loop(Lk.bh.pts, lt, L[1] + .8, 99, 1, 'write', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var p = platform(lt, { hi: on(1) ? { router: true, fixed: true, agent: true } : {} });
      var over = rail('Do you start with one big agent?', 'violet', inA(lt, .3)) + p.over;
      over += rail('Workflow first, agent where it pays', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: a restart in the middle of a payment', 'sand']], 230, 72, lt, L[3] + .3);
      var pk = loop(p.L.cr.pts, lt, .6, 99, 1, 'req', false, .3) + loop(p.L.rf.pts, lt, 1.2, 99, 1, 'req', false, .3) + loop(p.L.ra.pts, lt, 2.4, 99, 1, 'req', false, 2.2);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
