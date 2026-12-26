/* w13d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d11 · Portfolio workshop: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w13d11.tour.json).
   The engine and the places are those of scenes/w12d5.js. Kate, who reviews the projects, stands at `who`, and Zoe at `in`, as in w13d3 and w13d4.
   The files go from `far` and `low` through `near` to the folder at `hub`. */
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
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  // the right side is narrow (two persons), so it goes one cell out, and the frame moves 6 units
  FORM.wide.viewBox = [-272, -208, 492, 370]; FORM.wide.who = [160, -63]; FORM.wide.in = [160, 63];
  var KATE = ['Kate', 'person', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'none'], PN = ['pn', 'near', 'hub', 'end', 'U'], NF = ['nf', 'far', 'near', 'end', 'U'], NL = ['nl', 'low', 'near', 'end', 'U'], LINKS = [MW, PI, PN, NF, NL];
  var CLEAN = ['Clean folder', 'container'], five = function (a, b, c, d, e) { return [r('deps', a), r('results', b), r('tests', c), r('docs', d), r('keys', e)]; };
  var STEP = [
    { t: 'It runs only on my Mac', obj: { who: KATE, in: ZOE, hub: ['Copy of Kate', 'container'], near: ['The repo', 'docs'], far: ['Mac of Zoe', 'app'], low: ['One more file', 'receipt', { lines: 3 }] }, links: [MW, PI, PN, NF, ['nl', 'low', 'near', 'none', 'U', '', 'dashed']],
      label: 'All tests pass on the Mac of Zoe. Kate copies the repo and runs the first command. It stops, because one file is not in the repo.',
      beats: [
        { hi: 'in far', hot: 'nf', note: { far: ['all tests pass', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'who hub', hot: 'pn mw', go: [['pn', 'msg'], ['mw', 'req', 1000]] },
        { hi: 'hub', hot: 'mw', note: { hub: ['a file is missing', 'danger'] }, go: [['mw', 'poison', 0, 1]] },
        { hi: 'low', hot: '', note: { low: ['left out', 'danger'] } }] },
    { t: 'Choose two or three projects', obj: { who: KATE, in: ZOE, hub: CLEAN, near: ['The list', 'form', { rows: [r('files'), r('packages'), r('results')] }], far: ['Helper', 'app'], low: ['Search project', 'docs'] }, links: LINKS,
      label: 'Zoe chooses her helper and a small search project. One list for each project names its files, its packages and its results.',
      beats: [
        { hi: 'in far', hot: 'nf', note: { far: ['project 1', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['project 2', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'near', hot: 'pn', set: { near: { rows: [r('files', 'ok'), r('packages', 'ok'), r('results', 'ok')] } }, note: { near: ['this is the project', 'violet'] }, go: [['pn', 'msg']] }] },
    { t: 'A folder that hides nothing', obj: { who: KATE, in: ZOE, hub: CLEAN, near: ['The list', 'form', { rows: [r('files', 'ok'), r('packages', 'ok'), r('results', 'ok')] }], far: ['Mac of Zoe', 'app'], low: ['Starter file', 'receipt', { lines: 3 }] }, links: [MW, PI, PN, NF, ['nl', 'low', 'near', 'none', 'U', '', 'dashed']],
      label: 'A script copies only the files on the list into a clean folder. The folder cannot see the Mac of Zoe. The starter file is not on the list, so one test fails.',
      beats: [
        { hi: 'near hub', hot: 'nf pn', note: { near: ['only these files', 'violet'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'far', hot: '', note: { far: ['not visible', 'sand'] } },
        { hi: 'low hub', hot: '', note: { low: ['left out', 'danger'], hub: ['1 test fails', 'danger'] } }] },
    { t: 'Results, README, keys', obj: { who: KATE, in: ZOE, hub: CLEAN, near: ['Checks', 'form', { rows: [r('results'), r('docs'), r('keys')] }], far: ['README', 'receipt', { lines: 4 }], low: ['Keys', 'key'] }, links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], NF, NL],
      label: 'The clean folder prints each result line. The README must have the same line. The script also looks for keys in the files.',
      beats: [
        { hi: 'hub near', hot: 'pn', set: { near: { rows: [r('results', 'ok'), r('docs'), r('keys')] } }, note: { hub: ['recall 8/8', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('results', 'ok'), r('docs', 'ok'), r('keys')] } }, note: { far: ['the same: 8/8', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'low near', hot: 'nl', set: { near: { rows: [r('results', 'ok'), r('docs', 'ok'), r('keys', 'ok')] } }, note: { low: ['never in a repo', 'danger'], near: ['no key found', 'mint'] }, go: [['nl', 'poison']] }] },
    { t: 'Repair the first draft', obj: { who: KATE, in: ZOE, hub: CLEAN, near: ['Checks', 'form', { rows: five() }], far: ['First draft', 'docs'], low: ['Report', 'receipt', { lines: 4 }] }, links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']],
      label: 'A first draft fails five checks. Zoe repairs the packages and the files first, and then the results, the text and the key. All checks pass, and Kate can run the project.',
      beats: [
        { hi: 'far near', hot: 'nf nl', set: { near: { rows: five('bad', 'bad', 'bad', 'bad', 'bad') } }, note: { near: ['5 checks fail', 'danger'] }, go: [['nf', 'poison'], ['nl', 'poison', 1000]] },
        { hi: 'in near', hot: 'nf', set: { near: { rows: five('ok', 'bad', 'bad', 'bad', 'bad') } }, note: { far: ['packages, files', 'sand'], near: ['1 repaired', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'in near', hot: 'nf', set: { near: { rows: five('ok', 'ok', 'ok', 'ok', 'ok') } }, note: { far: ['text, key', 'sand'], near: ['all 5 pass', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'who hub', hot: 'pn mw', note: { hub: ['it runs', 'mint'] }, go: [['pn', 'back'], ['mw', 'back', 1000, 1]] }] },
    { t: 'Let a server run it', obj: { who: KATE, in: ZOE, hub: ['New machine', 'container'], near: ['The repo', 'docs'], far: ['Her change', 'form', { rows: [r('tests')] }], low: ['Build server', 'app'] }, links: [['mw', 'who', 'hub'], ['pi', 'in', 'hub', 'both'], PN, NF, NL],
      label: 'Zoe pushes a change to her repo. A build server starts a new machine and copies only the repo. The tests run there, and Zoe sees the result.',
      beats: [
        { hi: 'far near', hot: 'nf', note: { near: ['a push', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'low hub', hot: 'nl pn', note: { hub: ['only the repo', 'violet'] }, go: [['nl', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'hub in', hot: 'pi', set: { far: { rows: [r('tests', 'ok')] } }, note: { hub: ['tests pass', 'mint'] }, go: [['pi', 'back', 0, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w13d11', title: 'Portfolio workshop: check each project in a clean folder', level: 'Intermediate',
    legend: [['command', '#f3b47f'], ['good result', '#9fd28f'], ['files', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.061, "beats": [{"t": 0.5, "d": 3.2, "text": "Zoe runs the tests of her project, and all of them pass."}, {"t": 4.45, "d": 2.833, "text": "Kate copies the repo, and she runs the first command."}, {"t": 8.033, "d": 2.982, "text": "The command stops, because the repo does not have one file."}, {"t": 11.765, "d": 2.996, "text": "The Mac of Zoe has this file, so nobody saw the fault."}], "rule": ["warn", "The trap", "Your Mac can load files that your repo does not list."]}, {"dur": 12.54, "beats": [{"t": 0.5, "d": 2.744, "text": "Zoe takes her helper as the first project."}, {"t": 3.994, "d": 2.306, "text": "A small search project is the second one."}, {"t": 7.05, "d": 4.19, "text": "One list for each project names its files, its packages and its results."}], "rule": ["next", "Rule", "What the list names is the project, and nothing else is."]}, {"dur": 14.105, "beats": [{"t": 0.5, "d": 3.323, "text": "A script copies only the files on the list into a new folder."}, {"t": 4.573, "d": 2.37, "text": "This folder cannot see the rest of the Mac."}, {"t": 7.693, "d": 5.112, "text": "One file is not on the list, so a test fails here, and not at the desk of Kate."}], "rule": ["next", "Rule", "Run the project where the rest of your files cannot help."]}, {"dur": 14.181, "beats": [{"t": 0.5, "d": 3.774, "text": "Each result command runs in the clean folder, and it must print its line."}, {"t": 5.024, "d": 3.184, "text": "The README must have the same line, word for word."}, {"t": 8.958, "d": 3.923, "text": "Then the script looks for keys, because a key never goes into a repo."}], "rule": ["insight", "Key idea", "A number in a README is a claim. The clean run is its evidence."]}, {"dur": 16.284, "beats": [{"t": 0.5, "d": 3.043, "text": "A first draft of the search project fails five checks."}, {"t": 4.293, "d": 2.661, "text": "Zoe repairs the packages and the files first."}, {"t": 7.704, "d": 3.251, "text": "Then she repairs the results, the text and the key."}, {"t": 11.705, "d": 3.28, "text": "All checks pass, and now Kate can run the project."}], "rule": ["insight", "Key idea", "Repair the dependencies first, and then the rest."]}, {"dur": 13.071, "beats": [{"t": 0.5, "d": 2.224, "text": "Zoe pushes a change to her repo."}, {"t": 3.474, "d": 3.63, "text": "A build server starts a new machine, and it copies only the repo."}, {"t": 7.855, "d": 3.916, "text": "It runs the tests, and Zoe sees the result next to her change."}], "rule": ["next", "Rule", "Check it in an empty place each time, and not only one time."]}]} };
  window.LESSON_STAGE = keep;
})();
