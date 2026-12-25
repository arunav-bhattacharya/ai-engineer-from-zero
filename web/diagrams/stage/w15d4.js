/* w15d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d4 · Repair only the failed branch: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w15d4.tour.json). The places and the engine are those of scenes/w15d1.js, the same in all six lessons of the second capstone.
   `add` is the report with its four parts. From step 4 on, the code stands in the place of the data and the policy texts. Step 2 is flat: who reads from whom.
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
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, tool: G.tool };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, tool: D.Tool };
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
  var parts = function (a, b, c, d) { return [r('facts', a), r('plan', b), r('money', c), r('letter', d)]; };
  var CODE = { policy: ['Code', 'tool'] };
  // Step 2, flat: the four parts and who reads from whom
  function branch(b, phone, A) {
    var at = phone ? { plan: [-84, -142], money: [84, -142], letter: [84, -6], facts: [-84, 130] } : { plan: [-155, -84], money: [-7, -84], letter: [141, 6], facts: [-155, 96] };
    var node = function (id, text, mat) { return { id: id, x: at[id][0], y: at[id][1], text: text, mat: mat, maxW: 140 }; }, again = b >= 1, kept = b >= 2;
    var F = { idp: 'fl', hot: [['money'], ['money', 'letter'], ['facts', 'plan']][b],
      nodes: [node('plan', kept ? 'Plan: saved' : 'Plan', kept ? 'green' : 'blue'), node('money', again ? 'Money: again' : 'Money: wrong fee', again ? 'orange' : 'red'),
        node('letter', again ? 'Letter: again' : 'Letter', again ? 'orange' : 'blue'), node('facts', kept ? 'Facts: saved' : 'Facts', kept ? 'green' : 'blue')],
      edges: [{ from: 'plan', to: 'money' }, { from: 'money', to: 'letter' }, { from: 'plan', to: 'letter', via: 'v' }, { from: 'facts', to: 'letter' }] };
    return { grid: false, links: '', ents: D.Flowchart(F), packets: b === 1 ? K({ id: 'p0', kind: 'mine' }) : '', over: '', anims: b === 1 ? [['fl1', 'p0', { duration: 1000 }]] : [], label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  var STEP = [
    { t: 'Four parts, one graph', links: CHAIN, add: ['Report', 'form', { rows: parts() }],
      label: 'The helper of Mia writes a report in four parts: facts, plan, money and letter. Each part reads only the data that it needs.',
      beats: [
        { hi: 'who hub', hot: 'mh', mia: 'One wrong fee. Why write it all again?', note: { hub: ['11 fields, each time', 'sand'] }, go: [['mh', 'req']] },
        { hi: 'add', hot: 'ha', mia: null, note: { hub: null, add: ['four parts', 'violet'] }, set: { add: { rows: parts('ok', 'ok', 'ok', 'ok') } }, go: [['ha', 'mine']] },
        { hi: 'data policy', hot: 'hd hp', note: { data: ['for the facts', 'violet'], policy: ['for plan, money', 'violet'] }, go: [['hd', 'msg', 0, 1], ['hp', 'msg', 600, 1]] }] },
    { t: 'A key for each part', flat: branch, beats: [{}, {}, {}],
      label: 'A flowchart of the four parts. The plan leads to the money, and the facts, the plan and the money lead to the letter. The money has a wrong fee, so the money and the letter run again. The facts and the plan keep their saved results.' },
    { t: 'The sums go wrong', links: CHAIN, add: ['Report', 'form', { rows: parts('ok', 'ok', 'bad', 'ok') }],
      label: 'The chat model writes all four parts of the report. The money part stays wrong, and only 5 of 36 runs are solved.',
      beats: [
        { hi: 'llm add', hot: 'hl ha', note: { llm: ['writes all 4 parts', 'sand'] }, go: [['hl', 'back', 0, 1], ['ha', 'poison', 1000]] },
        { hi: 'add', hot: 'hl ha', note: { add: ['one fee is wrong', 'danger'] }, go: [['ha', 'poison', 0, 1], ['hl', 'req', 1000]] },
        { hi: 'who', hot: 'mh', note: { who: ['5 of 36 solved', 'danger'] }, go: [['mh', 'poison', 0, 1]] }] },
    { t: 'Give the sums to code', links: CHAIN, obj: CODE, add: ['Report', 'form', { rows: parts() }],
      label: 'Code writes the facts and the money. The chat model writes the plan and the letter. Now 29 of 36 runs are solved.',
      beats: [
        { hi: 'policy', hot: 'hp ha', set: { add: { rows: parts('ok', '', 'ok', '') } }, note: { policy: ['facts, money', 'mint'] }, go: [['hp', 'mine', 0, 1], ['ha', 'mine', 1000]] },
        { hi: 'llm', hot: 'hl ha', set: { add: { rows: parts('ok', 'ok', 'ok', 'ok') } }, note: { llm: ['plan, letter', 'violet'] }, go: [['hl', 'back', 0, 1], ['ha', 'back', 1000]] },
        { hi: 'who cust', hot: 'mh ac', note: { who: ['29 of 36 solved', 'mint'], cust: ['total 162.10', 'mint'] }, go: [['ac', 'back'], ['mh', 'back', 0, 1]] }] },
    { t: 'What the rerun saves', links: CHAIN, obj: CODE, add: ['Report', 'form', { rows: parts('ok', 'bad', '', '') }],
      label: 'The plan failed. It stands at the start, so the money and the letter must run again too. The saving came from small prompts and from code.',
      beats: [
        { hi: 'add', hot: 'ha', note: { add: ['the plan failed', 'danger'] }, go: [['ha', 'poison', 0, 1]] },
        { hi: 'hub', hot: 'hl hp', note: { hub: ['all after it runs again', 'sand'] }, go: [['hl', 'req'], ['hp', 'mine', 600]] },
        { hi: 'policy llm', hot: 'hl hp', set: { add: { rows: parts('ok', 'ok', 'ok', 'ok') } }, note: { add: null, llm: ['small prompts', 'mint'], policy: ['no tokens', 'mint'] }, go: [['hl', 'back', 0, 1], ['hp', 'mine', 0, 1]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    if (A.flat) return A.flat(b, phone, A);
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
  window.LESSON_STAGE = { id: 'w15d4', title: 'Repair only the failed branch', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['a part', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.19, "beats": [{"t": 0.5, "d": 3.879, "text": "Mia's repair loop writes the full report again for one wrong fee."}, {"t": 5.129, "d": 4.645, "text": "So she splits the report into four parts: facts, plan, money and letter."}, {"t": 10.525, "d": 2.366, "text": "Each part reads only the data that it needs."}], "rule": ["insight", "Key idea", "What a part reads makes the graph. The letter reads all the others."]}, {"dur": 15.575, "beats": [{"t": 0.5, "d": 4.644, "text": "The checker finds a wrong fee, and the fee belongs to the money part."}, {"t": 5.894, "d": 4.817, "text": "Only the money and the letter get a new key, so only they run again."}, {"t": 11.461, "d": 2.814, "text": "The facts and the plan keep their saved results."}], "rule": ["tip", "Remember", "The key is a hash of the prompt. The same prompt costs no new call."]}, {"dur": 15.073, "beats": [{"t": 0.5, "d": 3.949, "text": "Now the model writes all four parts, and it breaks the sums."}, {"t": 5.199, "d": 2.948, "text": "It corrects one fee, and then the other fee is wrong."}, {"t": 8.896, "d": 4.877, "text": "Only 5 of 36 runs are solved. The loop solved 29."}], "rule": ["warn", "The trap", "A sum by the model hangs on the words of your prompt."]}, {"dur": 14.744, "beats": [{"t": 0.5, "d": 2.544, "text": "Mia gives the facts and the money to code."}, {"t": 3.794, "d": 3.939, "text": "The model keeps the plan and the letter, because they need words."}, {"t": 8.483, "d": 4.961, "text": "Now 29 of 36 runs are solved, for a fifth of the tokens."}], "rule": ["insight", "Key idea", "A copy and a sum have one right answer. Code gives it each time."]}, {"dur": 15.422, "beats": [{"t": 0.5, "d": 3.406, "text": "In the real runs, the plan was the part that failed."}, {"t": 4.656, "d": 4.551, "text": "The plan stands at the start, so the parts after it run again anyway."}, {"t": 9.957, "d": 4.165, "text": "The small prompts and the code saved the tokens, not the partial rerun."}], "rule": ["next", "Rule", "Look at where your runs fail before you build a partial rerun."]}]} };
  window.LESSON_STAGE = keep;
})();
