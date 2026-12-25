/* w14d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d2 · System design: RAG chatbot at scale: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w14d2.tour.json).
   The design of Zoe: hub (chat service) -(-U)-> `near` (search) -(-U)-> `far` (documents); hub -(-V)-> `low` (model); hub -(U)-> `in` (Zoe). The interviewer asks.
   Each step is data: objects, links and beats. The engine is the one of scenes/w12d5.js. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-92, 63],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, -32], who: [-126, 98], in: [126, 31], near: [-119, -91.5], far: [0, -151], low: [119, -91.5],
      ask: [-104, 20, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { app: G.app, docs: G.docs, form: G.form, model: G.model, person: G.person, stopwatch: G.stopwatch, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, vdb: drum };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, model: D.Model, person: D.Person, stopwatch: D.Stopwatch, table: D.Table, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, docs: 34, form: 34, model: 50, person: 54, stopwatch: 40, table: 40, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d5
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near'], NF = ['nf', 'far', 'near', 'end'], NL = ['nl', 'hub', 'low'];
  var plan = function (a, b, c) { return [r('ask', a), r('draw', b), r('fail', c)]; };
  var DESIGN = { who: BOSS, hub: ['Chat service', 'app'], near: ['Search', 'vdb'], far: ['Documents', 'docs'], low: ['Model', 'model'], in: ZOE };
  var STEP = [
    { t: 'Fifty minutes on a clock', obj: { who: BOSS, hub: ['Her plan', 'form', { rows: [{}, {}, {}] }], near: ['The clock', 'stopwatch', { value: .1 }], far: ['Boxes first', 'app'], low: ['Failures', 'table', { rows: 3, cols: 2, status: ['ok', 'bad', 'ok'] }], in: ZOE },
      links: [PI, PN, ['nf', 'far', 'near', 'end'], ['nl', 'hub', 'low', 'end']], label: 'The interviewer asks for a support chatbot. A person who draws boxes first uses all 50 minutes. Zoe writes a plan for her minutes and keeps time for failures.',
      beats: [
        { hi: 'who in', hot: 'pi', ask: 'A chatbot for 1M conversations a day.', go: [['pi', 'req']] },
        { hi: 'far near', hot: 'nf', set: { near: { value: 1 } }, note: { far: ['time is up', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'hub low', hot: 'pn nl', set: { near: { value: .3 }, hub: { rows: plan('ok', 'ok', 'ok') } }, note: { far: null, near: ['50 minutes', 'sand'], low: ['13 minutes left', 'mint'] }, go: [['pn', 'msg', 0, 1], ['nl', 'msg', 1000]] }] },
    { t: 'Questions, then the math', obj: DESIGN,
      links: [PI, PN, NF, NL], label: 'The design has a chat service, a search over documents, and a model. Zoe asks what the bot may do. She says 46 calls a second and 60,000 dollars a day. A cache and a small model bring the cost down to about 15,500 dollars.',
      beats: [
        { hi: 'in who', hot: 'pi', note: { in: ['can it move money?', 'sand'] }, go: [['pi', 'req']] },
        { hi: 'hub', hot: 'pi', note: { in: null, hub: ['46 calls a second', 'violet'] }, go: [['pi', 'req'], ['pi', 'req', 400], ['pi', 'req', 800]] },
        { hi: 'low', hot: 'nl', note: { low: ['$60,000 a day', 'danger'] }, go: [['nl', 'heavy']] },
        { hi: 'low hub', hot: 'nl', note: { low: ['$15,500 a day', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'The filter goes inside', obj: DESIGN,
      links: [PI, PN, NF, NL], label: 'A message comes to the chat service. The service checks who sent it. The search looks only at texts that this customer may see, so the model never reads the text of another customer. Offline, each changed document goes into the search.',
      beats: [
        { hi: 'hub', hot: 'pi', ask: 'Who may see what?', note: { hub: ['who sent it?', 'sand'] }, go: [['pi', 'req']] },
        { hi: 'near', hot: 'pn', note: { near: ['only own texts', 'mint'] }, go: [['pn', 'req'], ['pn', 'msg', 1000, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['nothing can leak', 'mint'] }, go: [['nl', 'msg'], ['nl', 'back', 1000, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['runs offline', 'violet'] }, go: [['nf', 'msg']] }] },
    { t: 'Go deep on one part', obj: DESIGN,
      links: [PI, PN, NF, NL], label: 'The interviewer asks for one part in depth. Zoe picks the search. Without the right text, the model gives a wrong answer. She searches by words and by meaning, and ranks the best 50 texts again to keep 5.',
      beats: [
        { hi: 'who near', hot: 'pi', ask: 'Go deep on one part.', note: { near: ['this one', 'violet'] } },
        { hi: 'low', hot: 'pn nl', note: { near: ['text missing', 'danger'], low: ['wrong answer', 'danger'] }, go: [['pn', 'poison', 0, 1], ['nl', 'poison', 1000]] },
        { hi: 'near', hot: 'pn nl', note: { near: ['50, then 5', 'mint'], low: ['right answer', 'mint'] }, go: [['pn', 'msg', 0, 1], ['nl', 'msg', 1000]] }] },
    { t: 'When parts fail', obj: Object.assign({}, DESIGN, { far: ['Support agent', 'person', { role: 'agent', headset: true, cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' }], near: ['Search', 'vdb'], low: ['Model', 'model', { mat: 'orange' }] }),
      links: [PI, PN, ['nf', 'near', 'far', 'end'], ['nl', 'hub', 'low', 'none', '', '', 'cut']], label: 'The interviewer turns the model off. The service stops its calls and tries a second provider. If that fails too, the customer gets the search results, and a customer can always reach a person.',
      beats: [
        { hi: 'who low', hot: '', ask: 'Now the model is down.', note: { low: ['no answer', 'danger'] } },
        { hi: 'hub', hot: '', note: { hub: ['tries another one', 'sand'] } },
        { hi: 'near', hot: 'pn pi', note: { near: ['results only', 'mint'] }, go: [['pn', 'msg', 0, 1], ['pi', 'back', 1000, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['always there', 'mint'] }, go: [['nf', 'req']] }] },
    { t: 'Cite a real design', obj: DESIGN,
      links: [PI, PN, NF, NL], label: 'Zoe names real systems for her choices. Dropbox chose keyword search. Uber measured first and repaired its documents. Zoe closes with a number, a risk and a trade-off.',
      beats: [
        { hi: 'in who', hot: 'pi', ask: 'Who does it like this?', go: [['pi', 'req', 0, 1]] },
        { hi: 'near', hot: 'pn', note: { near: ['Dropbox', 'violet'] }, go: [['pn', 'msg', 0, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['Uber', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'in', hot: 'pi', note: { in: ['closes in 3 lines', 'mint'] }, go: [['pi', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w14d2', title: 'System design: RAG chatbot at scale', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.267, "beats": [{"t": 0.5, "d": 4.186, "text": "The interviewer wants a support chatbot for one million conversations a day."}, {"t": 5.436, "d": 3.472, "text": "Many people draw boxes at once, and then the clock runs out."}, {"t": 9.659, "d": 3.308, "text": "So Zoe plans her minutes first, and she keeps time for failures."}], "rule": ["insight", "Key idea", "A time plan leaves room for failures and evals."]}, {"dur": 19.55, "beats": [{"t": 0.5, "d": 4.022, "text": "Zoe asks first: does the bot only answer, or can it move money?"}, {"t": 5.272, "d": 3.817, "text": "Then she does the math out loud: about 46 calls each second."}, {"t": 9.839, "d": 3.755, "text": "With no cache, the model costs $60,000 a day."}, {"t": 14.344, "d": 3.906, "text": "A cache and a small model for most calls make it about four times cheaper."}], "rule": ["tip", "Tip", "Say each number as an assumption."]}, {"dur": 18.471, "beats": [{"t": 0.5, "d": 3.529, "text": "Now one message comes in, and the service checks who sent it."}, {"t": 4.779, "d": 3.301, "text": "The search looks only at texts that this customer may see."}, {"t": 8.83, "d": 2.954, "text": "So the model never reads a text of another customer."}, {"t": 12.535, "d": 4.636, "text": "A second path runs offline, and it brings each changed document into the search."}], "rule": ["warn", "The trap", "A line in the prompt is only a request. Put the filter inside the search."]}, {"dur": 14.847, "beats": [{"t": 0.5, "d": 4.053, "text": "The interviewer asks for one deep part, and Zoe picks the search."}, {"t": 5.303, "d": 3.588, "text": "If the right text never arrives, no prompt can save the answer."}, {"t": 9.64, "d": 3.907, "text": "So she searches by words and by meaning, and she ranks the best 50 again."}], "rule": ["insight", "Key idea", "Measure the search before you touch the prompt."]}, {"dur": 15.292, "beats": [{"t": 0.5, "d": 2.113, "text": "Then the interviewer turns the model off."}, {"t": 3.363, "d": 3.411, "text": "The service stops its calls for a while, and it tries a second provider."}, {"t": 7.524, "d": 3.52, "text": "If that fails too, the customer still gets the search results."}, {"t": 11.794, "d": 2.197, "text": "And a customer can always reach a person."}], "rule": ["warn", "Rule", "Always keep a way to a person."]}, {"dur": 20.376, "beats": [{"t": 0.5, "d": 3.767, "text": "At the end, Zoe names real systems that made the same choices."}, {"t": 5.017, "d": 4.665, "text": "Dropbox chose keyword search, and most of its searches took under two seconds."}, {"t": 10.432, "d": 3.629, "text": "Uber measured first, and then it repaired its documents before the prompt."}, {"t": 14.811, "d": 4.265, "text": "She closes in three lines: a number, a risk and a trade-off."}], "rule": ["next", "Rule", "Close with a number, a risk and a trade-off."]}]} };
  window.LESSON_STAGE = keep;
})();
