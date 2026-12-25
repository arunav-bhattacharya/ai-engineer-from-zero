/* w10d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d8 · A chat UI with sources and streaming: the stage is the map of the page. Seven steps, with the names and the order of
   the seven parts (content/w10d8.tour.json). The chat page is the hub: customer -(-V)-> Chat page; `in` (events, turns, endings) -(-U)-> Chat page
   -(-U)-> `near` (the server, in step 5 the logs) -(-U)-> `far`, and `near` -(-V)-> `low`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  // a laptop at 52% of its size, so that it is as large as the other things
  var laptop = function (o) { return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(.52)">' + D.Device({ x: 0, y: 0, highlight: o.highlight, screen: o.screen }) + '</g>'; };
  var OUT = { page: function (x, y) { return { x: x, y: y, a: 44, t: 8 }; }, person: G.person, form: G.form, app: G.app, model: G.model, shelf: G.shelf, ledger: G.ledger, docs: G.docs, table: function (x, y) { return G.table(x, y, 3, 2); } };
  var DRAW = { page: laptop, person: D.Person, form: D.Form, app: D.App, model: D.Model, shelf: D.Shelf, ledger: D.Ledger, docs: D.Docs, table: D.Table };
  var SIDE = { form: [38, 44] }, TOP = { app: 44, ledger: 40 }, HIGH = { page: 54 };   // how far a note stands from the centre: beside `in`, above `near`, above `far`
  var WHO = ['Customer', 'person', { role: 'customer', cut: 'crop', hair: '#3A2A22', shirt: '#4F8A8B', skin: '#B98463', wears: 'jumper' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'An answer in named events', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Server', 'app'], far: ['Help docs', 'docs'], low: ['Chat model', 'model'], in: ['Events', 'form', { rows: [{}, {}, { short: true }] }] },
      links: [MW, PI, PN, NF, NL], label: 'A customer asks the chat page about AutoPay. The server searches the help docs, calls the model, and sends named events back: start, sources, tokens and done.',
      beats: [
        { hi: 'who', hot: 'mw pn', ask: 'When does AutoPay run?', go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far in', hot: 'nf pn pi', set: { in: { rows: [r('start'), r('source')] } }, note: { far: ['4 sources', 'violet'] }, go: [['nf', 'msg', 0, 1], ['pn', 'msg', 1000, 1]] },
        { hi: 'low in', hot: 'nl pn pi', set: { in: { rows: [r('start'), r('source'), r('tokens'), r('done', 'ok')] } }, note: { low: ['30 tokens', 'mint'] }, go: [['nl', 'back', 0, 1], ['nl', 'back', 300, 1], ['pn', 'back', 1000, 1], ['pn', 'back', 1300, 1]] }] },
    { t: 'The question behind the answer', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Server', 'app'], far: ['Help docs', 'docs'], low: ['Chat model', 'model'], in: ['This thread', 'form', { rows: [r('AutoPay', 'ok')] }] },
      links: [MW, PI, PN, NF, NL], label: 'The customer asks a short question, and the thread helps to complete it. Then a football question becomes an AutoPay question. With a check, the server searches the first words, and the page shows a calm refusal.',
      beats: [
        { hi: 'who in', hot: 'mw pn', ask: 'and on weekends?', set: { in: { rows: [r('AutoPay', 'ok'), r('weekend', 'ok')] } }, note: { near: ['adds AutoPay', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'near', hot: 'mw pn nf nl', ask: 'Who won the 1998 World Cup?', set: { in: { rows: [r('AutoPay', 'ok'), r('weekend', 'ok'), r('football')] } }, note: { near: ['searched: AutoPay', 'danger'] }, bot: ['AutoPay runs the business day before. [1]', 'bad'], go: [['mw', 'req'], ['nf', 'req', 1000], ['pn', 'poison', 2000, 1]] },
        { hi: 'near', hot: 'nf', bot: null, note: { near: ['searched: football', 'mint'] }, go: [['nf', 'req']] },
        { hi: 'far hub', hot: 'pn mw', note: { far: ['a weak match', 'sand'] }, bot: ['The help docs do not cover this.', 'good'], go: [['pn', 'back', 0, 1], ['mw', 'back', 1000, 1]] }] },
    { t: 'Four endings, four looks', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Server', 'app'], far: ['Help docs', 'docs'], low: ['Chat model', 'model'], in: ['Four endings', 'form', { rows: [r('refuse'), r('error'), r('stop'), r('weak')] }] },
      links: [MW, PI, PN, NF, NL], label: 'A refusal is a blue note, with no model call. A cut stream is a red box with the request id. A weak source gives a yellow warning with no number.',
      beats: [
        { hi: 'hub in', hot: 'pn pi', set: { in: { rows: [r('refuse', 'ok'), r('error'), r('stop'), r('weak')] } }, note: { low: ['writes nothing', 'sand'] }, bot: ['The help docs do not cover this.', 'good'], go: [['pn', 'back', 0, 1], ['pi', 'back', 1000]] },
        { hi: 'hub in', hot: 'nl pn', set: { in: { rows: [r('refuse', 'ok'), r('error', 'bad'), r('stop'), r('weak')] } }, note: { low: null, near: ['the stream was cut', 'danger'] }, bot: ['AutoPay runs 2 days before the due … (request 8e0f)', 'bad'], go: [['nl', 'back', 0, 1], ['pn', 'poison', 1000, 1]] },
        { hi: 'hub in', hot: 'pn pi', set: { in: { rows: [r('refuse', 'ok'), r('error', 'bad'), r('stop'), r('weak', 'ok')] } }, note: { near: null, far: ['no good source', 'sand'] }, bot: ['Check the sources before you rely on it.', 'bot'], go: [['pn', 'msg', 0, 1]] }] },
    { t: 'Stop, and keep the words', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Server', 'app'], far: ['Help docs', 'docs'], low: ['Chat model', 'model'], in: ['Saved turns', 'form', { rows: [r('turn 1', 'ok'), r('turn 2', 'ok')] }] },
      links: [MW, PI, PN, NF, NL], label: 'The page saves each turn. The customer presses stop while an answer streams. The words stay, the server closes the stream and stops the model. On the next message, the page marks the answer as stopped.',
      beats: [
        { hi: 'hub in', hot: 'mw pi', note: { in: ['kept in the session', 'violet'] }, go: [['mw', 'req'], ['pi', 'msg', 1000]] },
        { hi: 'who', hot: 'nl pn mw', set: { in: { rows: [r('turn 1', 'ok'), r('turn 2', 'ok'), r('turn 3')] } }, ask: 'Stop.', go: [['nl', 'back', 0, 1], ['pn', 'back', 600, 1], ['mw', 'poison', 1600]] },
        { hi: 'near low', hot: '', note: { near: ['stopped after 1.2 s', 'sand'], low: ['stops too', 'sand'] } },
        { hi: 'hub in', hot: 'mw pi', ask: null, note: { in: null }, set: { in: { rows: [r('turn 1', 'ok'), r('turn 2', 'ok'), r('stop', 'bad'), r('turn 4')] } }, bot: ['Stopped. The answer above is incomplete.', 'bot'], go: [['mw', 'req'], ['pi', 'msg', 1000]] }] },
    { t: 'From a vote to a test', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Logs', 'ledger', { rows: 6 }], far: ['Help docs', 'docs'], low: ['Eval set', 'table', { rows: 3, cols: 2 }], in: ['The answer', 'form', { rows: [r('reply'), r('[4]')] }] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The customer gives a wrong answer a thumbs down. The vote goes to the logs with the trace id. The trace leads to the right help text, and the question becomes a new test in the eval set.',
      beats: [
        { hi: 'who in', hot: 'mw pi', ask: 'How do I add a crypto wallet?', set: { in: { rows: [r('reply', 'bad'), r('[4]')] } }, note: { in: ['thumbs down', 'danger'] }, go: [['mw', 'req'], ['mw', 'mine', 1200]] },
        { hi: 'near', hot: 'pn', set: { near: { rows: 7 } }, note: { near: ['vote + trace id', 'violet'] }, go: [['pn', 'mine']] },
        { hi: 'far', hot: 'nf', note: { far: ['the right text', 'mint'] }, go: [['nf', 'mine']] },
        { hi: 'low', hot: 'nl', set: { low: { hl: 2 } }, note: { low: ['one new test', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'One stream, many pages', obj: { who: WHO, hub: ['Streamlit page', 'page'], near: ['Server', 'app'], far: ['Old client', 'page', { screen: 'violet' }], low: ['Plain HTML page', 'page', { screen: 'green' }], in: ['Events', 'form', { rows: [r('start'), r('source'), r('tokens'), r('done', 'ok')] }] },
      links: [MW, PI, PN, NF, NL], label: 'One server sends the same events to three clients: the old command line client, a plain HTML page and the Streamlit page.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['no change', 'mint'] }, go: [['nf', 'back'], ['nf', 'back', 300], ['nf', 'back', 600]] },
        { hi: 'low', hot: 'nl', note: { low: ['full control', 'violet'] }, go: [['nl', 'back'], ['nl', 'back', 300], ['nl', 'back', 600]] },
        { hi: 'near in', hot: 'nf nl pn pi', note: { near: ['the same stream', 'mint'] }, go: [['nf', 'back'], ['nl', 'back'], ['pn', 'back', 0, 1]] }] },
    { t: 'Dos and don’ts', obj: { who: WHO, hub: ['Chat page', 'page'], near: ['Server', 'app'], far: ['Logs', 'ledger', { rows: 6 }], low: ['Chat model', 'model'], in: ['The answer', 'form', { rows: [r('reply', 'ok'), r('[2]')] }] },
      links: [MW, PI, PN, NF, NL], label: 'The page shows only the cited source. The server hides a card number before the search, the model and the log. A lost vote does not break the chat.',
      beats: [
        { hi: 'hub in', hot: 'pi', set: { in: { rows: [r('reply', 'ok'), r('[2]', 'ok')] } }, note: { in: ['only the cited one', 'mint'] }, go: [['pi', 'msg']] },
        { hi: 'near', hot: 'mw pn nf nl', ask: 'My card 4111 1111 …', note: { near: ['hides the number', 'mint'], far: ['[CARD ending 1111]', 'violet'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'mine', 2000], ['nl', 'mine', 2000]] },
        { hi: 'hub', hot: 'mw pn', ask: null, note: { near: ['vote not saved', 'danger'], hub: ['the chat goes on', 'mint'] }, go: [['mw', 'mine'], ['pn', 'poison', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var p = (F.move && F.move[s] || {})[k] || F[k]; O[k] = OUT[A.obj[k][1]](p[0], p[1]); });
    var links = A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[5] ? 'cut' : hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], phone: phone }, A.obj[k][2], opt[k]);
      if (A.obj[k][1] === 'model' && hi[k]) o.glow = true;
      if (A.obj[k][1] === 'person') o.face = (o.x < O.hub.x) ? 'right' : 'left';
      return DRAW[A.obj[k][1]](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of `in` at its left side, the note of a high thing at `far` above it; on the phone the note of `near` above it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in' && SIDE[kind]) { x = o.x - SIDE[kind][0] - wide(q.t) / 2; y = o.y + SIDE[kind][1]; }
      if (!phone && k === 'far' && HIGH[kind]) y = o.y - HIGH[kind];
      if (phone && k === 'near') y = o.y - TOP[kind];
      if (phone) x = Math.max(-172 + wide(q.t) / 2, Math.min(172 - wide(q.t) / 2, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d8', title: 'A chat UI with sources and streaming', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['tokens', '#9fd28f'], ['vote or trace', '#b79ce6'], ['sources', '#efb041', 1], ['wrong or stopped', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.486, "beats": [{"t": 0.5, "d": 3.809, "text": "A customer asks the help chat: when does AutoPay run?"}, {"t": 5.059, "d": 5.07, "text": "The server sends named events: first the start, then the sources that it found."}, {"t": 10.879, "d": 4.307, "text": "The words come as tokens, and a done event says how the answer ended."}], "rule": ["insight", "Key idea", "The done event tells the page how the answer ended."]}, {"dur": 22.422, "beats": [{"t": 0.5, "d": 5.767, "text": "The next message is short: and on weekends? The thread holds the first question."}, {"t": 7.017, "d": 4.059, "text": "Then a football question comes, and the rewrite turns it into an AutoPay question."}, {"t": 11.826, "d": 4.904, "text": "A check finds no football in the rewrite, so the server searches the first words."}, {"t": 17.48, "d": 3.642, "text": "The help docs do not cover it, and the page shows a calm note."}], "rule": ["warn", "The trap", "A source under an answer does not prove that the bot understood the question."]}, {"dur": 14.763, "beats": [{"t": 0.5, "d": 3.655, "text": "A refusal is a blue note, and the model writes no answer."}, {"t": 4.905, "d": 4.184, "text": "A cut stream is a red box, and the request id is in it."}, {"t": 9.84, "d": 3.623, "text": "A weak source is a yellow warning, with no number."}], "rule": ["tip", "Rule", "Never show an empty bubble."]}, {"dur": 18.714, "beats": [{"t": 0.5, "d": 4.059, "text": "Each click runs the script of the page again, so the page saves every turn."}, {"t": 5.309, "d": 2.956, "text": "A long answer streams, and the customer presses stop."}, {"t": 9.015, "d": 4.13, "text": "The words stay, and the server sees the closed stream and stops the model."}, {"t": 13.896, "d": 3.518, "text": "At the next message, the page marks the old answer as stopped."}], "rule": ["tip", "Rule", "Save the turn before it streams."]}, {"dur": 17.7, "beats": [{"t": 0.5, "d": 3.216, "text": "A wrong reply about a crypto wallet gets a thumbs down."}, {"t": 4.466, "d": 3.285, "text": "The vote goes to the logs, with the trace id of that answer."}, {"t": 8.502, "d": 3.661, "text": "The trace shows the right help text, so the model turned it around."}, {"t": 12.912, "d": 3.487, "text": "The question becomes a test, and the right reply is a refusal."}], "rule": ["tip", "Rule", "A vote with no trace id teaches you nothing."]}, {"dur": 15.328, "beats": [{"t": 0.5, "d": 3.706, "text": "The old command line client reads the new stream with no change."}, {"t": 4.956, "d": 4.648, "text": "A plain HTML page can read it too, and you control its full design."}, {"t": 10.354, "d": 3.673, "text": "So you can change the page, and the server stays the same."}], "rule": ["next", "Rule", "Choose the page by its users. Keep the event stream as the interface."]}, {"dur": 12.318, "beats": [{"t": 0.5, "d": 2.896, "text": "The page shows only the sources that the answer cites."}, {"t": 4.146, "d": 3.481, "text": "A card number is hidden before the search, the model and the log see it."}, {"t": 8.377, "d": 2.641, "text": "A vote that gets lost must not break the chat."}], "rule": ["next", "Rule", "Show what the bot did, also when it did not go well."]}]} };
  window.LESSON_STAGE = keep;
})();
