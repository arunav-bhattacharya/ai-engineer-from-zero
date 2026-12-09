/* House 3D frames for "A restart in the middle of a payment" (w14d3-replay).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The platform (as in w14d3-workflow): customer -U-> router -V-> fixed flow, router -U-> agent -V-> payments API.
   A retry: a client -V-> the payments API -U-> its payments log. The obvious plan: the agent -V-> the payment tool -U->
   the payments API -V-> the payments log. The hospital: nurse -V-> patient, nurse -U-> chart -V-> next nurse -(-U)->
   patient. One step: the pay Activity -V-> the payments API -U-> the stored payments (w14/pay_step.py: PAY-0001 twice and
   1 stored; with the attempt number in the key, PAY-0002 and 2 stored). Durable execution: the worker -V-> the history,
   the worker -U-> the pay tool -V-> the payments API. Limits: the history -(-U)-> the payments API, an approver -U-> a
   gate <-V- the history, the history -(-V)-> v1 and -U-> v2 (rainbow deployment, Anthropic, 2025). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Start again?', analogy: 'The chart', predict: 'Make a guess', name: 'Durable execution', guard: 'Three limits', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  var RED = ['#e06666', '#e06666', '#e06666'];

  // layouts (top-face centres on grid nodes)
  var R = { cust: G.person(-280, -28), router: G.signpost(-168, 28), fixed: G.app(-56, -28), agent: G.person(-56, 84), api: G.app(56, 28) };
  var F = { client: G.person(-280, 56), api: G.app(-168, 0), log: G.ledger(-56, 56) };
  var B = { agent: G.person(-280, 28), tool: G.tool(-168, -28), api: G.app(-56, 28), log: G.ledger(56, 84) };
  var H = { nurse: G.person(-280, 28), pat: G.person(-168, -28), chart: G.ledger(-168, 84), next: G.person(-56, 28) };
  var S1 = { act: G.tool(-280, 28), api: G.app(-168, -28), store: G.table(-56, 28, 3, 2) };
  var N = { worker: G.server(-280, 28), hist: G.ledger(-168, -28), tool: G.tool(-168, 84), api: G.app(-56, 28) };
  var Q = { hist: G.ledger(-168, 28), api: G.app(-280, -28), who: G.person(-168, -84), gate: G.gate(-56, -28), v1: G.container(-280, 84), v2: G.container(-56, 84) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var crash = on(1) && lt >= L[1] + 3.2;
      var Lk = { cr: D.Connect(R.cust, R.router, { variant: 'solid' }), rf: D.Connect(R.router, R.fixed, { variant: 'solid' }),
        ra: D.Connect(R.router, R.agent, { variant: 'solid' }), ap: D.Connect(R.agent, R.api, { variant: crash ? 'cut' : 'solid' }) };
      var ents = D.Person({ x: R.cust.x, y: R.cust.y, role: 'customer', face: 'right' }) +
        D.Signpost({ x: R.router.x, y: R.router.y, arms: [{ dir: 'V', label: 'flow' }, { dir: 'U', label: 'agent', on: on(1) }] }) +
        D.App({ x: R.fixed.x, y: R.fixed.y, dim: on(1) }) +
        D.Person({ x: R.agent.x, y: R.agent.y, role: 'bot', face: 'right', highlight: on(1) && !crash, dim: crash && !on(2) }) +
        fade(D.App({ x: R.api.x, y: R.api.y, highlight: on(2) }), inA(lt, L[1] - .2));
      var over = name(R.cust, 'customer') + name(R.router, 'router') + above(R.fixed, 'fixed flow') + name(R.agent, 'agent', on(1) ? 'mint' : 'plain') +
        fade(name(R.api, 'payments API'), inA(lt, L[1]));
      over += rail('Router, fixed flows, one agent', 'ink', span(lt, .3, L[1]));
      over += rail('The agent pays a bill', 'ink', span(lt, L[1] + .3, L[2]));
      over += fade(P({ x: R.agent.x - 70, y: R.agent.y + 64, text: 'restart', tone: 'danger' }), inA(lt, L[1] + 3.2));
      over += rail('How do you stop a second charge?', 'violet', inA(lt, L[2] + .3));
      var pk = loop(Lk.cr.pts, lt, .6, L[1], 1, 'req', false, .3) + loop(Lk.ra.pts, lt, L[1] + .2, L[1] + 2, 1, 'req', false, 9) +
        loop(Lk.ap.pts, lt, L[1] + 1.4, L[1] + 3, 1, 'mine', false, 9) + loop(Lk.ap.pts, lt, L[2] + .4, 99, 1.1, 'poison', false, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var lost = on(1) && lt >= L[1] + 1.6 && !on(2);
      var Lk = { ca: D.Connect(F.client, F.api, { heads: 'both', variant: lost ? 'cut' : 'solid' }), al: D.Connect(F.api, F.log, { variant: 'solid' }) };
      var ents = D.Person({ x: F.client.x, y: F.client.y, role: 'person', face: 'right', hold: 'laptop', highlight: on(1) && !on(2) }) +
        D.App({ x: F.api.x, y: F.api.y, highlight: on(2) }) +
        D.Ledger({ x: F.log.x, y: F.log.y, rows: on(1) ? 1 : 0, highlight: on(2) && lt >= L[2] + 2.4 });
      var over = name(F.client, 'client') + above(F.api, 'payments API') + name(F.log, 'payments: ' + (on(1) ? '1' : '0'), on(2) && lt >= L[2] + 2.4 ? 'mint' : 'plain');
      over += rail('What you know: a retry in a payments API', 'ink', inA(lt, .3));
      over += col([['request 1, key A', 'plain'], ['the reply: lost', 'danger'], ['request 2, key A', 'sand']], 250, -64, lt, L[1] + .3, 1.6);
      over += col([['key A: found', 'mint'], ['the first result comes back', 'mint']], 250, 52, lt, L[2] + .3, 1.6);
      over += rail('One key, one charge', 'violet', inA(lt, L[2] + 3.4), 1);
      var pk = ride(Lk.ca.pts, lt, L[1] + .2, 1, 'req') + ride(Lk.al.pts, lt, L[1] + 1.2, .8, 'mine') + ride(Lk.ca.pts, lt, L[1] + 1.6, .9, 'poison', true) +
        loop(Lk.ca.pts, lt, L[1] + 4.2, L[2] + 1.4, 1, 'req', false, 9) + loop(Lk.ca.pts, lt, L[2] + 1.6, 99, 1, 'back', true, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var crash = lt >= .9 + 4 && !on(1), twice = on(2);
      var Lk = { at: D.Connect(B.agent, B.tool, { variant: 'solid' }), ta: D.Connect(B.tool, B.api, { variant: 'solid' }), al: D.Connect(B.api, B.log, { variant: 'solid' }) };
      var ents = D.Person({ x: B.agent.x, y: B.agent.y, role: 'bot', face: 'right', highlight: on(1) && !twice, dim: crash }) +
        D.Tool({ x: B.tool.x, y: B.tool.y, highlight: on(1) && !twice }) +
        D.App({ x: B.api.x, y: B.api.y }) +
        D.Ledger({ x: B.log.x, y: B.log.y, rows: twice ? 2 : 1, highlight: twice });
      var over = name(B.agent, 'agent') + above(B.tool, 'payment tool', 'plain', 44) + name(B.api, 'payments API') + name(B.log, 'payments: ' + (twice ? '2' : '1'), twice ? 'danger' : 'plain');
      over += fade(P({ x: B.agent.x, y: B.agent.y - 62, text: 'run state: in memory', tone: 'sand' }), span(lt, .4, 4.6));
      over += fade(P({ x: B.agent.x, y: B.agent.y - 62, text: 'restart: start from the top', tone: 'danger' }), span(lt, 4.6, L[2]));
      over += rail('The obvious plan: keep the run in memory', 'sand', inA(lt, .3));
      over += col([['plan again', 'plain'], ['read the bill again', 'plain'], ['pay again', 'danger']], 250, -64, lt, L[1] + .3, 1.1);
      over += rail('The customer pays twice', 'danger', inA(lt, L[2] + 2.4), 1);
      over += fade(P({ x: 250, y: 52, text: 'memory goes away with the process', tone: 'violet' }), inA(lt, L[3] + .3));
      var pk = ride(Lk.at.pts, lt, .6, 1, 'req') + ride(Lk.ta.pts, lt, 1.6, 1, 'req') + ride(Lk.al.pts, lt, 2.6, 1, 'mine') +
        ride(Lk.at.pts, lt, L[1] + .3, 1, 'req') + ride(Lk.ta.pts, lt, L[1] + 1.4, 1, 'req') + ride(Lk.al.pts, lt, L[1] + 2.5, 1, 'poison');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var skip = on(2);
      var Lk = { np: D.Connect(H.nurse, H.pat, { variant: 'solid' }), nc: D.Connect(H.nurse, H.chart, { variant: 'solid' }),
        cn: D.Connect(H.chart, H.next, { variant: skip ? 'solid' : 'dashed' }), xp: D.Connect(H.next, H.pat, { variant: skip ? 'dashed' : 'off' }) };
      var ents = D.Person({ x: H.nurse.x, y: H.nurse.y, role: 'person', shirt: 'green', face: 'right', highlight: on(1) && !skip, dim: skip }) +
        D.Person({ x: H.pat.x, y: H.pat.y, role: 'customer', face: 'left' }) +
        D.Ledger({ x: H.chart.x, y: H.chart.y, rows: on(1) ? 3 : 2, highlight: on(3) && lt < L[3] + 3 }) +
        D.Person({ x: H.next.x, y: H.next.y, role: 'person', shirt: 'green', face: 'left', highlight: skip && !on(3) });
      var over = name(H.nurse, 'nurse') + above(H.pat, 'patient', 'plain', 48) + name(H.chart, 'chart') + name(H.next, 'next nurse', skip ? 'mint' : 'plain');
      over += rail('A change of shift', 'ink', span(lt, .3, L[4]));
      over += fade(P({ x: G.pathMid(Lk.xp.pts)[0] + 44, y: G.pathMid(Lk.xp.pts)[1] - 28, text: 'on the chart: skip', tone: 'mint' }), span(lt, L[2] + 1.4, L[3]));
      over += col([['chart = event history', 'violet'], ['a line = a finished step', 'violet'], ['next nurse = worker after the restart', 'violet']], 250, -64, lt, L[3] + .3, 1.5);
      over += rail('Where it breaks: a workflow cannot see the payment in flight', 'danger', inA(lt, L[4] + .3));
      over += fade(P({ x: 250, y: 52, text: 'so that step needs a key', tone: 'sand' }), inA(lt, L[4] + 4));
      var pk = loop(Lk.np.pts, lt, L[1] + .2, L[2], 1, 'mine', false, 9) + loop(Lk.nc.pts, lt, L[1] + 1.2, L[2], 1, 'req', false, 9) +
        loop(Lk.cn.pts, lt, L[2] + .2, L[3], 1.1, 'back', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bad = on(2), shown = on(4);
      var Lk = { aa: D.Connect(S1.act, S1.api, { variant: 'solid' }), as: D.Connect(S1.api, S1.store, { variant: 'solid' }) };
      var rows = !on(1) ? 0 : (shown ? 2 : 1);
      var ents = D.Tool({ x: S1.act.x, y: S1.act.y, highlight: on(1) && !bad }) + D.App({ x: S1.api.x, y: S1.api.y }) +
        D.Table({ x: S1.store.x, y: S1.store.y, rows: 3, cols: 2, status: [rows > 0 ? 'ok' : '', rows > 1 ? 'bad' : '', ''], highlight: shown && !on(5) });
      var over = name(S1.act, 'schedule_payment') + above(S1.api, 'payments API', 'plain', 44) + name(S1.store, 'payments stored: ' + rows, shown ? 'danger' : on(1) ? 'mint' : 'plain');
      over += rail('One step: pay, crash, retry', 'ink', span(lt, .3, L[3]));
      over += fade(P({ x: 250, y: -64, text: bad ? 'key: Run ID + Activity ID + attempt' : 'key: Run ID + Activity ID', tone: bad ? 'sand' : 'mint' }), inA(lt, L[1] + .3));
      over += fade(P({ x: 250, y: -30, text: 'retry: PAY-0001', tone: 'mint' }), span(lt, L[1] + 3, L[2]));
      over += rail('Make a guess: how many payments are stored?', 'sand', span(lt, L[3] + .3, L[4]), 1);
      over += fade(P({ x: 250, y: -30, text: 'retry: PAY-0002', tone: 'danger' }), inA(lt, L[4] + .4));
      over += fade(P({ x: 250, y: 4, text: 'the attempt number changes on every retry', tone: 'danger' }), inA(lt, L[4] + 1.8));
      over += rail('Never put the attempt number in a key', 'violet', inA(lt, L[5] + .3));
      var pk = loop(Lk.aa.pts, lt, L[1] + .2, L[2], 1, 'req', false, .8) + loop(Lk.as.pts, lt, L[1] + .9, L[2], 1, 'mine', false, .8) +
        ride(Lk.aa.pts, lt, L[4] + .1, 1, 'req') + ride(Lk.as.pts, lt, L[4] + 1, 1, 'poison');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var down = on(2) && lt < L[2] + 1.6;
      var Lk = { wh: D.Connect(N.worker, N.hist, { heads: 'both', variant: 'solid' }), wt: D.Connect(N.worker, N.tool, { variant: 'solid' }), ta: D.Connect(N.tool, N.api, { variant: 'solid' }) };
      var ents = D.Server({ x: N.worker.x, y: N.worker.y, leds: down ? RED : null, highlight: on(2) && !down && !on(3) }) +
        D.Ledger({ x: N.hist.x, y: N.hist.y, rows: on(1) ? 4 : 3, highlight: on(2) && !down && !on(3) }) +
        D.Tool({ x: N.tool.x, y: N.tool.y, highlight: on(3) }) + D.App({ x: N.api.x, y: N.api.y });
      var over = name(N.worker, down ? 'worker: restart' : 'worker', down ? 'danger' : 'plain') + above(N.hist, 'event history', on(2) ? 'mint' : 'plain', 34) +
        name(N.tool, 'pay: an Activity') + name(N.api, 'payments API');
      over += rail('Durable execution: progress saved step by step', 'violet', inA(lt, .3));
      over += col([['model call: an Activity', 'plain'], ['tool call: an Activity', 'plain'], ['retries and timeouts', 'sand']], 250, -64, lt, L[1] + .3, 1.4);
      over += fade(P({ x: 250, y: 52, text: 'replay: read each finished step', tone: 'mint' }), inA(lt, L[2] + 2));
      over += fade(P({ x: 250, y: 86, text: 'the step in flight: the same key', tone: 'mint' }), inA(lt, L[3] + 1.6));
      var pk = loop(Lk.wh.pts, lt, L[1] + .2, L[2], 1.1, 'mine', false, .8) + loop(Lk.wh.pts, lt, L[2] + 1.6, L[3], 1, 'back', true, .3) +
        loop(Lk.wt.pts, lt, L[3] + .3, 99, 1, 'req', false, .8) + loop(Lk.ta.pts, lt, L[3] + 1.2, 99, 1, 'req', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ha: on(1) ? D.Connect(Q.hist, Q.api, { variant: 'solid' }) : null,
        wg: on(2) ? D.Connect(Q.who, Q.gate, { variant: 'dashed' }) : null, hg: on(2) ? D.Connect(Q.hist, Q.gate, { variant: 'solid' }) : null,
        h1: on(3) ? D.Connect(Q.hist, Q.v1, { variant: 'solid' }) : null, h2: on(3) ? D.Connect(Q.hist, Q.v2, { variant: 'solid' }) : null };
      var ents = D.Ledger({ x: Q.hist.x, y: Q.hist.y, rows: 5 }) +
        fade(D.App({ x: Q.api.x, y: Q.api.y, highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Person({ x: Q.who.x, y: Q.who.y, role: 'engineer', face: 'right' }), inA(lt, L[2])) +
        fade(D.Gate({ x: Q.gate.x, y: Q.gate.y, state: 'closed', highlight: on(2) && !on(3) }), inA(lt, L[2])) +
        fade(D.Container({ x: Q.v1.x, y: Q.v1.y, label: 'v1', highlight: on(3) }), inA(lt, L[3])) +
        fade(D.Container({ x: Q.v2.x, y: Q.v2.y, label: 'v2', highlight: on(3) }), inA(lt, L[3] + .3));
      var over = name(Q.hist, 'the workflow') + rail('Three limits', 'ink', inA(lt, .3));
      over += fade(above(Q.api, 'the API must keep the key', 'sand', 44), inA(lt, L[1] + .3));
      if (Lk.wg) { var wm = G.pathMid(Lk.wg.pts); over += fade(P({ x: wm[0] + 14, y: wm[1] - 30, text: 'a Signal', tone: 'plain' }), inA(lt, L[2] + .3)); }
      over += fade(P({ x: Q.gate.x + 40, y: G.under(Q.gate), text: 'silence: a timeout, never an approval', tone: 'danger' }), inA(lt, L[2] + 4));
      over += fade(name(Q.v1, 'v1: the runs in flight'), inA(lt, L[3] + .3)) + fade(name(Q.v2, 'v2: new runs'), inA(lt, L[3] + .6));
      over += rail('Rainbow deployment: old and new side by side', 'violet', inA(lt, L[3] + 3.6), 1);
      var pk = (Lk.ha ? loop(Lk.ha.pts, lt, L[1] + .3, L[2], 1, 'req', false, .8) : '') + (Lk.wg ? loop(Lk.wg.pts, lt, L[2] + 1.2, L[3], 1.2, 'msg', false, 1.4) : '') +
        (Lk.h1 ? loop(Lk.h1.pts, lt, L[3] + .4, 99, 1.1, 'mine', false, .8) : '') + (Lk.h2 ? loop(Lk.h2.pts, lt, L[3] + .8, 99, 1.1, 'req', false, .8) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wh: D.Connect(N.worker, N.hist, { heads: 'both', variant: 'solid' }), wt: D.Connect(N.worker, N.tool, { variant: 'solid' }), ta: D.Connect(N.tool, N.api, { variant: 'solid' }) };
      var ents = D.Server({ x: N.worker.x, y: N.worker.y }) + D.Ledger({ x: N.hist.x, y: N.hist.y, rows: 5, highlight: on(1) && !on(2) }) +
        D.Tool({ x: N.tool.x, y: N.tool.y }) + D.App({ x: N.api.x, y: N.api.y, highlight: on(1) && !on(2) });
      var over = name(N.worker, 'worker') + above(N.hist, 'event history', 'plain', 34) + name(N.tool, 'pay') + name(N.api, 'payments API');
      over += rail('How do you stop a second charge?', 'violet', span(lt, .3, L[2]));
      over += col([['finished steps: skipped', 'mint'], ['the retry: the first result', 'mint']], 250, -64, lt, L[1] + .3, 2);
      over += rail('Save every step, and key every write', 'ink', inA(lt, L[2] + .3));
      over += fade(P({ x: 0, y: 182, text: 'next: tools behind a gateway', tone: 'sand' }), inA(lt, L[3] + .3));
      var pk = loop(Lk.wh.pts, lt, .6, 99, 1.1, 'back', true, .6) + loop(Lk.ta.pts, lt, L[1] + .4, 99, 1.1, 'req', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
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
