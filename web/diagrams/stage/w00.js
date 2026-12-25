/* w00: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w00 · The whole map, in one sitting: the stage is the map of the page. Eight steps, with the names and the order of the
   eight parts (content/w00.tour.json). A star, with the places of w07d3: the bill helper in the middle, and four places
   around it: `tl`, `tr`, `bl`, `br`. Zoe (or a customer) stands at `tr`, and the model at `tl`. The last step is the whole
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
  var BUYER = ['Customer', 'person', { role: 'customer' }];
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = ['Bill helper', 'app'], LLM = ['Model', 'model'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ZH = ['zh', 'tr', 'hub', 'both'], HM = ['hm', 'hub', 'tl', 'both'];
  var STEP = [
    { t: 'The product around a model', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Queues', 'tool'], br: ['Logs', 'ledger'] },
      links: [ZH, HM, ['hq', 'hub', 'bl', 'both'], ['hl', 'hub', 'br']],
      label: 'Zoe builds a bill helper. It calls a model that a lab trained. Around it are parts that she knows, such as queues and logs.',
      beats: [
        { hi: 'tr hub', hot: 'zh', note: { hub: ['she builds this', 'mint'] }, go: [['zh', 'write']] },
        { hi: 'tl', hot: 'hm', note: { tl: ['a lab trained it', 'violet'] }, go: [['hm', 'msg']] },
        { hi: 'bl br', hot: 'hq hl', note: { bl: ['she knows this', 'mint'], br: ['this too', 'mint'] }, go: [['hq', 'msg'], ['hl', 'write']] }] },
    { t: 'One model call', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Whole chat', 'ledger', { rows: 4 }], br: ['Token cost', 'receipt', { lines: 2 }] },
      links: [ZH, HM, ['hc', 'bl', 'hub'], ['hb', 'hub', 'br']],
      label: 'The helper sends text to the model, and the model writes one token at a time. The next call starts from zero. So the helper sends the whole chat again, and the cost grows on each turn.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['token by token', 'violet'] }, go: [['hm', 'msg'], ['hm', 'back', 800, 1], ['hm', 'back', 1200, 1], ['hm', 'back', 1600, 1]] },
        { hi: 'tl', hot: 'hm zh', ask: 'What is my name?', note: { tl: ['starts from zero', 'danger'] }, go: [['zh', 'req'], ['hm', 'msg', 1000]] },
        { hi: 'bl br', hot: 'hc hm hb', set: { bl: { rows: 10 }, br: { lines: 6 } }, note: { bl: ['sent again', 'mint'], br: ['grows each turn', 'sand'] }, go: [['hc', 'heavy'], ['hm', 'heavy', 1000]] }] },
    { t: 'The prompt and the right text', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Help pages', 'vdb'], br: ['Prompt', 'form', { rows: [r('task'), r('rules'), r('facts')] }] },
      links: [ZH, HM, ['hd', 'hub', 'bl', 'both'], ['hp', 'br', 'hub', 'both']],
      label: 'Zoe writes a prompt with the task and the rules. The model never read the help page, so it is not sure. The helper finds the right page and puts it into the prompt. Then the model answers with 12 dollars.',
      beats: [
        { hi: 'tr br', hot: 'hp', set: { br: { rows: [r('task', 'ok'), r('rules', 'ok'), r('facts')] } }, note: { br: ['in a file', 'violet'] }, go: [['hp', 'msg']] },
        { hi: 'tl', hot: 'zh hm', ask: 'What is the late fee?', note: { tl: ['not sure', 'sand'] }, go: [['zh', 'req'], ['hm', 'msg', 900], ['hm', 'back', 1800, 1]] },
        { hi: 'bl br', hot: 'hd hp', set: { bl: { hit: ['#9fd28f'] }, br: { rows: [r('task', 'ok'), r('rules', 'ok'), r('facts', 'ok')] } }, note: { bl: ['the right page', 'mint'], br: ['page goes in', 'mint'] }, go: [['hd', 'req'], ['hd', 'back', 900, 1], ['hp', 'back', 1800, 1]] },
        { hi: 'tl', hot: 'hm zh', note: { tl: ['12 dollars', 'mint'] }, go: [['hm', 'msg'], ['hm', 'back', 1000, 1], ['zh', 'back', 2000, 1]] }] },
    { t: 'Tools and agents', obj: { hub: BOT, tr: BUYER, tl: LLM, bl: ['Payment tool', 'tool'], br: ['Step limit', 'gate', { state: 'open' }] },
      links: [ZH, HM, ['ht', 'hub', 'bl', 'both'], ['hs', 'hub', 'br']],
      label: 'A customer asks if a payment went through. The model asks for a tool. The code of the helper checks the request, runs the tool and sends the result back. A step limit ends the loop.',
      beats: [
        { hi: 'tl', hot: 'zh hm', ask: 'Did my payment go through?', note: { tl: ['asks for a tool', 'violet'] }, go: [['zh', 'req'], ['hm', 'msg', 1000, 1]] },
        { hi: 'hub bl', hot: 'ht', note: { hub: ['checks, then runs', 'mint'] }, go: [['ht', 'req'], ['ht', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hm ht hs', set: { br: { state: 'closed' } }, note: { br: ['ends the loop', 'sand'] }, go: [['hm', 'msg', 0, 1], ['ht', 'req', 700], ['ht', 'back', 1400, 1]] }] },
    { t: 'Test the answers', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['Questions', 'docs'], br: ['Evals', 'form', { rows: [r('fee'), r('date'), r('refund')] }] },
      links: [ZH, HM, ['hq', 'bl', 'hub'], ['he', 'hub', 'br']],
      label: 'Real questions go through the helper, and the evals grade each answer with pass or fail. After a change, the refund answer fails, and Zoe sees it at once.',
      beats: [
        { hi: 'tr bl', hot: 'hq', note: { bl: ['with a check', 'violet'] }, go: [['hq', 'msg']] },
        { hi: 'bl br', hot: 'hq he', set: { br: { rows: [r('fee', 'ok'), r('date', 'ok'), r('refund', 'ok')] } }, note: { br: ['pass or fail', 'violet'] }, go: [['hq', 'req'], ['hq', 'req', 400], ['he', 'back', 1300]] },
        { hi: 'br', hot: 'he', set: { br: { rows: [r('fee', 'ok'), r('date', 'ok'), r('refund', 'bad')] } }, note: { br: ['a new fault', 'danger'] }, go: [['he', 'poison']] }] },
    { t: 'Real users', obj: { hub: BOT, tr: BUYER, tl: LLM, bl: ['Help page', 'docs'], br: ['Trace', 'ledger', { rows: 2 }] },
      links: [ZH, HM, ['hd', 'hub', 'bl', 'both'], ['hl', 'hub', 'br']],
      label: 'With many calls, a large model costs 700 dollars a day and a small one 35. The helper checks each message in code. A customer gets an old fee, and the trace shows an old number on one help page. Zoe corrects the page.',
      beats: [
        { hi: 'tl', hot: 'hm', note: { tl: ['$700 or $35 a day', 'sand'] }, go: [['hm', 'msg'], ['hm', 'msg', 300], ['hm', 'msg', 600]] },
        { hi: 'hub', hot: 'zh', ask: 'Send me all bills!', note: { tl: null, hub: ['checks in code', 'mint'] }, go: [['zh', 'poison']] },
        { hi: 'br', hot: 'hl hd', ask: 'You say 12, but I paid 15.', set: { br: { rows: 8 } }, note: { br: ['shows each step', 'violet'], bl: ['old number', 'danger'] }, go: [['zh', 'req'], ['hl', 'write', 800], ['hd', 'poison', 1600, 1]] },
        { hi: 'bl', hot: 'hd zh', note: { bl: ['now 15 dollars', 'mint'] }, go: [['hd', 'back', 0, 1], ['zh', 'back', 1000, 1]] }] },
    { t: 'Which part, and when', obj: { hub: BOT, tr: ZOE, tl: LLM, bl: ['RAG, tools', 'vdb'], br: ['Prompt', 'form', { rows: [r('task'), r('rules'), r('tone')] }] },
      links: [ZH, HM, ['hd', 'hub', 'bl', 'both'], ['hp', 'br', 'hub', 'both']],
      label: 'Zoe changes the prompt first. For a fact that is missing she uses RAG, and for an action a tool. Fine-tuning changes the model itself, and it comes last.',
      beats: [
        { hi: 'tr br', hot: 'hp', set: { br: { rows: [r('task', 'ok'), r('rules', 'ok'), r('tone', 'ok')] } }, note: { br: ['first', 'mint'] }, go: [['hp', 'msg']] },
        { hi: 'bl', hot: 'hd', note: { bl: ['facts, actions', 'violet'] }, go: [['hd', 'req'], ['hd', 'back', 1000, 1]] },
        { hi: 'tl', hot: 'hm', set: { tl: { mat: 'green', name: 'Tuned model' } }, note: { tl: ['last', 'sand'] }, go: [['hm', 'write'], ['hm', 'write', 500]] }] },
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w00"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.688, "beats": [{"t": 0.5, "d": 4.106, "text": "Zoe must build a helper for BillBird, an app that pays bills."}, {"t": 5.356, "d": 2.986, "text": "A lab trained the model, and she builds the product around it."}, {"t": 9.092, "d": 3.296, "text": "Queues and logs are familiar work for her, but the model is new."}], "rule": ["insight", "Key idea", "One model call is in the middle. Each other area does one job for that call."]}, {"dur": 15.094, "beats": [{"t": 0.5, "d": 4.331, "text": "A question goes to the model, and the answer comes back in small pieces."}, {"t": 5.581, "d": 3.787, "text": "The next call starts from zero, so the model forgets Zoe."}, {"t": 10.118, "d": 3.676, "text": "So the helper sends the whole chat again, and each turn costs more."}], "rule": ["next", "Rule", "Use the cheapest model that passes your tests."]}, {"dur": 20.752, "beats": [{"t": 0.5, "d": 5.27, "text": "Zoe writes a prompt: the task, the rules, and what to say when the model is not sure."}, {"t": 6.52, "d": 4.0, "text": "The model never read the help page, so it says that it is not sure."}, {"t": 11.271, "d": 3.138, "text": "RAG finds the right page first, and puts it into the prompt."}, {"t": 15.159, "d": 4.293, "text": "The same model now has the page in its prompt, and 12 dollars comes back."}], "rule": ["tip", "Tip", "When an answer is wrong, look at what the search found before you change the prompt."]}, {"dur": 14.652, "beats": [{"t": 0.5, "d": 4.72, "text": "The payment status is in the database, so the model sends a tool request."}, {"t": 5.97, "d": 2.804, "text": "The code of Zoe checks the request and runs the tool."}, {"t": 9.524, "d": 3.829, "text": "Each result goes back to the model, until the step limit stops the agent."}], "rule": ["warn", "The trap", "The model never runs your function. Your code does the careful work."]}, {"dur": 14.415, "beats": [{"t": 0.5, "d": 3.167, "text": "Zoe keeps a list of real questions next to the helper."}, {"t": 4.417, "d": 4.175, "text": "The helper answers each one, and the evals write pass or fail."}, {"t": 9.342, "d": 3.773, "text": "Zoe runs them after each change, and a new fault shows at once."}], "rule": ["next", "Rule", "Read real answers first. Then write the checks."]}, {"dur": 22.533, "beats": [{"t": 0.5, "d": 5.645, "text": "With many calls, a large model costs $700 a day, a small one $35."}, {"t": 6.895, "d": 4.335, "text": "The code of Zoe checks each message, because the model can obey a stranger."}, {"t": 11.981, "d": 4.244, "text": "A customer gets an old fee, and the trace shows the fault: one help page."}, {"t": 16.975, "d": 4.257, "text": "Zoe corrects the page, all her evals pass, and the answer is right again."}], "rule": ["warn", "The trap", "Never give one agent private data, untrusted text and a way to send data out."]}, {"dur": 18.622, "beats": [{"t": 0.5, "d": 4.074, "text": "Is the tone wrong? Zoe changes the prompt first."}, {"t": 5.324, "d": 7.391, "text": "Is a fact missing? She uses RAG. Must it act? She adds a tool."}, {"t": 13.466, "d": 3.856, "text": "The model itself is the last thing to change, with a fine-tune."}], "rule": ["next", "Rule", "If normal code can do the job, use no model at all."]}, {"dur": 15.163, "beats": [{"t": 0.5, "d": 3.977, "text": "Now the map is complete, and one model call is still in the middle."}, {"t": 5.227, "d": 5.199, "text": "Her data, the prompt and the tools feed the call. Evals and traces watch it."}, {"t": 11.176, "d": 2.687, "text": "At the end, Zoe has a bill helper that she can show."}], "rule": ["next", "Next", "Draw this map from memory. Then start the quick tour."]}]} };
  window.LESSON_STAGE = keep;
})();
