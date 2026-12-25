/* w15d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d2 · Put the helper in a harness: the stage is the map of the page. Four steps, with the names and the order of the four parts
   (content/w15d2.tour.json). The places are those of w15d1. `add`, between the helper and the customer, holds the harness, and in
   step 3 the saved state. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LH = G.LH;   // LH: an arrow aims this far below the centre of an object
  // ask: the bubble of the customer, mia: the bubble of Mia. [x of the end with the tail, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-253, -174, 492, 360], mid: -7, half: 236, hub: [24, 6], who: [150, -57], llm: [150, 69], add: [-80, -46], cust: [-172, -92], policy: [-168, 48], data: [-64, 100],
      ask: [-152, -143, 200, 'bl'], mia: [166, -132, 170, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], mid: 0, half: 172, hub: [0, 0], who: [-126, -63], llm: [126, 63], add: [132, -66], cust: [0, -132], policy: [-134, 67], data: [6, 99],
      ask: [-16, -172, 116, 'br'], mia: [-142, -154, 116, 'bl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, stopwatch: function (x, y) { return { x: x, y: y, r: 24 }; } };
  // the stopwatch is drawn 1.5 times as large, so that it is as large as the other things
  var watch = function (o) { return (o.highlight ? window.PRO.mark(o.x, o.y + 37, 19, 19) : '') + '<g transform="translate(' + o.x + ' ' + (o.y - 6) + ') scale(1.5)">' + D.Stopwatch({ x: 0, y: 0, value: o.value, enter: o.enter }) + '</g>'; };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, stopwatch: watch };
  var UP = { form: 26, app: 40, docs: 30, stopwatch: 38, ledger: 34 };   // how far a note stands over the centre of its object, for the notes over an object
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
  var HARNESS = ['Harness', 'stopwatch', { value: .3 }];
  var STEP = [
    { t: 'Limits and clear failures', links: CHAIN, add: HARNESS,
      label: 'Mia puts a harness around the loop of the helper. It gives each tool 5 seconds, it counts the model calls, and a tool that hangs gives a clear FAILED.',
      beats: [
        { hi: 'who add', hot: 'mh ha', enter: 'add', mia: 'Every run needs limits.', go: [['mh', 'req'], ['ha', 'mine', 1000]] },
        { hi: 'add', hot: 'ha', note: { add: ['5 s, 12 calls', 'violet'] }, set: { add: { value: .6 } }, go: [['ha', 'mine', 0, 1]] },
        { hi: 'data', hot: 'hd', note: { data: ['FAILED: no answer', 'danger'] }, go: [['hd', 'poison', 0, 1]] }] },
    { t: 'Stop the repeats', links: CHAIN, add: HARNESS,
      label: 'The helper asks for a policy text that it already read. The harness does not run the call. After two repeats it takes the tools away, so the model must answer.',
      beats: [
        { hi: 'policy', hot: 'hp', note: { policy: ['asked again', 'danger'] }, go: [['hp', 'req']] },
        { hi: 'add', hot: 'ha', note: { add: ['not run: a repeat', 'mint'] }, go: [['ha', 'req'], ['ha', 'back', 1000, 1]] },
        { hi: 'hub llm', hot: 'hl', cut: true, note: { hub: ['no tools: answer now', 'sand'] }, go: [['hl', 'req'], ['hl', 'back', 1000, 1]] }] },
    { t: 'Save and resume', links: CHAIN, add: ['Saved state', 'ledger', { rows: 3 }],
      label: 'The harness saves the state in a file before each model call. The process ends in the middle of a run. The next start reads the file and goes on, and calls 1 and 2 do not run again.',
      beats: [
        { hi: 'add', hot: 'ha', enter: 'add', note: { add: ['before each call', 'violet'] }, go: [['ha', 'mine']] },
        { hi: 'hub', hot: '', note: { hub: ['crash at call 3', 'danger'] }, set: { add: { rows: 6 } } },
        { hi: 'add hub', hot: 'ha hl', note: { add: ['calls 1 and 2 kept', 'mint'], hub: ['goes on at call 3', 'mint'] }, go: [['ha', 'back', 0, 1], ['hl', 'req', 1000]] }] },
    { t: 'More runs finish wrong', links: CHAIN, add: HARNESS,
      label: 'Mia measures the same 12 cases three times. No run stops. 9 of 36 runs are solved, and 27 wrong answers go out to the customer.',
      beats: [
        { hi: 'who', hot: 'mh', note: { who: ['0 stopped', 'sand'] }, go: [['mh', 'req'], ['mh', 'back', 1000, 1]] },
        { hi: 'hub add', hot: 'ha', note: { add: ['9 of 36 solved', 'mint'] }, go: [['ha', 'back']] },
        { hi: 'cust', hot: 'ac', note: { cust: ['27 wrong out', 'danger'] }, go: [['ac', 'poison'], ['ac', 'poison', 400], ['ac', 'poison', 800]] },
        { hi: 'who', hot: 'mh', mia: 'Who reads each answer?', go: [['mh', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w15d2', title: 'Put the helper in a harness', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['state and limits', '#b79ce6'], ['wrong or failed', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.6, "beats": [{"t": 0.5, "d": 4.614, "text": "Mia puts a harness around the loop: code that sets limits for each run."}, {"t": 5.864, "d": 4.11, "text": "Each tool now gets 5 seconds, and each model call counts."}, {"t": 10.724, "d": 3.577, "text": "A tool that hangs or sends no data now gives a clear FAILED."}], "rule": ["insight", "Key idea", "\"No record\" is an answer. FAILED means that nobody knows the answer."]}, {"dur": 14.392, "beats": [{"t": 0.5, "d": 3.653, "text": "In our case, the helper asks for the same policy text again."}, {"t": 4.903, "d": 3.589, "text": "The harness does not run it, and points to the earlier result."}, {"t": 9.241, "d": 3.851, "text": "After two repeats, it takes the tools away, so the model must answer."}], "rule": ["tip", "Rule", "Stop an exact repeat in code. Do not ask the model to stop."]}, {"dur": 14.2, "beats": [{"t": 0.5, "d": 3.333, "text": "Before each model call, the harness saves the full state in a file."}, {"t": 4.583, "d": 3.509, "text": "Mia ends the process in the middle of a run, like a power cut."}, {"t": 8.842, "d": 4.058, "text": "The next start reads the file, so calls 1 and 2 do not run again."}], "rule": ["tip", "Rule", "Write a new file, and then swap it in. The old file stays whole."]}, {"dur": 20.548, "beats": [{"t": 0.5, "d": 4.802, "text": "Mia measures the same twelve cases again, and now every run finishes."}, {"t": 6.052, "d": 4.281, "text": "The helper solves 9 of the 36 runs, only two more than before."}, {"t": 11.083, "d": 3.79, "text": "But 27 wrong answers go out now, and before it was 15."}, {"t": 15.622, "d": 3.625, "text": "So Mia needs one more thing: a check that reads each answer."}], "rule": ["warn", "The trap", "A run that finishes looks better than a run that stops. Without a check, it is worse."]}]} };
  window.LESSON_STAGE = keep;
})();
