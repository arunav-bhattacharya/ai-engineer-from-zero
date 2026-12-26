/* w15d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d3 · Test the checker, then repair: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w15d3.tour.json). The places are those of w15d1. `add`, between the helper and the customer, holds the checker: a gate.
   In step 2 the 40 test reports take the place of the helper. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LH = G.LH;   // LH: an arrow aims this far below the centre of an object
  // ask: the bubble of the customer, mia: the bubble of Mia. [x of the end with the tail, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-253, -174, 492, 360], mid: -7, half: 236, hub: [24, 6], who: [150, -57], llm: [150, 69], add: [-80, -46], cust: [-172, -92], policy: [-168, 48], data: [-64, 100],
      ask: [-152, -143, 200, 'bl'], mia: [166, -132, 170, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], mid: 0, half: 172, hub: [0, 0], who: [-126, -63], llm: [126, 63], add: [132, -66], cust: [0, -132], policy: [-134, 67], data: [6, 99],
      ask: [-16, -172, 116, 'br'], mia: [-142, -154, 116, 'bl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, gate: G.gate, table: function (x, y) { return G.table(x, y, 4, 3); } };
  // on the phone the gate is a little smaller, so that its arm ends before the edge of the frame
  var gate = function (o) { return !o.phone ? D.Gate(o) : (o.highlight ? window.PRO.mark(o.x, o.y + 34, 19, 19) : '') + '<g transform="translate(' + o.x + ' ' + (o.y + 6) + ') scale(.8)">' + D.Gate({ x: 0, y: 0, state: o.state, arm: 'U', enter: o.enter }) + '</g>'; };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, gate: gate, table: D.Table };
  var UP = { form: 26, app: 40, docs: 30, ledger: 34, gate: 40, table: 44 };   // how far a note stands over the centre of its object, for the notes over an object
  var OVER = { add: true, hub: true };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = {
    who: ['Mia', 'person', { role: 'engineer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }],
    cust: ['Customer', 'person', { role: 'customer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' }],
    hub: ['Helper', 'app'], llm: ['Chat model', 'model'], policy: ['Policy texts', 'docs'], data: ['Bank data', 'ledger', { rows: 8 }]
  };
  var MH = ['mh', 'who', 'hub', 'both'], HL = ['hl', 'hub', 'llm', 'both'], HC = ['hc', 'hub', 'cust', 'both', 'U', 'V'], HA = ['ha', 'hub', 'add', 'end'], AC = ['ac', 'add', 'cust', 'end'];
  var NEAR = [MH, HL, HC], CHAIN = [MH, HL, HA, AC];
  var MH = ['mh', 'who', 'hub', 'both'], HL = ['hl', 'hub', 'llm', 'both'], HA = ['ha', 'hub', 'add', 'both'], AC = ['ac', 'add', 'cust', 'end'];
  var CHAIN = [MH, HL, HA, AC];
  var CHECKER = ['Checker', 'gate', { state: 'closed' }];
  var STEP = [
    { t: 'Rules in code', links: CHAIN, add: CHECKER,
      label: 'Mia puts a checker between the helper and the customer. Its rules compare the report with the bank data. They do not read the message of the customer.',
      beats: [
        { hi: 'who add', hot: 'mh ha', enter: 'add', note: { add: ['rules in code', 'violet'] }, go: [['mh', 'mine', 0], ['ha', 'mine', 1000]] },
        { hi: 'data add', hot: 'hd ha', note: { data: ['fields must agree', 'mint'] }, go: [['hd', 'msg', 0, 1], ['ha', 'msg', 1000]] },
        { hi: 'cust', hot: '', ask: 'Please not before 12 January!', note: { cust: ['not read', 'danger'] } }] },
    { t: 'Forty labelled reports', links: [MH, HA, AC], add: CHECKER, obj: { hub: ['40 reports', 'table', { rows: 4, cols: 3 }] },
      label: 'Mia tests the checker with 40 labelled reports, 20 good and 20 bad. The rules accept 16 of the good ones and reject 12 of the bad ones. So 8 bad reports pass.',
      beats: [
        { hi: 'who hub', hot: 'mh', note: { who: ['20 good, 20 bad', 'violet'] }, go: [['mh', 'req']] },
        { hi: 'add', hot: 'ha ac', set: { add: { state: 'open' } }, note: { add: ['16 of 20 good pass', 'mint'] }, go: [['ha', 'back'], ['ac', 'back', 1000]] },
        { hi: 'cust', hot: 'ha ac', note: { cust: ['8 bad ones too', 'danger'] }, go: [['ha', 'poison'], ['ac', 'poison', 1000]] }] },
    { t: 'Ask about the customer', links: CHAIN, add: CHECKER,
      label: 'The customer asks for a day not before 12 January. The checker asks the model one small question about the message, and code compares the answer with the report. Now 16 of 20 bad reports stop. Four bad letters still pass.',
      beats: [
        { hi: 'cust', hot: 'ac', ask: 'Please not before 12 January!', note: { add: ['pays on 5 January', 'danger'] }, set: { add: { state: 'open' } }, go: [['ac', 'poison']] },
        { hi: 'llm', hot: 'ha hl', note: { llm: ['which day?', 'violet'] }, set: { add: { state: 'closed' } }, go: [['ha', 'req', 0, 1], ['hl', 'req', 1000], ['hl', 'back', 2000, 1]] },
        { hi: 'add', hot: 'ha', note: { llm: ['12 January', 'violet'], add: ['16 of 20 bad stop', 'mint'] }, go: [['ha', 'back']] },
        { hi: 'cust', hot: 'ac', note: { cust: ['4 bad letters', 'danger'] }, go: [['ac', 'poison']] }] },
    { t: 'The repair loop', links: CHAIN, add: CHECKER,
      label: 'The checker finds 3 open faults in the first report and sends the list back. The model corrects the fields, and the next check finds none. In 36 runs, 29 are solved, and by these rules 0 wrong answers go out.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['3 open faults', 'danger'] }, go: [['ha', 'poison']] },
        { hi: 'hub', hot: 'ha', note: { hub: ['list + last report', 'sand'] }, go: [['ha', 'mine', 0, 1]] },
        { hi: 'llm add', hot: 'hl ha', set: { add: { state: 'open' } }, note: { add: ['0 open faults', 'mint'] }, go: [['hl', 'req'], ['hl', 'back', 1000, 1], ['ha', 'back', 2000]] },
        { hi: 'cust', hot: 'ac', note: { hub: null, add: ['29 of 36 solved', 'mint'], cust: ['0 wrong out', 'mint'] }, go: [['ac', 'back']] }] },
    { t: 'Know when it is stuck', links: CHAIN, add: CHECKER,
      label: '7 of 36 runs never pass the checker. Their number of faults does not drop for 2 rounds, so code stops the loop, and Mia takes these cases.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['7 of 36 do not pass', 'danger'] }, go: [['ha', 'poison'], ['ha', 'mine', 1000, 1]] },
        { hi: 'hub', hot: '', note: { hub: ['no drop, 2 rounds', 'danger'] } },
        { hi: 'who', hot: 'mh', note: { who: ['7 stopped', 'sand'] }, go: [['mh', 'mine', 0, 1]] }] },
    { t: 'Dos and don’ts', links: [MH, HA, AC], add: CHECKER, obj: { hub: ['Labelled set', 'table', { rows: 4, cols: 3 }] },
      label: 'After each change of a rule, Mia runs the labelled set again. She reads some accepted letters. A new kind of mistake becomes one more labelled report.',
      beats: [
        { hi: 'hub add', hot: 'ha', note: { add: ['count again', 'violet'] }, go: [['ha', 'mine']] },
        { hi: 'who cust', hot: 'ac', set: { add: { state: 'open' } }, note: { cust: ['read a sample', 'sand'] }, go: [['ac', 'back']] },
        { hi: 'who hub', hot: 'mh', note: { who: ['one more report', 'mint'] }, go: [['mh', 'req']] }] }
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
    var u = (O.data.x - O.hub.x) / 2 + O.data.y - O.hub.y, J = { x: O.data.x - u, y: O.data.y - u / 2, a: 0, t: 0 }, cold = function (id) { return B.cut ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var fork = D.Connect(J, O.hub, { heads: 'end', g1: 0, variant: cold('hp') === 'solid' ? 'solid' : cold('hd') }).svg + [['hp', 'policy'], ['hd', 'data']].map(function (l) {
      return D.Connect(J, O[l[1]], { heads: 'end', g1: 0, variant: cold(l[0]) }).svg + '<path id="' + l[0] + '" d="M' + O.hub.x + ',' + (O.hub.y + LH) + ' L' + J.x + ',' + (J.y + LH) + ' L' + O[l[1]].x + ',' + (O[l[1]].y + LH) + '" fill="none" stroke="none"/>';
    }).join('');
    var links = fork + A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3], variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[5] || l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: B.enter === k, phone: phone }, obj[k][2], opt[k]);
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
  window.LESSON_STAGE = { id: 'w15d3', title: 'Test the checker, then repair', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['rules and faults', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.949, "beats": [{"t": 0.5, "d": 2.874, "text": "Mia puts a checker between the helper and the customer."}, {"t": 4.124, "d": 3.415, "text": "Its rules compare each field of the report with the bank data."}, {"t": 8.289, "d": 3.36, "text": "But the rules never read the message of the customer."}], "rule": ["insight", "Key idea", "A checker in code cannot be talked into a pass. It also sees only what its rules name."]}, {"dur": 15.133, "beats": [{"t": 0.5, "d": 4.276, "text": "Before Mia trusts the checker, she tests it with forty labelled reports."}, {"t": 5.526, "d": 2.891, "text": "The rules accept 16 of the 20 good reports."}, {"t": 9.166, "d": 4.666, "text": "They reject only 12 of the 20 bad ones, so 8 bad reports pass."}], "rule": ["tip", "Rule", "Test the checker before the loop trusts it. Count both kinds of mistake."]}, {"dur": 22.039, "beats": [{"t": 0.5, "d": 4.256, "text": "One bad report pays before the salary day, and the rules miss it."}, {"t": 5.506, "d": 4.104, "text": "So the checker asks the model one small question about the message only."}, {"t": 10.36, "d": 5.134, "text": "Code compares the answer with the report, and 16 of 20 bad ones stop."}, {"t": 16.245, "d": 4.494, "text": "Four bad letters still pass, because no rule reads what a letter means."}], "rule": ["insight", "Key idea", "The model answers one small question. Code makes the decision."]}, {"dur": 21.158, "beats": [{"t": 0.5, "d": 4.013, "text": "In our case, the checker finds three open faults in the first report."}, {"t": 5.263, "d": 3.78, "text": "It sends the list back, and the helper still has its last report."}, {"t": 9.793, "d": 3.871, "text": "The model corrects these fields, and the next check finds no open fault."}, {"t": 14.413, "d": 5.445, "text": "In 36 runs, 29 are solved, and by these rules no wrong answer goes out."}], "rule": ["tip", "Rule", "Send back a list: the field, the wrong value and the right one."]}, {"dur": 13.288, "beats": [{"t": 0.5, "d": 2.445, "text": "The other 7 runs never pass the checker."}, {"t": 3.695, "d": 3.934, "text": "Their number of faults does not drop for two rounds, so code stops the loop."}, {"t": 8.378, "d": 3.61, "text": "Mia gets these cases, and the customer gets no wrong answer."}], "rule": ["next", "Next", "The loop writes the full report again for one wrong field. A graph can repair only the part that failed."]}, {"dur": 13.062, "beats": [{"t": 0.5, "d": 3.571, "text": "After each change of a rule, Mia runs the labelled set again."}, {"t": 4.821, "d": 3.137, "text": "She also reads some letters that the checker accepted."}, {"t": 8.707, "d": 3.055, "text": "A new kind of mistake becomes one more labelled report."}], "rule": ["next", "Rule", "A quiet checker is not a proof. Count both kinds of mistake again."]}]} };
  window.LESSON_STAGE = keep;
})();
