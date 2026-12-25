/* w06d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d7 · Review: how to improve a RAG bot: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d7.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var KATE = ['Kate', 'person', { role: 'engineer', cut: 'long', hair: '#D9B98A', shirt: '#3E5573', skin: 'light', glasses: 1 }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#A34E2E', shirt: '#8A7BA6', skin: 'light' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var BOT = ['Support bot', 'app'], PAGES = ['Pages', 'docs'], LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'Three repairs, and still wrong', obj: { hub: BOT, tl: CUST, tr: M('AI model'), bl: KATE, br: LIST('Log', [{}, {}, {}]) },
      links: [['ch', 'tl', 'hub', 'both'], ['hm', 'hub', 'tr', 'both'], ['kh', 'bl', 'hub'], ['hl', 'hub', 'br']],
      label: 'A customer asks about a bank code, and the answer is wrong. A larger model gives a wrong answer too. Kate reads the log of one answer.',
      beats: [
        { hi: 'tl', hot: 'ch', ask: 'What does R03 mean?', go: [['ch', 'req'], ['ch', 'poison', 1000, 1]] },
        { hi: 'tr', hot: 'hm', note: { tr: ['larger model', 'violet'], tl: ['wrong again', 'danger'] }, go: [['hm', 'mine'], ['hm', 'poison', 1000, 1]] },
        { hi: 'bl br', hot: 'hl', set: { br: { rows: [r('question'), r('chunks'), r('answer')] } }, note: { br: ['one answer', 'mint'] }, go: [['hl', 'mine']] }] },
    { t: 'The way of the right text', obj: { hub: ['Search', 'vault'], tl: PAGES, bl: ['Index', 'docs'], tr: LIST('Prompt', [{}, {}]), br: M('AI model') },
      links: [['ps', 'tl', 'hub'], ['is', 'bl', 'hub'], ['sp', 'hub', 'tr'], ['sm', 'hub', 'br']],
      label: 'The right text starts in a page and goes into the index as a chunk. The search takes it out of the index. It goes into the prompt, and the model reads it.',
      beats: [
        { hi: 'tl bl', hot: 'ps', note: { bl: ['cut into chunks', 'violet'] }, go: [['ps', 'mine']] },
        { hi: 'hub', hot: 'is', note: { hub: ['right chunk', 'mint'] }, go: [['is', 'back']] },
        { hi: 'tr br', hot: 'sp sm', set: { tr: { rows: [r('text', 'ok'), r('question')] } }, note: { br: ['right answer', 'mint'] }, go: [['sp', 'back'], ['sm', 'back', 900]] }] },
    { t: 'Where is the right text?', obj: { hub: KATE, tl: PAGES, tr: LIST('Log', [{}, {}, {}]), bl: ['Search', 'vault'], br: M('AI model') },
      links: [['kp', 'hub', 'tl', 'both'], ['kl', 'hub', 'tr', 'both'], ['ks', 'hub', 'bl'], ['km', 'hub', 'br']],
      label: 'Kate finds the right text in a page. She does not find it in the log of the prompt. So the search lost it.',
      beats: [
        { hi: 'tl', hot: 'kp', note: { tl: ['it is here', 'mint'] }, go: [['kp', 'req'], ['kp', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'kl', set: { tr: { rows: [r('R02', 'bad'), r('return', 'bad'), r('bank', 'bad')] } }, note: { tr: ['not here', 'danger'] }, go: [['kl', 'req'], ['kl', 'poison', 1000, 1]] },
        { hi: 'bl', hot: 'ks', note: { bl: ['broken stage', 'danger'] }, go: [['ks', 'req']] }] },
    { t: 'When the search is the wrong tool', obj: { hub: BOT, tl: CUST, tr: ['Database', 'vault'], bl: ['Cache', 'tool'], br: LIST('Rights', [{}, {}]) },
      links: [['ch', 'tl', 'hub', 'both'], ['hd', 'hub', 'tr', 'both'], ['hc', 'hub', 'bl', 'both'], ['hr', 'hub', 'br', 'both']],
      label: 'A question about a count goes to the database. A page for staff stops at the rights. A question that came before gets its answer from the cache.',
      beats: [
        { hi: 'tr', hot: 'ch hd', ask: 'How many bills are late?', note: { tr: ['all rows', 'mint'] }, go: [['ch', 'req'], ['hd', 'req', 900], ['hd', 'back', 1900, 1]] },
        { hi: 'br', hot: 'hr', set: { br: { rows: [r('help', 'ok'), r('staff', 'bad')] } }, note: { br: ['staff page stops', 'danger'] }, go: [['hr', 'mine']] },
        { hi: 'bl', hot: 'hc', note: { bl: ['same question', 'violet'] }, go: [['hc', 'req'], ['hc', 'back', 1000, 1]] }] },
    { t: 'Two studies, two results', obj: { hub: KATE, tl: ['Study 1', 'docs'], tr: ['Study 2', 'docs'], bl: ['Questions', 'docs'], br: LIST('Your test', [{}, {}]) },
      links: [['ak', 'tl', 'hub'], ['bk', 'tr', 'hub'], ['qk', 'bl', 'hub'], ['kt', 'hub', 'br']],
      label: 'One study says that a second look at the results helps. The other study says that it hurts. Kate runs her own questions, and the number decides.',
      beats: [
        { hi: 'tl', hot: 'ak', note: { tl: ['it helps', 'mint'] }, go: [['ak', 'back']] },
        { hi: 'tr', hot: 'bk', note: { tr: ['it hurts', 'danger'] }, go: [['bk', 'poison']] },
        { hi: 'bl br', hot: 'qk kt', set: { br: { rows: [r('without'), r('with', 'ok')] } }, note: { br: ['this one decides', 'violet'] }, go: [['qk', 'req'], ['kt', 'req', 900]] }] },
    { t: 'One number for the search', obj: { hub: LIST('The test', [{}, {}, {}]), tl: ['Search', 'vault'], tr: LIST('Results', [{}, {}, {}]), bl: KATE, br: PAGES },
      links: [['hs', 'hub', 'tl', 'both'], ['rh', 'tr', 'hub'], ['kh', 'bl', 'hub'], ['ph', 'br', 'hub']],
      label: 'Each question of the test has the page with its answer. The test sends the questions to the search and counts the right pages in the first 4 results.',
      beats: [
        { hi: 'hub br', hot: 'ph', set: { hub: { rows: [r('q 1'), r('...'), r('q 30')] } }, note: { br: ['1 for each', 'violet'] }, go: [['ph', 'mine']] },
        { hi: 'tl', hot: 'hs', note: { tl: ['no AI model', 'sand'] }, go: [['hs', 'req'], ['hs', 'req', 500]] },
        { hi: 'tr', hot: 'rh', set: { tr: { rows: [r('q 1', 'ok'), r('q 2', 'bad'), r('q 3', 'ok')] } }, note: { tr: ['19 of 30', 'sand'] }, go: [['rh', 'back']] }] },
    { t: 'One repair, and its proof', obj: { hub: LIST('One list', [{}, {}, {}]), tl: ['By meaning', 'vault'], tr: ['By words', 'vault'], bl: KATE, br: LIST('Pull request', [{}, {}]) },
      links: [['mh', 'tl', 'hub'], ['wh', 'tr', 'hub'], ['kh', 'bl', 'hub'], ['hp', 'hub', 'br']],
      label: 'The question goes to a search by meaning and to a search by words. Both lists come together, and the page with the code is first. The pull request gets the new number.',
      beats: [
        { hi: 'tl tr', hot: 'wh', note: { tr: ['finds R03', 'mint'], tl: ['misses R03', 'danger'] }, go: [['wh', 'back']] },
        { hi: 'hub', hot: 'mh wh', set: { hub: { rows: [r('R03', 'ok'), r('R02'), r('return')] } }, note: { hub: ['R03 is first', 'mint'] }, go: [['mh', 'mine'], ['wh', 'back']] },
        { hi: 'br', hot: 'hp', set: { br: { rows: [r('19 old'), r('26 new', 'ok')] } }, note: { br: ['the proof', 'mint'] }, go: [['hp', 'back']] }] },
    { t: 'What to do first, and when to stop', obj: { hub: KATE, tl: LIST('Log', [{}, {}, {}]), tr: ['New idea', 'tool'], bl: LIST('The test', [{}, {}]), br: BOT },
      links: [['lk', 'tl', 'hub'], ['ik', 'tr', 'hub', 'both'], ['tk', 'bl', 'hub'], ['kb', 'hub', 'br']],
      label: 'A wrong answer comes in, and Kate opens its log. A teammate brings a new technique, and Kate asks which answer it repairs. The number is good enough, so the bot stays as it is.',
      beats: [
        { hi: 'tl', hot: 'lk', set: { tl: { rows: [r('question'), r('chunks'), r('answer', 'bad')] } }, note: { tl: ['open it first', 'violet'] }, go: [['lk', 'poison']] },
        { hi: 'tr', hot: 'ik', note: { tr: ['repairs what?', 'sand'] }, go: [['ik', 'mine'], ['ik', 'req', 1000, 1]] },
        { hi: 'bl br', hot: 'tk', set: { bl: { rows: [r('hit rate', 'ok'), r('users', 'ok')] } }, note: { br: ['no change', 'mint'] }, go: [['tk', 'back']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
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
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w06d7', title: 'Review: how to improve a RAG bot', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['right text', '#9fd28f'], ['texts', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.006, "beats": [{"t": 0.5, "d": 4.386, "text": "A customer asks about a bank code, and the bot sends a wrong answer."}, {"t": 5.636, "d": 4.322, "text": "The team changes the model behind the bot, and the next answer is wrong too."}, {"t": 10.709, "d": 3.997, "text": "Kate reads the log of one answer. Nobody did this before."}], "rule": ["insight", "Key idea", "A repair works on one part. So find the part first."]}, {"dur": 12.854, "beats": [{"t": 0.5, "d": 3.579, "text": "The right text starts in a page, and a chunk of it goes into the index."}, {"t": 4.829, "d": 2.405, "text": "The search takes the chunk out of the index."}, {"t": 7.984, "d": 3.57, "text": "The chunk goes into the prompt, and the chat model reads it."}], "rule": ["tip", "Tip", "Write one log line for each question, with the ids of the chunks."]}, {"dur": 13.623, "beats": [{"t": 0.5, "d": 4.239, "text": "Kate asks the pages for a word of the right answer, and one page has it."}, {"t": 5.489, "d": 3.799, "text": "She asks the log for the chunks in the prompt, and it is not there."}, {"t": 10.038, "d": 2.285, "text": "So the text got lost between them, in the search."}], "rule": ["insight", "Key idea", "Two short looks are enough to name the stage."]}, {"dur": 13.203, "beats": [{"t": 0.5, "d": 3.554, "text": "A question about a count goes to the database, not to the search."}, {"t": 4.804, "d": 2.996, "text": "A page for staff stops at the filter for the rights."}, {"t": 8.551, "d": 3.352, "text": "A question that came before gets its answer from the cache."}], "rule": ["warn", "The trap", "The search gives only a few rows. A count needs all rows."]}, {"dur": 12.279, "beats": [{"t": 0.5, "d": 3.147, "text": "One study says yes to a second look at the results."}, {"t": 4.397, "d": 2.034, "text": "The other study says no."}, {"t": 7.181, "d": 3.797, "text": "Kate gives her own questions to the test, and its number decides."}], "rule": ["next", "Rule", "A study is a hint. Your own number is the reason."]}, {"dur": 11.653, "beats": [{"t": 0.5, "d": 2.881, "text": "The list has a question and the page that has the answer."}, {"t": 4.131, "d": 2.735, "text": "The test sends each question to the search."}, {"t": 7.616, "d": 2.737, "text": "It counts the right pages in the first 4 results."}], "rule": ["tip", "Tip", "This test needs no chat model, so it runs in seconds."]}, {"dur": 13.183, "beats": [{"t": 0.5, "d": 2.709, "text": "The question now goes to the search by words too."}, {"t": 3.959, "d": 3.493, "text": "Both lists come together, and the page with the code is first."}, {"t": 8.201, "d": 3.682, "text": "The test runs again, and the pull request gets the new number."}], "rule": ["next", "Rule", "One change, one number. Then the next change."]}, {"dur": 14.99, "beats": [{"t": 0.5, "d": 3.626, "text": "A new wrong answer comes in, and Kate opens its log."}, {"t": 4.876, "d": 4.644, "text": "A teammate brings a new technique, and Kate asks which answer it repairs."}, {"t": 10.27, "d": 3.419, "text": "The number is good enough, so the bot stays as it is."}], "rule": ["next", "Rule", "Stop when your users get what they need."]}]} };
  window.LESSON_STAGE = keep;
})();
