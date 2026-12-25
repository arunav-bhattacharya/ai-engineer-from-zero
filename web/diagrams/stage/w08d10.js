/* w08d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d10 · Forget for real: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w08d10.tour.json).
   The engine and the places are those of scenes/w12d5.js: The customer -(-V)-> hub; `in` -(-U)- hub -(-U)- `near` -(-U)- `far`, and `near` -(-V)- `low`.
   The old chat stands at `near`, the summary and the notes that come from it at `far` and `low`, the saved answers at `in`. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 370], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-112, 85], in: [112, 85], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-100, 4, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var out = function (kind, x, y, o) { return kind === 'vdb' ? { x: x, y: y, a: 32, t: 30 } : kind === 'table' ? G.table(x, y, o.rows, o.cols) : G[kind](x, y, o.k); };
  var draw = function (kind, o) { return kind === 'vdb' ? D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }) : D[kind.charAt(0).toUpperCase() + kind.slice(1)](o); };
  var TOP = { app: 44, person: 54, stopwatch: 40, vdb: 40, receipt: 28, table: 38 };   // how far a note stands over the centre of its object, 34 for the others
  var ZOE = ['Customer', 'person', { role: 'customer', cut: 'bob', hair: '#2E2B33', shirt: '#5F7F9C', skin: 'light' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var HELP = { role: 'engineer', cut: 'pony', hair: '#5B3A2A', shirt: '#5E9698', skin: 'light' };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'both'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var CHAT = ['Old chat', 'ledger', { rows: 6 }], SUM = ['Summary', 'receipt', { lines: 4 }], NOTES = ['Notes', 'vdb'], ANS = ['Saved answers', 'trays', { bins: [{ n: 1 }, { n: 2 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }] }];
  var STEP = [
    { t: 'Forgotten, but still there', obj: { who: ZOE, hub: ['Assistant', 'app'], near: CHAT, far: SUM, low: NOTES, in: ['Chat model', 'model'] },
      links: [MW, PI, PN, NF, NL], label: 'The customer asks her assistant to forget her old address. The app deletes one note. The summary of the old chat still has the address, so the model writes it again.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Please forget my old address.', go: [['mw', 'req']] },
        { hi: 'low', hot: 'pn nl', note: { low: ['1 note deleted', 'mint'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['12 Mill Lane', 'danger'] }, go: [['nf', 'poison', 0, 1]] },
        { hi: 'in', hot: 'pn pi mw', bot: ['Please bring my bike to 12 Mill Lane.', 'bad'], note: { in: ['10 of 10', 'danger'] }, go: [['pn', 'poison', 0, 1], ['pi', 'poison', 1000], ['mw', 'back', 2000, 1]] }] },
    { t: 'Find every copy', obj: { who: ZOE, hub: ['Assistant', 'app'], near: CHAT, far: SUM, low: NOTES, in: ANS }, at: { in: [[-60, 44], [0, -33]] },
      links: [MW, PI, PN, NF, NL], label: 'The customer types her address one time. The old chat keeps it, the app makes a note and a summary from the chat, and it saves an answer. One sentence has four copies.',
      beats: [
        { hi: 'who near', hot: 'mw pn', ask: 'My address is 12 Mill Lane.', note: { near: ['copy 1', 'sand'] }, go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'low far', hot: 'nl nf', note: { low: ['copy 2', 'sand'], far: ['copy 3', 'violet'] }, go: [['nl', 'msg'], ['nf', 'msg', 500]] },
        { hi: 'in', hot: 'pi', note: { in: ['copy 4', 'violet'] }, go: [['pi', 'msg']] }] },
    { t: 'Clean, then make it new', obj: { who: ZOE, hub: ['Assistant', 'app'], near: CHAT, far: SUM, low: NOTES, in: ANS }, at: { in: [[-60, 44], [0, -33]] },
      links: [MW, PI, PN, NF, NL], label: 'The app deletes the note, puts a marker in the old chat and deletes the saved answer. Then it makes a new summary from the clean chat. Now the assistant must ask The customer for her address.',
      beats: [
        { hi: 'low near', hot: 'pn nl', note: { low: ['deleted', 'mint'], near: ['[forgotten]', 'mint'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] },
        { hi: 'in', hot: 'pi', note: { in: ['deleted', 'mint'] }, go: [['pi', 'req']] },
        { hi: 'far', hot: 'nf', note: { far: ['made new', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'who', hot: 'mw', bot: ['What is your address?', 'good'], go: [['mw', 'back', 0, 1]] }] },
    { t: 'Stop the return', obj: { who: ZOE, hub: ['The app', 'app'], near: ['The mark', 'gate', { state: 'closed' }], far: ['Support worker', 'person', HELP], low: ['Old ticket', 'receipt', { lines: 3 }], in: NOTES }, at: { low: [[0, 81], [0, 81]] },
      links: [MW, ['pi', 'hub', 'in', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'none', 'U']], label: 'A support worker finds an old ticket with the address. The mark of the deleted fact stops it. A shorter form of the address passes. When The customer types the address again, the app saves it.',
      beats: [
        { hi: 'far low', hot: 'nl', note: { far: ['the same words', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'near', hot: 'nf', note: { near: ['same code: refused', 'mint'] }, go: [['nf', 'poison']] },
        { hi: 'near in', hot: 'nf pn pi', set: { near: { state: 'open' } }, note: { far: ['a shorter form', 'danger'], near: ['other code: passes', 'danger'] }, go: [['nf', 'poison'], ['pn', 'poison', 1000], ['pi', 'poison', 2000]] },
        { hi: 'who in', hot: 'mw pi', ask: 'My address is 12 Mill Lane.', note: { near: ['mark removed', 'sand'], in: ['saved again', 'mint'] }, go: [['mw', 'req'], ['pi', 'req', 1000]] }] },
    { t: 'Prove that it is gone', obj: { who: ZOE, hub: ['The test', 'form', { rows: [r('save'), r('forget'), r('search')] }], near: CHAT, far: SUM, low: NOTES, in: ANS }, at: { in: [[-66, 44], [0, -33]], hub: [[0, -48], null] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'none', 'V'], ['nl', 'near', 'low', 'none', 'V']], label: 'A test saves one fact, forgets it, and searches the chat, the summary, the notes and the saved answers. The first version fails three of twelve cases, and the complete version passes all twelve.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Is my address really gone?', go: [['mw', 'req']] },
        { hi: 'near far low in', hot: 'pn nf nl pi', set: { hub: { rows: [r('save', 'ok'), r('forget', 'ok'), r('search')] } }, note: { near: ['look here', 'sand'], far: ['here', 'sand'], low: ['here', 'sand'], in: ['and here', 'sand'] }, go: [['pn', 'req'], ['nf', 'req', 1000], ['nl', 'req', 1000], ['pi', 'req', 0]] },
        { hi: 'near far in', hot: 'pn nf pi', set: { hub: { rows: [r('save', 'ok'), r('forget', 'ok'), r('search', 'bad')] } }, note: { hub: ['3 of 12 failed', 'danger'], near: ['still there', 'danger'], far: ['still there', 'danger'], low: ['gone', 'mint'], in: ['still there', 'danger'] }, go: [['pn', 'poison', 0, 1], ['pi', 'poison', 0, 1]] },
        { hi: 'hub', hot: 'pn pi mw', set: { hub: { rows: [r('save', 'ok'), r('forget', 'ok'), r('search', 'ok')] } }, note: { hub: ['12 of 12 passed', 'mint'], near: ['gone', 'mint'], far: ['gone', 'mint'], in: ['gone', 'mint'] }, go: [['mw', 'back', 0, 1]] }] },
    { t: 'Rules for what stays', obj: { who: ZOE, hub: ['The app', 'app'], near: ['Rules', 'form', { rows: [r('user', 'ok'), r('support'), r('text', 'bad')] }], far: ['Support worker', 'person', HELP], low: ['Document', 'receipt', { lines: 4 }], in: NOTES },
      links: [MW, ['pi', 'hub', 'in', 'both'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The customer gives a new address, and it replaces the old one. A support worker cannot change it, and a document can change nothing. Another customer asks, and gets no note of the first one.',
      beats: [
        { hi: 'who in', hot: 'mw pi', ask: 'I live at 8 Hill Street now.', note: { in: ['8 Hill Street', 'mint'] }, go: [['mw', 'req'], ['pi', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['cannot change it', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', note: { low: ['only data', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'who', hot: 'mw pi', set: { who: { name: 'Customer 2', role: 'customer', cut: 'short', hair: '#B5834F', shirt: '#7088A8', skin: 'light', wears: 'tee' } }, ask: 'Which address do you have?', bot: ['I have no note about that.', 'good'], go: [['mw', 'req'], ['pi', 'req', 1000], ['mw', 'back', 2000, 1]] }] },
    { t: 'When you need a real delete', obj: { who: ZOE, hub: ['The app', 'app'], near: ['Settings', 'form', { rows: [r('language', 'ok'), r('theme')] }], far: SUM, low: ['Invoice', 'receipt', { lines: 4 }], in: ANS }, at: { in: [[-60, 44], [0, -33]] },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], ['nf', 'far', 'near', 'none', 'U'], ['nl', 'low', 'near', 'none', 'U']], label: 'A setting is in one table. An address also feeds a summary and saved answers. An invoice stays outside the memory.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['one delete', 'mint'] }, go: [['pn', 'req', 0, 1]] },
        { hi: 'far in', hot: 'pi nf', note: { far: ['clean, make new', 'violet'], in: ['delete', 'violet'] }, go: [['pi', 'req']] },
        { hi: 'low', hot: 'nl', note: { low: ['stays by law', 'sand'] }, go: [] }] }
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
    IDS.forEach(function (k) { O[k] = out(A.obj[k][1], F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return draw(kind, o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - (TOP[kind] || 34);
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
  window.LESSON_STAGE = { id: 'w08d10', title: 'Forget for real', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['the old address', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.834, "beats": [{"t": 0.5, "d": 3.499, "text": "A customer asks the assistant to forget the old address."}, {"t": 4.749, "d": 3.461, "text": "The app deletes one note, and it says that it forgot."}, {"t": 8.96, "d": 3.015, "text": "But a summary of the old chat still has the address."}, {"t": 12.725, "d": 3.809, "text": "So the model reads it, and the next message has the old address."}], "rule": ["warn", "The trap", "A copy of a fact is the fact. Delete one row, and three copies stay."]}, {"dur": 14.567, "beats": [{"t": 0.5, "d": 3.897, "text": "The customer typed the address one time, and the old chat keeps it."}, {"t": 5.147, "d": 2.937, "text": "From the chat, the app made a note and a summary."}, {"t": 8.834, "d": 4.434, "text": "It also saved an answer, so one sentence has four copies."}], "rule": ["tip", "Rule", "List every place that a value can reach, and then write the delete."]}, {"dur": 16.998, "beats": [{"t": 0.5, "d": 4.394, "text": "First, the app deletes the note, and it puts a marker into the old chat."}, {"t": 5.644, "d": 3.265, "text": "It also deletes each saved answer that used the address."}, {"t": 9.659, "d": 2.568, "text": "Then it makes a new summary from the clean chat."}, {"t": 12.977, "d": 2.721, "text": "Now the assistant must ask the customer for the address."}], "rule": ["insight", "Key idea", "Make the summary again from a clean source. Never patch it."]}, {"dur": 19.094, "beats": [{"t": 0.5, "d": 3.29, "text": "Later, a support worker finds an old ticket with the address."}, {"t": 4.54, "d": 4.682, "text": "The app keeps a mark with a code of the deleted fact, so it refuses the same words."}, {"t": 9.973, "d": 3.351, "text": "A shorter form has another code, so the app saves it."}, {"t": 14.073, "d": 3.721, "text": "When the customer types the address again, the app removes the mark and saves it."}], "rule": ["warn", "The limit", "The mark finds only the same words. Save each fact in one fixed form."]}, {"dur": 17.601, "beats": [{"t": 0.5, "d": 3.853, "text": "The customer wants a proof, and one good answer is no proof."}, {"t": 5.103, "d": 3.539, "text": "A test forgets one fact, and then it searches every place."}, {"t": 9.392, "d": 4.152, "text": "The first version deleted only the note, and 3 of 12 cases failed."}, {"t": 14.293, "d": 2.008, "text": "The complete version passed all 12."}], "rule": ["next", "Rule", "Check what the store holds, never only the reply."]}, {"dur": 16.664, "beats": [{"t": 0.5, "d": 3.375, "text": "The customer gives a new address, and it replaces the old one."}, {"t": 4.625, "d": 2.654, "text": "A support worker cannot change the words of the customer."}, {"t": 8.028, "d": 3.401, "text": "A document can change nothing, because its text is only data."}, {"t": 12.179, "d": 3.184, "text": "Another customer asks, and gets no note of the first one."}], "rule": ["tip", "Rule", "Each fact has one value, one owner and an end date."]}, {"dur": 16.23, "beats": [{"t": 0.5, "d": 4.097, "text": "A setting stands in one table only, so one delete is enough."}, {"t": 5.347, "d": 4.992, "text": "An address also feeds the summary and the saved answers, so clean all of them."}, {"t": 11.089, "d": 3.841, "text": "An invoice must stay by law, so keep it outside the memory."}], "rule": ["tip", "Rule", "Count the places first, and then write the delete."]}]} };
  window.LESSON_STAGE = keep;
})();
