/* w00 · The whole map, in one sitting: the stage is the map of the page. Ten steps, with the names and the order of the
   ten parts (content/w00.tour.json). A star, with the places of w07d3: the bill helper in the middle, and four places
   around it: `tl`, `tr`, `bl`, `br`. Zoe stands at `tr`, and the model at `tl` in steps 1 to 8. The last step is the whole
   map: in the wide form a diamond of nine places (`top`, `left`, `low` are more places), on the phone the star.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -164, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vdb: ['vdb', 'VectorDB', 44],
    ledger: ['ledger', 'Ledger', 34], receipt: ['receipt', 'Receipt', 40], tool: ['tool', 'Tool', 38], gate: ['gate', 'Gate', 48], socket: ['socket', 'Socket', 34] };
  var ZOE = ['Zoe', 'person', { role: 'customer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = ['Bill helper', 'app'], LLM = ['Model', 'model'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ZH = ['zh', 'tr', 'hub', 'both'], HM = ['hm', 'hub', 'tl', 'both'];
  var NOTE = ['Prompt', 'form', { rows: [r('task'), r('rules'), r('not sure')] }];
  var STEP = [
    { t: 'The product around a model', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Queues', 'tool'], br: ['Logs', 'ledger'] },
      links: [ZH, HM, ['hq', 'hub', 'bl', 'both'], ['hl', 'hub', 'br']],
      label: 'Zoe builds a bill helper. It calls a model that a lab trained. Around it are parts that she knows, such as queues and logs.',
      beats: [
        { hi: 'tr hub', hot: 'zh', ask: 'Why is my bill higher?', go: [['zh', 'req']] },
        { hi: 'tl', hot: 'hm', note: { tl: ['a lab trained it', 'violet'] }, go: [['hm', 'msg']] },
        { hi: 'bl br', hot: 'hq hl', note: { bl: ['she knows this', 'mint'], br: ['this too', 'mint'] }, go: [['hq', 'msg'], ['hl', 'write']] }] },
    { t: 'One model call', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Whole chat', 'ledger', { rows: 4 }], br: ['Token cost', 'receipt', { lines: 2 }] },
      links: [ZH, HM, ['hc', 'bl', 'hub'], ['hb', 'hub', 'br']],
      label: 'The helper sends text to the model, and the model writes one token at a time. The next call starts from zero. So the helper sends the whole chat again, and the cost grows on each turn.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['token by token', 'violet'] }, go: [['hm', 'msg'], ['hm', 'back', 800, 1], ['hm', 'back', 1200, 1], ['hm', 'back', 1600, 1]] },
        { hi: 'tl', hot: 'hm zh', ask: 'What did I ask you?', note: { tl: ['starts from zero', 'danger'] }, go: [['zh', 'req'], ['hm', 'msg', 1000]] },
        { hi: 'bl br', hot: 'hc hm hb', set: { bl: { rows: 10 }, br: { lines: 6 } }, note: { bl: ['sent again', 'mint'], br: ['grows each turn', 'sand'] }, go: [['hc', 'heavy'], ['hm', 'heavy', 1000]] }] },
    { t: 'The prompt', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: NOTE, br: ['Versions', 'ledger', { rows: 2 }] },
      links: [ZH, HM, ['hp', 'bl', 'hub'], ['hv', 'hub', 'br']],
      label: 'The prompt goes to the model with each call. It holds the task, the rules, and what to say when the model is not sure. Zoe keeps each version.',
      beats: [
        { hi: 'bl', hot: 'hp hm', go: [['hp', 'msg'], ['hm', 'msg', 1000]] },
        { hi: 'bl', hot: 'hp', set: { bl: { rows: [r('task', 'ok'), r('rules', 'ok'), r('not sure', 'ok')] } }, note: { bl: ['a task note', 'violet'] } },
        { hi: 'br', hot: 'hv', set: { br: { rows: 5 } }, note: { br: ['one change each', 'mint'] }, go: [['hv', 'write']] }] },
    { t: 'Find the text first', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Fee policy', 'vdb'], br: ['Prompt', 'form', { rows: [r('task'), r('rules')] }] },
      links: [ZH, HM, ['hd', 'hub', 'bl', 'both'], ['hp', 'br', 'hub', 'both']],
      label: 'The model never read the fee policy. The helper finds the right page and puts it into the prompt. Then the model answers from the page and cites the rule.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['can only guess', 'danger'] }, go: [['hm', 'poison', 0, 1]] },
        { hi: 'bl br', hot: 'hd hp', set: { bl: { hit: ['#9fd28f'] }, br: { rows: [r('task'), r('rules'), r('fee page', 'ok')] } }, note: { bl: ['the right page', 'mint'], br: ['page goes in', 'mint'] }, go: [['hd', 'req'], ['hd', 'back', 900, 1], ['hp', 'back', 1800, 1]] },
        { hi: 'tl', hot: 'hm zh', note: { tl: ['cites the rule', 'mint'] }, go: [['hm', 'back', 0, 1], ['zh', 'back', 1000, 1]] }] },
    { t: 'Test the answers', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Questions', 'docs'], br: ['Evals', 'form', { rows: [r('fee'), r('date'), r('refund')] }] },
      links: [ZH, HM, ['hq', 'bl', 'hub'], ['he', 'hub', 'br']],
      label: 'Real questions go through the helper, and the evals grade each answer with pass or fail. After a change, the refund answer fails, and Zoe sees it at once.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['answers vary', 'sand'] }, go: [['hm', 'msg'], ['hm', 'back', 1000, 1]] },
        { hi: 'bl br', hot: 'hq he', set: { br: { rows: [r('fee', 'ok'), r('date', 'ok'), r('refund', 'ok')] } }, note: { br: ['pass or fail', 'violet'] }, go: [['hq', 'req'], ['hq', 'req', 400], ['he', 'back', 1300]] },
        { hi: 'br', hot: 'he', set: { br: { rows: [r('fee', 'ok'), r('date', 'ok'), r('refund', 'bad')] } }, note: { br: ['a new fault', 'danger'] }, go: [['he', 'poison']] }] },
    { t: 'One agent', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Payment tool', 'tool'], br: ['Step limit', 'gate', { state: 'open' }] },
      links: [ZH, HM, ['ht', 'hub', 'bl', 'both'], ['hs', 'hub', 'br']],
      label: 'Zoe asks if her payment went through. The model asks for a tool. The code of the helper checks the request, runs the tool and sends the result back. A step limit ends the loop.',
      beats: [
        { hi: 'tl', hot: 'zh hm', ask: 'Did my payment go through?', note: { tl: ['asks for a tool', 'violet'] }, go: [['zh', 'req'], ['hm', 'msg', 1000, 1]] },
        { hi: 'hub bl', hot: 'ht', note: { hub: ['checks, then runs', 'mint'] }, go: [['ht', 'req'], ['ht', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hm ht hs', set: { br: { state: 'closed' } }, note: { br: ['ends the loop', 'sand'] }, go: [['hm', 'msg', 0, 1], ['ht', 'req', 700], ['ht', 'back', 1400, 1]] }] },
    { t: 'More than one agent', obj: { hub: BOT, tr: ZOE, left: ['Second app', 'app', { mat: 'green' }], bl: ['MCP server', 'socket', { ports: 3, plugged: [0, 1] }], br: ['Second agent', 'person', { role: 'bot' }] },
      links: [ZH, ['sm', 'left', 'bl', 'both'], ['ht', 'hub', 'bl', 'both'], ['ha', 'hub', 'br', 'both']],
      move: { wide: { hub: [-7, 0], bl: [-105, 49], left: [-203, 0], tr: [133, -70], br: [133, 70] }, phone: { bl: [-112, 56], left: [0, 112] } },
      label: 'An MCP server shares the tools of the bill helper with a second app. A second agent takes a part of the work that stands alone. A team like this can use about 15 times the tokens of a chat.',
      beats: [
        { hi: 'left bl', hot: 'sm ht', note: { bl: ['shares tools', 'mint'] }, go: [['sm', 'req'], ['ht', 'req']] },
        { hi: 'br', hot: 'ha', note: { br: ['its own part', 'violet'] }, go: [['ha', 'msg'], ['ha', 'back', 1000, 1]] },
        { hi: 'hub br', hot: 'ha', note: { br: ['15 × tokens', 'danger'] }, go: [['ha', 'heavy'], ['ha', 'heavy', 600, 1]] }] },
    { t: 'Real users', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Guardrails', 'gate', { state: 'closed' }], br: ['Traces', 'ledger', { rows: 2 }] },
      links: [ZH, HM, ['hg', 'hub', 'bl', 'both'], ['hl', 'hub', 'br']],
      label: 'With many calls, a large model costs 700 dollars a day and a small one 35. Guardrails check each message in code. A trace records each step.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['$700 or $35 a day', 'sand'] }, go: [['hm', 'msg'], ['hm', 'msg', 300], ['hm', 'msg', 600]] },
        { hi: 'bl', hot: 'hg', note: { bl: ['checks in code', 'mint'] }, go: [['hg', 'req'], ['hg', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hl', set: { br: { rows: 8 } }, note: { br: ['each step', 'violet'] }, go: [['hl', 'write'], ['hl', 'write', 500]] }] },
    { t: 'Change the model last', obj: { hub: LLM, tr: ZOE, tl: BOT, bl: ['Examples', 'docs'], br: ['Evals', 'form', { rows: [r('fee'), r('date'), r('tone')] }] },
      links: [['zm', 'tr', 'hub'], HM, ['he', 'bl', 'hub'], ['hv', 'hub', 'br']],
      label: 'Fine-tuning trains the model on the examples of Zoe and changes the model itself. She tries it last, and her evals show if the new model is better.',
      beats: [
        { hi: 'bl hub', hot: 'he', set: { hub: { mat: 'green', name: 'Tuned model' } }, note: { bl: ['training', 'violet'] }, go: [['he', 'write'], ['he', 'write', 400], ['he', 'write', 800]] },
        { hi: 'tr', hot: 'zm', note: { tr: ['the last step', 'sand'] } },
        { hi: 'br', hot: 'hv', set: { br: { rows: [r('fee', 'ok'), r('date', 'ok'), r('tone', 'ok')] } }, note: { br: ['better or not', 'mint'] }, go: [['hv', 'msg']] }] },
    { t: 'The route from here',
      obj: { hub: BOT, right: ZOE, tl: LLM, tr: ['Guardrails', 'gate', { state: 'open' }], bl: ['Prompt', 'form', { rows: [r('task', 'ok'), r('rules', 'ok')] }], br: ['Tools', 'tool'], top: ['Traces', 'ledger'], left: ['Her data', 'docs'], low: ['Evals', 'form', { rows: [r('fee', 'ok'), r('date', 'ok')] }] },
      links: [['zg', 'right', 'tr', 'both'], ['zh', 'tr', 'hub', 'both'], HM, ['mt', 'tl', 'top'], ['ld', 'left', 'bl'], ['lm', 'left', 'tl'], ['hp', 'bl', 'hub'], ['ht', 'hub', 'br', 'both'], ['pe', 'bl', 'low']],
      move: { wide: { hub: [-32, 0], tl: [-130, -49], tr: [66, -49], bl: [-130, 49], br: [66, 49], top: [-32, -98], left: [-228, 0], right: [164, 0], low: [-32, 98] } },
      phone: { obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Search, tools', 'vdb'], br: ['Evals, traces', 'form', { rows: [r('fee', 'ok'), r('date', 'ok')] }] }, links: [ZH, HM, ['ht', 'hub', 'bl', 'both'], ['he', 'hub', 'br']],
        beats: [{ hi: 'hub tl', hot: 'hm', go: [['hm', 'msg'], ['hm', 'back', 1000, 1]] }, { hi: 'bl br', hot: 'ht he', go: [['ht', 'req'], ['he', 'msg', 800]] }, { hi: 'tr', hot: 'zh', go: [['zh', 'back', 0, 1]] }] },
      label: 'The whole map. The bill helper is in the middle, and it calls the model. The prompt, the data and the tools feed it. Guardrails stand between Zoe and the helper. Evals test the answers, and traces record each step.',
      beats: [
        { hi: 'hub tl', hot: 'hm', go: [['hm', 'msg'], ['hm', 'back', 1000, 1]] },
        { hi: 'left bl br top low', hot: 'ld hp ht mt pe', go: [['ld', 'msg'], ['hp', 'msg', 900], ['ht', 'req', 1400]] },
        { hi: 'right', hot: 'zg zh', go: [['zh', 'back', 0, 1], ['zg', 'back', 900, 1]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (phone && A.phone) A = Object.assign({}, A, A.phone, { move: null }); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['top', 'tl', 'tr', 'left', 'hub', 'right', 'bl', 'br', 'low'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: 'bot', tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w00', title: 'The whole map, in one sitting', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['text', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
