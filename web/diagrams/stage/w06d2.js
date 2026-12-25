/* w06d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d2 · Reranking: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d2.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var SAM = ['Sam', 'person', { role: 'engineer', cut: 'short', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light' }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'short', hair: '#2F2A2A', shirt: '#5E7E9B', skin: 'dark' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var SEARCH = ['Fast search', 'vault'], RR = M('Reranker', 'purple'), PROMPT = ['Prompt', 'form', { rows: [{}, {}] }], LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'Found, but not read', obj: { hub: ['Support bot', 'app'], tl: CUST, tr: SEARCH, br: M('Chat model'), bl: LIST('Found list', [{}, {}, {}]) },
      links: [['ch', 'tl', 'hub', 'both'], ['hs', 'hub', 'tr', 'both'], ['hm', 'hub', 'br'], ['lh', 'bl', 'hub']],
      label: 'A customer writes to the support bot. The search sends back a list of 20 texts. Only the first 4 go to the chat model, and the right text at place 6 does not.',
      beats: [
        { hi: 'tl', hot: 'ch', ask: 'I agreed to $40. Why $60?', go: [['ch', 'req']] },
        { hi: 'tr bl', hot: 'hs', set: { bl: { rows: [r('1 - 4'), r('5'), r('6', 'ok')] } }, note: { tr: ['20 texts', 'mint'] }, go: [['hs', 'req'], ['hs', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hm', set: { bl: { rows: [r('1 - 4'), r('5'), r('6', 'bad')] } }, note: { br: ['only the first 4', 'danger'] }, go: [['hm', 'poison']] }] },
    { t: 'Why the first order is rough', obj: { hub: M('Bi-encoder'), tl: ['Help texts', 'docs'], bl: ['Question', 'docs'], tr: ['Database', 'vault'], br: LIST('Rough list', [{}, {}, {}]) },
      links: [['th', 'tl', 'hub'], ['qh', 'bl', 'hub'], ['hd', 'hub', 'tr'], ['hl', 'hub', 'br']],
      label: 'The help texts go through the bi-encoder on the day of the import. The question goes through it alone, later. The database compares the vectors, and a rough list comes out.',
      beats: [
        { hi: 'tl', hot: 'th hd', note: { tl: ['at the import', 'violet'] }, go: [['th', 'mine'], ['hd', 'back', 1000]] },
        { hi: 'bl', hot: 'qh', note: { bl: ['today, alone', 'sand'] }, go: [['qh', 'req']] },
        { hi: 'tr br', hot: 'hl', set: { br: { rows: [r('R07'), r('...'), r('R11')] } }, note: { br: ['right text: place 6', 'sand'] }, go: [['hl', 'back']] }] },
    { t: 'Read both together', obj: { hub: M('Cross-encoder', 'purple'), tl: ['Question', 'docs'], bl: ['Pool', 'docs'], tr: LIST('Scores', [{}, {}]), br: SAM },
      links: [['qh', 'tl', 'hub'], ['ph', 'bl', 'hub'], ['hs', 'hub', 'tr'], ['eh', 'br', 'hub']],
      label: 'The question and one text from the pool go into the cross-encoder together. One score comes out. Then the next text goes in.',
      beats: [
        { hi: 'tl', hot: 'qh', note: { tl: ['40 and 60', 'sand'] }, go: [['qh', 'req']] },
        { hi: 'bl', hot: 'ph', note: { bl: ['one text', 'violet'] }, go: [['ph', 'mine']] },
        { hi: 'tr', hot: 'hs ph', set: { tr: { rows: [r('R11: 9', 'ok'), r('R07: 2')] } }, note: { tr: ['one for each', 'mint'] }, go: [['hs', 'back'], ['ph', 'mine', 800], ['hs', 'back', 1600]] }] },
    { t: 'Does it really help?', obj: { hub: LIST('The test', [{}, {}, {}]), bl: SAM, tl: SEARCH, tr: RR, br: PROMPT },
      links: [['eh', 'bl', 'hub'], ['hs', 'hub', 'tl', 'both'], ['hr', 'hub', 'tr', 'both'], ['hp', 'hub', 'br']],
      label: 'Sam puts 20 questions into a test. With the old order, 13 are right. With the new order, 19 are right, and one gets worse.',
      beats: [
        { hi: 'bl', hot: 'eh', set: { hub: { rows: [r('q 1'), r('...'), r('q 20')] } }, note: { bl: ['20 questions', 'sand'] }, go: [['eh', 'req']] },
        { hi: 'tl', hot: 'hs', note: { tl: ['13 of 20', 'sand'] }, go: [['hs', 'req'], ['hs', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'hr', note: { tr: ['19 of 20', 'mint'], br: ['1 got worse', 'danger'] }, go: [['hr', 'req'], ['hr', 'back', 1000, 1]] }] },
    { t: 'The price is time', obj: { hub: ['Support bot', 'app'], bl: ['Pool', 'docs'], tl: M('Chat model'), tr: M('Cross-encoder', 'purple'), br: M('Rented model') },
      links: [['ph', 'bl', 'hub'], ['hc', 'hub', 'tl', 'both'], ['hx', 'hub', 'tr', 'both'], ['hr', 'hub', 'br', 'both']],
      label: 'The bot can send the pool to the chat model, to a small cross-encoder, or to a rented model at another company.',
      beats: [
        { hi: 'tl', hot: 'ph hc', note: { tl: ['about 6 s', 'sand'] }, go: [['ph', 'mine'], ['hc', 'mine', 900], ['hc', 'back', 1900, 1]] },
        { hi: 'tr', hot: 'hx', note: { tr: ['small and fast', 'mint'] }, go: [['hx', 'mine'], ['hx', 'back', 600, 1]] },
        { hi: 'br', hot: 'hr', note: { br: ['texts leave', 'danger'] }, go: [['hr', 'mine'], ['hr', 'back', 1000, 1]] }] },
    { t: 'Not in the pool', obj: { hub: RR, tl: SEARCH, bl: ['Right text', 'docs'], tr: PROMPT, br: SAM },
      links: [['sh', 'tl', 'hub'], ['hp', 'hub', 'tr'], ['bs', 'bl', 'hub'], ['eh', 'br', 'hub']],
      label: 'The search gives only 5 texts, and the right text is not one of them. The reranker sorts the 5 and sends 4 wrong texts to the prompt. Sam prints the pool and repairs the search.',
      beats: [
        { hi: 'tl bl', hot: 'sh', note: { tl: ['pool of 5', 'sand'], bl: ['stays behind', 'danger'] }, go: [['sh', 'mine']] },
        { hi: 'hub tr', hot: 'hp', note: { tr: ['4 wrong texts', 'danger'] }, go: [['hp', 'poison']] },
        { hi: 'br tl', hot: 'eh', note: { br: ['prints the pool', 'mint'], tl: ['repair here', 'violet'] }, go: [['eh', 'req']] }] },
    { t: 'Put it into your bot', obj: { hub: RR, tl: SEARCH, tr: PROMPT, bl: LIST('Old order', [{}, {}]), br: SAM },
      links: [['sh', 'tl', 'hub'], ['hp', 'hub', 'tr'], ['oh', 'bl', 'hub'], ['eh', 'br', 'hub']],
      label: 'The search gives 20 texts to the reranker. The reranker gives the best 4 to the prompt. If its reply is broken or late, the old order goes to the prompt.',
      beats: [
        { hi: 'tl', hot: 'sh', set: { bl: { rows: [r('1 - 4'), r('5 - 20')] } }, note: { tl: ['20 texts', 'violet'] }, go: [['sh', 'mine']] },
        { hi: 'tr', hot: 'hp', note: { tr: ['the best 4', 'mint'] }, go: [['hp', 'back']] },
        { hi: 'hub bl', hot: 'oh hp', set: { bl: { rows: [r('1 - 4', 'ok'), r('5 - 20')] } }, note: { hub: ['broken or late', 'danger'], tr: ['the old 4', 'sand'] }, go: [['oh', 'mine'], ['hp', 'mine', 1000]] }] },
    { t: 'When to add it, and how to keep it safe', obj: { hub: LIST('Found list', [{}, {}, {}]), bl: SAM, tl: SEARCH, tr: RR, br: PROMPT },
      links: [['eh', 'bl', 'hub'], ['hs', 'hub', 'tl'], ['hr', 'hub', 'tr'], ['hp', 'hub', 'br']],
      label: 'The right text is not in the list: repair the search. It is there, but too low: add the reranker. It is at the top already: go directly to the prompt.',
      beats: [
        { hi: 'tl', hot: 'hs', set: { hub: { rows: [r('1 - 4', 'bad'), r('5 - 20', 'bad'), {}] } }, note: { tl: ['repair', 'danger'] }, go: [['hs', 'poison']] },
        { hi: 'tr', hot: 'hr', set: { hub: { rows: [r('1 - 4', 'bad'), r('5 - 20', 'ok'), {}] } }, note: { tr: ['add it', 'violet'] }, go: [['hr', 'mine']] },
        { hi: 'br', hot: 'hp', set: { hub: { rows: [r('1 - 4', 'ok'), r('5 - 20'), {}] } }, note: { br: ['go directly', 'mint'] }, go: [['hp', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w06d2', title: 'Reranking', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good order', '#9fd28f'], ['texts', '#b79ce6'], ['wrong or lost', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.149, "beats": [{"t": 0.5, "d": 3.343, "text": "A customer writes to the support bot about 40 and 60 dollars."}, {"t": 4.593, "d": 4.249, "text": "The bot asks the search, and a list of 20 texts comes back."}, {"t": 9.591, "d": 4.258, "text": "Only the first 4 go on to the chat model, and the right text is not one of them."}], "rule": ["warn", "The trap", "The search log shows the right text. The prompt does not have it."]}, {"dur": 13.706, "beats": [{"t": 0.5, "d": 3.923, "text": "On the day of the import, each help text goes through the bi-encoder."}, {"t": 5.173, "d": 3.235, "text": "Today, the question goes through the same model, alone."}, {"t": 9.157, "d": 3.248, "text": "The database compares the vectors and sends back a rough list."}], "rule": ["insight", "Key idea", "The fast search must bring the right text into the list. The place comes later."]}, {"dur": 10.329, "beats": [{"t": 0.5, "d": 2.214, "text": "The question goes into the cross-encoder."}, {"t": 3.464, "d": 1.803, "text": "One text from the pool goes in with it."}, {"t": 6.016, "d": 3.013, "text": "One score comes out, and the next text goes in."}], "rule": ["insight", "Key idea", "One run for each text. So the pool must stay small."]}, {"dur": 13.2, "beats": [{"t": 0.5, "d": 2.523, "text": "Sam puts 20 questions into a test."}, {"t": 3.773, "d": 3.71, "text": "The old order brings the right text to the prompt for 13 of them."}, {"t": 8.232, "d": 3.667, "text": "The new order does it for 19, and one question gets worse."}], "rule": ["tip", "Tip", "Keep these questions. You need them again for each change."]}, {"dur": 13.52, "beats": [{"t": 0.5, "d": 3.424, "text": "The bot can send the pool to the chat model on its own server."}, {"t": 4.674, "d": 2.607, "text": "It can send it to a small cross-encoder next to it."}, {"t": 8.03, "d": 4.189, "text": "Or it sends the pool to a rented reranker, and the texts leave the company."}], "rule": ["tip", "Start here", "Try the chat model first. It needs no install."]}, {"dur": 14.228, "beats": [{"t": 0.5, "d": 4.261, "text": "The search hands over only 5 texts, and the right one stays behind."}, {"t": 5.511, "d": 3.312, "text": "The reranker sorts the 5 and sends 4 on."}, {"t": 9.573, "d": 3.355, "text": "Sam prints the pool, and then he repairs the search."}], "rule": ["warn", "The trap", "A pool that is too small gives no error."]}, {"dur": 12.868, "beats": [{"t": 0.5, "d": 2.96, "text": "The search now gives its 20 texts to the reranker."}, {"t": 4.21, "d": 2.85, "text": "The reranker gives the best 4 to the prompt."}, {"t": 7.81, "d": 3.759, "text": "If its reply is broken or late, the old order goes to the prompt."}], "rule": ["next", "Rule", "The user gets an answer in each case."]}, {"dur": 12.923, "beats": [{"t": 0.5, "d": 2.91, "text": "The right text is not in the list: repair the search."}, {"t": 4.16, "d": 3.441, "text": "It is in the list, but too low: add the reranker."}, {"t": 8.351, "d": 3.272, "text": "It is at the top already: go directly to the prompt."}], "rule": ["next", "Rule", "First find the place of the right text. Then decide."]}]} };
  window.LESSON_STAGE = keep;
})();
