/* w13d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d4 · Write the README: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w13d4.tour.json).
   The README is the hub in steps 1 to 3: Kate -(-V)-> hub and Zoe -(-U)-> hub. In steps 4 and 5 it stands at `in` (step 6 is like steps 1 to 3), and Zoe at `who`;
   hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`; `who` and `in` stand at the right of the hub. The places are the same as in
   w12d2 to w13d2. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { app: G.app, container: G.container, docs: G.docs, form: G.form, ledger: G.ledger, person: G.person, photo: G.photo, receipt: G.receipt, signpost: G.signpost, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); } };
  var DRAW = { app: D.App, container: D.Container, docs: D.Docs, form: D.Form, ledger: D.Ledger, person: D.Person, photo: D.Photo, receipt: D.Receipt, signpost: D.Signpost, table: D.Table };
  var TOP = { app: 44, container: 44, docs: 32, form: 34, ledger: 40, person: 62, photo: 40, receipt: 34, signpost: 34, table: 44 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var KATE = ['Kate', 'person', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'];
  var page = function (a, b, c) { return [r('what', a), r('results', b), r('limits', c)]; };   // the rows of the README
  var STEP = [
    { t: 'One minute for your page', obj: { who: KATE, in: ZOE, hub: ['README', 'form', { rows: page() }], near: ['The code', 'app'], far: ['Live demo', 'container'], low: ['Eval files', 'table', { rows: 3, cols: 3 }] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Kate opens the repo of Zoe and has one minute. The code, the live demo and the eval files stay closed. Kate reads only the README.',
      beats: [
        { hi: 'who', hot: 'mw', note: { hub: ['one minute', 'sand'] }, go: [['mw', 'req']] },
        { hi: 'near', hot: '', note: { near: ['stays closed', 'sand'] } },
        { hi: 'hub', hot: 'mw', note: { hub: ['this page decides', 'violet'] }, go: [['mw', 'msg', 0, 1]] },
        { hi: 'in hub', hot: 'pi', note: { hub: ['written again', 'mint'] }, go: [['pi', 'msg']] }] },
    { t: 'The first screen', obj: { who: KATE, in: ZOE, hub: ['README', 'form', { rows: page() }], near: ['First screen', 'photo'], far: ['Results', 'table', { rows: 3, cols: 3 }], low: ['Design notes', 'ledger', { rows: 6 }] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Kate asks what the project is and how good it is. The first screen answers the first question, the results answer the second, and the long design notes are one link away.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'What is it? How good is it?', go: [['mw', 'req']] },
        { hi: 'near', hot: 'pn', set: { hub: { rows: page('ok') } }, note: { near: ['what it is', 'violet'] }, go: [['pn', 'req']] },
        { hi: 'far', hot: 'nf', set: { hub: { rows: page('ok', 'ok') }, far: { status: ['ok', 'ok', 'bad'] } }, note: { far: ['how good it is', 'violet'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', note: { low: ['one link away', 'sand'] }, go: [['nl', 'msg']] }] },
    { t: 'A number needs its count', obj: { who: KATE, in: ZOE, hub: ['README', 'form', { rows: page() }], near: ['Check script', 'app', { mat: 'green' }], far: ['Newest run', 'table', { rows: 3, cols: 3, status: ['ok', 'ok', 'bad'] }], low: ['Half a run', 'table', { rows: 3, cols: 3, status: ['ok'] }] },
      links: [MW, IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'none', 'U', '', 'cut']], label: 'The page says 92 percent, and Kate asks of how many cases. A script copies the numbers of the newest eval run into the page, with the count of the tasks and the trials. It refuses half a run.',
      beats: [
        { hi: 'who hub', hot: 'mw', set: { hub: { rows: page('ok', 'bad') } }, ask: '92% of how many cases?', note: { hub: ['only a number', 'danger'] }, go: [['mw', 'req']] },
        { hi: 'far', hot: '', note: { far: ['23 tasks', 'violet'] } },
        { hi: 'near hub', hot: 'nf pn', set: { hub: { rows: page('ok', 'ok') } }, note: { near: ['copies it', 'mint'], hub: ['with its count', 'mint'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'low', hot: '', note: { low: ['refused', 'danger'] } }] },
    { t: 'Name the message that breaks it', obj: { who: ZOE, hub: ['Helper', 'app'], in: ['README', 'form', { rows: page() }], near: ['Router', 'signpost'], far: ['Fee question', 'docs'], low: ['Payment', 'receipt', { lines: 2, total: '$62' }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -46]] }, label: 'Zoe sends one message with a fee question and a payment. The router takes one path, so the question gets an answer and the payment is forgotten. Zoe writes this message into the README as a known limit.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'What is the late fee? Also pay my bill.', go: [['mw', 'req']] },
        { hi: 'near far', hot: 'pn nf', set: { near: { on: 0 } }, note: { near: ['only one path', 'sand'], far: ['answered: $30', 'mint'], low: ['forgotten', 'danger'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: page('', '', 'ok') } }, note: { in: ['names this input', 'mint'] }, go: [['pi', 'msg']] }] },
    { t: 'Start from zero', obj: { who: ZOE, hub: ['The repo', 'app'], in: ['README', 'form', { rows: page('ok', 'ok', 'ok') }], near: ['New folder', 'container'], far: ['The libraries', 'docs'], low: ['The steps', 'form', { rows: [r('sync'), r('index'), r('run')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'Zoe clones the repo into a new folder and follows the steps of the README. The command for the search index is missing, so Zoe repairs the page, and then all steps run.',
      beats: [
        { hi: 'who hub', hot: 'mw', note: { hub: ['one hidden step', 'danger'] }, go: [['mw', 'msg']] },
        { hi: 'near', hot: 'pn nl', note: { near: ['only what is written', 'sand'] }, go: [['pn', 'heavy'], ['nl', 'msg', 1000]] },
        { hi: 'low in', hot: 'pi', set: { low: { rows: [r('sync', 'ok'), r('index', 'bad'), r('run')] } }, note: { hub: null, low: ['this one fails', 'danger'], in: ['repair the page', 'violet'] }, go: [['pi', 'msg']] },
        { hi: 'near low', hot: 'nl', set: { low: { rows: [r('sync', 'ok'), r('index', 'ok'), r('run', 'ok')] } }, note: { low: ['all steps run', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'Your page, and one more reader', obj: { who: KATE, in: ZOE, hub: ['README', 'form', { rows: page('ok', 'ok', 'ok') }], near: ['Three answers', 'docs'], far: ['Fresh AI chat', 'person', { role: 'bot' }] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U']], label: 'A fresh AI chat reads the README and answers three questions about the project. Zoe repairs the place where an answer is wrong. Then Kate reads the page again.',
      beats: [
        { hi: 'in hub', hot: 'pi', note: { hub: ['the finished page', 'violet'] }, go: [['pi', 'msg']] },
        { hi: 'far near', hot: 'nf pn', note: { near: ['wrong = a gap', 'sand'] }, go: [['pn', 'msg'], ['nf', 'msg', 1000]] },
        { hi: 'who hub', hot: 'mw', note: { hub: ['one minute is enough', 'mint'] }, go: [['mw', 'req'], ['mw', 'back', 1000, 1]] }] }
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
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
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
      if (!side) x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w13d4', title: 'Write the README', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.029, "beats": [{"t": 0.5, "d": 3.284, "text": "A reviewer opens the repo and does not start anything."}, {"t": 4.534, "d": 3.831, "text": "The code, the live demo and the eval files stay closed."}, {"t": 9.114, "d": 3.522, "text": "Only the README is open, so it must carry the whole project."}, {"t": 13.386, "d": 3.343, "text": "Today it holds one number, so Zoe writes it again."}], "rule": ["insight", "Key idea", "What the README does not say, the reviewer does not know."]}, {"dur": 16.065, "beats": [{"t": 0.5, "d": 2.131, "text": "The first question is always: what is it?"}, {"t": 3.381, "d": 3.866, "text": "A sentence and a GIF answer it, before anybody scrolls."}, {"t": 7.997, "d": 3.955, "text": "The results come next, because the second question is: how good?"}, {"t": 12.702, "d": 2.062, "text": "The design notes wait behind a link."}], "rule": ["tip", "Rule", "Put each answer where the reader looks for it."]}, {"dur": 17.316, "beats": [{"t": 0.5, "d": 3.616, "text": "A percentage alone starts a new question: of how many?"}, {"t": 4.866, "d": 4.103, "text": "The newest eval run holds the answer, with every task in it."}, {"t": 9.719, "d": 3.427, "text": "A script copies the result and its count into the README."}, {"t": 13.896, "d": 2.12, "text": "It refuses a run that stopped halfway."}], "rule": ["warn", "Watch out", "A result that you type by hand is old after the next change."]}, {"dur": 14.711, "beats": [{"t": 0.5, "d": 3.453, "text": "Zoe tries a message with a question and a payment in it."}, {"t": 4.703, "d": 4.146, "text": "The router follows one path, and the question is left behind."}, {"t": 9.598, "d": 3.813, "text": "The exact message goes into the README, so that anybody can try it."}], "rule": ["insight", "Key idea", "Name a limit by its input, and not by a general warning."]}, {"dur": 15.726, "beats": [{"t": 0.5, "d": 3.752, "text": "The setup hides one command that Zoe ran by hand."}, {"t": 5.002, "d": 2.79, "text": "A new folder knows only what the README says."}, {"t": 8.542, "d": 2.687, "text": "The run stops, because the search index is missing."}, {"t": 11.979, "d": 2.447, "text": "With the command on the page, every step runs."}], "rule": ["tip", "Rule", "Write a date under the commands each time you test them."]}, {"dur": 13.978, "beats": [{"t": 0.5, "d": 2.796, "text": "At the end, somebody else reads the page."}, {"t": 4.046, "d": 4.244, "text": "A fresh chat tells the project back, and a wrong answer shows a gap."}, {"t": 9.04, "d": 3.638, "text": "Then Kate reads it again, and now she finds what she looks for."}], "rule": ["next", "Next", "Ask what it does, how good it is, and what breaks it."]}]} };
  window.LESSON_STAGE = keep;
})();
