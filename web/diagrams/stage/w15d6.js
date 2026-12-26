/* w15d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d6 · Ship it with its limits: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w15d6.tour.json). The places and the engine are those of scenes/w15d1.js, the same in all six lessons of the second capstone.
   `add` is the score, the letters, the last gate, the note for a person, and the limits. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LH = G.LH;   // LH: an arrow aims this far below the centre of an object
  // ask: the bubble of the customer, mia: the bubble of Mia. [x of the end with the tail, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-253, -174, 492, 360], mid: -7, half: 236, hub: [24, 6], who: [150, -57], llm: [150, 69], add: [-80, -46], cust: [-172, -92], policy: [-168, 48], data: [-64, 100],
      ask: [-152, -143, 200, 'bl'], mia: [166, -132, 170, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], mid: 0, half: 172, hub: [0, 0], who: [-126, -63], llm: [126, 63], add: [132, -66], cust: [0, -132], policy: [-134, 67], data: [6, 99],
      ask: [-16, -172, 116, 'br'], mia: [-142, -154, 116, 'bl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, gate: G.gate };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, gate: D.Gate };
  var UP = { form: 26, app: 40, docs: 30, gate: 38, receipt: 24 };   // how far a note stands over the centre of its object, for the notes over an object
  var OVER = { add: true, hub: true };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = {
    who: ['Mia', 'person', { role: 'engineer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }],
    cust: ['Customer', 'person', { role: 'customer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' }],
    hub: ['Helper', 'app'], llm: ['Chat model', 'model'], policy: ['Policy texts', 'docs'], data: ['Bank data', 'ledger', { rows: 8 }]
  };
  var MH = ['mh', 'who', 'hub', 'both'], HL = ['hl', 'hub', 'llm', 'both'], HC = ['hc', 'hub', 'cust', 'both', 'U', 'V'], HA = ['ha', 'hub', 'add', 'end'], AC = ['ac', 'add', 'cust', 'end'];
  var NEAR = [MH, HL, HC], CHAIN = [MH, HL, HA, AC];
  var STEP = [
    { t: 'The same cases again', links: CHAIN, add: ['The score', 'form', { rows: [r('solved'), r('wrong'), r('stop')] }],
      label: 'Mia runs 20 cases two times with the old helper and with the new one. Before, 8 of 40 runs were solved and 20 wrong answers went out. After, 36 are solved, and no wrong answer goes out by the rules.',
      beats: [
        { hi: 'who hub', hot: 'mh', note: { hub: ['20 cases, 2 runs each', 'violet'] }, go: [['mh', 'req']] },
        { hi: 'add cust', hot: 'ha ac', set: { add: { rows: [r('solved'), r('wrong', 'bad'), r('stop')] } }, note: { hub: null, add: ['before: 8 of 40', 'danger'], cust: ['20 wrong out', 'danger'] }, go: [['ha', 'poison'], ['ac', 'poison', 1000], ['ac', 'poison', 1400]] },
        { hi: 'add cust', hot: 'ha ac', set: { add: { rows: [r('solved', 'ok'), r('wrong'), r('stop')] } }, note: { add: ['after: 36 of 40', 'mint'], cust: ['0 by the rules', 'mint'] }, go: [['ha', 'back'], ['ac', 'back', 1000]] }] },
    { t: 'Read the letters', links: CHAIN, add: ['Letters', 'docs'],
      label: 'Mia reads the letters of the solved runs. Three of them pass every rule and are still wrong. The honest number is 33 of 40.',
      beats: [
        { hi: 'who add', hot: 'mh ha', mia: 'Now I read the letters.', note: { add: ['pass the rules', 'sand'] }, go: [['ha', 'msg', 0, 1], ['mh', 'msg', 1000, 1]] },
        { hi: 'add', hot: 'ha', mia: null, note: { add: ['3 are wrong', 'danger'] }, go: [['ha', 'poison', 0, 1]] },
        { hi: 'who', hot: 'mh', note: { who: ['33 of 40', 'mint'] }, go: [['mh', 'back', 0, 1]] }] },
    { t: 'The last gate', links: CHAIN, add: ['Gate', 'gate', { state: 'closed' }],
      label: 'A gate stands between the helper and the customer. It lets a report out when nothing changed after the check. When the due date of the bill changes, the pass is stale. A good report goes out as a proposal, and the customer decides.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['the last check', 'violet'] }, enter: 'add', go: [['ha', 'mine']] },
        { hi: 'add', hot: 'ha ac', set: { add: { state: 'open' } }, note: { add: ['nothing changed', 'mint'] }, go: [['ha', 'back'], ['ac', 'back', 1000]] },
        { hi: 'data add', hot: 'ha', set: { add: { state: 'closed' } }, note: { add: ['stale: no exit', 'danger'], data: ['new due date', 'danger'] }, go: [['ha', 'poison']] },
        { hi: 'cust', hot: 'ac', set: { add: { state: 'open' } }, note: { add: ['a proposal', 'mint'], data: null, cust: ['decides', 'mint'] }, go: [['ac', 'back']] }] },
    { t: 'Hand over to a person', links: [MH, HL, HA], add: ['Note', 'form', { rows: [r('why'), r('open'), r('draft')] }],
      label: 'The model picks the wrong plan, and the run stops. The helper writes a note with the reason and the draft. The team of Mia takes the case. The customer does not get the draft.',
      beats: [
        { hi: 'llm', hot: 'hl', note: { llm: ['the wrong plan', 'danger'] }, go: [['hl', 'poison', 0, 1]] },
        { hi: 'add', hot: 'ha', set: { add: { rows: [r('why', 'ok'), r('open', 'ok'), r('draft', 'ok')] } }, note: { add: ['reason and draft', 'violet'] }, go: [['ha', 'mine']] },
        { hi: 'who', hot: 'ha mh', note: { who: ['takes the case', 'mint'], cust: ['gets no draft', 'sand'] }, go: [['ha', 'mine', 0, 1], ['mh', 'mine', 1000, 1]] }] },
    { t: 'Say what is not measured', links: CHAIN, add: ['The limits', 'form', { rows: [r('cases'), r('author'), r('time'), r('people')] }],
      label: 'Mia writes the limits next to the number. The cases are invented, and one author wrote the cases and the rules. The sure gain is the cost: 1,660 tokens for one solved case.',
      beats: [
        { hi: 'who add', hot: 'mh ha', note: { add: ['with the number', 'violet'] }, go: [['mh', 'mine'], ['ha', 'mine', 1000]] },
        { hi: 'data policy', hot: 'hd hp', note: { data: ['invented', 'sand'], policy: ['one author', 'sand'] } },
        { hi: 'hub', hot: 'hl', note: { hub: ['1,660 tokens a case', 'mint'] }, go: [['hl', 'back', 0, 1]] }] },
    { t: 'When you need which step, and dos and don’ts', links: CHAIN, add: ['Release', 'form', { rows: [r('rules'), r('reading'), r('stops'), r('limits')] }],
      label: 'Mia ships the helper with a short note: two numbers and the limits. She starts with a small group of customers, and reads their letters. Each new kind of fault becomes a new rule.',
      beats: [
        { hi: 'who add', hot: 'mh ha', set: { add: { rows: [r('rules', 'ok'), r('reading', 'ok'), r('stops', 'ok'), r('limits', 'ok')] } }, note: { add: ['36, 33, limits', 'violet'] }, go: [['mh', 'mine'], ['ha', 'mine', 1000]] },
        { hi: 'cust', hot: 'ac', note: { cust: ['a small group', 'mint'] }, go: [['ac', 'back']] },
        { hi: 'hub', hot: 'mh', note: { hub: ['one new rule', 'violet'], cust: null }, go: [['mh', 'mine']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, say = {}, O = {}, hi = {}, hot = (B.hot || '').split(' '), obj = Object.assign({}, ALL, A.obj, A.add ? { add: A.add } : {});
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      ['ask', 'mia'].forEach(function (o) { if (q[o] !== undefined) say[o] = q[o] && { t: q[o], k: k }; });
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['cust', 'add', 'who', 'policy', 'hub', 'llm', 'data'].filter(function (k) { return obj[k]; });
    // phone, step 3: the gate stands nearer to the middle, so that its arm ends inside the frame
    var GP = { add: [125, -62.5], cust: [0, -125] };
    IDS.forEach(function (k) { var p = phone && obj.add[1] === 'gate' && GP[k] || F[k]; O[k] = OUT[obj[k][1]](p[0], p[1]); });
    // the two links to the left have one trunk, from the helper to a fork J: it is drawn one time, and each link keeps its full path for the dots
    var u = (O.data.x - O.hub.x) / 2 + O.data.y - O.hub.y, J = { x: O.data.x - u, y: O.data.y - u / 2, a: 0, t: 0 }, cold = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var fork = D.Connect(J, O.hub, { heads: 'end', g1: 0, variant: cold('hp') === 'solid' ? 'solid' : cold('hd') }).svg + [['hp', 'policy'], ['hd', 'data']].map(function (l) {
      return D.Connect(J, O[l[1]], { heads: 'end', g1: 0, variant: cold(l[0]) }).svg + '<path id="' + l[0] + '" d="M' + O.hub.x + ',' + (O.hub.y + LH) + ' L' + J.x + ',' + (J.y + LH) + ' L' + O[l[1]].x + ',' + (O[l[1]].y + LH) + '" fill="none" stroke="none"/>';
    }).join('');
    var links = fork + A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3], variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[5] || l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: B.enter === k }, obj[k][2], opt[k]);
      if (obj[k][1] === 'model' && hi[k]) o.glow = true;
      if (obj[k][1] === 'person') o.face = o.x < O.hub.x + 1 ? 'right' : 'left';
      return DRAW[obj[k][1]](o);
    }).join('');
    var wide = function (text, fs) { return D.measure(text) * fs * .9 / 10.5; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, or over the object (OVER). It ends before the edge of the frame
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = (wide(q.t, 11.5) + 16) / 2, x = Math.max(F.mid - F.half + w, Math.min(F.mid + F.half - w, O[k].x)), y = OVER[k] ? O[k].y - (phone && k === 'hub' ? 32 : UP[obj[k][1]]) : G.under(O[k]) + 23;
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    ['ask', 'mia'].forEach(function (k) {
      var q = say[k], f = F[k]; if (!q) return;
      var w = Math.min(f[2], wide(q.t, 11)) + 26;
      over += S({ x: f[0] + (f[3][1] === 'l' ? w / 2 : -w / 2), y: f[1], text: q.t, tone: 'ask', tail: f[3], max: f[2], hold: phone, enter: q.k === b });
    });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w15d6', title: 'Ship it with its limits', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['check', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.144, "beats": [{"t": 0.5, "d": 4.083, "text": "Mia runs 20 cases again, with the old helper and with the new one."}, {"t": 5.333, "d": 5.195, "text": "The old helper solved 8 of 40 runs, and 20 wrong answers went out."}, {"t": 11.278, "d": 4.566, "text": "The new one solves 36, and by the rules no wrong answer goes out."}], "rule": ["tip", "Rule", "Use the same cases before and after, and keep some cases back."]}, {"dur": 12.949, "beats": [{"t": 0.5, "d": 3.168, "text": "The number looks good, but Mia reads the letters too."}, {"t": 4.418, "d": 3.108, "text": "Three letters pass every rule, and still they are wrong."}, {"t": 8.277, "d": 3.372, "text": "So the honest number is 33 of 40."}], "rule": ["warn", "The trap", "A rule compares fields. It does not understand a sentence."]}, {"dur": 16.649, "beats": [{"t": 0.5, "d": 2.522, "text": "A gate now stands in front of the customer."}, {"t": 3.772, "d": 3.359, "text": "It lets a report out only when nothing changed after the check."}, {"t": 7.881, "d": 3.309, "text": "The due date of the bill moves, so the old pass is stale."}, {"t": 11.94, "d": 3.409, "text": "A good report goes out as a proposal, and the customer decides."}], "rule": ["insight", "Key idea", "A pass belongs to one exact report and one exact state of the data."]}, {"dur": 14.714, "beats": [{"t": 0.5, "d": 4.467, "text": "Four runs still stop, because the model picks the wrong plan."}, {"t": 5.717, "d": 3.345, "text": "The helper writes a note with the reason and the draft."}, {"t": 9.811, "d": 3.603, "text": "Mia's team takes the case, and nobody sends the draft."}], "rule": ["insight", "Key idea", "A stopped run needs a reason, a draft and a person."]}, {"dur": 13.66, "beats": [{"t": 0.5, "d": 2.356, "text": "Mia writes the limits next to the number."}, {"t": 3.606, "d": 3.493, "text": "The cases are invented, and one author wrote the cases and the rules."}, {"t": 7.848, "d": 4.511, "text": "The sure gain is the cost, because code now does the exact work."}], "rule": ["next", "Rule", "A number with its limits is worth more than a higher number."]}, {"dur": 12.355, "beats": [{"t": 0.5, "d": 3.63, "text": "Mia ships the helper with a short note: two numbers and the limits."}, {"t": 4.88, "d": 3.267, "text": "She starts with a small group of customers, and she reads their letters."}, {"t": 8.897, "d": 2.158, "text": "Each new kind of fault becomes a new rule."}], "rule": ["tip", "Tip", "A rule stops the faults that you know. You read to find the other ones."]}]} };
  window.LESSON_STAGE = keep;
})();
