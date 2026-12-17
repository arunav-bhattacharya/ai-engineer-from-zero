/* w11d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d5 · Build: small fine-tune: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Symmetric about the hub, which sits at the stage centre (28, 0) in steps 1, 3 and 4. Notes stand in two columns at the same distance
   left and right of the centre line x = 28.
   Step 1: the data (docs) -(V)-> the train table, -(U)-> the validation table, -(-V)-> the test table (a mirror pair below).
   Step 2: the adapter -(U)-> the model -(V)-> a memory tray (the share of memory that the GPU gets, one cell = 1 GB).
   Step 3: the training run (model) -(-U)-> a train loss gauge, -(V)-> a validation loss gauge (a mirror pair above).
   Step 4: a training row (form) -(U)-> the model <-(V)- an eval prompt (form); the reply is a bubble.
   Step 5: the test table -(V)-> the prompted baseline, -(U)-> the adapter, -(-U)-> the base alone; the baseline -(U)->
   the scales <-(V)- the adapter.
   Step 6: the base -(U)-> the fused model <-(V)- the adapter; the fused model -(V)-> the server -(U)-> the served score.
   All steps are iso. Notes are pills on free cells. Each step is a run of beats (content/w11d5.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { docs: G.docs(28, 0), train: G.table(168, -70, 4, 3), valid: G.table(168, 70, 2, 3), test: G.table(-112, 70, 2, 3) };
  var T2 = { ad: G.brick(-252, 0, 4), model: G.model(-112, 70), tray: G.budget(126, -49, 27) };
  var T3 = { model: G.model(28, 0), tr: G.gauge(-140, -84), va: G.gauge(196, -84) };
  var T4 = { row: G.form(-112, -70), ev: G.form(-112, 70), model: G.model(28, 0) };
  var T5 = { tab: G.table(-112, -14, 4, 3), pb: G.model(28, -84), ad: G.model(28, 56), base: G.model(-252, -84), sc: G.scales(168, -14) };
  var T6 = { base: G.model(-168, -70), ad: G.brick(-168, 70, 4), fused: G.model(-28, 0), srv: G.app(112, -70), score: G.form(252, 0) };
  var STEPS = [
    { t: 'Chats with a label', short: 'Train on the Mac', sec: 0 },
    { t: 'Train on the Mac', short: 'Two losses', sec: 1 },
    { t: 'Watch two losses', short: 'A wrong template', sec: 1 },
    { t: 'A wrong template', short: 'Three numbers', sec: 3 },
    { t: 'Three numbers, same rows', short: 'Fuse and serve', sec: 3 },
    { t: 'Fuse, serve, score again', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  var CX = 28;  // the stage centre line; notes stand in two columns at the same distance left and right of it
  function lcol(items, on, y0) { return list(CX - 300, y0 == null ? -150 : y0, items, on); }
  function rcol(items, on, y0) { return list(CX + 300, y0 == null ? -150 : y0, items, on); }
  function mid(text, tone, y, on) { return enterG(on, P({ x: CX, y: y, text: text, tone: tone })); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }

  // Step 1: one row is a short chat with its label; the set splits into train, validation and test
  function data(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      dt: D.Connect(T1.docs, T1.train, { id: 'dt', variant: at(1) ? 'solid' : 'dashed' }),
      dv: D.Connect(T1.docs, T1.valid, { id: 'dv', variant: at(1) ? 'solid' : 'dashed' }),
      ds: D.Connect(T1.docs, T1.test, { id: 'ds', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Docs({ x: T1.docs.x, y: T1.docs.y, count: 3, highlight: now(0) }) +
      D.Table({ x: T1.train.x, y: T1.train.y, rows: 4, cols: 3, highlight: now(1), dim: !at(1) }) +
      D.Table({ x: T1.valid.x, y: T1.valid.y, rows: 2, cols: 3, highlight: now(1), dim: !at(1) }) +
      D.Table({ x: T1.test.x, y: T1.test.y, rows: 2, cols: 3, highlight: now(2), dim: !at(2) });
    var over = pill(T1.docs, 'ft_data: 288 rows', 'plain', 4);
    if (at(1)) over += enterG(now(1), pill(T1.train, 'train: 192 rows', 'violet') + pill(T1.valid, 'validation: 48 rows', 'plain'));
    if (at(2)) over += enterG(now(2), pill(T1.test, 'test: 48 rows', 'sand'));
    over += enterG(now(0), P({ x: -250, y: -140, text: 'system: Label this bill-pay message.', tone: 'sand' }) +
      S({ x: -264, y: -94, text: 'Turn off autopay for gas.', from: 'person', tail: 'bl' }) +
      S({ x: -200, y: -48, text: 'autopay', from: 'bot', tail: 'br' }));
    if (at(2)) over += lcol([['new wording: never in training', 'sand']], now(2), 150) + rcol([['test: scored once, at the end', 'mint']], now(2), 150);
    var m = mover();
    if (at(1)) { m.go('dt', 'r1', 'mine'); m.go('dv', 'r2', 'mine', { delay: 600 }); }
    if (at(2)) m.go('ds', 'r3', 'mine', { delay: 1200 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A stack of data holds 288 rows. Each row is one short chat: a system line, a message and the label as the reply. The rows split into 192 to train, 48 to check during training and 48 to test once, at the end.' };
  }

  // Step 2: a 4-bit 2B base and a thin adapter fit easily in the share of memory that the GPU gets
  function mac(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { mt: D.Connect(T2.model, T2.tray, { id: 'mt', variant: 'solid' }), am: D.Connect(T2.ad, T2.model, { id: 'am', variant: at(1) ? 'solid' : 'dashed' }) };
    var parts = [{ n: 2, label: '4-bit base', mat: 'blue' }].concat(at(1) ? [{ n: 1, label: 'adapter', mat: 'green' }] : []);
    var ents = D.Brick({ x: T2.ad.x, y: T2.ad.y, n: 4, mat: 'green', label: 'r 16', highlight: now(1), dim: !at(1) }) +
      D.Model({ x: T2.model.x, y: T2.model.y, mat: 'blue', highlight: now(0) }) +
      D.Budget({ x: T2.tray.x, y: T2.tray.y, cap: 27, parts: parts, highlight: now(0) });
    var over = pill(T2.model, 'Qwen3.5-2B, 4-bit, frozen') + P({ x: 42, y: -105, text: 'the GPU share: about 27 GB', tone: 'plain' });
    if (at(1)) over += enterG(now(1), pill(T2.ad, 'adapter: trains', 'mint'));
    if (now(0)) over += lcol([['the base: about 1.7 GB', 'mint']], true, -110) + rcol([['QLoRA: LoRA on a 4-bit base', 'violet']], true, 110);
    if (now(1)) over += lcol([['trainable: 0.894%', 'mint']], true, -110) + rcol([['16.8 million numbers, 67 MB', 'mint']], true, 110);
    if (at(2)) over += lcol([['1B to 4B: comfortable', 'mint']], true, -110) + rcol([['7B to 9B: 4-bit, batch 1', 'sand'], ['above about 14B: a cloud GPU', 'violet']], true, 110);
    var m = mover();
    m.go('mt', 'w1', 'write');
    if (at(1)) { m.go('am', 'a1', 'mine'); m.go('mt', 'w2', 'write', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A 4-bit 2B model writes into a memory tray, the share of memory that the GPU gets: about 27 GB. The base takes about 1.7 GB. A thin adapter brick joins the model, and only the adapter trains. Most of the tray stays free.' };
  }

  // Step 3: both losses fall; then the train loss keeps falling and the validation loss rises
  function losses(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { tr: D.Connect(T3.model, T3.tr, { id: 'tr', variant: 'solid' }), va: D.Connect(T3.model, T3.va, { id: 'va', variant: 'solid' }) };
    var tv = [.86, .35, .08][b], vv = [.86, .4, .72][b];
    var ents = D.Model({ x: T3.model.x, y: T3.model.y, mat: 'blue', highlight: now(0) }) +
      D.Gauge({ x: T3.tr.x, y: T3.tr.y, value: tv, highlight: now(1) }) +
      D.Gauge({ x: T3.va.x, y: T3.va.y, value: vv, highlight: at(1) });
    var over = pill(T3.model, 'the training run') + pill(T3.tr, 'train loss', at(1) ? 'mint' : 'plain') +
      pill(T3.va, 'validation loss', now(2) ? 'danger' : at(1) ? 'mint' : 'plain');
    if (now(0)) over += list(-172, 100, [['train loss: the rows it learns from', 'plain']], true) + list(228, 100, [['validation: every 25 steps', 'plain']], true);
    if (now(1)) over += list(-172, 100, [['both fall', 'mint']], true) + list(228, 100, [['near step 100: validation lowest', 'mint']], true);
    if (at(2)) over += list(-172, 100, [['step 600: train loss near 0.01', 'violet']], true) + list(228, 100, [['validation loss rises', 'danger']], true) + mid('overfitting: it memorizes', 'danger', -84, true);
    var m = mover();
    m.go('tr', 'l1', 'back'); m.go('va', 'l2', 'back', { delay: 600 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A training run reports to two gauges: the train loss and the validation loss. Both fall at first, and the validation loss is lowest near step 100. Later, the train loss falls near zero, and the validation loss rises: overfitting.' };
  }

  // Step 4: a training row ends with a closed think block; an eval with thinking on ends with an open tag
  function template(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { rm: D.Connect(T4.row, T4.model, { id: 'rm', variant: now(0) ? 'solid' : 'dashed' }), em: D.Connect(T4.ev, T4.model, { id: 'em', variant: at(1) ? 'solid' : 'dashed' }) };
    var fixed = at(2);
    var ents = D.Form({ x: T4.row.x, y: T4.row.y, title: 'train', rows: [{ label: 'message', mark: 'ok' }, { label: 'think: closed', mark: 'ok' }, { label: 'label', mark: 'ok' }], highlight: now(0) }) +
      D.Form({ x: T4.ev.x, y: T4.ev.y, title: 'eval', rows: [{ label: 'system', mark: 'ok' }, { label: 'message', mark: 'ok' }, { label: fixed ? 'think: closed' : 'think: open', mark: fixed ? 'ok' : 'bad' }], highlight: at(1), dim: !at(1) }) +
      D.Model({ x: T4.model.x, y: T4.model.y, mat: at(1) && !fixed ? 'orange' : 'blue', highlight: at(1) });
    var over = pill(T4.row, 'a training row') + pill(T4.ev, 'the eval prompt', fixed ? 'mint' : at(1) ? 'danger' : 'plain') + pill(T4.model, 'base + adapter');
    if (now(0)) over += mid('every row: empty think block, then the label', 'violet', -150, true);
    if (now(1)) over += mid('enable_thinking=True', 'danger', -150, true) +
      enterG(true, S({ x: 200, y: -56, text: '</think> …', from: 'bot', verdict: 'wrong', tail: 'bl' }));
    if (at(2)) over += lcol([['enable_thinking=False', 'mint']], true) + rcol([['the prompt matches training', 'mint']], true) +
      enterG(true, S({ x: 200, y: -56, text: 'autopay', from: 'bot', verdict: 'right', tail: 'bl' }));
    var m = mover();
    if (now(0)) m.go('rm', 't1', 'mine');
    else { m.go('em', 'q1', 'req'); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A training row card lists a system line, a message, a closed think block and the label. The eval prompt card first ends with an open think tag, and the model replies with a closing tag instead of the label. With thinking off, the card matches, and the reply is the label.' };
  }

  // Step 5: the same 48 rows score three ways; two rows of difference is noise
  function compare(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      tp: D.Connect(T5.tab, T5.pb, { id: 'tp', variant: 'solid' }),
      ta: D.Connect(T5.tab, T5.ad, { id: 'ta', variant: 'solid' }),
      tb: D.Connect(T5.tab, T5.base, { id: 'tb', variant: 'solid' }),
      ps: D.Connect(T5.pb, T5.sc, { id: 'ps', variant: at(1) ? 'solid' : 'dashed' }),
      as: D.Connect(T5.ad, T5.sc, { id: 'as', variant: at(1) ? 'solid' : 'dashed' })
    };
    var ents = D.Table({ x: T5.tab.x, y: T5.tab.y, rows: 4, cols: 3, highlight: now(0) }) +
      D.Model({ x: T5.base.x, y: T5.base.y, mat: 'blue', dim: at(1) }) +
      D.Model({ x: T5.pb.x, y: T5.pb.y, mat: 'orange' }) +
      D.Model({ x: T5.ad.x, y: T5.ad.y, mat: 'green' }) +
      D.Scales({ x: T5.sc.x, y: T5.sc.y, tilt: now(1) ? -1 : 0, left: 'green', right: 'orange', highlight: at(1), dim: !at(1) });
    var over = pill(T5.tab, 'test: 48 rows') + pill(T5.base, 'base alone') +
      pill(T5.pb, now(0) ? 'prompted baseline' : 'baseline: 44 of 48', 'plain') +
      pill(T5.ad, now(0) ? 'base + adapter' : 'adapter: 46 of 48', now(1) ? 'mint' : 'plain');
    if (at(1)) over += enterG(now(1), P({ x: T5.sc.x, y: G.under(T5.sc), text: 'example numbers', tone: 'sand' }));
    if (at(2)) over += lcol([['one row: about 2 points', 'sand']], true, 56) + rcol([['2 rows: noise', 'danger'], ['too close to call', 'danger']], true, 56);
    var m = mover();
    if (now(0)) { m.go('tb', 'q1', 'req'); m.go('tp', 'q2', 'req', { delay: 400 }); m.go('ta', 'q3', 'req', { delay: 800 }); }
    else { m.go('ps', 's1', 'back'); m.go('as', 's2', 'back', { delay: 400 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'One test table of 48 rows feeds three models: the base alone, the prompted baseline and the base plus the adapter. The baseline and the adapter go on a pair of scales. With 44 and 46 of 48, the gap is noise, and the scales level out.' };
  }

  // Step 6: fuse the adapter into the base, serve the folder, and score the served copy
  function ship(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      bf: D.Connect(T6.base, T6.fused, { id: 'bf', variant: 'solid' }),
      af: D.Connect(T6.ad, T6.fused, { id: 'af', variant: 'solid' }),
      fs: D.Connect(T6.fused, T6.srv, { id: 'fs', variant: at(1) ? 'solid' : 'dashed' }),
      ss: D.Connect(T6.srv, T6.score, { id: 'ss', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Model({ x: T6.base.x, y: T6.base.y, mat: 'blue' }) +
      D.Brick({ x: T6.ad.x, y: T6.ad.y, n: 4, mat: 'green', label: 'r 16' }) +
      D.Model({ x: T6.fused.x, y: T6.fused.y, mat: 'green', highlight: now(0) }) +
      D.App({ x: T6.srv.x, y: T6.srv.y, highlight: now(1), dim: !at(1) }) +
      D.Form({ x: T6.score.x, y: T6.score.y, title: 'served', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], highlight: now(2), dim: !at(2) });
    var over = pill(T6.base, '4-bit base') + pill(T6.ad, 'adapter') + P({ x: T6.fused.x + 84, y: T6.fused.y + 52, text: 'fused: bf16, about 4 GB', tone: now(0) ? 'mint' : 'plain' });
    if (at(1)) over += enterG(now(1), pill(T6.srv, 'mlx_lm.server', 'plain'));
    if (at(2)) over += enterG(now(2), pill(T6.score, 'eval_served.py', 'mint'));
    if (now(1)) over += lcol([['an OpenAI API on 127.0.0.1:8080', 'mint']], true) + rcol([['or Ollama: FROM the folder', 'violet'], ['Ollama 0.40: no ADAPTER lines', 'sand']], true);
    if (at(2)) over += lcol([['same N as eval_adapter.py', 'mint']], true) + rcol([['lower? the template differs', 'danger']], true);
    var m = mover();
    if (now(0)) { m.go('bf', 'w1', 'write'); m.go('af', 'w2', 'write', { delay: 400 }); }
    if (now(1)) m.go('fs', 'w3', 'write');
    if (now(2)) { m.go('ss', 'q1', 'req'); m.go('ss', 'q2', 'back', { delay: 1300, back: true }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The base model and the adapter brick fuse into one green model, about 4 GB in bf16. A server serves the folder. A scorecard checks the served copy on the same rows, and its score must match the adapter.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [data, mac, losses, template, compare, ship][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var trains = s === 0 ? ['Nothing yet', 'warn']
      : s === 1 ? (b ? ['Only the adapter', 'good'] : ['Nothing yet', 'warn'])
      : s === 2 ? ['Only the adapter', 'good'] : ['Done: one adapter', 'good'];
    var trust = s === 0 ? [['Not scored yet', 'warn'], ['Test rows kept apart', 'good'], ['Test rows kept apart', 'good']][b]
      : s === 1 ? ['Not scored yet', 'warn']
      : s === 2 ? [['Watch both losses', 'warn'], ['Validation at its lowest', 'good'], ['No: it memorizes', 'bad']][b]
      : s === 3 ? [['Not scored yet', 'warn'], ['No: wrong template', 'bad'], ['Yes: same template', 'good']][b]
      : s === 4 ? [['Same rows for all', 'good'], ['Same rows for all', 'good'], ['Too close to call', 'warn']][b]
      : ['Same rows, same template', 'good'];
    var ship = s < 4 ? ['Not yet', 'warn']
      : s === 4 ? (b === 2 ? ['Not yet: more data', 'warn'] : ['Not yet', 'warn'])
      : [['Fused, not served', 'warn'], ['Served, not checked', 'warn'], ['Yes, if it matches', 'good']][b];
    return [['What trains?', trains[0], trains[1]], ['Can we trust the score?', trust[0], trust[1]], ['Ready to ship?', ship[0], ship[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d5', title: 'Build: small fine-tune', level: 'Intermediate',
    legend: [['training row', '#b79ce6'], ['eval prompt', '#f3b47f'], ['score', '#9fd28f'], ['weights written', '#5d5466', 1]],
    viewBox: [-412, -182, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.653, "beats": [{"t": 0.5, "d": 6.796, "text": "Each training row is one short chat: a system line, a message from a user, and the label as the reply."}, {"t": 8.046, "d": 8.219, "text": "The set splits three ways: 192 rows to train, 48 rows to check during training, and 48 rows to test."}, {"t": 17.015, "d": 6.338, "text": "The validation and test rows use wording that training never shows. You score the test rows once, at the end."}], "rule": ["insight", "Key idea", "Keep the test rows out of training. Score them once, at the end."]}, {"dur": 32.572, "beats": [{"t": 0.5, "d": 10.701, "text": "The base is Qwen3.5-2B in 4-bit, about 1.7 GB. On the 32 GB test Mac, the GPU gets about 25 GiB, or 27 GB."}, {"t": 11.951, "d": 9.599, "text": "The base stays frozen. Only the adapter trains: 16.8 million numbers, 0.894% of the model, about 67 MB."}, {"t": 22.301, "d": 8.971, "text": "Models of 1B to 4B are comfortable. Models of 7B to 9B need a 4-bit base, a batch of 1 and fewer layers."}], "rule": ["insight", "Key idea", "A 4-bit base makes this run QLoRA."]}, {"dur": 27.101, "beats": [{"t": 0.5, "d": 8.872, "text": "Training reports two losses. The train loss covers the rows that it learns from. The validation loss comes every 25 steps."}, {"t": 10.122, "d": 6.382, "text": "Both fall at first. In a real run of this config, the validation loss is lowest at step 25."}, {"t": 17.253, "d": 8.547, "text": "After that, the train loss falls to 0.000, and the validation loss rises. The model memorizes. This problem is called overfitting."}], "rule": ["tip", "Tip", "Stop near the lowest validation loss."]}, {"dur": 23.647, "beats": [{"t": 0.5, "d": 5.032, "text": "Every training row ends the same way: an empty, closed think block, and then the label."}, {"t": 6.282, "d": 8.18, "text": "With thinking on, the eval prompt ends with an open think tag. The model closes the tag first, and the reply misses the label."}, {"t": 15.212, "d": 7.135, "text": "With thinking off, the prompt matches training again. The model answers with the label, and the score comes back."}], "rule": ["warn", "Watch out", "Score only held-out rows, with the same system line and chat template as training."]}, {"dur": 22.844, "beats": [{"t": 0.5, "d": 7.468, "text": "Score the same 48 held-out rows in three ways: the base alone, the prompted baseline, and the base plus the adapter."}, {"t": 8.718, "d": 4.324, "text": "Suppose that the adapter gets 46 of 48, and the baseline gets 44 of 48."}, {"t": 13.792, "d": 7.752, "text": "One row is about 2 points of accuracy. A gap of 2 rows on a small set is noise, so this result is too close to call."}], "rule": ["tip", "Tip", "One row is about 2 points of accuracy."]}, {"dur": 27.358, "beats": [{"t": 0.5, "d": 8.167, "text": "The fuse step adds the adapter into the base weights. The result is a normal model folder, about 4 GB in bf16."}, {"t": 9.417, "d": 7.764, "text": "Serve the folder with mlx_lm.server, or import it into Ollama. Ollama 0.40 no longer accepts adapter lines, so you fuse first."}, {"t": 17.931, "d": 8.127, "text": "Score the served copy on the same rows. It must match the adapter. If it scores lower, its template differs from training."}], "rule": ["next", "Next", "Lesson 99: Images and audio as input gives a model images and audio as input."]}]} };
  window.LESSON_STAGE = keep;
})();
