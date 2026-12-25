/* w06d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d8 · Frameworks: LangChain and LlamaIndex: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d8.tour.json). A star, with the engine of w00s: the bot in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Grace stands at `tr`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -152, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], shelf: ['shelf', 'Shelf', 66],
    ledger: ['ledger', 'Ledger', 34], tool: ['tool', 'Tool', 38], gpu: ['gpu', 'Gpu', 40], box: ['container', 'Container', 40] };
  var GRA = ['Grace', 'person', { role: 'customer', cut: 'bob', hair: '#241D1B', shirt: '#B0757C', skin: 'dark' }];
  var BOT = ['Help bot', 'app'], KIT = ['Framework', 'box'], LLM = ['Model', 'model'], PAGES = ['Help pages', 'docs'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var FOUR = function (m) { return [r('size', m), r('number', m), r('prompt', m), r('limit', m)]; };
  var STEP = [
    { t: 'What a framework is', obj: { hub: BOT, tr: GRA, tl: KIT, bl: LLM, br: ['Answer', 'form', { rows: [r('$30', 'ok'), r('source', 'ok')] }] },
      links: [['gb', 'tr', 'hub', 'both'], ['kb', 'tl', 'hub'], ['bm', 'hub', 'bl', 'both'], ['ba', 'hub', 'br']],
      label: 'Grace wrote her help bot by hand, and its answer names the source. A teammate wants a framework. After the change, the source is missing in the answer.',
      beats: [
        { hi: 'tr hub br', hot: 'gb ba', note: { hub: ['129 lines', 'violet'] }, go: [['ba', 'write']] },
        { hi: 'tl', hot: 'kb', note: { tl: ['ready parts', 'sand'] }, go: [['kb', 'req'], ['kb', 'req', 500]] },
        { hi: 'br', hot: 'ba', set: { br: { rows: [r('$30', 'ok'), r('source', 'bad')] } }, note: { br: ['no source', 'danger'] }, go: [['ba', 'poison']] }] },
    { t: 'Four choices decide the quality', obj: { hub: ['Values', 'form', { rows: FOUR() }], tr: GRA, tl: KIT, bl: PAGES, br: BOT },
      links: [['kv', 'tl', 'hub'], ['gv', 'tr', 'hub'], ['pv', 'bl', 'hub'], ['vb', 'hub', 'br']],
      label: 'The bot needs four values: size, number, prompt and limit. The framework puts in its own values. Then Grace writes values that fit her pages.',
      beats: [
        { hi: 'hub br', hot: 'vb', note: { br: ['needs four', 'violet'] }, go: [['vb', 'req']] },
        { hi: 'tl hub', hot: 'kv', set: { hub: { rows: FOUR('bad') } }, note: { tl: ['its own values', 'sand'] }, go: [['kv', 'write'], ['kv', 'write', 500]] },
        { hi: 'tr hub bl', hot: 'gv pv', set: { hub: { rows: FOUR('ok') } }, note: { tr: ['her values', 'mint'] }, go: [['pv', 'req'], ['gv', 'write', 700]] }] },
    { t: 'LangChain: four packages', obj: { hub: BOT, tr: GRA, tl: ['4 packages', 'box'], bl: ['Agent', 'tool'], br: LLM },
      links: [['kb', 'tl', 'hub'], ['gb', 'tr', 'hub'], ['ab', 'bl', 'hub'], ['bm', 'hub', 'br', 'both']],
      label: 'The bot takes four packages of LangChain and leaves out the agent. One package forgets the prefix, and Grace adds it.',
      beats: [
        { hi: 'tl hub', hot: 'kb', go: [['kb', 'req'], ['kb', 'req', 300], ['kb', 'req', 600], ['kb', 'req', 900]] },
        { hi: 'bl', hot: '', note: { bl: ['not needed', 'sand'] } },
        { hi: 'tr hub', hot: 'gb', note: { tr: ['+ prefix', 'mint'] }, go: [['gb', 'write']] }] },
    { t: 'LlamaIndex: set your own values', obj: { hub: ['LlamaIndex', 'box'], tr: GRA, tl: ['9 files', 'docs'], bl: ['Pieces', 'ledger', { rows: 2 }], br: LLM },
      links: [['fh', 'tl', 'hub'], ['gh', 'tr', 'hub'], ['hp', 'hub', 'bl', 'both'], ['hm', 'hub', 'br']],
      label: 'With nothing set, LlamaIndex keeps nine whole files, and two go to the model. Cut at the headings, the files give 34 pieces, and four small ones go to the model.',
      beats: [
        { hi: 'tl hub bl', hot: 'fh hp', note: { bl: ['9 pieces', 'sand'] }, go: [['fh', 'req'], ['hp', 'write', 800]] },
        { hi: 'br', hot: 'hm', note: { br: ['reads 2', 'sand'] }, go: [['hm', 'req'], ['hm', 'req', 400]] },
        { hi: 'tr bl br', hot: 'gh hp hm', set: { bl: { rows: 6 } }, note: { bl: ['34 pieces', 'mint'], br: ['reads 4', 'mint'] }, go: [['gh', 'write'], ['hm', 'req', 900], ['hm', 'req', 1100], ['hm', 'req', 1300], ['hm', 'req', 1500]] }] },
    { t: 'Print the prompt', obj: { hub: KIT, tr: GRA, tl: PAGES, bl: ['Prompt', 'form', { rows: [r('rule'), r('path'), r('question', 'ok')] }], br: ['Answer', 'form', { rows: [r('$30', 'ok'), r('source', 'bad')] }] },
      links: [['ph', 'tl', 'hub'], ['gh', 'tr', 'hub'], ['hp', 'hub', 'bl', 'both'], ['ha', 'hub', 'br']],
      label: 'Grace prints the text that goes to the model. A rule in it says: do not name the source. With her own prompt, the source is back in the answer.',
      beats: [
        { hi: 'tr bl', hot: 'gh hp', go: [['gh', 'req'], ['hp', 'back', 900, 1]] },
        { hi: 'bl', hot: 'hp', set: { bl: { rows: [r('rule', 'bad'), r('path', 'bad'), r('question', 'ok')] } }, note: { bl: ['name no source', 'danger'] }, go: [['hp', 'poison', 0, 1]] },
        { hi: 'tr br', hot: 'gh ha', set: { bl: { rows: [r('rule', 'ok'), r('question', 'ok')] }, br: { rows: [r('$30', 'ok'), r('source', 'ok')] } }, note: { bl: ['her own', 'mint'], br: ['with source', 'mint'] }, go: [['gh', 'write'], ['ha', 'write', 900]] }] },
    { t: 'Same questions, four bots', obj: { hub: ['18 questions', 'form', { rows: [r('fee?'), r('AutoPay?'), r('card?')] }], tl: ['Own code', 'app'], tr: ['LangChain', 'box'], bl: ['Her values', 'box'], br: ['Nothing set', 'box'] },
      links: [['a', 'hub', 'tl', 'both'], ['b', 'hub', 'tr', 'both'], ['c', 'hub', 'bl', 'both'], ['d', 'hub', 'br', 'both']],
      label: 'Four bots get the same 18 questions. They have 16, 15, 15 and 17 right answers. Only the bot with nothing set never names a source.',
      beats: [
        { hi: 'hub', hot: 'a b c d', go: [['a', 'req'], ['b', 'req'], ['c', 'req'], ['d', 'req']] },
        { hi: 'tl tr bl br', hot: 'a b c d', note: { tl: ['16 right', 'sand'], tr: ['15 right', 'sand'], bl: ['15 right', 'sand'], br: ['17 right', 'sand'] }, go: [['a', 'back', 0, 1], ['b', 'back', 0, 1], ['c', 'back', 0, 1], ['d', 'back', 0, 1]] },
        { hi: 'br', hot: 'd', note: { br: ['no source', 'danger'] }, go: [['d', 'poison', 0, 1]] }] },
    { t: 'A project for each framework', obj: { hub: ['Library', 'shelf'], tr: GRA, tl: KIT, bl: ['Its project', 'docs'], br: ['Her project', 'docs'] },
      links: [['kl', 'tl', 'hub'], ['gl', 'tr', 'hub'], ['la', 'hub', 'bl'], ['lb', 'hub', 'br']],
      label: 'The framework needs an old library, and the code of Grace needs a new one. One project cannot hold both. Now each one has its own project with exact versions.',
      beats: [
        { hi: 'tl tr', hot: 'kl gl', note: { tl: ['below 2', 'sand'], tr: ['2.3 or newer', 'violet'] }, go: [['kl', 'req'], ['gl', 'req', 500]] },
        { hi: 'hub', hot: 'kl gl', note: { hub: ['no version fits', 'danger'] }, go: [['kl', 'poison'], ['gl', 'poison']] },
        { hi: 'bl br', hot: 'la lb', note: { hub: ['two versions', 'mint'], bl: ['old', 'mint'], br: ['new', 'mint'] }, go: [['la', 'write'], ['lb', 'write', 500]] }] },
    { t: 'When a framework is worth it', obj: { hub: BOT, tr: GRA, tl: KIT, bl: ['Plain code', 'docs'], br: ['Tests', 'form', { rows: [r('fee'), r('source'), r('refuse')] }] },
      links: [['kb', 'tl', 'hub'], ['gb', 'tr', 'hub', 'both'], ['pb', 'bl', 'hub'], ['tb', 'br', 'hub', 'both']],
      label: 'Many kinds of documents or a ready agent: a framework. A small and fixed flow: plain code. After each update, Grace asks her test questions again.',
      beats: [
        { hi: 'tl', hot: 'kb', note: { tl: ['many sources', 'sand'] }, go: [['kb', 'req']] },
        { hi: 'bl', hot: 'pb', note: { bl: ['a small flow', 'mint'] }, go: [['pb', 'req']] },
        { hi: 'tr br', hot: 'gb tb', set: { br: { rows: [r('fee', 'ok'), r('source', 'ok'), r('refuse', 'ok')] } }, note: { br: ['ask again', 'mint'] }, go: [['tb', 'req'], ['tb', 'back', 900, 1]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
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
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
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
  window.LESSON_STAGE = { id: 'w06d8', title: 'Frameworks: LangChain and LlamaIndex', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.055, "beats": [{"t": 0.5, "d": 3.259, "text": "Grace wrote her help bot by hand, and it names its source."}, {"t": 4.509, "d": 3.356, "text": "A teammate wants a framework, with ready parts for each stage."}, {"t": 8.615, "d": 3.14, "text": "She builds the bot again, and now the source is missing."}], "rule": ["warn", "The trap", "The answer is still right, so nobody sees the fault."]}, {"dur": 12.841, "beats": [{"t": 0.5, "d": 3.803, "text": "The bot needs four values: size, number, prompt and limit."}, {"t": 5.053, "d": 3.012, "text": "Grace leaves them open, so the framework puts in its own."}, {"t": 8.815, "d": 2.726, "text": "Then she writes her own values, and they fit her pages."}], "rule": ["insight", "Key idea", "A default is a choice that somebody made without your pages."]}, {"dur": 12.412, "beats": [{"t": 0.5, "d": 2.444, "text": "LangChain has many packages, and the bot takes four."}, {"t": 3.694, "d": 3.186, "text": "It leaves out the agent, because its flow never changes."}, {"t": 7.63, "d": 3.482, "text": "One package forgets the prefix, so Grace adds it."}], "rule": ["tip", "Tip", "Take only the parts that your bot needs."]}, {"dur": 14.682, "beats": [{"t": 0.5, "d": 3.919, "text": "With nothing set, LlamaIndex keeps nine whole files."}, {"t": 5.169, "d": 2.503, "text": "Two of them go to the model for each question."}, {"t": 8.422, "d": 4.96, "text": "Cut at the headings, the files give 34 pieces, and four small ones go to the model."}], "rule": ["next", "Rule", "Find the size and the number before you ship."]}, {"dur": 11.133, "beats": [{"t": 0.5, "d": 2.393, "text": "Grace prints the text that goes to the model."}, {"t": 3.643, "d": 2.696, "text": "A rule in it says: do not name the source."}, {"t": 7.089, "d": 2.744, "text": "She puts in her own prompt, and the source is back."}], "rule": ["warn", "Watch for", "The prompt also had the path of her files."]}, {"dur": 12.365, "beats": [{"t": 0.5, "d": 2.049, "text": "Four bots get the same questions."}, {"t": 3.299, "d": 4.144, "text": "They have 15 to 17 right answers of 18, so no bot wins."}, {"t": 8.193, "d": 2.872, "text": "Only the bot with nothing set never names a source."}], "rule": ["insight", "Key idea", "Less code is certain. Better answers are not."]}, {"dur": 13.879, "beats": [{"t": 0.5, "d": 4.183, "text": "The framework needs an old library, and her own code needs a new one."}, {"t": 5.433, "d": 3.24, "text": "One project cannot hold both, so the install stops."}, {"t": 9.423, "d": 3.156, "text": "Each framework gets its own project, with exact versions."}], "rule": ["next", "Rule", "One project for each framework."]}, {"dur": 14.202, "beats": [{"t": 0.5, "d": 3.775, "text": "Many kinds of documents or a ready agent: use a framework."}, {"t": 5.025, "d": 3.287, "text": "A small and fixed flow: write plain code."}, {"t": 9.062, "d": 3.84, "text": "After each update, Grace asks her test questions again."}], "rule": ["tip", "Tip", "Take one part only, if one part is enough."]}]} };
  window.LESSON_STAGE = keep;
})();
