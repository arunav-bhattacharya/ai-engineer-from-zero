/* w10d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d11 · Research with an evidence ledger: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w10d11.tour.json).
   The same person and places in w10d11 and w10d12: Helen -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, gate: G.gate, docs: G.docs, ledger: G.ledger, receipt: G.receipt, photo: G.photo };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, gate: D.Gate, docs: D.Docs, ledger: D.Ledger, receipt: D.Receipt, photo: D.Photo };
  var TOP = { person: 62, form: 34, app: 44, gate: 40, docs: 32, ledger: 40, receipt: 34, photo: 40 };   // how far a note stands over the centre of its object
  var HELEN = ['Helen', 'person', { role: 'customer', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', glasses: true }];
  var BOT = { role: 'bot' };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'A quote is not proof', obj: { who: HELEN, hub: ['Bill app', 'app'], in: ['Report', 'form', { rows: [r('fee'), r('due day'), r('notice'), r('limit')] }], near: ['Research agent', 'person', BOT], far: ['30 pages', 'docs'] },
      links: [MW, PI, PN, NF], label: 'Helen asks a research agent for the fee rules of some billers. The report has a quote for almost every answer. But one page changed since then, so one fee in the app is wrong.',
      beats: [
        { hi: 'who near', hot: 'mw pn nf', ask: 'Which late fees do they charge?', go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'in', hot: 'pn pi', set: { in: { rows: [r('fee', 'ok'), r('due day', 'ok'), r('notice', 'ok'), r('limit', 'ok')] } }, note: { in: ['12 answers', 'sand'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] },
        { hi: 'far in', hot: 'nf pi', set: { in: { rows: [r('fee', 'bad'), r('due day', 'ok'), r('notice', 'ok'), r('limit', 'ok')] } }, note: { far: ['one page changed', 'sand'], in: ['one is old', 'danger'] }, go: [['nf', 'poison', 0, 1], ['pi', 'poison', 1000]] }] },
    { t: 'One row for each quote', obj: { who: HELEN, hub: ['Ledger', 'ledger', { rows: 8 }], in: ['Checker', 'gate', { state: 'open' }], near: ['One row', 'form', { rows: [r('claim'), r('page'), r('version'), r('quote')] }], far: ['A page', 'docs'], low: ['A claim', 'form', { title: 'C04', rows: [r('fee: $35')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'Each quote gets one row in a ledger. The row holds the claim, the page, the version and the quote.',
      beats: [
        { hi: 'near hub', hot: 'pn', set: { near: { rows: [r('claim'), r('page'), r('version'), r('quote', 'ok')] } }, note: { hub: ['one row, one quote', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'far low', hot: 'nf nl', set: { near: { rows: [r('claim', 'ok'), r('page', 'ok'), r('version'), r('quote', 'ok')] } }, note: { low: ['claim C04', 'violet'] }, go: [['nf', 'msg'], ['nl', 'mine']] },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('claim', 'ok'), r('page', 'ok'), r('version', 'ok'), r('quote', 'ok')] } }, note: { far: ['version 2', 'violet'] }, go: [['nf', 'mine']] }] },
    { t: 'Four checks for every row', obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Accepted', 'ledger', { rows: 8 }], near: ['One row', 'form', { rows: [r('page'), r('words'), r('version'), r('claim')] }], far: ['A page', 'docs'], low: ['Rejected', 'receipt', { lines: 2 }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'The checker takes one row after the other. It checks the page, the exact words, the version and the claim. An old quote is rejected, and also a quote that does not carry the claim.',
      beats: [
        { hi: 'hub near', hot: 'pn nf', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version'), r('claim')] } }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'far low', hot: 'nf nl', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'bad'), r('claim')] } }, note: { far: ['now version 2', 'violet'], low: ['old quote', 'danger'] }, go: [['nf', 'mine'], ['nl', 'poison', 1000]] },
        { hi: 'near low', hot: 'nl', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'bad')] } }, note: { low: ['no proof', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'in', hot: 'pi', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'ok')] } }, note: { far: null, low: null, in: ['all four are good', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'A list of words, or a model?', obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Accepted', 'ledger', { rows: 8 }], near: ['One row', 'form', { rows: [r('claim'), r('quote')] }], far: ['Word list', 'docs'], low: ['Model', 'person', BOT] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'Two ways to see if a quote carries the claim. A list of words gives the same result each time. A model changed its mind on three of seven pairs.',
      beats: [
        { hi: 'far low', hot: 'nf nl', go: [['nf', 'msg'], ['nl', 'mine', 800]] },
        { hi: 'far', hot: 'nf pn', set: { near: { rows: [r('claim', 'ok'), r('quote', 'ok')] } }, note: { far: ['same each time', 'mint'] }, go: [['nf', 'back'], ['pn', 'msg', 1000]] },
        { hi: 'low', hot: 'nl', set: { near: { rows: [r('claim', 'ok'), r('quote', 'bad')] } }, note: { low: ['yes, then no', 'danger'] }, go: [['nl', 'back'], ['nl', 'poison', 900]] }] },
    { t: 'Three verdicts', obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Verdicts', 'form', { rows: [r('yes'), r('no'), r('open')] }], near: ['The claim', 'form', { title: 'C07', rows: [r('waived?')] }], far: ['Company page', 'docs'], low: ['Blog', 'photo'] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'A blog says that a water company waives the first late fee. The page of the company says no. Both quotes are real, so the claim stays open, and Helen decides.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['supports it', 'mint'] }, go: [['nl', 'back']] },
        { hi: 'far', hot: 'nf', note: { far: ['refutes it', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'hub', hot: 'pn', note: { hub: ['picks no side', 'sand'] }, go: [['pn', 'back'], ['pn', 'poison', 600]] },
        { hi: 'who in', hot: 'pi mw', set: { in: { rows: [r('yes'), r('no'), r('open', 'ok')] } }, note: { hub: null, in: ['unresolved', 'violet'] }, go: [['pi', 'mine'], ['mw', 'mine', 1000, 1]] }] },
    { t: 'The row that nobody wrote', from: { far: 2 }, obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Verdicts', 'form', { rows: [r('yes'), r('no'), r('open')] }], near: ['The claim', 'form', { title: 'C07', rows: [r('waived?')] }], far: ['Company page', 'docs'], low: ['Blog', 'photo'] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The agent brings only the blog, so the checker says supported. A search in code finds the page of the company, and nobody quoted it. Now both sides are in the ledger.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['supports it', 'mint'] }, go: [['nl', 'back']] },
        { hi: 'hub in', hot: 'pn pi', set: { in: { rows: [r('yes', 'ok'), r('no'), r('open')] } }, note: { in: ['too early', 'danger'] }, go: [['pn', 'back'], ['pi', 'back', 1000]] },
        { hi: 'far', hot: '', note: { far: ['nobody quoted it', 'sand'] } },
        { hi: 'far in', hot: 'nf pn pi', set: { in: { rows: [r('yes'), r('no'), r('open', 'ok')] } }, note: { far: ['refutes it', 'danger'], in: ['unresolved', 'violet'] }, go: [['nf', 'poison'], ['pn', 'mine', 900], ['pi', 'mine', 1800]] }] },
    { t: 'Where you use it', obj: { who: HELEN, hub: ['Ledger', 'ledger', { rows: 8 }], in: ['Release', 'gate', { state: 'open' }], near: ['One row', 'form', { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'ok')] }], far: ['A page', 'docs'], low: ['Reason', 'receipt', { lines: 2 }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Before a release, all rows are checked again. One page is at a new version, so its row is old and the release stops. Helen gets the reason.',
      beats: [
        { hi: 'hub in', hot: 'pn pi', go: [['pn', 'msg'], ['pi', 'msg', 1000]] },
        { hi: 'far in', hot: 'nf pi', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'bad'), r('claim', 'ok')] }, in: { state: 'closed' } }, note: { far: ['a new version', 'violet'], in: ['stop', 'danger'] }, go: [['nf', 'mine'], ['pi', 'poison', 1000]] },
        { hi: 'low who', hot: 'nl', note: { low: ['old quote', 'sand'] }, go: [['nl', 'msg']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    // from and until: the beats at which an object comes in, or stands for the last time
    var from = A.from || {}, until = A.until || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b) && !(until[k] < b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - TOP[kind];
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + (phone ? 16 : 38) + w, Math.min(box[0] + box[2] - (phone ? 16 : 34) - w, x));   // the same free space left and right
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d11', title: 'Research with an evidence ledger', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['version', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.604, "beats": [{"t": 0.5, "d": 3.27, "text": "Helen sends out a research agent for the fees of some billers."}, {"t": 4.52, "d": 3.333, "text": "The report comes back full, with a quote behind each answer."}, {"t": 8.603, "d": 3.701, "text": "But one page changed since then, so one fee in the app is wrong."}], "rule": ["warn", "The trap", "A quote looks like proof. Check it before your users see it."]}, {"dur": 11.262, "beats": [{"t": 0.5, "d": 2.742, "text": "Each quote goes into the ledger as its own row."}, {"t": 3.992, "d": 2.143, "text": "The row knows its claim and its page."}, {"t": 6.884, "d": 3.078, "text": "It also knows the version, because the page can change."}], "rule": ["next", "Rule", "No version, no evidence."]}, {"dur": 18.471, "beats": [{"t": 0.5, "d": 3.744, "text": "The checker compares the row with the page, word for word."}, {"t": 4.994, "d": 3.717, "text": "The page is at version 2 now, so the old quote falls out."}, {"t": 9.461, "d": 3.458, "text": "This quote is new and real, but it does not carry the claim."}, {"t": 13.669, "d": 3.503, "text": "Only a row with four good checks goes into the accepted list."}], "rule": ["insight", "Key idea", "Real, current, and about the claim: a quote needs all three."]}, {"dur": 12.503, "beats": [{"t": 0.5, "d": 3.578, "text": "Helen can check the words with a list, or ask a model."}, {"t": 4.828, "d": 2.564, "text": "The list gives the same result each time."}, {"t": 8.141, "d": 3.062, "text": "The model changes its mind on three of seven pairs."}], "rule": ["tip", "Tip", "Test a model judge on pairs with a known answer first."]}, {"dur": 15.186, "beats": [{"t": 0.5, "d": 3.441, "text": "A blog says that Aqua Water waives the first late fee."}, {"t": 4.691, "d": 1.945, "text": "The company says that it does not."}, {"t": 7.387, "d": 3.283, "text": "The checker takes no side, and the claim is unresolved."}, {"t": 11.42, "d": 2.466, "text": "Helen reads both pages, and she decides."}], "rule": ["insight", "Key idea", "A conflict is a job for a person, not for the model."]}, {"dur": 16.741, "beats": [{"t": 0.5, "d": 2.388, "text": "This time, the agent brings only the blog."}, {"t": 3.638, "d": 3.373, "text": "The checker sees one good row, and it says: supported."}, {"t": 7.761, "d": 2.751, "text": "A search in code finds the page that nobody quoted."}, {"t": 11.261, "d": 4.18, "text": "The model reads this one page, and now both sides are in the ledger."}], "rule": ["warn", "Limit", "A checker cannot see a missing row."]}, {"dur": 15.69, "beats": [{"t": 0.5, "d": 3.561, "text": "Before a release, the checker runs over all rows again."}, {"t": 4.811, "d": 5.243, "text": "One page is at a new version, so its row is old, and the release stops."}, {"t": 10.804, "d": 3.586, "text": "Helen gets the row and its reason, and she repairs the answer."}], "rule": ["next", "Rule", "Load the pages again, then check. A good quote can become old."]}]} };
  window.LESSON_STAGE = keep;
})();
