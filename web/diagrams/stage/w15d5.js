/* w15d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d5 · Break it on purpose: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w15d5.tour.json). The places and the engine are those of scenes/w15d1.js, the same in all six lessons of the second capstone.
   `add` is the report, in step 3 the saved state and in step 5 the cost. A fault is a red note at the thing that breaks. Each step is data. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LH = G.LH;   // LH: an arrow aims this far below the centre of an object
  // ask: the bubble of the customer, mia: the bubble of Mia. [x of the end with the tail, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-253, -174, 492, 360], mid: -7, half: 236, hub: [24, 6], who: [150, -57], llm: [150, 69], add: [-80, -46], cust: [-172, -92], policy: [-168, 48], data: [-64, 100],
      ask: [-152, -143, 200, 'bl'], mia: [166, -132, 170, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], mid: 0, half: 172, hub: [0, 0], who: [-126, -63], llm: [126, 63], add: [132, -66], cust: [0, -132], policy: [-134, 67], data: [6, 99],
      ask: [-16, -172, 116, 'br'], mia: [-142, -154, 116, 'bl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, receipt: G.receipt };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, receipt: D.Receipt };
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
  var parts = function (a, b, c, d) { return [r('facts', a), r('plan', b), r('money', c), r('letter', d)]; };
  var STEP = [
    { t: 'One fault at a time', links: CHAIN, add: ['Report', 'form', { rows: parts('ok', 'ok', 'ok', 'ok') }],
      label: 'Mia breaks one thing at a time: the bank data, the policy texts or the chat model. In 84 runs, no wrong report goes out to the customer.',
      beats: [
        { hi: 'hub', hot: 'hl ha', note: { hub: ['all services work', 'mint'] }, go: [['hl', 'back', 0, 1], ['ha', 'back', 1000]] },
        { hi: 'who', hot: 'mh', mia: 'What if one thing breaks?', note: { hub: null, data: ['no answer', 'danger'], policy: ['old text', 'danger'], llm: ['empty reply', 'danger'] }, go: [['mh', 'req']] },
        { hi: 'cust', hot: 'ac', mia: null, note: { cust: ['0 of 84 wrong', 'mint'] }, go: [['ac', 'back']] }] },
    { t: 'A slow or empty tool', links: CHAIN, add: ['Report', 'form', { rows: parts() }],
      label: 'The bank data gives no answer. The helper waits five seconds two times and stops. The chat model is never called, and the report stays empty.',
      beats: [
        { hi: 'data', hot: 'hd', note: { data: ['no answer', 'danger'] }, go: [['hd', 'req']] },
        { hi: 'hub', hot: 'hd', note: { hub: ['5 s, two times, stop', 'sand'] }, go: [['hd', 'req'], ['hd', 'req', 1200]] },
        { hi: 'llm', hot: '', note: { llm: ['never called', 'mint'] } }] },
    { t: 'A crash in the middle', links: CHAIN, add: ['Saved state', 'form', { rows: [r('call 1', 'ok'), r('call 2', 'ok'), r('call 3')] }],
      label: 'The process dies at call 3, while the chat model writes the letter. Calls 1 and 2 are in the saved state. After the new start, only call 3 runs again.',
      beats: [
        { hi: 'hub llm', hot: 'hl', set: { add: { rows: [r('call 1', 'ok'), r('call 2', 'ok'), r('call 3', 'bad')] } }, note: { hub: ['crash at call 3', 'danger'] }, go: [['hl', 'poison', 0, 1]] },
        { hi: 'add', hot: 'ha', note: { add: ['2 calls kept', 'mint'] }, go: [['ha', 'mine', 0, 1]] },
        { hi: 'llm', hot: 'hl ha', set: { add: { rows: [r('call 1', 'ok'), r('call 2', 'ok'), r('call 3', 'ok')] } }, note: { hub: null, llm: ['only the letter', 'mint'] }, go: [['hl', 'req'], ['hl', 'back', 1000, 1]] }] },
    { t: 'An old policy text', links: CHAIN, add: ['Report', 'form', { rows: parts() }],
      label: 'The policy service sends an old text with a fee of 15. The report still looks normal, because code writes the fee of 25. With a pinned hash, the run stops.',
      beats: [
        { hi: 'policy', hot: 'hp', note: { policy: ['old: fee 15', 'danger'] }, go: [['hp', 'poison', 0, 1]] },
        { hi: 'add', hot: 'ha', set: { add: { rows: parts('ok', 'ok', 'ok', 'ok') } }, note: { add: ['fee 25: normal', 'sand'] }, go: [['ha', 'back']] },
        { hi: 'hub', hot: 'hp', set: { add: { rows: parts() } }, note: { add: null, hub: ['not approved: stop', 'mint'] }, go: [['hp', 'poison', 0, 1]] }] },
    { t: 'The cost of one solved case', links: CHAIN, add: ['The cost', 'receipt', { lines: 5 }],
      label: 'Mia adds the tokens of all 12 runs. One solved case costs 2,272 tokens. The time of the person who takes a stopped case is not in that number.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['all 12 runs', 'violet'] }, go: [['ha', 'mine'], ['ha', 'mine', 400]] },
        { hi: 'add', hot: 'ha', note: { add: ['2,272 for one', 'mint'] } },
        { hi: 'who', hot: 'mh', note: { who: ['her time: not in it', 'sand'] }, go: [['mh', 'mine', 0, 1]] }] },
    { t: 'Which fault first', links: CHAIN, add: ['Order', 'form', { rows: [r('bank'), r('policy')] }],
      label: 'Mia gives each service two numbers: how often it fails, and how much harm it does. The bank data comes first, the policy text second. The customer then reads a clear sentence.',
      beats: [
        { hi: 'data', hot: 'hd', note: { data: ['often × harm: 9', 'danger'] }, go: [['hd', 'poison', 0, 1]] },
        { hi: 'add', hot: 'ha', set: { add: { rows: [r('bank', 'ok'), r('policy', 'ok')] } }, note: { policy: ['often × harm: 3', 'sand'] }, go: [['ha', 'mine']] },
        { hi: 'cust', hot: 'hc', note: { cust: ['sees why', 'mint'] }, go: [['hc', 'back']] }] },
    { t: 'Dos and don’ts', links: CHAIN, add: ['The end', 'form', { rows: [r('stop'), r('reason')] }],
      label: 'The fault stands around the call to the bank data. The helper tries one more time and then stops. A stop with the right reason is a good end.',
      beats: [
        { hi: 'data', hot: 'hd', note: { data: ['fault around the call', 'violet'] }, go: [['hd', 'req']] },
        { hi: 'hub', hot: 'hd', note: { hub: ['one more try', 'sand'] }, go: [['hd', 'req']] },
        { hi: 'add', hot: 'ha', set: { add: { rows: [r('stop', 'ok'), r('reason', 'ok')] } }, note: { hub: null, add: ['a good end', 'mint'] }, go: [['ha', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w15d5', title: 'Break it on purpose', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['saved', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.665, "beats": [{"t": 0.5, "d": 4.265, "text": "On a normal day, all services answer, and the report is complete."}, {"t": 5.515, "d": 2.655, "text": "Then the developer breaks one service at a time."}, {"t": 8.92, "d": 4.445, "text": "In 84 runs, with and without a fault, no wrong report goes to the customer."}], "rule": ["tip", "Rule", "Break one thing, and compare with a run where nothing is broken."]}, {"dur": 14.032, "beats": [{"t": 0.5, "d": 3.465, "text": "The bank data gives no answer, or an answer with nothing in it."}, {"t": 4.715, "d": 3.699, "text": "The helper tries it one more time, and then the run ends."}, {"t": 9.165, "d": 3.567, "text": "The chat model gets no question, so it writes no false bill."}], "rule": ["insight", "Key idea", "\"No record\" is an answer. No answer is a failure, and the run must say so."]}, {"dur": 13.446, "beats": [{"t": 0.5, "d": 3.02, "text": "The program dies while the chat model writes the letter."}, {"t": 4.27, "d": 3.791, "text": "The results of the two calls before it are safe in a file."}, {"t": 8.811, "d": 3.335, "text": "After the new start, the helper asks only for the letter."}], "rule": ["insight", "Key idea", "A crash costs the open call. The finished calls stay paid."]}, {"dur": 14.373, "beats": [{"t": 0.5, "d": 4.235, "text": "The policy service sends a text with a fee of 15, not 25."}, {"t": 5.485, "d": 3.352, "text": "Rules in code repair the fee, so the report looks good."}, {"t": 9.587, "d": 3.486, "text": "With the hash of the right text in the code, the run stops."}], "rule": ["warn", "The trap", "A good result can hide a wrong source."]}, {"dur": 14.562, "beats": [{"t": 0.5, "d": 2.927, "text": "The cost of the test has the tokens of all runs in it."}, {"t": 4.177, "d": 4.728, "text": "One solved case costs 2,272 tokens on the normal day."}, {"t": 9.655, "d": 3.607, "text": "The hours of the person who takes the stopped cases are not on it."}], "rule": ["next", "Rule", "A run that solves nothing has no price. Do not write zero."]}, {"dur": 14.694, "beats": [{"t": 0.5, "d": 3.676, "text": "The bank data fails often, and a wrong answer does much harm."}, {"t": 4.926, "d": 4.451, "text": "So this fault comes first, and the old policy text comes second."}, {"t": 10.128, "d": 3.267, "text": "The user then reads a clear sentence, and not a false one."}], "rule": ["tip", "Rule", "Test first what fails often and does much harm."]}, {"dur": 12.781, "beats": [{"t": 0.5, "d": 3.375, "text": "The fault stands around the call, and the service itself stays whole."}, {"t": 4.625, "d": 4.047, "text": "The helper tries one more time, and not five times."}, {"t": 9.422, "d": 2.059, "text": "A stop with the right reason is a good end."}], "rule": ["next", "Start here", "Put a wrapper around one service of your project, and let it give no answer."]}]} };
  window.LESSON_STAGE = keep;
})();
