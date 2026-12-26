/* w15d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d1 · Measure the helper on long cases: the stage is the map of the page. Five steps, with the names and the order of the five
   parts (content/w15d1.tour.json). The places are the same in all six lessons of the second capstone: the helper is the hub, Mia and
   the chat model at the right, the bank data and the policy texts at the left, and the customer at the exit of the answer. `add` is
   the place between the helper and the customer: the contract, the score, and in later lessons the harness, the checker and the gate.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LH = G.LH;   // LH: an arrow aims this far below the centre of an object
  // ask: the bubble of the customer, mia: the bubble of Mia. [x of the end with the tail, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-253, -174, 492, 360], mid: -7, half: 236, hub: [24, 6], who: [150, -57], llm: [150, 69], add: [-80, -46], cust: [-172, -92], policy: [-168, 48], data: [-64, 100],
      ask: [-152, -143, 200, 'bl'], mia: [166, -132, 170, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], mid: 0, half: 172, hub: [0, 0], who: [-126, -63], llm: [126, 63], add: [132, -66], cust: [0, -132], policy: [-134, 67], data: [6, 99],
      ask: [-16, -172, 116, 'br'], mia: [-142, -154, 116, 'bl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs };
  var UP = { form: 26, app: 40, docs: 30 };   // how far a note stands over the centre of its object, for the notes over an object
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
    { t: 'One long case', links: NEAR, label: 'A customer writes that payment PAY-302 came back. The helper of Mia reads the bank data and the policy texts, asks the chat model, and writes one report with a letter.',
      beats: [
        { hi: 'cust', hot: 'hc', ask: 'PAY-302 bounced. Please not before 12 January!', go: [['hc', 'req', 0, 1]] },
        { hi: 'data policy', hot: 'hp hd', note: { data: ['payment and bill', 'violet'], policy: ['two rules', 'violet'] }, go: [['hd', 'msg', 0, 1], ['hp', 'msg', 800, 1]] },
        { hi: 'hub', hot: 'hl', note: { hub: ['one report, 4 parts', 'sand'] }, go: [['hl', 'req'], ['hl', 'back', 1000, 1]] },
        { hi: 'who', hot: 'mh', ask: null, mia: 'How often is it right?', go: [['mh', 'req']] }] },
    { t: 'Write the run contract', links: CHAIN, add: ['Run contract', 'form', { rows: [r('done'), r('stop'), r('never'), r('limit')] }],
      label: 'Mia writes a run contract before the first run. It stands between the helper and the customer. It says what done means, when to stop, and what the helper must never say.',
      beats: [
        { hi: 'who add', hot: 'mh', note: { add: ['before the first run', 'violet'] }, enter: 'add' },
        { hi: 'add', hot: 'ac', note: { add: ['never say: "paid"', 'mint'] }, set: { add: { rows: [r('done', 'ok'), r('stop', 'ok'), r('never', 'ok'), r('limit')] } } },
        { hi: 'hub', hot: 'ha hl', note: { hub: ['sees no right answer', 'sand'] }, go: [['ha', 'mine', 0, 1], ['hl', 'req', 1000]] }] },
    { t: 'What counts as solved', links: CHAIN, add: ['The score', 'form', { rows: [r('solved'), r('wrong'), r('stop')] }],
      label: 'Code compares each report with the right answer. A run is solved, or a wrong answer goes out to the customer, or the run stops and a person takes the case.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['right total: 162.10', 'violet'] }, go: [['ha', 'mine']] },
        { hi: 'add', hot: 'ha', set: { add: { rows: [r('solved', 'ok'), r('wrong'), r('stop')] } }, note: { add: ['fields and letter', 'mint'] }, go: [['ha', 'back']] },
        { hi: 'cust', hot: 'ac', set: { add: { rows: [r('solved', 'ok'), r('wrong', 'bad'), r('stop')] } }, note: { cust: ['wrong out', 'danger'] }, go: [['ac', 'poison']] },
        { hi: 'who', hot: 'mh', note: { who: ['stopped: a person', 'sand'] }, go: [['mh', 'mine', 0, 1]] }] },
    { t: 'The starting number', links: CHAIN, add: ['The score', 'form', { rows: [r('solved', 'ok'), r('wrong', 'bad'), r('stop')] }],
      label: 'Mia runs 12 cases three times. Of 36 runs, 7 are solved, 15 wrong answers go out to the customer, and 14 runs stop.',
      beats: [
        { hi: 'who hub', hot: 'mh hl', note: { who: ['12 cases x 3', 'violet'] }, go: [['mh', 'req'], ['hl', 'req', 1000], ['hl', 'back', 1800, 1]] },
        { hi: 'add', hot: 'ha', note: { add: ['7 of 36 solved', 'mint'] }, go: [['ha', 'back']] },
        { hi: 'cust', hot: 'ac', note: { cust: ['15 wrong out', 'danger'] }, go: [['ac', 'poison'], ['ac', 'poison', 400], ['ac', 'poison', 800]] },
        { hi: 'who', hot: 'mh', note: { who: ['14 stopped', 'sand'] }, go: [['mh', 'mine', 0, 1]] }] },
    { t: 'How it fails', links: CHAIN, add: ['The score', 'form', { rows: [r('solved'), r('wrong'), r('stop')] }],
      label: 'The helper asks for a bill that does not exist. Then it reads the same policy texts five times. After 6 calls the run stops, and the customer gets no report.',
      beats: [
        { hi: 'data', hot: 'hd', note: { data: ['no BILL-100 here', 'danger'] }, go: [['hd', 'poison']] },
        { hi: 'policy', hot: 'hp', note: { policy: ['read 5 times', 'danger'] }, go: [['hp', 'req'], ['hp', 'msg', 700, 1], ['hp', 'req', 1400], ['hp', 'msg', 2100, 1]] },
        { hi: 'hub add', hot: 'ha', set: { add: { rows: [r('solved'), r('wrong'), r('stop', 'bad')] } }, note: { hub: ['6 calls, no report', 'danger'] }, go: [['ha', 'poison']] }] }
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
    IDS.forEach(function (k) { O[k] = OUT[obj[k][1]](F[k][0], F[k][1]); });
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
      var w = (wide(q.t, 11.5) + 16) / 2, x = Math.max(F.mid - F.half + w, Math.min(F.mid + F.half - w, O[k].x)), y = OVER[k] ? O[k].y - UP[obj[k][1]] : G.under(O[k]) + 23;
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
  window.LESSON_STAGE = { id: 'w15d1', title: 'Measure the helper on long cases', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['rules', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.19, "beats": [{"t": 0.5, "d": 6.289, "text": "A customer writes to Mia's helper: payment 302 came back, and the salary comes on 12 January."}, {"t": 7.539, "d": 4.752, "text": "The helper must read the payment, the bill, the return code and two policy texts."}, {"t": 13.04, "d": 4.338, "text": "Then it asks the chat model, and it writes one report with a letter."}, {"t": 18.128, "d": 4.762, "text": "One good report proves little, so Mia asks how often the helper is right."}], "rule": ["insight", "Key idea", "A long case needs many reads, and one wrong field makes the full report wrong."]}, {"dur": 15.082, "beats": [{"t": 0.5, "d": 4.013, "text": "Before the first run, Mia writes a contract: what does done mean?"}, {"t": 5.263, "d": 4.122, "text": "It says when to stop, and that the helper never says that money moved."}, {"t": 10.135, "d": 3.647, "text": "The helper reads these rules, but it never sees the right answer."}], "rule": ["tip", "Rule", "Write what done means before the first run, not after it."]}, {"dur": 19.665, "beats": [{"t": 0.5, "d": 5.195, "text": "The right answer comes from code: here, a total of 162.10."}, {"t": 6.445, "d": 4.027, "text": "A run counts as solved only when each field and the letter are right."}, {"t": 11.223, "d": 3.253, "text": "The worst end is a wrong answer that goes out to the customer."}, {"t": 15.226, "d": 3.14, "text": "A run that stops is safer, because a person takes the case."}], "rule": ["warn", "The number to fear", "A wrong answer that leaves looks the same as a good one."]}, {"dur": 19.188, "beats": [{"t": 0.5, "d": 4.466, "text": "Mia now runs twelve cases, three times each, with the helper of today."}, {"t": 5.716, "d": 3.05, "text": "Only 7 of the 36 runs are solved."}, {"t": 9.516, "d": 4.182, "text": "In 15 runs, a wrong answer goes out as if it were good."}, {"t": 14.448, "d": 3.441, "text": "The other 14 runs stop, and a person must take the case."}], "rule": ["insight", "Key idea", "Count three ends, not one: solved, wrong out and stopped."]}, {"dur": 15.642, "beats": [{"t": 0.5, "d": 4.503, "text": "One run starts with a bill number from an example, and no such bill is there."}, {"t": 5.753, "d": 3.515, "text": "Then it reads the same two policy texts again and again."}, {"t": 10.017, "d": 4.325, "text": "After 6 calls the run stops, and the customer gets no report."}], "rule": ["next", "Next", "The loop needs limits and a stop for repeats. A harness gives it both."]}]} };
  window.LESSON_STAGE = keep;
})();
