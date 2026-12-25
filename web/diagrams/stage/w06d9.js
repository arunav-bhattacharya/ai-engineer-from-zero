/* w06d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d9 · RAG beyond text: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d9.tour.json). A star, with the engine of w00s: the tool in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. The customer or Daniel stands at `tr`. Each step is data: objects, links and beats. */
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
  var CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#1F1B1A', shirt: '#84749B', skin: 'dark' }];
  var TOOL = ['The tool', 'app'], LLM = ['Model', 'model'], DB = 'Database';
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var UT = ['ut', 'tr', 'hub', 'both'], TM = ['tm', 'hub', 'bl', 'both'], TD = ['td', 'hub', 'br', 'both'];
  var STEP = [
    { t: 'Four of eleven payments', obj: { hub: ['Help bot', 'app'], tr: CUS, tl: ['Payment texts', 'docs'], bl: LLM, br: ['Total', 'form', { rows: [r('$171')] }] },
      links: [UT, ['ht', 'hub', 'tl', 'both'], TM, ['hb', 'hub', 'br']],
      label: 'A customer asks for a total. The search brings four of eleven payments. The bot adds the four, and the total is wrong.',
      beats: [
        { hi: 'tr hub', hot: 'ut ht', go: [['ut', 'req'], ['ht', 'req', 900]] },
        { hi: 'tl', hot: 'ht', note: { tl: ['4 of 11', 'sand'] }, go: [['ht', 'back', 0, 1], ['ht', 'back', 250, 1], ['ht', 'back', 500, 1], ['ht', 'back', 750, 1]] },
        { hi: 'br', hot: 'hb', set: { br: { rows: [r('$171', 'bad')] } }, note: { br: ['wrong', 'danger'] }, go: [['hb', 'poison']] }] },
    { t: 'The model writes, your code runs', obj: { hub: TOOL, tr: CUS, tl: ['Query', 'form', { rows: [r('SELECT'), r('FROM'), r('WHERE')] }], bl: LLM, br: [DB, 'ledger', { rows: 6 }] },
      links: [UT, ['tq', 'hub', 'tl', 'both'], TM, TD],
      label: 'The tool gives the question to the model, and a query comes back. The code checks the query and runs it on the database. The customer gets one sentence.',
      beats: [
        { hi: 'bl', hot: 'tm', note: { bl: ['writes a query', 'violet'] }, go: [['tm', 'req'], ['tm', 'back', 1000, 1]] },
        { hi: 'tl br', hot: 'tq td', set: { tl: { rows: [r('SELECT', 'ok'), r('FROM', 'ok'), r('WHERE', 'ok')] } }, note: { tl: ['checked', 'mint'] }, go: [['tq', 'req'], ['td', 'req', 900]] },
        { hi: 'br tr', hot: 'td ut', note: { br: ['$466', 'mint'] }, go: [['td', 'back', 0, 1], ['ut', 'back', 1000, 1]] }] },
    { t: 'What the model must see', obj: { hub: ['View', 'form', { rows: [r('payee'), r('amount'), r('status')] }], tr: ['C-17', 'person', CUS[2]], tl: ['Real tables', 'ledger', { rows: 6 }], bl: LLM, br: ['Cards', 'docs'] },
      links: [['tv', 'tl', 'hub'], ['cv', 'tr', 'hub'], ['vm', 'hub', 'bl']],
      label: 'The real tables stay hidden behind a view. The view has clear names and only one customer. The model gets its description. Nothing leads to the card numbers.',
      beats: [
        { hi: 'tl br', hot: 'tv', note: { tl: ['hidden', 'sand'], br: ['hidden', 'sand'] }, go: [['tv', 'req']] },
        { hi: 'hub tr', hot: 'cv', set: { hub: { rows: [r('payee', 'ok'), r('amount', 'ok'), r('status', 'ok')] } }, note: { hub: ['one customer', 'mint'] }, go: [['cv', 'req']] },
        { hi: 'bl', hot: 'vm', note: { bl: ['reads names', 'violet'] }, go: [['vm', 'req']] }] },
    { t: 'Four walls', obj: { hub: ['Check', 'tool', { mat: 'purple' }], tr: ['Card numbers', 'docs'], tl: ['Queries', 'form', { rows: [r('read'), r('delete'), r('huge')] }], br: ['View', 'ledger', { rows: 6 }], bl: ['Read-only user', 'tool'] },
      links: [['qc', 'tl', 'hub'], ['cu', 'hub', 'bl'], ['cv', 'hub', 'br']],
      label: 'The code reads each query first, and a delete stops there. The database user can open only the view. No arrow goes to the card numbers. A huge query stops after two seconds.',
      beats: [
        { hi: 'tl hub', hot: 'qc', set: { tl: { rows: [r('read', 'ok'), r('delete', 'bad'), r('huge')] } }, note: { hub: ['stops a delete', 'mint'] }, go: [['qc', 'req'], ['qc', 'poison', 700]] },
        { hi: 'bl tr', hot: 'cu', note: { bl: ['only the view', 'mint'], tr: ['closed', 'mint'] }, go: [['cu', 'req']] },
        { hi: 'br', hot: 'cv', set: { tl: { rows: [r('read', 'ok'), r('delete', 'bad'), r('huge', 'bad')] } }, note: { br: ['2 seconds', 'sand'] }, go: [['cv', 'poison']] }] },
    { t: 'Errors and wrong totals', obj: { hub: TOOL, tr: ['Test', 'form', { rows: [r('$466'), r('1'), r('69.09')] }], tl: ['Column names', 'docs'], bl: LLM, br: [DB, 'ledger', { rows: 6 }] },
      links: [['nt', 'tl', 'hub'], ['tt', 'hub', 'tr', 'both'], TM, TD],
      label: 'A query with a wrong name brings an error, and the tool tries again with the real names. A query with no status brings a wrong sum. A test with known answers finds it.',
      beats: [
        { hi: 'br tl bl', hot: 'td nt tm', note: { br: ['an error', 'danger'] }, go: [['td', 'poison', 0, 1], ['nt', 'req', 900], ['tm', 'req', 1700]] },
        { hi: 'br', hot: 'td', note: { br: ['$518, no error', 'danger'] }, go: [['td', 'back', 0, 1]] },
        { hi: 'tr', hot: 'tt', set: { tr: { rows: [r('$466', 'bad'), r('1', 'ok'), r('69.09', 'ok')] } }, note: { tr: ['1 is wrong', 'danger'] }, go: [['tt', 'req']] }] },
    { t: 'Tables on a page', obj: { hub: LLM, tr: CUS, tl: ['Price table', 'docs'], bl: ['Row alone', 'form', { rows: [r('$1.80'), r('$2.60'), r('$9')] }], br: ['With header', 'form', { rows: [r('to 10'), r('above 10'), r('fee')] }] },
      links: [['tm', 'tl', 'hub'], ['um', 'tr', 'hub', 'both'], ['am', 'bl', 'hub'], ['bm', 'br', 'hub']],
      label: 'A price table has a header and rows. A row with no header is only numbers, and the model guesses. With the header, each number has its name.',
      beats: [
        { hi: 'tl', hot: 'tm', note: { tl: ['header and rows', 'violet'] }, go: [['tm', 'req']] },
        { hi: 'bl', hot: 'am', set: { bl: { rows: [r('$1.80', 'bad'), r('$2.60', 'bad'), r('$9', 'bad')] } }, note: { bl: ['2 of 10 right', 'danger'] }, go: [['am', 'poison']] },
        { hi: 'br', hot: 'bm', set: { br: { rows: [r('to 10', 'ok'), r('above 10', 'ok'), r('fee', 'ok')] } }, note: { br: ['10 of 10 right', 'mint'] }, go: [['bm', 'req']] }] },
    { t: 'Pictures without text', obj: { hub: ['Search', 'tool'], tr: CUS, tl: ['Chart', 'docs'], bl: ['Image model', 'model'], br: ['Description', 'form', { rows: [r('July'), r('highest')] }] },
      links: [['ut', 'tr', 'hub', 'both'], ['ct', 'hub', 'tl', 'both'], ['mt', 'hub', 'bl', 'both'], ['dt', 'hub', 'br', 'both']],
      label: 'The search looks for text, and a chart has none. A model that reads images writes a description. The search finds the description, and with it the chart.',
      beats: [
        { hi: 'tl', hot: 'ct', note: { tl: ['no text', 'danger'] }, go: [['ct', 'req']] },
        { hi: 'bl br', hot: 'mt dt', set: { br: { rows: [r('July', 'ok'), r('highest', 'ok')] } }, note: { bl: ['describes it', 'violet'] }, go: [['mt', 'back', 0, 1], ['dt', 'write', 900]] },
        { hi: 'tr br tl', hot: 'ut dt', note: { br: ['found', 'mint'], tl: ['found too', 'mint'] }, go: [['ut', 'req'], ['dt', 'req', 800], ['dt', 'back', 1600, 1]] }] },
    { t: 'Search, query, or picture?', obj: { hub: ['Question', 'form', { rows: [r('rule'), r('total'), r('chart')] }], tr: CUS, tl: ['Pages', 'docs'], bl: [DB, 'ledger', { rows: 6 }], br: ['Captions', 'docs'] },
      links: [['uq', 'tr', 'hub'], ['a', 'hub', 'tl'], ['b', 'hub', 'bl'], ['c', 'hub', 'br']],
      label: 'A rule on a page: search the texts. A total or a count: write a query. A chart: describe it first, and search the description.',
      beats: [
        { hi: 'hub tl', hot: 'uq a', set: { hub: { rows: [r('rule', 'ok'), r('total'), r('chart')] } }, note: { tl: ['search', 'violet'] }, go: [['uq', 'req'], ['a', 'req', 800]] },
        { hi: 'hub bl', hot: 'b', set: { hub: { rows: [r('rule', 'ok'), r('total', 'ok'), r('chart')] } }, note: { bl: ['a query', 'mint'] }, go: [['b', 'req']] },
        { hi: 'hub br', hot: 'c', set: { hub: { rows: [r('rule', 'ok'), r('total', 'ok'), r('chart', 'ok')] } }, note: { br: ['describe', 'sand'] }, go: [['c', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w06d9', title: 'RAG beyond text: tables, SQL and images', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.974, "beats": [{"t": 0.5, "d": 3.205, "text": "A customer asks for the total, and the bot searches."}, {"t": 4.455, "d": 2.294, "text": "The search brings four of eleven payments."}, {"t": 7.499, "d": 3.175, "text": "The bot adds the four, and the total is wrong."}], "rule": ["warn", "The trap", "A sample looks like an answer."]}, {"dur": 13.024, "beats": [{"t": 0.5, "d": 3.734, "text": "The tool gives the question to the model, and a query comes back."}, {"t": 4.984, "d": 2.668, "text": "The code checks it and runs it on the database."}, {"t": 8.402, "d": 3.322, "text": "One number goes to the model, and the customer gets a sentence."}], "rule": ["insight", "Key idea", "The model writes a text. Your code runs it."]}, {"dur": 11.093, "beats": [{"t": 0.5, "d": 2.591, "text": "The real tables stay hidden behind a view."}, {"t": 3.841, "d": 2.765, "text": "The view has clear names and only one customer."}, {"t": 7.357, "d": 2.437, "text": "The model gets this description with each question."}], "rule": ["tip", "Tip", "Say in one sentence what a row means."]}, {"dur": 13.004, "beats": [{"t": 0.5, "d": 3.101, "text": "The code reads the query first, and a delete stops there."}, {"t": 4.351, "d": 4.174, "text": "The database user can open only the view, so the card numbers stay closed."}, {"t": 9.275, "d": 2.43, "text": "A huge query stops after two seconds."}], "rule": ["next", "Rule", "Put the rules where the model cannot change them."]}, {"dur": 14.659, "beats": [{"t": 0.5, "d": 4.621, "text": "A query with a wrong name brings an error, and the tool tries again."}, {"t": 5.871, "d": 4.111, "text": "A query with no status brings a wrong sum and no error."}, {"t": 10.732, "d": 2.627, "text": "A test with known answers finds this one."}], "rule": ["warn", "Watch for", "A query that runs can still be wrong."]}, {"dur": 11.958, "beats": [{"t": 0.5, "d": 2.559, "text": "A table on a page has a header and rows."}, {"t": 3.809, "d": 3.969, "text": "Cut from its header, a row is only numbers, and the model guesses."}, {"t": 8.529, "d": 2.129, "text": "With the header, each number has its name."}], "rule": ["next", "Rule", "Keep the header with each piece."]}, {"dur": 11.44, "beats": [{"t": 0.5, "d": 2.599, "text": "The search looks for text, and a chart has none."}, {"t": 3.849, "d": 2.708, "text": "A model that reads images writes a description."}, {"t": 7.307, "d": 2.833, "text": "The search finds the description, and with it the chart."}], "rule": ["tip", "Tip", "Save the file name next to the description."]}, {"dur": 10.274, "beats": [{"t": 0.5, "d": 2.771, "text": "A rule on a page: search the texts."}, {"t": 4.021, "d": 2.556, "text": "A total or a count: write a query."}, {"t": 7.327, "d": 1.647, "text": "A chart: describe it first."}], "rule": ["insight", "Key idea", "The question decides, and not the file."]}]} };
  window.LESSON_STAGE = keep;
})();
