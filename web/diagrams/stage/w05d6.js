/* w05d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d6 · Build: first RAG bot, part 1: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w05d6.tour.json). A star, with the engine of w00s: the index in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Daniel or a customer stands at `tr`. Each step is data: objects, links and beats. */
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
  var DAN = ['Daniel', 'person', { role: 'customer', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', skin: 'light' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#33261F', shirt: '#A0705F', skin: 'dark' }];
  var IDX = ['Index', 'ledger', { rows: 5 }], PAGES = ['Help pages', 'docs'], EMB = ['Small model', 'model'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'The bot searches a copy', obj: { hub: ['Help bot', 'app'], tr: CUS, tl: ['Help page', 'docs'], bl: IDX, br: ['Answer', 'docs'] },
      links: [['cb', 'tr', 'hub', 'both'], ['bi', 'hub', 'bl', 'both'], ['ba', 'hub', 'br']],
      label: 'A customer asks the help bot about the late fee. The bot looks into the index and not into the help page. The page has the new fee, and the index has the old one.',
      beats: [
        { hi: 'tr hub', hot: 'cb', note: { tr: ['the late fee?', 'violet'] }, go: [['cb', 'req']] },
        { hi: 'bl', hot: 'bi', go: [['bi', 'req'], ['bi', 'poison', 900, 1]] },
        { hi: 'tl bl br', hot: 'ba', note: { tl: ['$25', 'mint'], bl: ['$30: old', 'danger'], br: ['$30', 'danger'] }, go: [['ba', 'poison']] }] },
    { t: 'Two programs, two moments', obj: { hub: IDX, tr: ['Question', 'form', { rows: [r('late fee?')] }], tl: PAGES, bl: ['Ingest', 'tool', { mat: 'purple' }], br: ['Search', 'tool'] },
      links: [['ii', 'bl', 'hub'], ['pi', 'tl', 'hub'], ['cs', 'tr', 'hub'], ['si', 'br', 'hub', 'both']],
      label: 'Before the first question, ingest puts the pages into the index. Later, a question comes, and the search looks into the index.',
      beats: [
        { hi: 'tl bl hub', hot: 'pi ii', note: { bl: ['before', 'violet'] }, go: [['ii', 'req'], ['pi', 'write', 700], ['pi', 'write', 1200]] },
        { hi: 'tr br hub', hot: 'cs si', note: { br: ['each question', 'mint'] }, go: [['cs', 'req'], ['si', 'req', 800], ['si', 'back', 1700, 1]] }] },
    { t: 'Ingest: cut, embed, save', obj: { hub: ['Ingest', 'tool', { mat: 'purple' }], tr: DAN, tl: PAGES, bl: EMB, br: ['Index', 'form', { rows: [r('numbers'), r('texts'), r('settings')] }] },
      links: [['tp', 'tl', 'hub'], ['hm', 'hub', 'bl', 'both'], ['hi', 'hub', 'br']],
      label: 'Ingest cuts a page at its headings. A small model turns each piece into numbers. The numbers, the texts and the settings go to the disk.',
      beats: [
        { hi: 'tl hub', hot: 'tp', note: { tl: ['27 pieces', 'sand'] }, go: [['tp', 'req'], ['tp', 'req', 400], ['tp', 'req', 800]] },
        { hi: 'bl', hot: 'hm', note: { bl: ['768 numbers', 'violet'] }, go: [['hm', 'req'], ['hm', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hi', set: { br: { rows: [r('numbers', 'ok'), r('texts', 'ok'), r('settings', 'ok')] } }, note: { br: ['3 files', 'mint'] }, go: [['hi', 'write'], ['hi', 'write', 400], ['hi', 'write', 800]] }] },
    { t: 'Search, and set a minimum', obj: { hub: ['Search', 'tool'], tr: CUS, tl: EMB, bl: IDX, br: ['Best four', 'form', { rows: [r('waiver'), r('amount'), r('bread')] }] },
      links: [['cs', 'tr', 'hub', 'both'], ['sm', 'hub', 'tl', 'both'], ['si', 'hub', 'bl', 'both'], ['sb', 'hub', 'br']],
      label: 'The question becomes numbers, and the search compares them with each row of the index. The best four come back with a score. A question about bread gets a low score, and the bot says that it does not know.',
      beats: [
        { hi: 'tr tl bl', hot: 'cs sm si', go: [['cs', 'req'], ['sm', 'req', 700], ['si', 'req', 1500]] },
        { hi: 'br', hot: 'si sb', set: { br: { rows: [r('waiver', 'ok'), r('amount', 'ok'), r('bread')] } }, note: { br: ['0.82', 'mint'] }, go: [['si', 'back', 0, 1], ['sb', 'write', 800]] },
        { hi: 'br tr', hot: 'cs', set: { br: { rows: [r('waiver', 'ok'), r('amount', 'ok'), r('bread', 'bad')] } }, note: { br: ['bread: 0.52', 'danger'], tr: ['not known', 'sand'] }, go: [['cs', 'back', 0, 1]] }] },
    { t: 'One model for both', obj: { hub: ['Settings', 'form', { rows: [r('model'), r('size')] }], tr: ['Search', 'tool'], tl: ['Ingest', 'tool', { mat: 'purple' }], bl: ['Model A', 'model'], br: ['Model B', 'model', { mat: 'orange' }] },
      links: [['ih', 'tl', 'hub'], ['hs', 'hub', 'tr'], ['ma', 'bl', 'hub'], ['mb', 'br', 'hub']],
      label: 'Ingest writes the name of its model into the settings. The search reads this name and uses the same model. A different model gives scores that mean nothing.',
      beats: [
        { hi: 'tl hub bl', hot: 'ih ma', set: { hub: { rows: [r('model', 'ok'), r('size', 'ok')] } }, note: { bl: ['made the index', 'mint'] }, go: [['ih', 'write']] },
        { hi: 'hub tr', hot: 'hs', note: { tr: ['model A too', 'mint'] }, go: [['hs', 'req']] },
        { hi: 'br', hot: 'mb', note: { br: ['no meaning', 'danger'] }, go: [['mb', 'poison']] }] },
    { t: 'Build again after each change', obj: { hub: ['GitHub', 'app'], tr: DAN, tl: PAGES, bl: ['Ingest', 'tool', { mat: 'purple' }], br: IDX },
      links: [['dg', 'tr', 'hub'], ['tp', 'tl', 'hub'], ['gi', 'hub', 'bl', 'both'], ['ib', 'hub', 'br']],
      label: 'Daniel changes the fee on a page and pushes it to GitHub. GitHub starts ingest, and the index gets the new text. The next customer hears the new fee.',
      beats: [
        { hi: 'tr tl hub', hot: 'dg tp', note: { tl: ['$25', 'mint'] }, go: [['dg', 'req'], ['tp', 'req', 800]] },
        { hi: 'bl br', hot: 'gi ib', note: { bl: ['starts', 'violet'] }, go: [['gi', 'req'], ['gi', 'back', 900, 1], ['ib', 'write', 1700]] },
        { hi: 'br', hot: 'ib', note: { br: ['new: $25', 'mint'] }, go: [['ib', 'write']] }] },
    { t: 'File, database, or no index', obj: { hub: ['Help bot', 'app'], tr: DAN, tl: ['One prompt', 'docs'], bl: ['Three files', 'form', { rows: [r('numbers'), r('texts'), r('settings')] }], br: ['Database', 'ledger', { rows: 6 }] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['c', 'br', 'hub']],
      label: 'For a few pages, all the text goes with the question. For some hundred pages, three files are enough. For a million pieces or many writers, take a database.',
      beats: [
        { hi: 'tl', hot: 'a', note: { tl: ['a few pages', 'mint'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', set: { bl: { rows: [r('numbers', 'ok'), r('texts', 'ok'), r('settings', 'ok')] } }, note: { bl: ['some hundred', 'mint'] }, go: [['b', 'req']] },
        { hi: 'br', hot: 'c', note: { br: ['a million', 'violet'] }, go: [['c', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w05d6', title: 'Build: first RAG bot, part 1', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.128, "beats": [{"t": 0.5, "d": 2.885, "text": "A customer asks the help bot about the late fee."}, {"t": 4.135, "d": 4.254, "text": "The bot looks into the index, and not into the help pages."}, {"t": 9.139, "d": 3.69, "text": "The page has the new fee, but the index has the old one."}], "rule": ["warn", "The trap", "The bot sounds sure, also when its copy is old."]}, {"dur": 10.197, "beats": [{"t": 0.5, "d": 3.975, "text": "Before the first question, ingest reads the pages and fills the index."}, {"t": 5.225, "d": 3.672, "text": "Later, a customer asks, and the search looks only into the index."}], "rule": ["insight", "Key idea", "The slow work comes first, so the search is fast."]}, {"dur": 11.584, "beats": [{"t": 0.5, "d": 2.976, "text": "Ingest takes a page and cuts it at its headings."}, {"t": 4.226, "d": 2.675, "text": "A small model turns each piece into numbers."}, {"t": 7.651, "d": 2.632, "text": "The numbers, the texts and the settings go to the disk."}], "rule": ["tip", "Tip", "Read five pieces yourself. Each one must make sense alone."]}, {"dur": 15.217, "beats": [{"t": 0.5, "d": 3.984, "text": "The question becomes numbers too, and the search compares them with each row."}, {"t": 5.234, "d": 2.809, "text": "The best four come back, each with a score."}, {"t": 8.793, "d": 5.124, "text": "A question about bread gets a low score, so the bot says that it does not know."}], "rule": ["next", "Rule", "Set the limit with questions of your own."]}, {"dur": 12.486, "beats": [{"t": 0.5, "d": 2.994, "text": "Ingest writes the name of its model next to the numbers."}, {"t": 4.244, "d": 3.474, "text": "The search reads this name, and it uses the same model."}, {"t": 8.469, "d": 2.717, "text": "A different model gives scores that mean nothing."}], "rule": ["warn", "Watch for", "Two models can give rows of the same length. Then no error comes."]}, {"dur": 13.695, "beats": [{"t": 0.5, "d": 4.086, "text": "Daniel changes the fee on a help page, and he pushes it to GitHub."}, {"t": 5.336, "d": 3.857, "text": "GitHub starts ingest, and the index gets the new text."}, {"t": 9.943, "d": 2.452, "text": "The next customer hears the new fee."}], "rule": ["next", "Rule", "A machine must build the index again, because people forget it."]}, {"dur": 13.657, "beats": [{"t": 0.5, "d": 3.139, "text": "For a few pages, send all the text with the question."}, {"t": 4.389, "d": 3.857, "text": "For some hundred pages, three files on the disk are enough."}, {"t": 8.997, "d": 3.36, "text": "For a million pieces, or many writers, take a database."}], "rule": ["tip", "Tip", "Start with the files. You can move to a database later."]}]} };
  window.LESSON_STAGE = keep;
})();
