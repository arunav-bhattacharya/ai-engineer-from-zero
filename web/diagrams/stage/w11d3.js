/* w11d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d3 · When fine-tuning is worth it: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 1: your app -(V)-> the model (prompting); your passages -(U)-> your app (RAG); training examples -(-U)-> the
   model (fine-tuning).
   Step 2: training examples -(V)-> the model -(U)-> the label trays (a habit); a fee table off to the side (a fact).
   Step 3 is a diamond around the model: examples -(U)-> (SFT), scales -(V)-> (DPO), the model <-(U)-> a grader (RFT).
   Step 4 is a zigzag: eval set -(V)-> your app (prompting) -(U)-> a vector store (RAG) -(V)-> the model -(U)-> a gauge.
   Step 5: three adapters (bricks) -> one base model along U, V and -V; the base -(U)-> a merged model.
   Step 6: your data -(V)-> the vendor (cut) and -(U)-> your Mac; a GPU; a lens -(U)-> a vendor claim.
   All steps are iso. Notes are pills on free cells. Each step is a run of beats (content/w11d3.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var T1 = { app: G.app(-28, 42), model: G.model(140, -42), docs: G.docs(-140, -14), tab: G.table(266, 21, 4, 2) };   // centred on the stage (x 67)
  var T2 = { tab: G.table(-84, 0, 4, 2), model: G.model(56, -70), trays: G.trays(196, 0), docs: G.docs(-84, 98) };
  var T3 = { model: G.model(56, 0), tab: G.table(-56, -56, 4, 2), scal: G.scales(-56, 56), form: G.form(168, 56) };
  var T4 = { tab: G.table(-168, 56, 4, 2), app: G.app(-56, 0), vdb: G.vdb(56, 56), model: G.model(168, 0), gauge: G.gauge(280, 56) };
  var T5 = { base: G.model(56, 0), a: G.brick(-84, -70, 3), b: G.brick(-84, 70, 3), c: G.brick(196, -70, 3), merged: G.model(196, 70) };
  var T6 = { tab: G.table(-168, 0, 4, 2), srv: G.server(-28, -70), dev: G.device(-28, 70), gpu: G.gpu(154, 63), lens: G.lens(210, -63), claim: G.form(294, -21) };
  var COL = 300;
  var STEPS = [
    { t: 'Three tools, three changes', short: 'Habits', sec: 0 },
    { t: 'Habits stay, facts blur', short: 'SFT, DPO, RFT', sec: 0 },
    { t: 'SFT, DPO and RFT', short: 'Order', sec: 0 },
    { t: 'The order of steps', short: 'Many tasks', sec: 2 },
    { t: 'Many tasks: adapters or a merge', short: 'Where to train', sec: 3 },
    { t: 'Where to train, and claims to check', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 4, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  // notes in two columns at the same distance either side of the stage centre (x 67): left ('L') or right, from row `from`
  function side(items, on, s, from, y0) { return list(s === 'L' ? 134 - COL : COL, y0 === undefined ? -150 : y0, items, on, from); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }

  // Step 1: prompting, RAG and fine-tuning each change one thing
  function tools(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    L.am = D.Connect(T1.app, T1.model, { id: 'am', variant: 'solid' });
    L.da = D.Connect(T1.docs, T1.app, { id: 'da', variant: at(1) ? 'solid' : 'dashed' });
    L.tm = D.Connect(T1.tab, T1.model, { id: 'tm', variant: at(2) ? 'solid' : 'dashed' });
    var ents = D.Docs({ x: T1.docs.x, y: T1.docs.y, highlight: now(1) }) + D.App({ x: T1.app.x, y: T1.app.y, label: 'app', highlight: now(0) }) +
      D.Table({ x: T1.tab.x, y: T1.tab.y, rows: 4, cols: 2, highlight: now(2), dim: !at(2) }) +
      D.Model({ x: T1.model.x, y: T1.model.y, mat: at(2) ? 'green' : 'blue', highlight: now(2) });
    var over = pill(T1.app, 'your app') + pill(T1.docs, 'your passages') + pill(T1.tab, 'your examples') +
      P({ x: T1.model.x, y: -108, text: at(2) ? 'the model: new weights' : 'the model: the same weights', tone: at(2) ? 'mint' : 'plain' });
    over += side([['prompting: changes what you send', now(0) ? 'mint' : 'plain']], true, 'L', 0, -136);
    if (at(1)) over += side([['RAG: changes what the model reads', now(1) ? 'mint' : 'plain']], now(1), 'L', 1, -136);
    if (at(2)) over += side([['fine-tuning: changes the weights', 'mint']], now(2), 'R', 0, -136);
    var m = mover();
    if (now(0)) { m.go('am', 'q', 'req'); m.go('am', 'a', 'back', { delay: 1200, back: true }); }
    if (now(1)) { m.go('da', 'p', 'msg'); m.go('am', 'q', 'req', { delay: 1200 }); m.go('am', 'a', 'back', { delay: 2400, back: true }); }
    if (now(2)) { m.go('tm', 'e1', 'mine'); m.go('tm', 'e2', 'mine', { delay: 500 }); m.go('tm', 'e3', 'mine', { delay: 1000 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Your app sends a request to a model. Prompting changes the request. RAG adds your passages to it, so the model reads more. Fine-tuning sends your examples into the model itself, and its weights change, shown as the chip turning green.' };
  }

  // Step 2: the same push again and again makes a habit; a rare fact blurs
  function habits(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    L.tm = D.Connect(T2.tab, T2.model, { id: 'tm', variant: 'solid' });
    L.mt = D.Connect(T2.model, T2.trays, { id: 'mt', variant: at(1) ? 'solid' : 'dashed' });
    var ents = D.Table({ x: T2.tab.x, y: T2.tab.y, rows: 4, cols: 2, hl: at(1) && !at(2) ? [0, 1, 2, 3] : null, highlight: now(0) }) +
      D.Model({ x: T2.model.x, y: T2.model.y, mat: 'green', highlight: now(0) }) +
      D.Trays({ x: T2.trays.x, y: T2.trays.y, bins: [{ n: 2 }, { n: 3, hit: now(1) }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 2 }], highlight: now(1) }) +
      D.Docs({ x: T2.docs.x, y: T2.docs.y, dim: now(2), highlight: now(2) });
    var over = pill(T2.tab, 'training examples') + pill(T2.model, 'the model', 'plain') + pill(T2.trays, 'six labels') + pill(T2.docs, 'a fee table', now(2) ? 'danger' : 'plain');
    if (now(0)) over += side([['each example: a tiny push on every weight', 'sand']], true, 'L') + side([['hundreds or thousands of examples', 'plain']], true, 'R');
    if (now(1)) over += side([['a label set in every example', 'mint']], true, 'L') + side([['the same push again and again: it stays', 'mint']], true, 'R');
    if (now(2)) over += side([['a fee in only a few examples', 'danger']], true, 'L') + side([['a weak push: it blurs', 'danger'], ['no source to cite', 'danger']], true, 'R');
    var m = mover();
    m.go('tm', 'e1', 'mine', { duration: 1000 }); m.go('tm', 'e2', 'mine', { duration: 1000, delay: 450 }); m.go('tm', 'e3', 'mine', { duration: 1000, delay: 900 });
    if (now(1)) m.go('mt', 'l', 'back', { delay: 1400 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Training examples flow into the model, and each one gives every weight a tiny push. The label set appears in every example, so the model sorts into the same six trays every time. A fee table seen only a few times fades: the fact blurs, and the model cannot cite it.' };
  }

  // Step 3: three kinds of fine-tuning, by the data that you have
  function kinds(b) {
    var now = function (k) { return b === k; };
    var L = {};
    L.tm = D.Connect(T3.tab, T3.model, { id: 'tm', variant: now(0) ? 'solid' : 'dashed' });
    L.sm = D.Connect(T3.scal, T3.model, { id: 'sm', variant: now(1) ? 'solid' : 'dashed' });
    L.mf = D.Connect(T3.model, T3.form, { id: 'mf', variant: now(2) ? 'solid' : 'dashed', heads: 'both' });
    var ents = D.Table({ x: T3.tab.x, y: T3.tab.y, rows: 4, cols: 2, highlight: now(0), dim: !now(0) }) +
      D.Model({ x: T3.model.x, y: T3.model.y, mat: 'green' }) +
      D.Scales({ x: T3.scal.x, y: T3.scal.y, tilt: now(1) ? -1 : 0, left: 'green', right: 'orange', highlight: now(1), dim: !now(1) }) +
      D.Form({ x: T3.form.x, y: T3.form.y, title: 'grader', rows: [{ mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: now(2), dim: !now(2) });
    var over = pill(T3.model, 'the model') + P({ x: T3.tab.x - 40, y: -112, text: 'SFT: inputs with outputs', tone: now(0) ? 'mint' : 'plain' }) +
      pill(T3.scal, 'DPO: better and worse pairs', now(1) ? 'mint' : 'plain') + pill(T3.form, 'RFT: a grader', now(2) ? 'mint' : 'plain');
    if (now(0)) over += side([['copies examples', 'mint']], true, 'L') + side([['labels, extraction, a big model copied', 'plain']], true, 'R');
    if (now(1)) over += side([['better: "Hi Sam, your $42.00 bill is due Friday."', 'mint']], true, 'L') + side([['worse: "PAY NOW!!"', 'danger'], ['use it for tone and style', 'plain']], true, 'R');
    if (now(2)) over += side([['the model tries, the grader scores', 'mint']], true, 'L') + side([['needs a precise idea of success', 'sand'], ['and some right tries already', 'sand']], true, 'R');
    var m = mover();
    if (now(0)) { m.go('tm', 'e1', 'mine'); m.go('tm', 'e2', 'mine', { delay: 600 }); }
    if (now(1)) { m.go('sm', 'p1', 'back'); m.go('sm', 'p2', 'req', { delay: 600 }); }
    if (now(2)) { m.go('mf', 't1', 'req'); m.go('mf', 's1', 'back', { delay: 1200, back: true }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Three kinds of data feed one model. A table of inputs with their exact outputs is SFT. A pair of scales with a better and a worse answer is DPO. A grader that scores each try of the model is RFT.' };
  }

  // Step 4: evals, prompting, RAG, then fine-tuning for a measured gap
  function order(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    L.ta = D.Connect(T4.tab, T4.app, { id: 'ta', variant: at(1) ? 'solid' : 'dashed' });
    L.av = D.Connect(T4.app, T4.vdb, { id: 'av', variant: at(2) ? 'solid' : 'dashed' });
    L.vm = D.Connect(T4.vdb, T4.model, { id: 'vm', variant: at(3) ? 'solid' : 'dashed' });
    L.mg = D.Connect(T4.model, T4.gauge, { id: 'mg', variant: at(3) ? 'solid' : 'dashed' });
    var ents = D.Table({ x: T4.tab.x, y: T4.tab.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: now(0) }) +
      D.App({ x: T4.app.x, y: T4.app.y, label: 'app', highlight: now(1), dim: !at(1) }) +
      D.VectorDB({ x: T4.vdb.x, y: T4.vdb.y, highlight: now(2), dim: !at(2) }) +
      D.Model({ x: T4.model.x, y: T4.model.y, mat: 'green', highlight: now(3), dim: !at(3) }) +
      D.Gauge({ x: T4.gauge.x, y: T4.gauge.y, value: at(3) ? .85 : .45, highlight: now(3), dim: !at(3) });
    var over = pill(T4.tab, '1. eval set', now(0) ? 'mint' : 'plain') + pill(T4.app, '2. prompting', now(1) ? 'mint' : 'plain') +
      pill(T4.vdb, '3. RAG for facts', now(2) ? 'mint' : 'plain') + pill(T4.model, '4. fine-tune', now(3) ? 'mint' : 'plain') + pill(T4.gauge, 'a measured gap', now(3) ? 'danger' : 'plain');
    if (now(0)) over += list(67, -122, [['no evals: no way to tell if it helped', 'danger']], true);   // one note: centred above the chain
    if (now(1)) over += side([['push prompting as far as it goes', 'mint']], true, 'L', 0, -122) + side([['this step also tests your evals', 'plain']], true, 'R', 0, -122);
    if (now(2)) over += side([['facts missing? add RAG', 'mint']], true, 'L', 0, -122) + side([['facts change; passages update', 'plain']], true, 'R', 0, -122);
    if (now(3)) over += side([['only for a clear gap:', 'sand'], ['cost, speed or consistency', 'sand']], true, 'L', 0, -122) + side([['then retrain when the base changes', 'plain']], true, 'R', 0, -122);
    var m = mover();
    if (now(0)) m.go('ta', 'c', 'mine');
    if (now(1)) m.go('ta', 'c', 'mine');
    if (now(2)) { m.go('av', 'q', 'req'); m.go('av', 'p', 'msg', { delay: 1200, back: true }); }
    if (now(3)) { m.go('vm', 'q', 'req'); m.go('mg', 'g', 'slow', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Four steps in a zigzag: an eval set, then your app with a better prompt, then a vector store for RAG, then a fine-tuned model. A gauge at the end shows the measured gap that justifies the fine-tune: cost, speed or consistency.' };
  }

  // Step 5: one adapter per task on a shared base, or a merge
  function adapters(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {}, pick = now(1);
    L.a = D.Connect(T5.a, T5.base, { id: 'a', variant: pick ? 'solid' : (at(2) ? 'solid' : 'dashed') });
    L.b = D.Connect(T5.b, T5.base, { id: 'b', variant: at(2) ? 'solid' : 'dashed' });
    L.c = D.Connect(T5.c, T5.base, { id: 'c', variant: 'dashed' });
    if (at(2)) L.m = D.Connect(T5.base, T5.merged, { id: 'm', variant: 'solid' });
    var ents = D.Brick({ x: T5.a.x, y: T5.a.y, n: 3, mat: pick ? 'green' : 'purple', label: 'intents', highlight: pick }) +
      D.Brick({ x: T5.c.x, y: T5.c.y, n: 3, mat: 'purple', label: 'tone', dim: at(2) }) +
      D.Model({ x: T5.base.x, y: T5.base.y, mat: 'blue', highlight: now(0) }) +
      D.Brick({ x: T5.b.x, y: T5.b.y, n: 3, mat: 'purple', label: 'receipts' }) +
      (at(2) ? D.Model({ x: T5.merged.x, y: T5.merged.y, mat: 'purple', highlight: true, enter: true }) : '');
    var over = pill(T5.base, 'one base model, frozen', 'plain', 14) + pill(T5.a, 'adapter: intents', pick ? 'mint' : 'plain') + pill(T5.b, 'adapter: receipts') + pill(T5.c, 'adapter: tone');
    if (now(0)) over += side([['an adapter: a small file of trained numbers', 'mint']], true, 'L') + side([['each one ships and rolls back alone', 'plain']], true, 'R');
    if (now(1)) over += side([['each request names its task', 'mint']], true, 'L') + side([['the server picks that adapter', 'mint']], true, 'R');
    if (at(2)) {
      over += pill(T5.merged, 'merged model', 'violet');
      over += side([['base 0.50, A +0.03, B -0.02', 'sand'], ['the merge stores 0.51', 'violet']], true, 'L') + side([['score every task on its own eval', 'danger']], true, 'R');
    }
    var m = mover();
    if (now(0)) { m.go('a', 'w1', 'mine'); m.go('b', 'w2', 'mine', { delay: 400 }); m.go('c', 'w3', 'mine', { delay: 800 }); }
    if (now(1)) { m.go('a', 'w1', 'mine'); }
    if (now(2)) { m.go('a', 'w1', 'mine'); m.go('b', 'w2', 'mine'); m.go('m', 'w3', 'write', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Three adapters, small bricks for intents, receipts and tone, attach to one frozen base model. A request names its task, and the server picks that adapter. A merge instead adds the changes into one model: base 0.50, plus 0.03, minus 0.02, makes 0.51.' };
  }

  // Step 6: the hosted platform closes; open models train on your hardware; vendor claims need a close look
  function where(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    L.ts = D.Connect(T6.tab, T6.srv, { id: 'ts', variant: 'cut' });
    L.td = D.Connect(T6.tab, T6.dev, { id: 'td', variant: at(1) ? 'solid' : 'dashed' });
    L.lc = D.Connect(T6.lens, T6.claim, { id: 'lc', variant: at(2) ? 'solid' : 'dashed' });
    var ents = D.Table({ x: T6.tab.x, y: T6.tab.y, rows: 4, cols: 2 }) +
      D.Server({ x: T6.srv.x, y: T6.srv.y, units: 2, mat: 'blue', leds: ['#e5534b', '#e5534b'], highlight: false, dim: at(1) }) +
      D.Device({ x: T6.dev.x, y: T6.dev.y, screen: at(1) ? 'green' : 'violet', highlight: now(1) }) +
      D.Gpu({ x: T6.gpu.x, y: T6.gpu.y, memory: [{ f: .45, mat: 'blue' }, { f: .15, mat: 'purple' }], highlight: now(1), dim: !at(1) }) +
      D.Lens({ x: T6.lens.x, y: T6.lens.y, highlight: now(2), dim: !at(2) }) +
      D.Form({ x: T6.claim.x, y: T6.claim.y, title: 'claim', rows: [{ mark: 'ok' }, { mark: 'bad' }, {}], highlight: now(2), dim: !at(2) });
    var over = pill(T6.tab, 'your examples') + P({ x: T6.srv.x, y: -150, text: 'OpenAI: no new jobs from December 2026', tone: 'danger' }) +
      pill(T6.dev, at(1) ? 'your Mac: mlx-lm trains LoRA' : 'your Mac') + pill(T6.gpu, 'GPU: TRL and PEFT', at(1) ? 'mint' : 'plain') +
      pill(T6.lens, 'your check') + pill(T6.claim, 'a vendor claim', at(2) ? 'sand' : 'plain');
    if (now(0)) over += P({ x: 230, y: 150, text: 'a capability that you rent can go away', tone: 'sand' });
    if (now(1)) over += P({ x: 230, y: 150, text: 'the adapter that you trained stays yours', tone: 'mint' });
    if (now(2)) over += P({ x: 230, y: 150, text: 'look for leaked test data and a judge model', tone: 'danger' });
    var m = mover();
    if (now(0)) m.go('ts', 'x', 'empty');
    if (now(1)) { m.go('td', 'e1', 'mine'); m.go('td', 'e2', 'mine', { delay: 500 }); }
    if (now(2)) m.go('lc', 'l', 'ping');
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Your training examples once went to a hosted vendor; that link is cut, because OpenAI stops new fine-tuning jobs in December 2026. They now go to your Mac, where mlx-lm trains a LoRA adapter, or to a GPU with TRL and PEFT. A lens checks a vendor claim for leaked test data and judge bias.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [tools, habits, kinds, order, adapters, where][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var what = s === 0 ? [['The request', 'good'], ['What the model reads', 'good'], ['The weights', 'warn']][b]
      : s === 1 ? [['Every weight, a little', 'warn'], ['A habit: it stays', 'good'], ['A fact: it blurs', 'bad']][b]
      : s === 2 ? ['The weights', 'warn'] : s === 3 ? ['Nothing yet', 'good'] : s === 4 ? ['A small adapter', 'good'] : ['An adapter you own', 'good'];
    var data = s === 0 ? (b < 2 ? ['Your request and docs', 'good'] : ['Your own examples', 'good'])
      : s === 1 ? ['Many examples', 'good']
      : s === 2 ? [['Inputs with outputs', 'good'], ['Better and worse pairs', 'good'], ['A grader', 'good']][b]
      : s === 3 ? [['An eval set first', 'good'], ['The eval set', 'good'], ['Passages for facts', 'good'], ['Examples for a habit', 'good']][b]
      : s === 4 ? ['One set per task', 'good'] : [['Your examples', 'good'], ['Your examples', 'good'], ['Check their test set', 'warn']][b];
    var yet = s === 0 ? ['Not yet', 'warn'] : s === 1 ? (b < 2 ? ['For habits, maybe', 'warn'] : ['Not for facts', 'bad'])
      : s === 2 ? ['If the data fits', 'warn']
      : s === 3 ? [['Not before evals', 'bad'], ['Not yet: prompt first', 'warn'], ['Not for facts', 'warn'], ['Yes, for a measured gap', 'good']][b]
      : s === 4 ? ['Yes, per task', 'good'] : [['Not with that vendor', 'bad'], ['Yes, on open models', 'good'], ['After your own check', 'warn']][b];
    return [['What changes?', what[0], what[1]], ['Which data?', data[0], data[1]], ['Fine-tune yet?', yet[0], yet[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d3', title: 'When fine-tuning is worth it', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['passage', '#efb041', 1], ['training example', '#b79ce6'], ['cost', '#efb041']],
    viewBox: [-373, -181, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.704, "beats": [{"t": 0.5, "d": 5.625, "text": "Prompting changes what you send. Your app writes a better request, and the model stays the same."}, {"t": 6.875, "d": 6.152, "text": "RAG changes what the model can read. Your code finds the right passages and adds them to the request."}, {"t": 13.777, "d": 5.627, "text": "Fine-tuning changes the model itself. Training on your own examples moves its weights."}], "rule": ["insight", "Key idea", "Fine-tuning is the only one of the three that changes the model itself."]}, {"dur": 24.227, "beats": [{"t": 0.5, "d": 7.345, "text": "Training shows the model an example and measures how far off its guess was. Then it moves every weight a tiny step."}, {"t": 8.595, "d": 6.472, "text": "A label set appears in every example, so it gets the same push again and again. The habit stays."}, {"t": 15.817, "d": 7.111, "text": "A fee appears in only a few examples, so it gets a weak push and blurs. The model also cannot cite it."}], "rule": ["insight", "Key idea", "Fine-tune for habits, and use RAG for facts."]}, {"dur": 25.545, "beats": [{"t": 0.5, "d": 7.904, "text": "The first kind, SFT, copies examples. Each input comes with the exact output that you want, as for labels and extraction."}, {"t": 9.154, "d": 7.269, "text": "DPO learns from pairs. A polite reminder beats a reply that shouts PAY NOW, so the polite kind becomes more likely."}, {"t": 17.173, "d": 7.072, "text": "RFT practices against a grader. The model tries, the grader scores each try, and high scores become more likely."}], "rule": ["tip", "Tip", "Pick the method from the data that you already have."]}, {"dur": 25.516, "beats": [{"t": 0.5, "d": 5.833, "text": "First, build the eval set. Without evals, you cannot tell whether a fine-tune helped."}, {"t": 7.083, "d": 4.883, "text": "Then push prompting as far as it goes. This step also tests your evals."}, {"t": 12.716, "d": 5.977, "text": "If the model needs facts, add RAG. Facts change, and passages are easy to update."}, {"t": 19.443, "d": 4.773, "text": "Fine-tune only for a clear gap that you measured, such as cost, speed or consistency."}], "rule": ["warn", "Watch out", "Without evals, you cannot tell whether a fine-tune helped."]}, {"dur": 29.6, "beats": [{"t": 0.5, "d": 7.251, "text": "Three narrow jobs can share one base model. Each job gets its own adapter, a small file of extra trained numbers."}, {"t": 8.501, "d": 6.549, "text": "Each request names its task, and the server picks that adapter. Each adapter ships and rolls back on its own."}, {"t": 15.8, "d": 12.499, "text": "A merge adds the changes into one model. The base holds 0.50, task A adds 0.03 and task B takes away 0.02, so the merge stores 0.51."}], "rule": ["tip", "Tip", "Separate adapters each have a version, an eval and a rollback."]}, {"dur": 25.158, "beats": [{"t": 0.5, "d": 6.529, "text": "OpenAI stops new fine-tuning jobs in December 2026. A capability that you rent can go away."}, {"t": 7.779, "d": 8.382, "text": "Open models train on your own hardware: mlx-lm on a Mac, or TRL and PEFT on a GPU. The adapter stays yours."}, {"t": 16.911, "d": 6.948, "text": "Read vendor case studies with care. Look for test data that leaked into training, and for a judge model that did the scoring."}], "rule": ["next", "Next", "Lesson 96: LoRA (intuition) shows how LoRA trains a small adapter on a frozen model."]}]} };
  window.LESSON_STAGE = keep;
})();
