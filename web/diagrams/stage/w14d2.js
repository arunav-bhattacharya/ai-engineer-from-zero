/* w14d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d2 · System design: RAG chatbot at scale: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The request path as a zigzag: the customer -(U)-> the gateway -(V)-> the router (a small model) -(U)-> retrieval
   -(V)-> the model -(U)-> the output checks. Offline, under it: the docs -(V)-> the embedder -(V)-> retrieval, and
   the checks -(U)-> the evals. Names of the top row sit above; the others sit below.
   Step 1 runs the clock; step 2 does the math; step 3 puts the tenant filter inside retrieval; step 4 adds layers and
   trips the semantic cache; step 5 fails the provider and hands off to a person; step 6 cites three real designs.
   Numbers: 1M conversations a day, 4 turns, 46/s; $60,000 a day with no cache, $15,540 cached and routed (example
   prices: Sonnet 5.5 $2/$10, cache reads $0.10, Haiku 5.5 $0.10/$0.50 per million); Start tier 2M input tokens a minute.
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    user: G.person(-364, -56), gate: G.gate(-252, 0), router: G.model(-140, -56), vdb: G.vdb(-28, 0),
    model: G.model(84, -56), checks: G.form(196, 0), embed: G.embedder(-140, 56), docs: G.docs(-252, 112),
    evals: G.scales(308, 56), side: G.gauge(308, -56), human: G.person(308, -56)
  };
  var STEPS = [
    { t: 'A clock for 50 minutes', short: 'The math, out loud', sec: 0 },
    { t: 'The math, out loud', short: 'The filter goes inside', sec: 1 },
    { t: 'The filter goes inside', short: 'Layers, then one deep dive', sec: 2 },
    { t: 'Layers, then one deep dive', short: 'When parts fail', sec: 3 },
    { t: 'When parts fail', short: 'Three real designs', sec: 4 },
    { t: 'Three real designs', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  var UP = { user: 1, router: 1, model: 1, human: 1 };  // the top row: names go above

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-250, -160, items, on, from); }
  function right(items, on, from) { return list(190, -160, items, on, from); }
  function py(k, n) { var o = O[k]; return UP[k] ? o.y - 40 - 26 * n : G.under(o) + 26 * n; }
  function tag(k, text, tone, on) { return enterG(on, P({ x: O[k].x, y: py(k, 1), text: text, tone: tone })); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { user: 'customer', gate: 'gateway', router: 'router', vdb: 'retrieval', model: 'model', checks: 'checks',
    embed: 'ingest', docs: 'docs', evals: 'evals', side: 'rate limit', human: 'human agent' };
  var CHAIN = [['user', 'gate'], ['gate', 'router'], ['router', 'vdb'], ['vdb', 'model'], ['model', 'checks'],
    ['docs', 'embed'], ['embed', 'vdb'], ['checks', 'evals'], ['checks', 'human']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {}, show = { side: s === 1 && at(2), human: s === 4 && at(1) };
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    var Dm = function (ks) { ks.forEach(function (k) { dim[k] = true; }); };
    if (s === 0) H([['user', 'gate'], ['router', 'vdb', 'embed'], ['checks', 'evals']][b]);
    if (s === 1) { Dm(['docs', 'embed', 'evals']); H([['gate', 'router'], ['model'], ['router', 'side']][b]); }
    if (s === 2) { Dm(['evals']); H([['gate', 'router'], ['vdb'], ['vdb', 'model']][b]); }
    if (s === 3) { Dm(['docs']); H([['gate', 'checks'], ['router'], ['vdb', 'embed']][b]); }
    if (s === 4) { Dm(b === 2 ? [] : ['docs', 'embed']); if (at(0)) Dm(['model']); H([['router'], ['checks', 'human'], ['evals']][b]); }
    if (s === 5) H([['docs', 'embed', 'evals'], ['vdb'], ['vdb', 'docs']][b]);
    var L = {};
    CHAIN.forEach(function (c) {
      if ((c[1] === 'human' && !show.human)) return;
      var id = c[0] + c[1], solid = !dim[c[0]] && !dim[c[1]];
      var v = solid ? 'solid' : 'dashed';
      if (s === 4 && id === 'vdbmodel') v = 'cut';
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: v });
    });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, highlight: hi.docs, dim: dim.docs }) +
      D.Embedder({ x: O.embed.x, y: O.embed.y, highlight: hi.embed, dim: dim.embed }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user, dim: dim.user }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 2 && b === 0 ? 'closed' : 'open', highlight: hi.gate, dim: dim.gate }) +
      D.Model({ x: O.router.x, y: O.router.y, highlight: hi.router, dim: dim.router }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, hit: (s === 2 && at(1)) || (s === 3 && b === 2) ? ['#cbbae6'] : null, highlight: hi.vdb, dim: dim.vdb }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, dim: dim.model }) +
      D.Form({ x: O.checks.x, y: O.checks.y, highlight: hi.checks, dim: dim.checks }) +
      D.Scales({ x: O.evals.x, y: O.evals.y, tilt: s === 4 && b === 2 ? 1 : 0, highlight: hi.evals, dim: dim.evals }) +
      (show.side ? enterG(now(2), D.Gauge({ x: O.side.x, y: O.side.y, value: 1, highlight: hi.side })) : '') +
      (show.human ? enterG(now(1), D.Person({ x: O.human.x, y: O.human.y, role: 'agent', face: 'left', highlight: hi.human })) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k] || (k === 'side' && !show.side) || (k === 'human' && !show.human)) return '';
      return P({ x: O[k].x, y: py(k, 0), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var m = mover();
    if (s === 0) {
      over += left([['support bot · 1M conversations a day', 'sand'], ['0 to 12 min: questions, frame', 'violet']], now(0));
      if (at(1)) over += right([['12 to 22: the request path', 'violet']], now(1));
      if (at(2)) over += right([['22 to 50: deep dive, stress test, close', 'mint']], now(2), 1);
      if (now(0)) m.go('usergate', 'q', 'req');
      if (now(1)) { m.go('docsembed', 'd', 'write'); m.go('embedvdb', 'd2', 'write', { delay: 1100 }); }
      if (now(2)) m.go('checksevals', 'e', 'back');
    }
    if (s === 1) {
      over += left([['4 turns each: 46 calls a second', 'sand']], now(0));
      if (at(1)) over += left([['$0.015 a call · $60,000 a day', 'danger']], now(1), 1);
      if (at(2)) over += right([['cache + small model for 70%: $15,540', 'mint'], ['input: each model over its limit', 'danger']], now(2));
      if (now(0)) { m.go('usergate', 'q', 'req'); m.go('gaterouter', 'q2', 'req', { delay: 1100 }); }
      if (now(1)) m.go('vdbmodel', 'q', 'mine');
    }
    if (s === 2) {
      if (now(0)) { m.go('usergate', 'q', 'req'); m.go('gaterouter', 'q2', 'req', { delay: 1100 }); m.go('routervdb', 'q3', 'req', { delay: 2200 }); }
      if (at(1)) over += tag('vdb', 'filter: tenant = acme', 'mint', now(1));
      if (at(1)) over += left([['only acme chunks come back', 'mint']], now(1));
      if (now(1)) m.go('vdbmodel', 'c', 'mine');
      if (at(2)) over += right([['prompt rule: only a request', 'danger'], ['unseen text cannot leak', 'mint']], now(2));
    }
    if (s === 3) {
      over += right([['1. context · 2. guardrails', 'sand'], ['3. router, gateway · 4. caches', 'sand']], now(0));
      if (now(0)) over += tag('checks', 'guardrail', 'violet', true);
      if (now(1)) {
        over += enterG(true, S({ x: -300, y: -165, text: 'How do I turn off AutoPay?', from: 'person', tail: 'bl', max: 220 }));
        over += enterG(true, S({ x: -210, y: -125, text: 'Go to Settings, then AutoPay, then pick a date.', from: 'bot', verdict: 'wrong', tail: 'br', max: 320 }));
      }
      if (at(2)) over += tag('vdb', 'recall@k first', 'mint', now(2)) + left([['hybrid search, rerank 50 to 5', 'violet']], now(2));
      if (now(0)) m.go('modelchecks', 'a', 'back');
      if (now(2)) { m.go('docsembed', 'd', 'write'); m.go('embedvdb', 'd2', 'write', { delay: 1100 }); }
    }
    if (s === 4) {
      over += tag('model', 'provider down', 'danger', now(0));
      if (b < 2) over += left([['circuit breaker: calls stop', 'danger'], ['failover: second provider', 'sand']], now(0));
      if (at(1)) over += right([['degraded: search results only', 'sand']], now(1)) + tag('human', 'always works', 'mint', now(1));
      if (now(1)) m.go('checkshuman', 'h', 'req');
      if (at(2)) over += left([['offline: recall@k, faithfulness', 'violet'], ['online: handoffs, cost per answer', 'violet']], true);
      if (now(2)) m.go('checksevals', 'e', 'back');
    }
    if (s === 5) {
      over += left([['Uber: measure, then fix ingestion', 'mint']], now(0));
      if (at(1)) over += right([['Dropbox: keyword search, reranker', 'mint']], now(1));
      if (at(2)) over += left([['LinkedIn: a graph of tickets', 'mint']], now(2), 1);
      if (now(0)) { m.go('docsembed', 'd', 'write'); m.go('checksevals', 'e', 'back', { delay: 600 }); }
      if (now(1)) m.go('routervdb', 'q', 'req');
      if (now(2)) m.go('embedvdb', 'd', 'write');
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The request path of a support chatbot on an isometric floor: a customer message goes through the gateway and a router to retrieval, then to the model and the output checks. Offline, the docs go through ingestion into retrieval, and evals score the answers. The tenant filter runs inside retrieval.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var busy = s === 0 ? ['1M conversations a day', 'good'] : s === 1 && b === 0 ? ['46 calls a second', 'good'] : ['46 a second, 140 at peak', 'good'];
    var cost = s === 0 ? ['Not priced yet', 'warn']
      : s === 1 ? [['Not priced yet', 'warn'], ['$60,000 with no cache', 'bad'], ['$15,540, cached and routed', 'good']][b]
      : s === 4 && b === 2 ? ['Per successful answer', 'good'] : ['$15,540, cached and routed', 'good'];
    var risk = s === 0 ? ['Not asked yet', 'warn']
      : s === 1 ? (b === 2 ? ['Over the rate limit', 'bad'] : ['Not checked yet', 'warn'])
      : s === 2 ? [['Data of other tenants', 'warn'], ['Filtered inside retrieval', 'good'], ['Nothing leaks', 'good']][b]
      : s === 3 ? [['Bad replies, blocked', 'good'], ['A wrong cached answer', 'bad'], ['The right chunk never comes', 'warn']][b]
      : s === 4 ? [['Provider down: failover', 'warn'], ['Both down: search only', 'warn'], ['Measured on and offline', 'good']][b]
      : ['Known from real designs', 'good'];
    return [['How busy is it?', busy[0], busy[1]], ['What does a day cost?', cost[0], cost[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d2', title: 'System design: RAG chatbot at scale', level: 'Intermediate',
    legend: [['a message', '#f3b47f'], ['a chunk', '#b79ce6'], ['an answer', '#9fd28f']],
    viewBox: [-469, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.466, "beats": [{"t": 0.5, "d": 6.537, "text": "A design round gives you a vague prompt and a clock. This prompt: a support chatbot for a card bill-pay product."}, {"t": 7.787, "d": 6.319, "text": "Spend the first 12 minutes on questions and on the frame. Then draw the request path and the paths offline."}, {"t": 14.856, "d": 7.31, "text": "Go deep on one part, stress-test the design, and close in three lines. The plan leaves time for failures and evals."}], "rule": ["insight", "Key idea", "A time plan leaves room for failures and evals."]}, {"dur": 27.856, "beats": [{"t": 0.5, "d": 6.99, "text": "1M conversations a day, at 4 turns each, make 4M calls a day, about 46 calls a second."}, {"t": 8.24, "d": 7.871, "text": "At example prices, one call to Sonnet costs 1.5 cents. With no cache, the bill is $60,000 a day."}, {"t": 16.861, "d": 9.695, "text": "A cached prefix and a small model for 70% of turns bring it to $15,540 a day. Each model still gets more input than its rate limit."}], "rule": ["tip", "Tip", "Say each number as an assumption."]}, {"dur": 21.548, "beats": [{"t": 0.5, "d": 4.964, "text": "One message goes through the gateway and the router. Then it goes into retrieval."}, {"t": 6.214, "d": 5.773, "text": "The tenant filter runs inside the retrieval query. Only the chunks of this customer come back."}, {"t": 12.737, "d": 7.512, "text": "A prompt line that says \"ignore other users\" is only a request. Text that the model never sees cannot leak."}], "rule": ["warn", "Watch out", "A prompt rule is only a request."]}, {"dur": 24.414, "beats": [{"t": 0.5, "d": 8.394, "text": "Add parts in layers: context, then guardrails, then a router and caches. Write actions come last, behind human approval."}, {"t": 9.644, "d": 6.914, "text": "A semantic cache is the least reliable layer. A question that only looks similar gets an old, wrong answer."}, {"t": 17.309, "d": 5.805, "text": "For the deep dive, pick retrieval quality. Measure recall@k before you touch the prompt."}], "rule": ["warn", "Watch out", "A semantic cache can serve a wrong answer fast."]}, {"dur": 24.929, "beats": [{"t": 0.5, "d": 5.667, "text": "The model provider goes down. A circuit breaker stops the calls, and a second provider takes over."}, {"t": 6.917, "d": 6.89, "text": "If both fail, a degraded mode serves search results only. A handoff to a human always works."}, {"t": 14.557, "d": 9.072, "text": "Then name the eval plan. Offline, score recall and faithfulness. Online, watch the handoffs and the cost per successful answer."}], "rule": ["insight", "Key idea", "Name the eval plan before anyone asks."]}, {"dur": 23.057, "beats": [{"t": 0.5, "d": 6.903, "text": "Uber measured its Genie bot first, then fixed ingestion. Acceptable answers rose 27%."}, {"t": 8.153, "d": 5.936, "text": "Dropbox Dash kept keyword search and a reranker, to answer within 1 to 2 seconds."}, {"t": 14.839, "d": 6.918, "text": "LinkedIn kept the structure of its tickets in a graph. The median time to resolve an issue fell 28.6%."}], "rule": ["next", "Next", "Lesson 122: System design: agent platform designs an agent platform."]}]} };
  window.LESSON_STAGE = keep;
})();
