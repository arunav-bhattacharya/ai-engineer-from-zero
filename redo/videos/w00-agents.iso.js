/* House 3D frames for "Agents: the model asks, your code acts" (w00-agents).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The trip, a diamond: your app (left) -V(10)-> the model (top) -U(10)-> the payment system (right, the link the model
   never has); your app -U(5)-> a check (a gate) -U(5)-> the tool (bottom) -V(10)-> the payment system.
   The customer -V(8)-> your app. The analogy puts the new hire, the request form and your team on the same diamond.
   A function and its description: three tools in a row along U; the middle one -V(8)-> its description (a form) -V(9)-> the model.
   The loop runs on the diamond; then a workflow (a conveyor along U) beside an agent (a signpost that picks a route).
   Limits: a gauge for the step limit and coins for the cost cap beside the diamond; the pay bill tool writes to the payments table. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Start with a function', steps: 'Five steps', trap: 'Who calls the API?',
    hire: 'A request form', loop: 'The loop has a name', guard: 'Limits', moral: 'The moral' };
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
  // legs [[pts, kind, back]] ridden one after another, spread evenly over t0..t1
  function chain(lt, t0, t1, legs) {
    var d = (t1 - t0) / legs.length, s = '';
    legs.forEach(function (g, i) { s += ride(g[0], lt, t0 + i * d, d * .9, g[1], g[2]); });
    return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var during = function (lt, a, b) { return inA(lt, a) * (b == null ? 1 : outA(lt, b)); };
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };
  var t = function (on) { return on ? 'mint' : 'plain'; };
  var RX = 262, RY = [-14, 20, 54, 88], SY = [-48, -14, 20, 54, 88];

  // the trip
  var T = { cust: G.person(-280, 56), app: G.app(-168, 0), llm: G.model(-28, -70), gate: G.gate(-98, 35), tool: G.tool(-28, 70),
    pay: G.table(112, 0, 3, 2), web: G.globe(-140, -126) };
  var CUST_SAY = { x: -262, y: -38 }, BOT_SAY = { x: 104, y: -104 };
  // a function and its description
  var F = { t: [G.tool(-294, -7), G.tool(-238, 21), G.tool(-182, 49)], form: G.form(-98, -49), llm: G.model(14, -105) };
  // the analogy on the trip's diamond
  var H = { hire: G.person(0, -84), form: G.form(-98, -35), team: G.person(-196, 14), job: G.tool(-56, 84), pay: G.table(140, -14, 3, 2) };
  // a workflow and an agent
  var W = { belt: G.conveyor(-182, -7, 8, 'U'), post: G.signpost(168, -42) };
  // limits
  var Q = { gauge: G.gauge(-294, -49), coins: G.coins(-294, 35, 2) };

  // the trip. o: cust, gate, tool, pay (show them), hi {key: on}, cut (the model -> payments link, cut), names {key: text}
  function trip(lt, o) {
    var hi = o.hi || {}, nm = o.names || {};
    var k = { ca: D.Connect(T.cust, T.app, { variant: 'solid' }), am: D.Connect(T.app, T.llm, { variant: 'solid', heads: 'both' }),
      ag: D.Connect(T.app, T.gate, { variant: 'solid', heads: 'both' }), gt: D.Connect(T.gate, T.tool, { variant: 'solid', heads: 'both' }),
      at: D.Connect(T.app, T.tool, { variant: 'solid', heads: 'both' }), tp: D.Connect(T.tool, T.pay, { variant: 'solid', heads: 'both' }),
      mp: D.Connect(T.llm, T.pay, { variant: o.cut === 'dashed' ? 'dashed' : 'cut' }) };
    var a = function (v) { return v == null ? 0 : (v === true ? 1 : v); };
    var links = (o.cust !== false ? k.ca.svg : '') + k.am.svg + fade(o.gate ? k.ag.svg + k.gt.svg : k.at.svg, a(o.tool)) + fade(k.tp.svg, a(o.tool) * a(o.pay)) + fade(k.mp.svg, a(o.cut ? 1 : 0));
    var ents = (o.cust !== false ? D.Person({ x: T.cust.x, y: T.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) : '') +
      D.App({ x: T.app.x, y: T.app.y, highlight: hi.app }) + D.Model({ x: T.llm.x, y: T.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      fade(D.Gate({ x: T.gate.x, y: T.gate.y, state: o.gateState || 'open', highlight: hi.gate }), a(o.gate)) +
      fade(D.Tool({ x: T.tool.x, y: T.tool.y, highlight: hi.tool }), a(o.tool)) +
      fade(D.Table({ x: T.pay.x, y: T.pay.y, rows: o.rows || 3, cols: 2, status: o.status || null, highlight: hi.pay }), a(o.pay));
    var over = (o.cust !== false ? name(T.cust, nm.cust || 'A customer', 'user', t(hi.cust)) : '') + name(T.app, nm.app || 'Your app', null, t(hi.app)) +
      name(T.llm, nm.llm || 'The model', null, t(hi.llm)) + fade(name(T.gate, nm.gate || 'A check', null, t(hi.gate)), a(o.gate)) +
      fade(name(T.tool, nm.tool || 'Tool: get payment status', null, t(hi.tool)), a(o.tool)) + fade(name(T.pay, nm.pay || 'Payment system', null, hi.pay === 'danger' ? 'danger' : t(hi.pay)), a(o.pay));
    return { k: k, links: links, ents: ents, over: over };
  }
  // one full trip after the question: ask, run (through the gate when there is one), result back, answer
  function legs(p, gate) {
    var run = gate ? [[p.k.ag.pts, 'req'], [p.k.gt.pts, 'req'], [p.k.tp.pts, 'mine'], [p.k.tp.pts, 'back', true], [p.k.gt.pts, 'back', true], [p.k.ag.pts, 'back', true]]
      : [[p.k.at.pts, 'req'], [p.k.tp.pts, 'mine'], [p.k.tp.pts, 'back', true], [p.k.at.pts, 'back', true]];
    return { ask: [[p.k.am.pts, 'req', true]], run: run, result: [[p.k.am.pts, 'mine']], answer: [[p.k.am.pts, 'back', true], [p.k.ca.pts, 'back', true]] };
  }
  function seq(lt, t0, t1, list) { return chain(lt, t0, t1, list); }

  var S = {
    ask: function (lt, L) {
      var see = lt >= L[1];
      var p = trip(lt, { tool: 0, pay: inA(lt, L[1]), cut: see, hi: { cust: lt < L[1], llm: see && lt < L[2], pay: see && lt < L[2] ? 'danger' : false } }), over = p.over;
      over += chat(CUST_SAY.x, CUST_SAY.y, 'Did my payment go through?', 'person', inA(lt, L[0] + .3));
      over += pill(BOT_SAY.x, BOT_SAY.y, 'text in, text out', 'violet', inA(lt, at(L, 1, .55)));
      over += pill(RX, RY[2], 'the model cannot see it', 'danger', inA(lt, L[1] + .6));
      over += rail('How does the bot answer?', 'ink', inA(lt, L[2]), 2);
      var pk = ride(p.k.ca.pts, lt, L[0] + .6, .9, 'req') + ride(p.k.am.pts, lt, L[0] + 1.5, 1, 'msg');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var list = lt >= L[1], desc = lt >= L[2];
      var k = { tf: D.Connect(F.t[1], F.form, { variant: 'solid' }), fm: D.Connect(F.form, F.llm, { variant: 'solid' }) };
      var ents = F.t.map(function (o, i) { return fade(D.Tool({ x: o.x, y: o.y, highlight: i === 1 && lt < L[1] }), i === 1 ? 1 : inA(lt, L[1] + .2 * i)); }).join('') +
        fade(D.Form({ x: F.form.x, y: F.form.y, title: 'tool', rows: [{ label: 'name' }, { label: 'does' }, { label: 'inputs' }], highlight: desc }), inA(lt, L[1] + .6)) +
        fade(D.Model({ x: F.llm.x, y: F.llm.y, mat: 'blue', highlight: list && !desc, glow: list && !desc }), inA(lt, L[1] + .3));
      var over = (lt < L[1] ? name(F.t[1], 'A function', null, 'mint') : fade(name(F.t[2], 'A list of functions', null, 'plain'), inA(lt, L[1] + .4))) +
        fade(name(F.form, 'Its description', 'file', t(desc)), inA(lt, L[1] + .6)) + fade(name(F.llm, 'The model', null, t(list && !desc)), inA(lt, L[1] + .3));
      over += rail('start with what you know: a function', 'sand', inA(lt, L[0]), 0);
      over += pill(-266, -56, 'get_payment_status(id) → status', 'violet', inA(lt, L[0] + 1));
      over += pill(RX, RY[0], 'a name · inputs · a result', 'sand', during(lt, at(L, 0, .5), L[2]));
      over += pill(RX, RY[1], 'the model can ask for any of these', 'mint', during(lt, at(L, 1, .5), L[2]));
      over += pill(RX, RY[0], 'name: get_payment_status', 'plain', inA(lt, L[2] + .6));
      over += pill(RX, RY[1], 'what it does: looks up a payment', 'plain', inA(lt, at(L, 2, .3)));
      over += pill(RX, RY[2], 'its inputs: a JSON schema', 'violet', inA(lt, at(L, 2, .6)));
      var pk = list ? loop(k.tf.pts, lt, L[1] + .8, 1e9, 1, 'write') + loop(k.fm.pts, lt, L[1] + 1.6, 1e9, 1, 'msg') : '';
      return { links: list ? fade(k.tf.svg + k.fm.svg, inA(lt, L[1] + .6)) : '', ents: ents, packets: pk, over: over };
    },
    steps: function (lt, L) {
      var s = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : lt < at(L, 3, .5) ? 3 : lt < L[4] ? 4 : 5;
      var p = trip(lt, { tool: 1, pay: 1, rows: 3, status: s >= 3 ? ['ok', null, null] : null,
        hi: { cust: s === 0, app: s === 1 || s === 4, llm: s === 2 || s === 5, tool: s === 3, pay: s === 3 } }), over = p.over, g = legs(p, false);
      over += chat(CUST_SAY.x, CUST_SAY.y, 'Did my payment go through?', 'person', during(lt, L[0] + .3, L[4] + 1));
      var STEP = ['1 · your app: question + tool list', '2 · the model: a request for a tool', '3 · your code runs the function',
        '4 · your code sends the result back', '5 · the model answers, or asks again'];
      STEP.forEach(function (x, i) { var on = s === i + 1; over += pill(RX + 18, SY[i], x, on ? 'mint' : 'plain', inA(lt, [L[1], L[2], L[3], at(L, 3, .5), L[4]][i])); });
      over += pill(BOT_SAY.x, BOT_SAY.y, 'get_payment_status · id: P123', 'violet', during(lt, L[2] + 1.1, L[4]));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Yes, payment P123 went through.', 'bot', inA(lt, L[4] + 1.6), { verdict: 'right' });
      var pk = ride(p.k.ca.pts, lt, L[0] + .6, .9, 'req') + ride(p.k.am.pts, lt, L[1] + .3, 1, 'msg') + seq(lt, L[2] + .2, L[2] + 1.2, g.ask) +
        seq(lt, L[3] + .1, at(L, 3, .5), g.run) + seq(lt, at(L, 3, .5) + .1, at(L, 3, .5) + 1.1, g.result) + seq(lt, L[4] + .2, L[4] + 1.8, g.answer);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var wrong = lt < at(L, 0, .55), gate = lt >= L[1], web = lt >= L[3];
      var p = trip(lt, { cust: false, tool: 1, pay: 1, gate: inA(lt, L[1]), cut: wrong ? 'dashed' : true,
        hi: { llm: lt < L[1] || (web && lt < L[4]), gate: gate && lt < L[3], pay: wrong ? false : (lt < L[1] ? 'danger' : false) } }), over = p.over;
      var wk = D.Connect(T.web, T.llm, { variant: 'solid', heads: 'both' });
      over += rail('the picture many people have', 'sand', during(lt, L[0], at(L, 0, .55)), 0);
      over += rail('the model never calls your API', 'danger', inA(lt, at(L, 0, .55)), 0);
      over += pill(BOT_SAY.x, BOT_SAY.y, 'it writes: get_payment_status · P123', 'violet', inA(lt, L[1] + .2));
      over += pill(RX, RY[0], 'your code decides whether to run it', 'mint', inA(lt, at(L, 1, .5)));
      ['check permissions', 'validate inputs', 'write logs'].forEach(function (x, i) { over += pill(RX, RY[i + 1], x, 'sand', inA(lt, at(L, 2, .4 + .18 * i))); });
      over += fade(name(T.web, 'Hosted web search', null, t(web)), inA(lt, L[3]));
      over += rail('the exception: a few tools the provider hosts', 'violet', inA(lt, L[3] + .4), 2);
      var pk = ride(p.k.mp.pts, lt, L[0] + .4, 1.4, 'req') + ride(p.k.am.pts, lt, L[1] + .3, 1, 'req', true) +
        (gate ? loop(p.k.ag.pts, lt, L[2], L[3], 1, 'req') : '') + (web ? loop(wk.pts, lt, L[3] + .6, 1e9, 1.1, 'mine') : '');
      var ents = p.ents + fade(D.Globe({ x: T.web.x, y: T.web.y, highlight: web }), inA(lt, L[3]));
      return { links: p.links + fade(wk.svg, inA(lt, L[3])), ents: ents, packets: pk, over: over };
    },
    hire: function (lt, L) {
      var form = lt >= L[1], map = lt >= L[2];
      var k = { hf: D.Connect(H.hire, H.form, { variant: 'solid' }), ft: D.Connect(H.form, H.team, { variant: 'solid' }), tj: D.Connect(H.team, H.job, { variant: 'solid', heads: 'both' }),
        jp: D.Connect(H.job, H.pay, { variant: 'solid', heads: 'both' }), hp: D.Connect(H.hire, H.pay, { variant: 'cut' }) };
      var ents = D.Person({ x: H.hire.x, y: H.hire.y, role: 'student', face: 'left', highlight: lt < L[1] || (map && lt < at(L, 2, .3)) }) +
        D.Table({ x: H.pay.x, y: H.pay.y, rows: 3, cols: 2, highlight: false }) +
        fade(D.Form({ x: H.form.x, y: H.form.y, title: 'request', rows: [{ label: 'what', mark: 'ok' }, { label: 'who', mark: 'ok' }, {}], highlight: form && !map || (map && lt < at(L, 2, .55) && lt >= at(L, 2, .3)) }), inA(lt, L[1])) +
        fade(D.Person({ x: H.team.x, y: H.team.y, role: 'engineer', face: 'right', highlight: (form && !map && lt >= at(L, 1, .4)) || (map && lt >= at(L, 2, .55) && lt < at(L, 2, .78)) }), inA(lt, L[1] + .3)) +
        fade(D.Tool({ x: H.job.x, y: H.job.y }), inA(lt, L[1] + .5));
      var v = function (on) { return on ? 'violet' : 'plain'; };
      var over = name(H.hire, map ? 'The model' : 'A new hire', 'user', v(map)) + name(H.pay, 'Payment system', null, lt < L[1] ? 'danger' : 'plain') +
        fade(name(H.form, map ? 'The tool call' : 'A request form', 'file', map ? 'violet' : t(form)), inA(lt, L[1])) +
        fade(name(H.team, map && lt >= at(L, 2, .55) ? 'Your code' : 'Your team', 'user', map && lt >= at(L, 2, .55) ? 'violet' : 'plain'), inA(lt, L[1] + .3)) +
        fade(name(H.job, 'The job', null, 'plain'), inA(lt, L[1] + .5));
      over += rail('back to our brilliant new hire', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[2], 'cannot touch the payment system', 'danger', during(lt, L[0] + 1.2, L[2]));
      over += rail('checks it · runs the job · hands back the result', 'mint', during(lt, at(L, 1, .45), L[2]), 2);
      over += pill(140, -112, 'the result → the context window', 'violet', inA(lt, at(L, 2, .78)));
      var pk = form ? chain(lt, L[1] + .6, L[2], [[k.hf.pts, 'req'], [k.ft.pts, 'req'], [k.tj.pts, 'req'], [k.jp.pts, 'mine'], [k.jp.pts, 'back', true], [k.tj.pts, 'back', true], [k.ft.pts, 'back', true], [k.hf.pts, 'back', true]]) : '';
      if (map) pk += ride(k.ft.pts, lt, at(L, 2, .78), 1, 'back', true) + ride(k.hf.pts, lt, at(L, 2, .78) + 1, 1, 'back', true);
      return { links: k.hp.svg + (form ? fade(k.hf.svg + k.ft.svg + k.tj.svg + k.jp.svg, inA(lt, L[1] + .3)) : ''), ents: ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var two = lt >= L[2], A = outA(lt, L[2]), B = inA(lt, L[2] + .3), over = '', links = '', ents = '', pk = '';
      if (!two || A > 0) {
        var p = trip(lt, { cust: false, tool: 1, pay: 1, gate: 1, hi: { llm: lt >= L[1] } }), g = legs(p, true);
        var per = 4.6, r = Math.max(0, Math.floor((lt - L[0] - .3) / per)), t0 = L[0] + .3 + r * per;
        pk = seq(lt, t0, t0 + .8, g.ask) + seq(lt, t0 + .9, t0 + 3.4, g.run) + seq(lt, t0 + 3.5, t0 + 4.3, g.result);
        links = fade(p.links, A); ents = fade(p.ents, A); pk = fade(pk, A);
        over += fade(p.over, A) + pill(BOT_SAY.x, BOT_SAY.y, 'round ' + (r + 1) + ': ask · run · result', 'violet', A * inA(lt, L[0] + .3));
        over += fade(rail('again and again, until the task is done', 'sand', inA(lt, L[0]), 0), A);
        over += pill(RX, RY[2], 'an agent', 'mint', A * inA(lt, at(L, 1, .2)));
        over += fade(rail('a model that runs tools in a loop to reach a goal', 'mint', inA(lt, at(L, 1, .4)), 2), A);
      }
      if (two) {
        var pick = Math.floor(Math.max(0, lt - L[3] - .4) / 1.4) % 3, on = lt >= L[3] + .4;
        ents += fade(D.Conveyor({ x: W.belt.x, y: W.belt.y, cells: 8, axis: 'U', items: ['blue', 'green', 'orange'], highlight: lt < L[3] }), B) +
          fade(D.Signpost({ x: W.post.x, y: W.post.y, highlight: lt >= L[3], arms: [{ dir: 'V', label: 'look', on: on && pick === 0 }, { dir: '-U', label: 'pay', on: on && pick === 1 }, { dir: 'U', label: 'reply', on: on && pick === 2 }] }), inA(lt, L[3]));
        over += fade(name(W.belt, 'A workflow: your code sets the steps', null, t(lt < L[3])), B) + fade(name(W.post, 'An agent: the model picks', null, t(lt >= L[3])), inA(lt, L[3]));
        over += rail('a workflow is different', 'sand', B * outA(lt, L[3]), 0);
        over += rail('if you know Temporal', 'violet', inA(lt, L[3]), 0);
        over += pill(W.belt.x, 112, 'activities in an order that you wrote', 'sand', inA(lt, at(L, 3, .35)));
        over += pill(W.post.x, 112, 'the next activity, picked at runtime', 'violet', inA(lt, at(L, 3, .7)));
      }
      return { links: links, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var two = lt >= L[2], A = outA(lt, L[2]), B = inA(lt, L[2] + .3), over = '', links = '', ents = '', pk = '';
      if (!two || A > 0) {
        ents = fade(D.Scales({ x: 0, y: -42, tilt: -1, left: 'green', right: 'orange', highlight: true }), A);
        over += fade(pill(-98, 21, 'Workflow', 'mint', 1) + pill(84, -70, 'Agent', 'violet', 1), A);
        over += fade(rail('does every feature need an agent?', 'ink', inA(lt, L[0]), 0), A);
        over += pill(-262, -104, 'cheaper · faster · easier to test', 'mint', A * inA(lt, at(L, 0, .4)));
        over += pill(RX, RY[1], 'open tasks: the next step depends', 'violet', A * inA(lt, L[1] + .2));
        over += pill(RX, RY[2], 'on what the model finds', 'violet', A * inA(lt, L[1] + .6));
        over += fade(rail('In companies, most agents are really workflows.', 'mint', inA(lt, at(L, 1, .55)), 2), A);
      }
      if (two) {
        var retry = lt >= L[3], twice = lt >= at(L, 3, .72), stop = at(L, 2, .62);
        var p = trip(lt, { cust: false, tool: 1, pay: 1, rows: twice ? 2 : 1, status: twice ? ['ok', 'bad'] : (retry ? ['ok'] : null),
          names: { tool: 'Tool: pay bill', pay: 'Payments' }, hi: { app: !retry && lt < stop, tool: retry, pay: twice ? 'danger' : false } });
        var g = legs(p, false), per = 1.9, r = Math.floor(Math.max(0, lt - L[2] - .4) / per);
        if (!retry && lt < stop) pk += seq(lt, L[2] + .4 + r * per, L[2] + .4 + r * per + 1.8, [g.ask[0], g.run[0], g.run[3], g.result[0]]);
        if (retry) pk += chain(lt, L[3] + .2, at(L, 3, .3), [[p.k.at.pts, 'req'], [p.k.tp.pts, 'write']]) + chain(lt, at(L, 3, .3), at(L, 3, .55), [[p.k.at.pts, 'req'], [p.k.tp.pts, 'write']]);
        var f = retry ? 1 : cl((lt - L[2]) / (stop - L[2]));
        ents += fade(p.ents + D.Gauge({ x: Q.gauge.x, y: Q.gauge.y, value: .15 + .8 * f, highlight: !retry && lt >= stop }) +
          D.Coins({ x: Q.coins.x, y: Q.coins.y, stacks: [2 + Math.round(3 * f), 3 + Math.round(6 * f)], highlight: false }), B);
        links += fade(p.links, B);
        over += fade(p.over + name(Q.gauge, 'A step limit', null, t(!retry && lt >= stop)) + name(Q.coins, 'A cost cap', null, 'plain'), B);
        over += rail('an agent needs limits', 'sand', B * outA(lt, L[3]), 0);
        over += pill(BOT_SAY.x, BOT_SAY.y, 'step ' + Math.min(r + 1, 8) + ' of 8', 'violet', B * outA(lt, L[3]) * (lt < stop ? 1 : 0));
        over += pill(BOT_SAY.x, BOT_SAY.y, 'stop: the step limit', 'mint', during(lt, stop, L[3]));
        over += rail('your code retries tool calls', 'sand', inA(lt, L[3]), 0);
        over += pill(RX, RY[2], 'idempotent: two runs, one payment', 'mint', during(lt, at(L, 3, .3), at(L, 3, .72)));
        over += pill(RX, RY[2], 'not idempotent: a retry pays twice', 'danger', inA(lt, at(L, 3, .72)));
      }
      return { links: links, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c1 = at(L, 1, .14), c2 = at(L, 1, .3), c3 = at(L, 1, .72), c4 = at(L, 1, .86);
      var p = trip(lt, { tool: 1, pay: 1, gate: 1, status: lt >= c2 + 1.4 ? ['ok', null, null] : null,
        hi: { cust: lt < L[1], llm: (lt >= L[1] && lt < c1 + .6) || lt >= L[2], gate: lt >= c1 + .6 && lt < c2, tool: lt >= c2 && lt < c3, app: lt >= L[2] } }), over = p.over, g = legs(p, true);
      over += chat(CUST_SAY.x, CUST_SAY.y, 'Did my payment go through?', 'person', inA(lt, L[0] + .2));
      over += rail('back to the payment question', 'ink', during(lt, L[0], L[3]), 0);
      over += rail('next: beyond one agent', 'sand', inA(lt, L[3]), 0);
      over += pill(BOT_SAY.x, BOT_SAY.y, 'get_payment_status · P123', 'violet', during(lt, L[1], c4));
      over += pill(RX, RY[0], 'checks the user', 'sand', inA(lt, c1 + .6));
      over += pill(RX, RY[1], 'runs the lookup', 'sand', inA(lt, c2));
      over += pill(RX, RY[2], 'sends the result back', 'sand', inA(lt, c3));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Yes, payment P123 went through.', 'bot', inA(lt, c4 + .4), { verdict: 'right' });
      over += rail('The model asks. Your code acts.', 'mint', inA(lt, L[2]), 2);
      var pk = seq(lt, L[1], L[1] + .9, g.ask) + seq(lt, c1 + .6, c3, g.run) + seq(lt, c3, c3 + 1, g.result) + seq(lt, c4, c4 + 1.6, g.answer);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(tt) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (tt >= x.start) s = x; }); return s; }
  window.draw = function (tt) {
    var s = sceneAt(tt), lt = tt - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - tt) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
