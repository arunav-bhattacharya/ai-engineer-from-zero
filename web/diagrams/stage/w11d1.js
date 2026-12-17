/* w11d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d1 · Open vs closed models: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Steps 1 and 5 use one layout: Your app -(V, 10 cells)-> the vendor's server (a closed model), Your app -(U, 12)->
   your laptop (open weights), and the model hub (a globe) -(-V, 10)-> your laptop (the download). In step 5, coins
   sit on the U line from the server (the API bill) and on the V line from the laptop, where the hub stood (the GPU bill).
   Step 2 is a Stack (iso): data information, code and weights, the three parts of an open source AI release.
   Step 3 is one V line, 3.5 cells a link: the license form -(V)-> license gate -(V)-> your paid product -(V)-> coins,
   with the open model -(U)-> the gate. Step 4: a podium (a leaderboard) -(U)-> your eval (a table), and an hourglass for the lag.
   Step 6 is a diamond: your cases -(V)-> the open model and -(U)-> the closed model, both -> scales -(U)-> a note.
   All steps are iso. Notes are pills on free cells; the column on the right lists numbers and rules.
   Each step is a run of beats (content/w11d1.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var A = { app: G.app(-196, 0), srv: G.server(-56, -70), dev: G.device(-28, 84), hub: G.globe(112, 14),
    coA: G.coins(56, -14, [2, 5, 9]), coB: G.coins(112, 14, [5, 5, 5]) };
  var L3 = { model: G.model(-140, -28), gate: G.gate(-42, 21), prod: G.app(56, -28), coins: G.coins(154, -77, [4, 7]), lic: G.form(-140, 70) };   // the chain, centred
  var GP = { pod: G.podium(-56, 42), tab: G.table(42, 91, 4, 2), hour: G.hourglass(182, -7) };   // centred, under the notes
  var CH = { tab: G.table(-112, 14, 4, 2), mo: G.model(0, -42), mc: G.model(0, 70), scal: G.scales(112, 14), form: G.form(224, 70) };   // centred, under the notes
  var COL = 300, LCOL = -250;   // the two note columns, 275 px either side of the stage centre (x 25)
  var STEPS = [
    { t: 'Two ways to get a model', short: 'Open source', sec: 0 },
    { t: 'Open weights and open source', short: 'License', sec: 1 },
    { t: 'Read the license', short: 'The gap', sec: 1 },
    { t: 'The quality gap', short: 'Data and cost', sec: 2 },
    { t: 'Data, cost and control', short: 'Choose', sec: 3 },
    { t: 'Choose with your own cases', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function side(items, on, s, from, y0) {   // notes in the left ('L') or right column, 30 px apart from row `from`
    var out = '', x = s === 'L' ? LCOL : COL;
    items.forEach(function (t, i) { out += P({ x: x, y: (y0 === undefined ? -150 : y0) + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }

  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // Steps 1 and 5: your app, the vendor's server and your laptop
  function diamond(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var cost = s === 4, retire = cost && at(2);
    var L = {};
    L.as = D.Connect(A.app, A.srv, { id: 'as', variant: retire ? 'cut' : (now(0) || (s === 4 && now(0)) ? 'solid' : 'dashed') });
    L.ad = D.Connect(A.app, A.dev, { id: 'ad', variant: (s === 0 && at(1)) || (cost && (now(0) || at(2))) ? 'solid' : 'dashed' });
    if (s === 0) L.hd = D.Connect(A.hub, A.dev, { id: 'hd', variant: now(1) ? 'solid' : 'dashed' });
    if (cost && at(1)) {
      L.sc = D.Connect(A.srv, A.coA, { id: 'sc', variant: retire ? 'off' : 'solid' });
      L.dc = D.Connect(A.dev, A.coB, { id: 'dc', variant: 'solid' });
    }
    var hiS = (s === 0 && now(0)) || (cost && now(0)), hiD = (s === 0 && at(1)) || (cost && at(2));
    var ents = D.Server({ x: A.srv.x, y: A.srv.y, units: 2, mat: 'blue', highlight: hiS && !retire, leds: retire ? ['#e5534b', '#e5534b'] : null }) +
      D.Device({ x: A.dev.x, y: A.dev.y, screen: (s === 0 && at(1)) || cost ? 'green' : 'violet', highlight: hiD }) +
      (s === 0 ? D.Globe({ x: A.hub.x, y: A.hub.y, highlight: now(1) }) : '') +
      (cost && at(1) ? D.Coins({ x: A.coA.x, y: A.coA.y, stacks: [2, 5, 9], dim: retire, enter: now(1) }) + D.Coins({ x: A.coB.x, y: A.coB.y, stacks: [5, 5, 5], enter: now(1) }) : '') +
      D.App({ x: A.app.x, y: A.app.y, label: 'app' });
    var over = pill(A.app, 'your app') + P({ x: 70, y: -104, text: retire ? 'vendor: model retired' : 'vendor: closed model', tone: retire ? 'danger' : (hiS ? 'mint' : 'plain') }) +
      pill(A.dev, s === 0 && !at(1) ? 'your laptop' : 'your laptop: open weights', hiD ? 'mint' : 'plain');
    if (s === 0) over += pill(A.hub, 'model hub');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += side([['you never see the model itself', 'sand']], now(0), 'L');
      if (at(1)) over += side([['a file of numbers: about 4 billion', 'violet']], now(1), 'R');
      if (at(2)) over += side([['whoever holds the weights can run the model', 'mint']], now(2), 'R', 1);
      if (now(0)) { go('as', 'q', 'req'); go('as', 'a', 'back', { delay: 1300, back: true }); }
      if (now(1)) { go('hd', 'w', 'write', { duration: 1500 }); go('ad', 'q', 'req', { delay: 1500 }); go('ad', 'a', 'back', { delay: 2800, back: true }); }
      if (now(2)) { go('ad', 'q', 'req'); go('as', 'q2', 'req'); }
    } else {
      if (at(0)) over += side([['vendor logs: up to 30 days', 'sand'], ['nothing leaves your machine', 'mint']], now(0), 'L');
      if (at(1)) over += side([['API: the bill grows with every token', 'sand'], ['GPU: the same each month', 'mint'], ['plus the work to keep it healthy', 'danger']], now(1), 'R');
      if (at(2)) over += side([['fine-tuned GPT-4.x: shut down in January 2027', 'danger']], now(2), 'L', 2) + side([['weights that you hold stay', 'mint']], now(2), 'R', 3);
      if (now(0)) { go('ad', 'q', 'req'); go('as', 'q2', 'req'); }
      if (now(1)) { go('sc', 'c1', 'slow', { duration: 1100 }); go('sc', 'c2', 'slow', { duration: 1100, delay: 900 }); go('dc', 'c3', 'slow', { duration: 1100 }); }
      if (now(2)) go('ad', 'q', 'req');
    }
    return { links: links(L), ents: ents, packets: pk, over: over, anims: anims,
      label: s === 0 ? 'Your app on an isometric floor. Up and to the right, the vendor\'s server holds a closed model: your app sends a request and gets text back. Down and to the right, your laptop runs open weights that came from a model hub as a file of numbers.'
        : 'Your app, the vendor\'s server and your laptop. With a local model the data stays on the laptop; the vendor keeps logs for up to 30 days. Coins by the server grow with every token; coins by the laptop stay the same each month. Then the vendor retires its fine-tuned models, and the link to the server is cut, while your laptop still runs the weights.' };
  }

  // Step 2: the three parts of an open source AI release, as a stack
  function stack(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var gone = at(2);
    var layers = [
      { name: gone ? 'weights (parameters): shipped' : 'weights (parameters)', mat: 'blue', tone: gone ? 'mint' : 'plain' },
      { name: gone ? 'code: not shipped' : 'code: training and running', mat: gone ? 'slab' : 'green', tone: gone ? 'danger' : 'plain' },
      { name: gone ? 'data information: not shipped' : 'data information', mat: gone ? 'slab' : 'purple', tone: gone ? 'danger' : 'plain' }
    ];
    var ents = D.Form({ x: 126, y: -63, title: 'OSI 1.0', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], highlight: now(0), enter: now(0) });
    if (at(1)) ents = D.Stack({ x: -230, y: 40, hu: 40, hv: 40, t: 10, gap: 24, layers: layers, hot: gone ? 0 : null, side: 'right', enter: now(1) }) + ents;
    var over = '';
    over += P({ x: 126, y: G.under(G.form(126, -63)), text: 'Open Source AI Definition 1.0', tone: now(0) ? 'mint' : 'plain' });
    over += side([['use it for any purpose', 'mint'], ['study how it works', 'mint']], now(0), 'L', 0, -110) + side([['change it', 'mint'], ['share it', 'mint']], now(0), 'R', 0, -110);
    if (at(1)) over += side([['open source AI: all three parts, under approved terms', 'sand']], now(1), 'L', 2, -110);
    if (at(2)) over += side([['like a compiled program with no source', 'mint']], now(2), 'R', 2, -110);
    return { links: '', ents: ents, packets: '', over: over, anims: [],
      label: 'A stack of three slabs: data information at the bottom, code in the middle, and the weights on top. Beside it, a form lists the four freedoms of the Open Source AI Definition: use, study, change and share. An open-weights model ships only the top slab, the weights.' };
  }

  // Step 3: the license sets the gate between the open model and your paid product
  function license(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var closed = at(2);
    var L = {};
    L.mg = D.Connect(L3.model, L3.gate, { id: 'mg', variant: 'solid' });
    L.lg = D.Connect(L3.lic, L3.gate, { id: 'lg', variant: 'dashed' });
    L.gp = D.Connect(L3.gate, L3.prod, { id: 'gp', variant: closed ? 'cut' : 'solid' });
    L.pc = D.Connect(L3.prod, L3.coins, { id: 'pc', variant: closed ? 'off' : 'solid' });
    var rows = b === 0 ? [{ label: 'use', mark: 'ok' }, { label: 'change', mark: 'ok' }, { label: 'sell', mark: 'ok' }]
      : b === 1 ? [{ label: 'use', mark: 'ok' }, { label: 'sell', mark: 'ok' }, { label: 'name', mark: 'bad' }]
      : [{ label: 'use', mark: 'ok' }, { label: 'change', mark: 'ok' }, { label: 'sell', mark: 'bad' }];
    var ents = D.Model({ x: L3.model.x, y: L3.model.y, mat: 'green' }) +
      D.Form({ x: L3.lic.x, y: L3.lic.y, title: 'license', rows: rows, highlight: true }) +
      D.Gate({ x: L3.gate.x, y: L3.gate.y, state: closed ? 'closed' : 'open', highlight: closed }) +
      D.App({ x: L3.prod.x, y: L3.prod.y, label: 'product', dim: closed }) +
      D.Coins({ x: L3.coins.x, y: L3.coins.y, stacks: [4, 7], dim: closed });
    var over = pill(L3.model, 'open-weights model') + pill(L3.gate, 'license check', closed ? 'danger' : 'plain') + P({ x: L3.prod.x, y: L3.prod.y - 61, text: 'your paid product' }) +
      pill(L3.coins, 'revenue') + pill(L3.lic, b === 0 ? 'Apache 2.0 or MIT' : b === 1 ? 'Llama 4 Community License' : 'non-commercial', b === 2 ? 'danger' : 'violet');
    if (now(0)) over += side([['permissive: use, change and sell', 'mint']], true, 'L') + side([['keep the license and copyright notices', 'sand']], true, 'R');
    if (now(1)) over += side([['above 700 million monthly users: ask Meta', 'sand']], true, 'L') + side([['show "Built with Llama"', 'sand'], ['model names start with "Llama"', 'sand']], true, 'R');
    if (now(2)) over += side([['the download worked', 'mint']], true, 'L') + side([['a paid product: not allowed', 'danger']], true, 'R');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    go('mg', 'w', 'write');
    if (!closed) { go('gp', 'w2', 'write', { delay: 1200 }); go('pc', 'c', 'slow', { delay: 2400 }); }
    return { links: links(L), ents: ents, packets: pk, over: over, anims: anims,
      label: 'An open-weights model on the left sends its weights through a gate, the license check, to your paid product, which earns coins. A license form below feeds the gate. With Apache 2.0 or MIT the gate is open. With the Llama 4 license it is open with rules. With a non-commercial license the gate closes and the product earns nothing.' };
  }

  // Step 4: the leaderboard is a hint; your eval decides
  function gap(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {};
    if (at(2)) L.pt = D.Connect(GP.pod, GP.tab, { id: 'pt', variant: 'solid' });
    var ents = D.Podium({ x: GP.pod.x, y: GP.pod.y, highlight: now(1) }) + D.Hourglass({ x: GP.hour.x, y: GP.hour.y, highlight: now(0) }) +
      (at(2) ? D.Table({ x: GP.tab.x, y: GP.tab.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: true, enter: now(2) }) : '');
    var over = pill(GP.pod, 'leaderboard', now(1) ? 'mint' : 'plain') + pill(GP.hour, 'about 4 months behind', now(0) ? 'mint' : 'plain');
    over += side([['Epoch AI, May 2026: open trails closed', 'sand']], now(0), 'L');
    if (at(1)) over += enterG(now(1), P({ x: GP.pod.x, y: GP.pod.y - 38, text: 'top closed: 58', tone: 'violet' }) + P({ x: GP.pod.x - 122, y: GP.pod.y + 14, text: 'top open: 46', tone: 'sand' }) + P({ x: GP.pod.x - 20, y: GP.pod.y - 86, text: 'Intelligence Index, October 2026', tone: 'plain' }));
    if (at(2)) {
      over += pill(GP.tab, 'your eval decides', 'mint');
      over += side([['weak spot: long context', 'danger'], ['weak spot: context inside agents', 'danger'], ['weak spot: tests unlike the training data', 'danger']], now(2), 'R');
      over += side([['narrow jobs: the gap often does not matter', 'mint']], now(2), 'L', 1);
    }
    var pk = '', anims = [];
    if (now(2)) { pk += K({ id: 'h', kind: 'mine' }); anims.push(['pt', 'h', { duration: 1300 }]); }
    return { links: links(L), ents: ents, packets: pk, over: over, anims: anims,
      label: 'A leaderboard podium and an hourglass. The best open models trail the best closed ones by about four months. On one index the top closed model scored 58 and the top open model 46. A link runs from the podium to a table of your own cases, which decides, because averages hide weak spots.' };
  }

  // Step 6: the same cases through both candidates, weighed on the scales
  function choose(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {};
    L.to = D.Connect(CH.tab, CH.mo, { id: 'to', variant: now(0) ? 'solid' : 'dashed' });
    L.tc = D.Connect(CH.tab, CH.mc, { id: 'tc', variant: now(0) ? 'solid' : 'dashed' });
    L.os = D.Connect(CH.mo, CH.scal, { id: 'os', variant: at(1) ? 'solid' : 'dashed' });
    L.cs = D.Connect(CH.mc, CH.scal, { id: 'cs', variant: at(1) ? 'solid' : 'dashed' });
    if (at(2)) L.sf = D.Connect(CH.scal, CH.form, { id: 'sf', variant: 'solid' });
    var ents = D.Table({ x: CH.tab.x, y: CH.tab.y, rows: 4, cols: 2, highlight: now(0) }) +
      D.Model({ x: CH.mo.x, y: CH.mo.y, mat: 'green' }) + D.Model({ x: CH.mc.x, y: CH.mc.y, mat: 'blue' }) +
      D.Scales({ x: CH.scal.x, y: CH.scal.y, tilt: 0, left: 'green', right: 'blue', highlight: now(1) }) +
      (at(2) ? D.Form({ x: CH.form.x, y: CH.form.y, title: 'decision', rows: [{ label: 'data' }, { label: 'license' }, { label: 'cost' }], highlight: true, enter: now(2) }) : '');
    var over = P({ x: CH.tab.x, y: CH.tab.y - 46, text: '20 to 50 real cases', tone: now(0) ? 'mint' : 'plain' }) + pill(CH.mo, 'open model, local', 'plain', 4) + pill(CH.mc, 'closed model, API', 'plain', 4) +
      pill(CH.scal, 'compare', now(1) ? 'mint' : 'plain');
    if (at(1)) over += side([['accuracy on your cases', 'mint'], ['seconds per request', 'mint']], now(1), 'L', 1) + side([['cost per 1,000 requests', 'mint'], ['then: hosting, on-call time, license review', 'sand']], now(1), 'R', 1);
    if (at(2)) {
      over += pill(CH.form, 'decision note');
      over += enterG(now(2), P({ x: 25, y: -150, text: 'example prices: they meet at about 3 million messages a month', tone: 'sand' })) + side([['many teams use both, behind llm.py', 'mint']], now(2), 'R', 3);   // the wide note: centred above the hub
    }
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (now(0)) { go('to', 'c1', 'mine'); go('tc', 'c2', 'mine'); }
    if (now(1)) { go('os', 'r1', 'back'); go('cs', 'r2', 'back'); }
    if (now(2)) go('sf', 'd', 'mine');
    return { links: links(L), ents: ents, packets: pk, over: over, anims: anims,
      label: 'A table of 20 to 50 real cases feeds two models: an open model that runs locally and a closed model behind an API. Both send their results to a pair of scales, which compares accuracy, seconds per request and cost per 1,000 requests. The scales feed a decision note.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 0 || s === 4) return diamond(s, b);
    if (s === 1) return stack(b);
    if (s === 2) return license(b);
    if (s === 3) return gap(b);
    return choose(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hold = s === 0 ? [['Only the vendor', 'warn'], ['You: a file on your laptop', 'good'], ['Whoever has the file', 'good']][b]
      : s === 1 ? ['You: the weights only', 'good'] : s === 2 ? ['You: a download', 'good'] : s === 3 ? ['Both kinds exist', 'good']
      : s === 4 ? (b < 2 ? ['You, or the vendor', 'warn'] : ['You keep yours', 'good']) : ['Both, behind one helper', 'good'];
    var may = s === 0 ? ['Not checked yet', 'warn']
      : s === 1 ? [['Four freedoms, if open source', 'warn'], ['Needs data, code and weights', 'warn'], ['Weights alone: open weights', 'warn']][b]
      : s === 2 ? [['Use, change and sell', 'good'], ['Sell, with Llama rules', 'warn'], ['No paid product', 'bad']][b]
      : s === 5 ? ['Checked: license review', 'good'] : ['Set by each license', 'warn'];
    var pick = s < 2 ? ['Too early to say', 'warn'] : s === 2 ? ['Read the license first', 'warn']
      : s === 3 ? [['Closed: about 4 months ahead', 'warn'], ['Closed: 58 against 46', 'warn'], ['Your own eval decides', 'good']][b]
      : s === 4 ? [['Data rules can decide', 'warn'], ['Volume decides the cost', 'warn'], ['A vendor can retire a model', 'bad']][b]
      : [['The same cases for each', 'warn'], ['Accuracy, speed and cost', 'good'], ['Often both kinds', 'good']][b];
    return [['Who holds the weights?', hold[0], hold[1]], ['What may you do with it?', may[0], may[1]], ['Which one to pick?', pick[0], pick[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d1', title: 'Open vs closed models', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['weights file', '#5d5466', 1], ['test case', '#b79ce6'], ['cost', '#efb041']],
    viewBox: [-415, -175, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.183, "beats": [{"t": 0.5, "d": 6.234, "text": "Your app sends a request to the API of the vendor, and text comes back. You never see the model itself."}, {"t": 7.484, "d": 6.493, "text": "An open-weights model arrives as a file of numbers. You download it once, and it runs on your laptop."}, {"t": 14.726, "d": 6.156, "text": "Those numbers are the weights, the values that the model learned in training. Whoever holds the weights can run the model."}], "rule": ["insight", "Key idea", "Whoever holds the weights can run the model."]}, {"dur": 23.41, "beats": [{"t": 0.5, "d": 6.821, "text": "The open source AI definition of OSI grants four freedoms: use it, study it, change it and share it."}, {"t": 8.071, "d": 5.724, "text": "To meet that bar, a release shares three parts: data information, code, and the weights."}, {"t": 14.545, "d": 7.565, "text": "An open-weights model ships only the top part. Like a compiled program with no source, you can run it, and you cannot build it again."}], "rule": ["tip", "Tip", "Say \"open weights\" for a model that ships only its weights."]}, {"dur": 25.116, "beats": [{"t": 0.5, "d": 7.596, "text": "Apache 2.0 and MIT are permissive. You may use the model, change it and sell with it, and you keep the notices."}, {"t": 8.846, "d": 8.029, "text": "Llama 4 has its own license. Above 700 million monthly users, you need a separate license, and names must start with Llama."}, {"t": 17.625, "d": 6.191, "text": "Some models say non-commercial. Then the gate to your paid product stays closed, even though the download worked."}], "rule": ["warn", "Watch out", "\"I can download it\" does not mean \"I can put it in a paid product\"."]}, {"dur": 26.709, "beats": [{"t": 0.5, "d": 6.428, "text": "Epoch AI found that the best open models trail the best closed ones by about 4 months on average."}, {"t": 7.678, "d": 8.358, "text": "On one leaderboard in December 2026, the top open model scored 47 and the top closed model scored 65."}, {"t": 16.787, "d": 8.622, "text": "Averages hide weak spots: long context, context inside agents, and tests unlike the training data. Your own eval decides."}], "rule": ["insight", "Key idea", "An average hides weak spots. Your own eval decides."]}, {"dur": 31.382, "beats": [{"t": 0.5, "d": 8.891, "text": "Data first. With a local model, nothing leaves your machine. A vendor can keep logs for abuse monitoring for up to 30 days."}, {"t": 10.141, "d": 8.917, "text": "Cost next. The bill for an API grows with every token. A GPU costs the same each month, plus the work to keep it healthy."}, {"t": 19.807, "d": 10.275, "text": "Then control. A vendor can retire a model: fine-tuned GPT-4.x models shut down in January 2027. Weights that you hold stay."}], "rule": ["warn", "Watch out", "The work to run a model yourself can cost more than the savings."]}, {"dur": 27.31, "beats": [{"t": 0.5, "d": 5.752, "text": "Run the same 20 to 50 real cases through each candidate, the open one and the closed one."}, {"t": 7.002, "d": 10.516, "text": "Compare three numbers: accuracy, seconds per request and cost per 1,000 requests. Then add hosting, on-call time and license review."}, {"t": 18.268, "d": 7.743, "text": "With example prices, the two costs meet at about 3 million messages a month. Many teams use both, behind one helper."}], "rule": ["next", "Next", "Lesson 94: Running models locally runs open models on your own Mac, and asks whether they fit."]}]} };
  window.LESSON_STAGE = keep;
})();
