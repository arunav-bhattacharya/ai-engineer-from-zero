/* w13d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d1 · Tracing: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w13d1.tour.json).
   The helper is the hub: the customer -(-V)-> hub, Daniel -(-U)-> hub, hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
   Step 5 shows the objects of step 1 again. The places are the same as in w12d2 to w12d7. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { app: G.app, docs: G.docs, form: G.form, ledger: G.ledger, model: G.model, person: G.person, server: function (x, y, o) { return G.server(x, y, 34, o.units); }, signpost: G.signpost };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, ledger: D.Ledger, model: D.Model, person: D.Person, server: D.Server, signpost: D.Signpost };
  var TOP = { app: 44, docs: 32, form: 34, ledger: 40, model: 40, person: 62, server: 60, signpost: 34 };   // how far a note stands over the centre of its object
  var DAN = ['Daniel', 'person', { role: 'engineer', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', skin: 'light' }];
  var CUS = ['Customer', 'person', { role: 'customer', cut: 'crop', hair: '#3A2A22', shirt: '#A8604F', skin: '#B98463', wears: 'jumper' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'One line is not enough', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Router', 'signpost'], far: ['Search', 'docs'], low: ['Answer step', 'model'] },
      links: [MW, PI, PN, NF, NL], move: { phone: { ask: [-104, 8, 104, 'bl'] } }, label: 'A customer asks the helper if she can schedule a payment for next year, and it does not know. Daniel has one log line for the turn. Three steps ran: the router, the search and the answer.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Can I schedule a payment for next year?', go: [['mw', 'req']] },
        { hi: 'hub', hot: 'mw', note: { hub: ['I do not know.', 'danger'] }, go: [['mw', 'poison', 0, 1]] },
        { hi: 'in', hot: 'pi', note: { hub: null, in: ['only one line', 'sand'] }, go: [['pi', 'mine']] },
        { hi: 'near far low', hot: 'pn nf nl', note: { near: ['which one failed?', 'violet'] }, go: [['pn', 'msg'], ['nf', 'msg', 1000], ['nl', 'msg', 1000]] }] },
    { t: 'A span for each step', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Whole turn', 'form', { rows: [r('id'), r('time')] }], far: ['Router span', 'form', { rows: [r('id'), r('parent'), r('time')] }], low: ['Answer span', 'form', { rows: [r('id'), r('parent'), r('time')] }] }, at: { low: [null, [0, -36]] },
      links: [MW, ['pi', 'hub', 'in', 'end'], ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The whole turn has a span. The router span and the answer span are its children. The router span writes its time. The answer span keeps an error.',
      beats: [
        { hi: 'near', hot: 'pn', set: { near: { rows: [r('id', 'ok'), r('time')] } }, note: { near: ['the parent', 'violet'] }, go: [['pn', 'mine']] },
        { hi: 'far low', hot: 'nf nl', set: { far: { rows: [r('id', 'ok'), r('parent', 'ok'), r('time')] }, low: { rows: [r('id', 'ok'), r('parent', 'ok'), r('time')] } }, go: [['nf', 'mine'], ['nl', 'mine']] },
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('id', 'ok'), r('parent', 'ok'), r('time', 'ok')] } }, note: { far: ['took 57.5 ms', 'mint'] }, go: [['nf', 'back', 0]] },
        { hi: 'low near', hot: 'nl', set: { low: { rows: [r('id', 'ok'), r('parent', 'ok'), r('error', 'bad')] }, near: { rows: [r('id', 'ok'), r('time', 'ok')] } }, note: { low: ['error: timeout', 'danger'] }, go: [['nl', 'poison']] }] },
    { t: 'Numbers, not words', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Trace file', 'ledger', { rows: 3 }], far: ['Numbers', 'form', { rows: [r('model'), r('tokens'), r('time')] }], low: ['The words', 'docs'] }, at: { low: [null, [0, -34]] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The numbers go into the trace file: the model, the tokens and the time. The words of the customer stay out. Daniel can turn the text on for fake data, and then a mask hides card numbers.',
      beats: [
        { hi: 'far near', hot: 'nf', set: { far: { rows: [r('model', 'ok'), r('tokens', 'ok'), r('time', 'ok')] }, near: { rows: 8 } }, note: { far: ['always kept', 'mint'] }, go: [['nf', 'mine']] },
        { hi: 'low', hot: '', note: { low: ['stay out', 'danger'] } },
        { hi: 'in', hot: 'pi nl', note: { in: ['fake data only', 'sand'], low: ['on for a test', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'near', hot: 'nl', note: { near: ['card: [CARD]', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Find the right trace', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Trace file', 'ledger', { rows: 12 }], far: ['Tree viewer', 'form', { rows: [{}, {}, {}, {}] }], low: ['Trace id', 'form', { rows: [r('684a…')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'A small viewer reads the trace file and shows only the turns with a problem. Each reply has its trace id, so a complaint leads to one tree.',
      beats: [
        { hi: 'near far', hot: 'nf', set: { far: { rows: [r('ok', 'ok'), r('ok', 'ok'), r('refused', 'bad'), r('ok', 'ok')] } }, note: { near: ['many turns', 'sand'] }, go: [['nf', 'mine']] },
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('refused', 'bad')] } }, note: { far: ['problems only', 'mint'] }, go: [['nf', 'poison']] },
        { hi: 'who low', hot: 'mw nl', set: { low: { rows: [r('684a…', 'ok')] } }, note: { near: null, low: ['in the reply', 'violet'] }, go: [['mw', 'req'], ['nl', 'mine', 1000]] }] },
    { t: 'Read from the top', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Router', 'signpost'], far: ['Search', 'docs'], low: ['Answer step', 'model'] },
      links: [MW, PI, PN, NF, NL], label: 'Daniel reads the tree of the customer from the top. The router was right. The search found the rule of 60 days. The answer step had the rule and refused in 26 of 26 runs.',
      beats: [
        { hi: 'in hub', hot: 'pi', note: { in: ['start at the top', 'violet'] }, go: [['pi', 'mine']] },
        { hi: 'near', hot: 'pn', note: { near: ['right path', 'mint'] }, go: [['pn', 'back']] },
        { hi: 'far', hot: 'nf', note: { far: ['up to 60 days', 'mint'] }, go: [['nf', 'back', 0, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['still refused', 'danger'] }, go: [['nl', 'poison', 0, 1]] }] },
    { t: 'Where the time goes', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['The turn', 'ledger', { rows: 7 }], far: ['Tools', 'docs'], low: ['Model', 'model'] },
      links: [MW, PI, PN, NF, NL], label: 'A turn with a payment takes 9 seconds. Three model calls take almost all of it. Two tools take less than 4 milliseconds.',
      beats: [
        { hi: 'who near', hot: 'mw pn', ask: 'Please pay my power bill.', note: { near: ['9 seconds', 'sand'] }, go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'low', hot: 'nl', note: { low: ['9.0 s', 'danger'] }, go: [['nl', 'msg', 0, 1], ['nl', 'msg', 500, 1], ['nl', 'msg', 1000, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['under 4 ms', 'mint'] }, go: [['nf', 'mine', 0, 1]] }] },
    { t: 'Dos and don’ts', obj: { who: CUS, in: DAN, hub: ['Helper', 'app'], near: ['Trace file', 'ledger', { rows: 9 }], far: ['Spans', 'form', { rows: [r('search', 'ok'), r('tools', 'ok')] }], low: ['Payments', 'form', { rows: [r('$84.20', 'ok')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'both', 'V']], label: 'The search and the tools have their own spans. The words of the customer stay out of the file. The payments table is the record of money.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['one for each step', 'mint'] }, go: [['nf', 'mine']] },
        { hi: 'near', hot: 'pn', note: { near: ['no words', 'violet'] }, go: [['pn', 'mine']] },
        { hi: 'low', hot: '', note: { low: ['the record', 'mint'] } }] }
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
    // an object or a link with a beat number comes in at that beat
    var from = A.from || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + (kind === 'gate' ? 34 : 44); }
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
  window.LESSON_STAGE = { id: 'w13d1', title: 'Tracing', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['span', '#b79ce6'], ['refusal or error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.102, "beats": [{"t": 0.5, "d": 3.2, "text": "The question goes in, and a refusal comes back to the customer."}, {"t": 4.45, "d": 3.149, "text": "Daniel looks into the log and finds one line for this turn."}, {"t": 8.349, "d": 3.659, "text": "The line has a time and a label, but no name of a step."}, {"t": 12.758, "d": 3.044, "text": "Router, search or answer: each one can be the cause."}], "rule": ["warn", "The problem", "One line for each turn cannot name the step that failed."]}, {"dur": 19.438, "beats": [{"t": 0.5, "d": 3.514, "text": "So the whole turn gets a span, a small timed record."}, {"t": 4.764, "d": 3.939, "text": "Each step opens its own span, and it finds its parent by itself."}, {"t": 9.453, "d": 3.705, "text": "When a step ends, its span writes the time and one line."}, {"t": 13.908, "d": 4.23, "text": "If a step fails, its span keeps the error, and the tree stays complete."}], "rule": ["insight", "Key idea", "The span that you are inside becomes the parent of the next one."]}, {"dur": 19.759, "beats": [{"t": 0.5, "d": 3.127, "text": "The model name and the counts go into the trace file."}, {"t": 4.377, "d": 4.217, "text": "The words of the customer stop here, because they can be private."}, {"t": 9.344, "d": 3.675, "text": "Only a test with fake data may switch the text on."}, {"t": 13.769, "d": 4.69, "text": "A card number becomes [CARD], and each id stays as it is."}], "rule": ["warn", "Rule", "Record the numbers. Ask for the text only on fake data."]}, {"dur": 16.086, "beats": [{"t": 0.5, "d": 3.371, "text": "A small viewer reads the file and prints each turn as a tree."}, {"t": 4.621, "d": 4.902, "text": "With one option, it shows only the turns where a step went wrong."}, {"t": 10.273, "d": 4.514, "text": "Each reply carries its trace id, so a complaint leads to one tree."}], "rule": ["tip", "Tip", "The first characters of the id are enough for the viewer."]}, {"dur": 17.992, "beats": [{"t": 0.5, "d": 2.571, "text": "First line: the turn, with its route."}, {"t": 3.821, "d": 3.078, "text": "The router chose policy, and this fits the question."}, {"t": 7.649, "d": 4.184, "text": "The list of the search starts with the page about scheduled payments, so it is good."}, {"t": 12.583, "d": 4.109, "text": "The last call has the note model refused, and here Daniel stops."}], "rule": ["insight", "Key idea", "Stop at the first step that looks wrong."]}, {"dur": 13.758, "beats": [{"t": 0.5, "d": 4.24, "text": "A customer asks for a payment, and this turn takes 9 seconds."}, {"t": 5.49, "d": 2.23, "text": "The three model calls fill this time."}, {"t": 8.47, "d": 3.988, "text": "Both tools are ready after 4 milliseconds, so look at the prompt first."}], "rule": ["insight", "Key idea", "Repair the slowest step first. The tree names it."]}, {"dur": 13.004, "beats": [{"t": 0.5, "d": 3.771, "text": "Search and tools get a span too, next to the model calls."}, {"t": 5.021, "d": 3.558, "text": "The live app writes no text of a customer into this file."}, {"t": 9.33, "d": 2.374, "text": "Money has its own record: the payments table."}], "rule": ["next", "Rule", "Give each step its own span, before you need it."]}]} };
  window.LESSON_STAGE = keep;
})();
