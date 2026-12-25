/* w10d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d11 · Research with an evidence ledger: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w10d11.tour.json).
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
      links: [MW, PI, PN, NF], label: 'Helen asks a research agent for the fee rules of some billers. The report has a quote for almost every answer. But one page changed, and one quote is not on its page.',
      beats: [
        { hi: 'who near', hot: 'mw pn nf', ask: 'Which late fees do they charge?', go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'in', hot: 'pn pi', set: { in: { rows: [r('fee', 'ok'), r('due day', 'ok'), r('notice', 'ok'), r('limit', 'ok')] } }, note: { in: ['12 answers', 'sand'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] },
        { hi: 'far in', hot: 'nf pi', set: { in: { rows: [r('fee', 'bad'), r('due day', 'ok'), r('notice', 'ok'), r('limit', 'bad')] } }, note: { far: ['one page changed', 'sand'], in: ['one is made up', 'danger'] }, go: [['nf', 'poison', 0, 1], ['pi', 'poison', 1000]] }] },
    { t: 'One row for each quote', obj: { who: HELEN, hub: ['Ledger', 'ledger', { rows: 8 }], in: ['Checker', 'gate', { state: 'open' }], near: ['One row', 'form', { rows: [r('claim'), r('page'), r('version'), r('quote')] }], far: ['A page', 'docs'], low: ['A claim', 'form', { title: 'C04', rows: [r('fee: $35')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'Each quote gets one row in a ledger. The row holds the claim, the page, the version and the quote.',
      beats: [
        { hi: 'near hub', hot: 'pn', set: { near: { rows: [r('claim'), r('page'), r('version'), r('quote', 'ok')] } }, note: { hub: ['one row, one quote', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'far low', hot: 'nf nl', set: { near: { rows: [r('claim', 'ok'), r('page', 'ok'), r('version'), r('quote', 'ok')] } }, note: { low: ['claim C04', 'violet'] }, go: [['nf', 'msg'], ['nl', 'mine']] },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('claim', 'ok'), r('page', 'ok'), r('version', 'ok'), r('quote', 'ok')] } }, note: { far: ['version 2', 'violet'] }, go: [['nf', 'mine']] }] },
    { t: 'Four checks for every row', obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Accepted', 'ledger', { rows: 8 }], near: ['One row', 'form', { rows: [r('page'), r('words'), r('version'), r('claim')] }], far: ['A page', 'docs'], low: ['Rejected', 'receipt', { lines: 2 }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'The checker takes one row after the other. It checks the page, the exact words, the version and the claim. An old quote and an empty quote are rejected. 11 of 15 rows pass.',
      beats: [
        { hi: 'hub near', hot: 'pn nf', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version'), r('claim')] } }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'far low', hot: 'nf nl', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'bad'), r('claim')] } }, note: { far: ['now version 2', 'violet'], low: ['old quote', 'danger'] }, go: [['nf', 'mine'], ['nl', 'poison', 1000]] },
        { hi: 'near low', hot: 'nl', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'bad')] } }, note: { low: ['empty quote', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'in', hot: 'pi', set: { near: { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'ok')] } }, note: { far: null, low: null, in: ['11 of 15 rows', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'Three verdicts', obj: { who: HELEN, hub: ['Checker', 'app', { mat: 'green' }], in: ['Verdicts', 'form', { rows: [r('yes'), r('no'), r('open')] }], near: ['The claim', 'form', { title: 'C07', rows: [r('waived?')] }], far: ['Company page', 'docs'], low: ['Blog', 'photo'] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'A blog says that a water company waives the first late fee. The page of the company says no. Both quotes are real, so the claim stays open, and Helen decides.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['supports it', 'mint'] }, go: [['nl', 'back']] },
        { hi: 'far', hot: 'nf', note: { far: ['refutes it', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'hub', hot: 'pn', note: { hub: ['picks no side', 'sand'] }, go: [['pn', 'back'], ['pn', 'poison', 600]] },
        { hi: 'who in', hot: 'pi mw', set: { in: { rows: [r('yes'), r('no'), r('open', 'ok')] } }, note: { hub: null, in: ['unresolved', 'violet'] }, go: [['pi', 'mine'], ['mw', 'mine', 1000, 1]] }] },
    { t: 'A report she can trace', obj: { who: HELEN, hub: ['Ledger', 'ledger', { rows: 8 }], in: ['Verdicts', 'form', { rows: [r('5 yes'), r('4 no'), r('3 open')] }], near: ['One row', 'form', { rows: [r('page', 'ok'), r('words', 'ok'), r('version', 'ok'), r('claim', 'ok')] }], far: ['A page', 'docs'], low: ['Rejected', 'receipt', { lines: 2 }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Helen follows a verdict to its row and to its page. A rejected row has a reason. Five claims are supported, four are refuted and three stay open.',
      beats: [
        { hi: 'near far', hot: 'pi pn nf', note: { far: ['version 2', 'violet'] }, go: [['pi', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'low', hot: 'nl', note: { low: ['old quote', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'in who', hot: 'mw', set: { in: { rows: [r('5 yes', 'ok'), r('4 no', 'ok'), r('3 open', 'ok')] } }, note: { in: ['3 stay open', 'mint'] }, go: [['mw', 'back', 0, 1]] }] }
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.514, "beats": [{"t": 0.5, "d": 3.738, "text": "Helen needs the fee rules of some billers, so she sends out a research agent."}, {"t": 4.988, "d": 3.352, "text": "The report looks finished, because almost every answer has a quote."}, {"t": 9.09, "d": 4.124, "text": "But one page changed, and one quote is not on its page at all."}], "rule": ["warn", "The trap", "A quote looks like proof. Check it before you trust it."]}, {"dur": 11.469, "beats": [{"t": 0.5, "d": 2.692, "text": "So each quote gets one row in a ledger."}, {"t": 3.942, "d": 2.664, "text": "The row names one claim and one page."}, {"t": 7.357, "d": 2.812, "text": "It also keeps the version, because a page can change."}], "rule": ["next", "Rule", "Store the page version with each quote, and copy the words."]}, {"dur": 16.232, "beats": [{"t": 0.5, "d": 3.099, "text": "A checker looks for the page and for the exact words."}, {"t": 4.349, "d": 2.886, "text": "Then it looks at the version, and an old quote is out."}, {"t": 7.984, "d": 3.051, "text": "A real quote is also out when it says nothing about the claim."}, {"t": 11.785, "d": 3.147, "text": "In the end, 11 of 15 rows pass."}], "rule": ["insight", "Key idea", "A quote must be real. It must also carry the claim."]}, {"dur": 16.81, "beats": [{"t": 0.5, "d": 3.585, "text": "A blog says that a water company waives the first late fee."}, {"t": 4.835, "d": 3.049, "text": "But the page of the company says that it never does."}, {"t": 8.633, "d": 3.836, "text": "Both quotes are real, so the checker does not pick a side."}, {"t": 13.22, "d": 2.29, "text": "The claim stays open, and Helen decides."}], "rule": ["insight", "Key idea", "A claim is supported, refuted or unresolved. A conflict goes to a person."]}, {"dur": 14.139, "beats": [{"t": 0.5, "d": 4.41, "text": "Now each verdict points to a row, and each row points to a page."}, {"t": 5.66, "d": 2.865, "text": "A rejected row has a reason that Helen can read."}, {"t": 9.275, "d": 3.564, "text": "Three claims stay open, and that is better than a guess."}], "rule": ["tip", "Tip", "An open claim is a result. Write down what you searched."]}]} };
  window.LESSON_STAGE = keep;
})();
