/* w14d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d4 · Concept drill: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w14d4.tour.json).
   It shows how the drill works: Zoe -(-V)-> hub (her answer) -(-U)-> `near` (the quiz) -(-U)-> `far` (all cards), and `near` -(-V)-> `low` (missed cards); `in` is the clock or the interviewer.
   Each step is data: objects, links and beats. The engine is the one of scenes/w12d5.js. */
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
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { app: G.app, docs: G.docs, form: G.form, gate: G.gate, model: G.model, person: G.person, server: function (x, y, o) { return G.server(x, y, o.a, o.units); }, shelf: G.shelf, stopwatch: G.stopwatch, trays: G.trays, vault: G.vault, vdb: drum };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, gate: D.Gate, model: D.Model, person: D.Person, server: D.Server, shelf: D.Shelf, stopwatch: D.Stopwatch, trays: D.Trays, vault: D.Vault, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, docs: 34, form: 34, gate: 34, model: 50, person: 54, server: 50, shelf: 40, stopwatch: 40, trays: 40, vault: 40, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d5
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'far', 'near', 'end', 'U'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var four = function (n) { return ['what', 'why', 'number', 'limit'].map(function (t, i) { return r(t, i < n ? 'ok' : ''); }); };
  var ANSWER = ['Her answer', 'form', { rows: [{}, {}, {}] }], QUIZ = ['The quiz', 'app'], CARDS = ['All cards', 'docs'];
  var STEP = [
    { t: 'Answer first, then check', obj: { who: ZOE, hub: ANSWER, near: QUIZ, far: CARDS, low: ['Missed cards', 'trays', { bins: [{ n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }] }], in: ['The clock', 'stopwatch', { value: .1 }] },
      links: [MW, PI, PN, NF, NL], label: 'The quiz takes a card from all the cards of the course. Zoe answers from memory. Then she checks her answer. A missed card goes into a tray and comes back first next time.',
      beats: [
        { hi: 'far near', hot: 'nf pn', note: { near: ['one card', 'sand'] }, go: [['nf', 'req'], ['pn', 'req', 1000, 1]] },
        { hi: 'who hub', hot: 'mw', set: { in: { value: .4 } }, note: { hub: ['from memory', 'mint'] }, go: [['mw', 'msg']] },
        { hi: 'low', hot: 'pn nl', set: { low: { bins: [{ n: 2, hit: true }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 0 }, { n: 0 }] } }, note: { low: ['comes first', 'violet'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] }] },
    { t: 'One minute, four moves', obj: { who: ZOE, hub: ['Her answer', 'form', { rows: four(0) }], near: QUIZ, far: CARDS, low: ['Missed cards', 'trays', { bins: [{ n: 2 }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 0 }, { n: 0 }] }], in: ['The clock', 'stopwatch', { value: .02 }] },
      links: [MW, PI, PN, NF, NL], label: 'The card asks: what is a semantic cache? Zoe answers in one minute with four moves: what it is, why it matters, one number or example, and the trade-off.',
      beats: [
        { hi: 'near in', hot: 'pn', note: { near: ['semantic cache?', 'sand'] }, go: [['pn', 'req', 0, 1]] },
        { hi: 'who hub', hot: 'mw', set: { hub: { rows: four(2) }, in: { value: .45 } }, note: { hub: ['what, and why', 'mint'] }, go: [['mw', 'msg']] },
        { hi: 'hub in', hot: 'mw pi', set: { hub: { rows: four(4) }, in: { value: .95 } }, note: { hub: ['all four moves', 'mint'], in: ['1 minute', 'violet'] }, go: [['mw', 'msg']] }] },
    { t: 'The same answer in a pull request', obj: { who: ZOE, hub: ['Her comment', 'form', { rows: four(0) }], near: ['Pull request', 'app'], far: ['The change', 'docs'], in: ['Teammate', 'person', { role: 'engineer', cut: 'crop', hair: '#D0B17A', shirt: '#6F87B0', skin: 'light' }] },
      links: [MW, PI, PN, NF], label: 'A teammate asks in a pull request why there is no semantic cache. Zoe writes a comment with the four moves. The teammate approves the change.',
      beats: [
        { hi: 'in near', hot: 'pi pn', note: { near: ['why no cache?', 'sand'] }, go: [['pi', 'req'], ['pn', 'req', 1000]] },
        { hi: 'who hub', hot: 'mw', set: { hub: { rows: four(4) } }, note: { hub: ['1 of 4 was wrong', 'mint'] }, go: [['mw', 'msg']] },
        { hi: 'in near', hot: 'pi pn', note: { near: ['approved', 'mint'] }, go: [['pn', 'msg'], ['pi', 'back', 1000, 1]] }] },
    { t: 'Two answers from the inside', obj: { who: ZOE, hub: ANSWER, near: ['The model', 'model'], far: ['Transformer', 'server', { units: 2, a: 28, mat: 'blue' }], low: ['KV cache', 'vdb'], in: BOSS },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'both', 'V'], NL], label: 'Two questions look inside the model. One block of a transformer has attention and then the MLP. The KV cache keeps a key and a value for each earlier token, and this takes 128 KiB for each token of Llama 3 8B.',
      beats: [
        { hi: 'in near', hot: 'pi pn', note: { near: ['look inside', 'sand'] }, go: [['pi', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['attention, MLP', 'violet'] }, go: [['nf', 'msg', 0, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['key and value', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'low hub', hot: 'nl pn', set: { hub: { rows: [r('blocks', 'ok'), r('cache', 'ok')] } }, note: { low: ['128 KiB a token', 'mint'] }, go: [['nl', 'msg', 0, 1], ['pn', 'msg', 1000, 1]] }] },
    { t: 'Facts that went stale', obj: { who: ZOE, hub: ANSWER, near: ['Claude API', 'gate', { state: 'closed' }], far: ['Old guide', 'docs'], low: ['Current docs', 'docs'], in: BOSS },
      links: [MW, PI, PN, NF, ['nl', 'low', 'near', 'end', 'U']], label: 'An old guide says: set the temperature to zero. The Claude API rejects this setting with a 400 error. So the answer of Zoe names a fixed output shape, checks in code and evals. She looks at the date of each guide.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['temperature 0', 'sand'] }, go: [['nf', 'req']] },
        { hi: 'near', hot: 'nf', note: { near: ['400 error', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'hub who', hot: 'mw', set: { hub: { rows: [r('shape', 'ok'), r('checks', 'ok'), r('evals', 'ok')] } }, note: { hub: ['still true', 'mint'] }, go: [['mw', 'msg'], ['pi', 'msg', 1000, 1]] },
        { hi: 'far low', hot: 'nl', note: { far: ['check the date', 'danger'], low: ['read these', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'Why answers fail', obj: { who: ZOE, hub: ANSWER, near: QUIZ, far: CARDS, low: ['Missed cards', 'trays', { bins: [{ n: 3, hit: true }, { n: 1 }, { n: 2 }, { n: 0 }, { n: 1 }, { n: 0 }] }], in: BOSS },
      links: [MW, PI, PN, NF, NL], label: 'The quiz shows the cards that Zoe misses most. One answer is only a definition with no effect and no number. Zoe adds one effect and one number and says it again.',
      beats: [
        { hi: 'low near', hot: 'nl pn', note: { low: ['worst first', 'violet'] }, go: [['nl', 'req', 0, 1], ['pn', 'req', 1000, 1]] },
        { hi: 'hub', hot: 'pi', set: { hub: { rows: [r('what', 'ok'), r('effect', 'bad'), r('number', '')] } }, note: { hub: ['only a definition', 'danger'] }, go: [['pi', 'poison', 0, 1]] },
        { hi: 'hub in', hot: 'pi', set: { hub: { rows: [r('what', 'ok'), r('effect', 'bad'), r('number', 'bad')] } }, note: { hub: ['no number', 'danger'] }, go: [['pi', 'poison', 0, 1]] },
        { hi: 'who hub', hot: 'mw pi', set: { hub: { rows: [r('what', 'ok'), r('effect', 'ok'), r('number', 'ok')] } }, note: { hub: ['effect and number', 'mint'] }, go: [['mw', 'msg'], ['pi', 'back', 1000, 1]] }] },
    { t: 'Answer from your own work', obj: { who: ZOE, hub: ANSWER, near: ['Her own work', 'app'], far: ['Patterns', 'shelf'], low: ['Secrets', 'vault'], in: BOSS },
      links: [MW, PI, PN, ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'none', 'V', '', 'cut']], label: 'Many questions are about backend work. Zoe answers with a pattern from her own work: a key on each retry, so a payment happens once. Names and volumes of an employer stay secret.',
      beats: [
        { hi: 'in near', hot: 'pi pn', note: { near: ['backend questions', 'sand'] }, go: [['pi', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far hub', hot: 'nf pn', set: { hub: { rows: [r('key', 'ok'), r('retry', 'ok')] } }, note: { far: ['a key on each retry', 'mint'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000, 1]] },
        { hi: 'low', hot: '', note: { low: ['stay out', 'danger'] } }] }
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
      if (!side) x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w14d4', title: 'Concept drill', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.651, "beats": [{"t": 0.5, "d": 3.182, "text": "The quiz takes one card from all the cards of the course."}, {"t": 4.432, "d": 2.951, "text": "Zoe answers out loud, before she looks at the back."}, {"t": 8.133, "d": 3.218, "text": "Then she checks, and a missed card comes back first next time."}], "rule": ["insight", "Key idea", "Answer from memory first, then check."]}, {"dur": 15.543, "beats": [{"t": 0.5, "d": 4.019, "text": "The next card asks about a semantic cache, and the clock starts."}, {"t": 5.269, "d": 4.41, "text": "First, Zoe defines it in one sentence, and she says why it matters."}, {"t": 10.429, "d": 3.814, "text": "Then she gives one number or example, and she names the trade-off."}], "rule": ["tip", "Tip", "Stop after the fourth move."]}, {"dur": 15.159, "beats": [{"t": 0.5, "d": 4.539, "text": "A teammate asks Zoe in a review: why is there no semantic cache?"}, {"t": 5.789, "d": 4.135, "text": "She writes four short lines, and one of them says: 1 of 4 was wrong."}, {"t": 10.673, "d": 3.186, "text": "The teammate understands the choice, and approves the change."}], "rule": ["tip", "Rule", "End with a decision and its reason."]}, {"dur": 23.209, "beats": [{"t": 0.5, "d": 3.834, "text": "Some questions look inside the model, so Zoe rehearses two answers."}, {"t": 5.084, "d": 5.488, "text": "In a transformer, one block has two parts: attention, and then the MLP."}, {"t": 11.322, "d": 4.64, "text": "The KV cache keeps a key and a value for each earlier token."}, {"t": 16.712, "d": 5.197, "text": "For Llama 3 8B, this takes 128 KiB for each token."}], "rule": ["tip", "Tip", "Give the intuition first. Then say what it costs in memory."]}, {"dur": 18.639, "beats": [{"t": 0.5, "d": 3.518, "text": "An old guide tells Zoe: set the temperature to zero."}, {"t": 4.768, "d": 3.872, "text": "But the current version of the Claude API rejects this setting."}, {"t": 9.39, "d": 4.56, "text": "So her answer names a fixed output shape, checks in code, and evals."}, {"t": 14.7, "d": 2.639, "text": "And from now on, she looks at the date of each guide."}], "rule": ["warn", "The trap", "Interviewers notice an answer from an old guide."]}, {"dur": 19.575, "beats": [{"t": 0.5, "d": 3.634, "text": "After the drill, the quiz shows the cards that Zoe misses most."}, {"t": 4.884, "d": 4.948, "text": "One answer is only a definition, and it says nothing about cost or risk."}, {"t": 10.582, "d": 3.525, "text": "It also has no number, so it sounds like a glossary."}, {"t": 14.857, "d": 3.418, "text": "Zoe adds one effect and one number, and she says it again."}], "rule": ["insight", "Key idea", "One effect and one number show that you build."]}, {"dur": 14.887, "beats": [{"t": 0.5, "d": 4.125, "text": "Many questions are about backend work, with a model in the middle."}, {"t": 5.375, "d": 3.867, "text": "Zoe talks about a key on each retry, so a payment happens once."}, {"t": 9.992, "d": 3.595, "text": "But names and real volumes of an employer stay out of the room."}], "rule": ["next", "Rule", "Talk in patterns, never in the details of your employer."]}]} };
  window.LESSON_STAGE = keep;
})();
