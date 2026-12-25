/* w05d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d3 · Embedding models: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w05d3.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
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
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#D9B98A', shirt: '#C08A6B', skin: 'light' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, DB = ['Database', 'vault'], r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'One line in a config file', obj: { hub: ['Help bot', 'app'], tl: CUST, tr: M('New model', 'purple'), br: DB, bl: ['Config file', 'form', { rows: [r('pages'), r('questions')] }] },
      links: [['ch', 'tl', 'hub', 'both'], ['hm', 'hub', 'tr', 'both'], ['hd', 'hub', 'br', 'both'], ['fh', 'bl', 'hub']],
      label: 'The question of a customer goes to the help bot. The bot uses a new model for the question, and the database sends back the wrong page. One line in the config file is different.',
      beats: [
        { hi: 'tl', hot: 'ch', ask: 'Can I skip the late fee?', go: [['ch', 'req']] },
        { hi: 'tr', hot: 'hm', note: { tr: ['just changed', 'violet'] }, go: [['hm', 'req'], ['hm', 'mine', 1000, 1]] },
        { hi: 'br', hot: 'hd', note: { br: ['page: Debit card', 'danger'] }, go: [['hd', 'mine'], ['hd', 'poison', 1000, 1]] },
        { hi: 'bl', hot: 'fh', set: { bl: { rows: [r('pages', 'ok'), r('questions', 'bad')] } }, note: { bl: ['1 line changed', 'danger'] } }] },
    { t: 'Two models do not mix', obj: { hub: DB, tl: M('Old model'), bl: ['Chunks', 'docs'], tr: M('New model', 'purple'), br: ['Question', 'docs'] },
      links: [['oh', 'tl', 'hub'], ['nh', 'tr', 'hub'], ['bh', 'hub', 'br'], ['ch', 'bl', 'hub']],
      label: 'The old model made the vectors of the chunks. The new model makes the vector of the question. Both have 768 numbers, so the database compares them and sends back a wrong chunk. Another length gives an error.',
      beats: [
        { hi: 'tl bl', hot: 'oh', note: { tl: ['768 numbers', 'mint'] }, go: [['oh', 'back']] },
        { hi: 'tr', hot: 'nh', note: { tr: ['768 numbers', 'violet'] }, go: [['nh', 'mine']] },
        { hi: 'hub', hot: 'bh', note: { hub: ['no error', 'danger'], br: ['wrong chunk', 'danger'] }, go: [['bh', 'poison']] },
        { hi: 'tr hub', hot: 'nh', note: { tr: ['1,536 numbers', 'violet'], hub: ['error: you see it', 'mint'], br: ['no answer', 'sand'] }, go: [['nh', 'poison']] }] },
    { t: 'A label before each text', obj: { hub: M('Embedding model'), tl: ['Chunk', 'docs'], bl: ['Question', 'docs'], tr: DB, br: SAM },
      links: [['ch', 'tl', 'hub'], ['qh', 'bl', 'hub'], ['hd', 'hub', 'tr'], ['sh', 'br', 'hub']],
      label: 'A chunk gets the label search_document, a question gets the label search_query. Both go to the same model, and both vectors arrive in the database.',
      beats: [
        { hi: 'tl', hot: 'ch', note: { tl: ['search_document:', 'violet'] }, go: [['ch', 'mine']] },
        { hi: 'bl', hot: 'qh', note: { bl: ['search_query:', 'violet'] }, go: [['qh', 'req']] },
        { hi: 'tr', hot: 'hd', note: { tr: ['near each other', 'mint'] }, go: [['hd', 'back'], ['hd', 'back', 500]] }] },
    { t: 'Run it, or rent it', obj: { hub: ['Help bot', 'app'], tl: M('On your Mac'), tr: M('Rented model', 'purple'), bl: ['Chunks', 'docs'], br: SAM },
      links: [['hl', 'hub', 'tl', 'both'], ['hr', 'hub', 'tr', 'both'], ['ch', 'bl', 'hub'], ['sh', 'br', 'hub']],
      label: 'The model on the Mac gets the text, and nothing leaves the computer. The rented model gets the text over the internet and costs money. For a new model, all chunks go again.',
      beats: [
        { hi: 'tl', hot: 'hl', note: { tl: ['no cost per call', 'mint'] }, go: [['hl', 'req'], ['hl', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'hr', note: { tr: ['pay per token', 'sand'] }, go: [['hr', 'req'], ['hr', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'ch', note: { bl: ['all again', 'danger'] }, go: [['ch', 'mine'], ['ch', 'mine', 400], ['ch', 'mine', 800]] }] },
    { t: 'The size of a vector', obj: { hub: ['Table', 'vault'], tl: M('Small model'), bl: M('Large model', 'purple'), tr: ['Index', 'tool'], br: SAM },
      links: [['sh', 'tl', 'hub'], ['lh', 'bl', 'hub'], ['hi', 'hub', 'tr'], ['ah', 'br', 'hub']],
      label: 'A short vector goes into the table and the index. A vector with 3,072 numbers does not go into the index, because the limit is 2,000. With 1,536 numbers, it does.',
      beats: [
        { hi: 'tl tr', hot: 'sh hi', note: { tl: ['768 numbers', 'mint'], tr: ['up to 2,000', 'sand'] }, go: [['sh', 'back'], ['hi', 'back', 1000]] },
        { hi: 'bl tr', hot: 'lh hi', note: { bl: ['3,072 numbers', 'danger'], tr: ['refused', 'danger'] }, go: [['lh', 'mine'], ['hi', 'poison', 1000]] },
        { hi: 'bl tr', hot: 'lh hi', note: { bl: ['1,536 numbers', 'mint'], tr: ['it fits', 'mint'] }, go: [['lh', 'back'], ['hi', 'back', 1000]] }] },
    { t: 'Cut, then normalize', obj: { hub: ['Helper', 'tool'], tl: M('Embedding model'), tr: DB, bl: ['Vector', 'form', { rows: [{}, {}, {}] }], br: SAM },
      links: [['mh', 'tl', 'hub'], ['vh', 'bl', 'hub'], ['hd', 'hub', 'tr'], ['sh', 'br', 'hub']],
      label: 'The model gives a vector with the length 1. After a cut to 256 numbers, its length is about 0.6. The helper divides by the length, and the vector goes to the database with the length 1.',
      beats: [
        { hi: 'tl', hot: 'mh', set: { bl: { rows: [r('1 - 256'), r('- 512'), r('- 768')] } }, note: { bl: ['length 1', 'mint'] }, go: [['mh', 'back']] },
        { hi: 'bl', hot: 'vh', set: { bl: { rows: [r('1 - 256'), {}, {}] } }, note: { bl: ['length 0.6', 'danger'] }, go: [['vh', 'poison']] },
        { hi: 'hub tr', hot: 'hd', note: { hub: ['divide by 0.6', 'violet'], tr: ['length 1 again', 'mint'] }, go: [['hd', 'back']] }] },
    { t: 'Keep both sides the same', obj: { hub: ['One file', 'form', { rows: [r('model'), r('labels')] }], tl: ['Page script', 'tool'], tr: ['Help bot', 'app'], br: DB, bl: SAM },
      links: [['ft', 'hub', 'tl'], ['fb', 'hub', 'tr'], ['db', 'br', 'hub'], ['sh', 'bl', 'hub']],
      label: 'The script for the pages and the help bot read the name of the model from one file. The table sends back the name that made its vectors. If they are different, the app stops.',
      beats: [
        { hi: 'tl', hot: 'ft', note: { tl: ['reads the name', 'violet'] }, go: [['ft', 'mine']] },
        { hi: 'tr', hot: 'fb', note: { tr: ['the same name', 'mint'] }, go: [['fb', 'mine']] },
        { hi: 'br', hot: 'db', note: { br: ['column: model', 'violet'] }, go: [['db', 'mine']] },
        { hi: 'tr hub', hot: 'db fb', set: { hub: { rows: [r('model', 'bad'), r('labels')] } }, note: { tr: ['stops: not equal', 'danger'] }, go: [['db', 'poison'], ['fb', 'poison', 1000]] }] },
    { t: 'Choose a model, and keep it', obj: { hub: ['Your test', 'form', { rows: [{}, {}, {}] }], bl: SAM, tl: M('Model A'), tr: M('Model B', 'purple'), br: ['The file', 'form', { rows: [{}] }] },
      links: [['sh', 'bl', 'hub'], ['ha', 'hub', 'tl', 'both'], ['hb', 'hub', 'tr', 'both'], ['hf', 'hub', 'br']],
      label: 'Sam puts real questions into a test. The test runs with two models. The better model goes into the file, with its version.',
      beats: [
        { hi: 'bl', hot: 'sh', set: { hub: { rows: [r('late fee'), r('refund'), r('PIN')] } }, note: { bl: ['20 to 50 questions', 'sand'] }, go: [['sh', 'req']] },
        { hi: 'tl tr', hot: 'ha hb', note: { tl: ['more hits', 'mint'], tr: ['fewer hits', 'sand'] }, go: [['ha', 'req'], ['hb', 'req'], ['ha', 'back', 1000, 1], ['hb', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hf', set: { br: { rows: [r('A : v1.5', 'ok')] } }, note: { br: ['with its version', 'mint'] }, go: [['hf', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w05d3', title: 'Embedding models', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good vector', '#9fd28f'], ['text or name', '#b79ce6'], ['wrong or refused', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.942, "beats": [{"t": 0.5, "d": 2.956, "text": "The question of a customer goes to the help bot of Sam."}, {"t": 4.206, "d": 3.845, "text": "The bot sends it to the model for questions, and that model is new."}, {"t": 8.801, "d": 4.003, "text": "The vector goes to the database, and the page about debit cards comes back."}, {"t": 13.555, "d": 4.088, "text": "Sam runs git diff, and one line in the config file is different."}], "rule": ["insight", "Key idea", "Look for a change on one side only."]}, {"dur": 19.341, "beats": [{"t": 0.5, "d": 4.375, "text": "The old model turned each chunk into a vector and put it into the database."}, {"t": 5.625, "d": 4.161, "text": "The new model makes the vector of the question, and it has the same length."}, {"t": 10.536, "d": 3.695, "text": "The database compares them and sends back a chunk that does not fit."}, {"t": 14.981, "d": 3.06, "text": "With a vector of another length, an error comes back instead."}], "rule": ["warn", "The trap", "Two models with the same vector length give no error."]}, {"dur": 13.231, "beats": [{"t": 0.5, "d": 3.302, "text": "Each chunk gets its label, and then it goes to the model."}, {"t": 4.552, "d": 3.567, "text": "The question gets another label, and it goes to the same model."}, {"t": 8.869, "d": 3.062, "text": "Both vectors arrive in the database, near each other."}], "rule": ["tip", "Tip", "The page of the model tells you the label. Copy it with the colon and the space."]}, {"dur": 15.207, "beats": [{"t": 0.5, "d": 4.706, "text": "Ollama on the Mac of Sam takes the text, and nothing leaves the computer."}, {"t": 5.956, "d": 4.096, "text": "A rented model gets the text over the internet, and a bill comes back."}, {"t": 10.803, "d": 3.105, "text": "For a new model, all chunks must make the trip again."}], "rule": ["tip", "Tip", "The price is small. Plan for the time of a full run."]}, {"dur": 17.455, "beats": [{"t": 0.5, "d": 3.451, "text": "A short vector goes into the table and into the index."}, {"t": 4.701, "d": 5.32, "text": "A vector with 3,072 numbers goes into the table, but the index refuses it."}, {"t": 10.771, "d": 5.384, "text": "Sam asks the model for 1,536 numbers, and now the index takes it."}], "rule": ["warn", "The trap", "Look up the dimensions before you create the table."]}, {"dur": 14.414, "beats": [{"t": 0.5, "d": 2.699, "text": "The model gives a long vector with the length 1."}, {"t": 3.949, "d": 4.784, "text": "Sam keeps the first 256 numbers, and the length falls to 0.6."}, {"t": 9.483, "d": 3.631, "text": "The helper divides by the length, and the vector goes on with the length 1."}], "rule": ["next", "Rule", "Put normalize into one helper that both sides call."]}, {"dur": 16.111, "beats": [{"t": 0.5, "d": 3.542, "text": "The script for the pages reads the name of the model from one file."}, {"t": 4.792, "d": 2.645, "text": "The app reads the same file for each question."}, {"t": 8.187, "d": 3.526, "text": "The table sends back the name that made its vectors."}, {"t": 12.463, "d": 2.348, "text": "If the two names are different, the app stops."}], "rule": ["next", "Rule", "Compare the names when the app starts, not when a customer complains."]}, {"dur": 13.383, "beats": [{"t": 0.5, "d": 3.703, "text": "Sam puts the questions of real customers into a small test."}, {"t": 4.953, "d": 3.724, "text": "The test sends them to two models that may see the data."}, {"t": 9.427, "d": 2.656, "text": "The better model goes into the file, with its version."}], "rule": ["insight", "Key idea", "Your own questions decide, not a public ranking."]}]} };
  window.LESSON_STAGE = keep;
})();
