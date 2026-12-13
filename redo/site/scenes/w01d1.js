/* w01d1 · What an AI engineer does: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The main chain runs up the V axis: Training data -V(10)-> Model -V(10)-> Product feature -V(10)-> Customers.
   The ML engineer reaches the model along U (10 cells), and the AI engineer reaches the product along -U (10 cells).
   The API line is a dashed rule along U, halfway between the model and the product: below it, training; above it, products.
   Step 0 adds the data scientist on the right: Business data -U(10)-> Data scientist -(-V)(10)-> Answers.
   Notes sit in two columns 250 px either side of the stage centre (x 20): x -230 and 270, as mirror pairs where two notes
   answer each other. A lone or odd note sits on the centre line, above the objects or below them.
   Each step is a run of beats (content/w01d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    data: G.docs(-252, 98), ml: G.person(-252, -42), model: G.model(-112, 28), app: G.app(28, -42), cust: G.person(168, -112),
    ai: G.person(168, 28), biz: { x: 168, y: -112, a: 34, t: 30 }, ds: G.person(308, -42), ans: G.docs(168, 28),
    ads: G.docs(-252, -42), gate: G.gate(168, 28)
  };
  var CX = 20, LX = -230, RX = 270;
  var STEPS = [
    { t: 'Sort a role by its start and its ship', short: 'The API line', sec: 0 },
    { t: 'The AI engineer starts where the ML engineer stops', short: 'The job ads', sec: 0 },
    { t: 'Most AI engineer ads build on a model', short: 'A typical week', sec: 1 },
    { t: 'Real outputs fill most of the week', short: 'Your background', sec: 2 },
    { t: 'Your backend skills carry over', short: 'Does it need AI?', sec: 3 },
    { t: 'Ask first whether it needs a model', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['data', 'ml', 'model', 'biz', 'ds', 'ans'], ['data', 'ml', 'model', 'app', 'cust', 'ai'], ['ads', 'model', 'app', 'cust'],
    ['cust', 'app', 'logs', 'gate'], ['cust', 'app', 'gate'], ['idea', 'fit', 'code', 'llm']];
  var HI = [[[], [], ['ds'], ['ml']], [['model'], ['ai'], [], []], [['ads'], ['app'], ['model'], ['app']],
    [['logs'], ['gate'], ['cust'], ['gate']], [['app'], ['app'], ['cust'], ['gate']], [['code'], ['llm'], [], ['llm']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 1 && !at(1)) { show.app = false; show.cust = false; show.ai = false; }
    // step 3 and 5 reuse grid nodes: logs and the idea sit where the model sits; the fit gate sits on the product; plain code where the AI engineer stands
    var X = { logs: O.model, idea: O.model, fit: O.app, code: O.ai, llm: O.cust };
    var o = function (k) { return X[k] || O[k]; };
    var L = {};
    if (show.data && show.model) L.dm = D.Connect(O.data, O.model, { id: 'dm' });
    if (show.ml) L.mm = D.Connect(O.ml, O.model, { id: 'mm', heads: 'none', variant: 'dashed' });
    if (show.model && show.app) L.ma = D.Connect(O.model, O.app, { id: 'ma' });
    if (show.app && show.cust) L.ac = D.Connect(O.app, O.cust, { id: 'ac', heads: 'both' });
    if (show.ai) L.ia = D.Connect(O.ai, O.app, { id: 'ia', heads: 'none', variant: 'dashed' });
    if (show.biz) { L.bd = D.Connect(O.biz, O.ds, { id: 'bd' }); L.da = D.Connect(O.ds, O.ans, { id: 'da' }); }
    if (show.logs) L.al = D.Connect(O.app, X.logs, { id: 'al' });
    if (show.gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag' });
    if (show.fit) { L.if = D.Connect(X.idea, X.fit, { id: 'if' }); L.fc = D.Connect(X.fit, X.code, { id: 'fc', variant: s === 5 && b === 1 ? 'off' : 'solid' });
      L.fl = D.Connect(X.fit, X.llm, { id: 'fl', variant: s === 5 && b === 0 ? 'off' : 'solid' }); }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    if (s === 1 && at(2)) {  // the API line: a dashed rule along U, halfway between the model and the product
      var p0 = [-238, -105], p1 = [-28, 0];
      links += '<path d="M' + p0 + ' L' + p1 + '" stroke="#7c5cc4" stroke-width="2.2" stroke-dasharray="' + (at(3) ? '3 7' : '9 6') + '" opacity="' + (at(3) ? .6 : .95) + '" fill="none"/>';
    }
    var ents = (show.data ? D.Docs({ x: O.data.x, y: O.data.y, count: 12, highlight: hi.data }) : '') +
      (show.ads ? D.Docs({ x: O.ads.x, y: O.ads.y, count: 20, highlight: hi.ads }) : '') +
      (show.logs ? D.Docs({ x: X.logs.x, y: X.logs.y, count: 8, highlight: hi.logs }) : '') +
      (show.idea ? D.Docs({ x: X.idea.x, y: X.idea.y, count: 1, highlight: hi.idea }) : '') +
      (show.model ? D.Model({ x: O.model.x, y: O.model.y, mat: 'purple', highlight: hi.model, glow: hi.model }) : '') +
      (show.app ? D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) : '') +
      (show.fit ? D.Gate({ x: X.fit.x, y: X.fit.y, state: 'open', highlight: hi.fit }) : '') +
      (show.code ? D.App({ x: X.code.x, y: X.code.y, highlight: hi.code }) : '') +
      (show.llm ? D.Model({ x: X.llm.x, y: X.llm.y, mat: 'purple', highlight: hi.llm, glow: hi.llm }) : '') +
      (show.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: (s === 4 && b < 3) || (s === 3 && b < 1) ? 'closed' : 'open', highlight: hi.gate }) : '') +
      (show.biz ? D.Cylinder({ x: O.biz.x, y: O.biz.y, rx: 34, h: 30, highlight: hi.biz }) : '') +
      (show.ans ? D.Docs({ x: O.ans.x, y: O.ans.y, count: 3, highlight: hi.ans }) : '') +
      (show.ml ? D.Person({ x: O.ml.x, y: O.ml.y, role: 'engineer', face: 'right', highlight: hi.ml }) : '') +
      (show.ai ? D.Person({ x: O.ai.x, y: O.ai.y, role: 'engineer', face: 'left', highlight: hi.ai }) : '') +
      (show.ds ? D.Person({ x: O.ds.x, y: O.ds.y, role: 'person', face: 'left', highlight: hi.ds }) : '') +
      (show.cust ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) : '');
    var names = {
      data: 'Training data', ml: 'ML engineer', model: s === 0 ? 'Trained model' : 'Foundation model', app: s >= 3 ? 'Support assistant' : 'Product feature',
      cust: 'Customers', ai: 'AI engineer', biz: 'Business data', ds: 'Data scientist', ans: 'Answers', ads: '889 job ads', gate: 'Evals',
      logs: 'Last week: 40 chats', idea: b === 0 ? 'Payment amount' : b === 1 ? 'Support message' : 'Feature idea', fit: 'Fit check', code: 'Plain code', llm: 'A model'
    };
    var over = Object.keys(names).map(function (k) {
      if (!show[k]) return '';
      var q = o(k); return P({ x: q.x, y: G.under(q), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var say = function (x, y, text, tone, k, who) { return S({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k), who: who }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, opt) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, opt || {})]); };
    if (s === 0) {
      over += note(CX, -160, '3 job ads · 4 titles that sound alike', 'sand', 0);
      // the two questions face each other under the model, the two roles under their own groups
      if (at(1)) over += note(CX - 80, 154, '1 · What does it start with?', 'violet', 1) + note(CX + 80, 154, '2 · What does it ship?', 'violet', 1);
      if (at(2)) over += note(CX + 200, 184, 'data scientist: data in, answers out', 'mint', 2);
      if (at(3)) over += note(CX - 200, 184, 'ML engineer: training data in, a model out', 'mint', 3);
      if (now(2)) { go('bd', 'q', 'req'); go('da', 'a', 'back', { delay: 1100 }); }
      if (now(3)) { go('dm', 't', 'write'); go('dm', 't2', 'write', { delay: 500 }); }
    }
    if (s === 1) {
      over += note(LX, -160, 'a lab: months, millions of dollars', 'sand', 0);
      if (at(1)) over += note(RX, -160, 'AI engineer: a model in, a product out', 'mint', 1);
      // below the line at the bottom left, above it at the top right: the same distance from the centre
      if (at(2)) over += note(-130, -104, 'the API line', 'violet', 2) + note(LX, 184, 'below: ML engineers, researchers', 'violet', 2) +
        note(RX, -130, 'above: AI engineers', 'violet', 2);
      if (at(3)) over += note(CX, 184, 'soft: fine-tuning, apps by researchers', 'sand', 3);
      if (now(0)) go('dm', 't', 'write');
      if (now(1)) { go('ma', 'm', 'msg'); go('ac', 'r', 'back', { delay: 1300 }); }
    }
    if (s === 2) {
      // the model side on the left (over the ads), the app side on the right (under the app): the two blocks mirror
      // each other through the stage centre
      over += note(LX, -140, 'January 2026 · 5 cities', 'sand', 0);
      if (at(1)) over += note(RX, 110, '~70% · apps on models', 'mint', 1) + note(RX, 140, '~28.5% · platform and backend', 'sand', 1);
      if (at(2)) over += note(LX, -110, 'under 2% · model training', 'danger', 2) + note(LX, -80, 'fine-tuning: 8.5% of ads', 'plain', 2);
      if (at(3)) over += note(RX, 170, 'RAG 35.9% · prompts 29.1% · APIs 25.4%', 'violet', 3);
      if (now(1)) { go('ma', 'm', 'msg'); go('ac', 'r', 'back', { delay: 1300 }); }
    }
    if (s === 3) {
      // Monday to Thursday on the left; Friday and the two eval notes on the right, under the gate
      over += note(LX, -150, 'Monday · read 40 real chats', 'sand', 0) + note(LX, -120, 'Tuesday · group: the wrong document', 'sand', 0);
      if (at(1)) over += note(LX, -90, 'Wednesday · fix the split, 10 cases, evals', 'violet', 1) + note(LX, -60, 'Thursday · a cheaper model, the same evals', 'violet', 1);
      if (at(2)) over += note(RX, 120, 'Friday · ship behind a flag, watch traces', 'mint', 2);
      if (at(3)) over += note(RX, 150, 'practice: 60 to 80% of the time on evals', 'mint', 3) + note(RX, 180, 'job ads: only 4.5% mention evals', 'danger', 3);
      if (now(0)) { go('al', 'l', 'write'); go('al', 'l2', 'write', { delay: 500 }); }
      if (now(1)) { go('ag', 'e', 'msg'); go('ag', 'e2', 'msg', { delay: 500 }); }
      if (now(2)) go('ac', 'r', 'back');
    }
    if (s === 4) {
      over += note(CX, -160, 'the model API: slow, costly, sometimes wrong', 'sand', 0);
      if (at(1)) over += note(LX, 10, 'retries · rate limits', 'mint', 1) + note(LX, 40, 'idempotency', 'mint', 1) +
        note(RX, 10, 'durable workflows', 'mint', 1) + note(RX, 40, 'traces → evals', 'mint', 1);
      // the run labels make the replies taller: spaced so the three bubbles and the Customers name do not touch
      if (at(2)) over += say(310, -150, 'When is my bill due?', 'ask', 2) + say(322, -96, 'It is due on the 5th.', 'good', 2, 'run 1') + say(326, -42, 'Your payment is due March 5.', 'good', 2, 'run 2');
      if (at(3)) over += note(LX, 154, 'assertEquals: fails on one right answer', 'danger', 3) + note(RX, 154, 'eval: the 5th as the due date → pass', 'mint', 3);
      if (now(2)) { go('ac', 'r1', 'back', { duration: 900 }); go('ac', 'r2', 'back', { duration: 900, delay: 900 }); }
      if (now(3)) go('ag', 'e', 'msg');
    }
    if (s === 5) {
      if (now(0)) over += note(CX, 124, 'the same every time · one mistake costs a lot', 'danger', 0);
      if (now(1)) over += say(-250, -10, 'my autopay didnt go thru??', 'ask', 1) + note(CX, 124, 'messy language: a model fits', 'mint', 1);
      if (at(2)) over += note(LX, 154, 'a demo: one weekend', 'sand', 2) + note(RX, 154, 'LinkedIn: 80% in month 1, 95% after 4 more', 'sand', 2);
      if (at(3)) over += note(LX, -160, 'retired models: 60 days of notice at Anthropic', 'violet', 3) + note(RX, -160, 'keep your evals ready', 'mint', 3);
      if (now(0)) { go('if', 'i', 'msg'); go('fc', 'c', 'msg', { delay: 1300 }); }
      if (now(1)) { go('if', 'i', 'req'); go('fl', 'c', 'req', { delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Four roles on an isometric floor. Training data flows to a model, the model to a product feature, and the product to customers. An ML engineer stands by the model, an AI engineer by the product, and a dashed API line runs between them. Later steps show job-ad numbers, a typical week, backend skills and a fit check.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = s === 0 ? (b < 2 ? ['Four titles', 'warn'] : b < 3 ? ['Data scientist', 'good'] : ['ML engineer', 'good']) : s === 1 ? (b < 1 ? ['A lab', 'good'] : ['AI engineer', 'good'])
      : s === 2 ? ['889 job ads', 'good'] : s === 3 ? ['A support team', 'good'] : s === 4 ? ['You', 'good'] : ['You, first', 'good'];
    var start = s === 0 ? (b < 2 ? ['Unclear', 'warn'] : b < 3 ? ['Business data', 'good'] : ['Training data', 'good']) : s === 1 ? (b < 1 ? ['Training data', 'good'] : ['A trained model', 'good'])
      : s === 2 ? [['January 2026', 'good'], ['A model, 70%', 'good'], ['Data, under 2%', 'warn'], ['RAG and prompts', 'good']][b]
      : s === 3 ? ['Real outputs', 'good'] : s === 4 ? (b < 2 ? ['Backend skills', 'good'] : ['Outputs that vary', 'warn'])
      : [['An exact rule', 'warn'], ['Messy language', 'good'], ['A fast demo', 'warn'], ['A model that retires', 'warn']][b];
    var ship = s === 0 ? (b < 2 ? ['Unclear', 'warn'] : b < 3 ? ['Answers', 'good'] : ['A trained model', 'good']) : s === 1 ? (b < 1 ? ['A foundation model', 'good'] : ['A product feature', 'good'])
      : s === 2 ? ['Apps on models', 'good'] : s === 3 ? (b < 2 ? ['A fix, measured', 'good'] : ['A flagged release', 'good']) : s === 4 ? (b < 3 ? ['A reliable service', 'good'] : ['An eval, not an assert', 'good'])
      : [['Plain code', 'good'], ['A model feature', 'good'], ['Months of work', 'warn'], ['Evals, ready to rerun', 'good']][b];
    return [['Who is it?', who[0], who[1]], ['What does it start with?', start[0], start[1]], ['What does it ship?', ship[0], ship[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d1', title: 'What an AI engineer does', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['product work', '#efb041', 1], ['training data', '#5d5466', 1]],
    viewBox: [-420, -183, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
