/* w10d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d9 · CI/CD: eval gates and deploy: the stage is the map of the page. Seven steps, with the names and the order of the seven
   parts (content/w10d9.tour.json). The pipeline is the hub: Sam -(-V)-> Pipeline; `in` (the loops, the tests, the pins) -(-U)-> Pipeline
   -(-U)-> `near` (the bot, a filter, a gate, the secrets, Cloud Run) -(-U)-> `far`, and `near` -(-V)-> `low`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { ci: function (x, y) { return G.conveyor(x, y, 4, 'U'); }, person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, gate: G.gate, vault: G.vault,
    post: G.signpost, box: G.container, table: function (x, y) { return G.table(x, y, 3, 2); } };
  // the boards of the signpost: one to `far` (the old version), one to `low` (the new version)
  var post = function (o) { o.arms = [{ dir: '-U', label: 'old', on: o.route !== 'low' }, { dir: o.phone ? 'V' : '-V', label: 'new', on: o.route !== 'far' }]; return D.Signpost(o); };
  var DRAW = { ci: function (o) { return D.Conveyor(Object.assign({ cells: 4, axis: 'U', items: ['blue', 'green'] }, o)); }, person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger,
    gate: D.Gate, vault: D.Vault, post: post, box: D.Container, table: D.Table };
  var SIDE = { form: [38, 44] }, TOP = { app: 44, gate: 72, vault: 44, post: 38 }, HIGH = { app: 38, person: 40 };   // how far a note stands from the centre: beside `in`, above `near`, above `far`
  var SAM = ['Sam', 'person', { role: 'engineer', cut: 'short', beard: true, hair: '#4A3325', shirt: '#6F8F6B', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; }, CI = ['Pipeline', 'ci', {}];
  var SH = ['sh', 'who', 'hub', 'end'], HI = ['hi', 'hub', 'in', 'end'], HN = ['hn', 'hub', 'near', 'end', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var STEP = [
    { t: 'Three loops', obj: { who: SAM, hub: CI, near: ['Bill-pay bot', 'app'], far: ['Mia', 'person', { role: 'customer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }], low: ['Chat model', 'model'], in: ['Three loops', 'form', { rows: [{}, {}, {}] }] },
      links: [SH, HI, HN, ['nf', 'near', 'far', 'both', 'V'], ['nl', 'near', 'low', 'both', 'V']], label: 'Sam sends a change of the bill-pay bot into the pipeline. The unit tests pass. The pipeline has three loops: each pull request, each merge and each night.',
      beats: [
        { hi: 'who', hot: 'sh', ask: 'Raise the bar from 0.5 to 0.7.', go: [['sh', 'req']] },
        { hi: 'hub', hot: '', note: { hub: ['unit tests: pass', 'mint'], low: ['never asked', 'danger'] } },
        { hi: 'hub in', hot: 'hi', set: { in: { rows: [r('change'), r('merge'), r('night')] } }, go: [['hi', 'msg'], ['hi', 'msg', 350], ['hi', 'msg', 700]] }] },
    { t: 'Cheap checks first', obj: { who: SAM, hub: CI, near: ['Path filter', 'gate', { state: 'open' }], far: ['Smoke eval', 'table', { rows: 3, cols: 2 }], low: ['Main branch', 'box', { mat: 'blue' }], in: ['Fast tests', 'form', { rows: [r('lint'), r('API'), r('page')] }] },
      links: [SH, HI, HN, NF, NL], label: 'Fast tests with a fake model run on every pull request. A path filter starts the smoke eval only when an AI file changed. For a README edit it skips the eval, and the merge stays open.',
      beats: [
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('lint', 'ok'), r('API', 'ok'), r('page', 'ok')] } }, note: { in: ['a fake model', 'mint'] }, go: [['hi', 'msg']] },
        { hi: 'near far', hot: 'hn nf', note: { near: ['an AI file: run', 'violet'] }, go: [['hn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'near low', hot: 'sh hn nl', ask: 'I fixed a typo in the README.', note: { near: ['README: skip', 'sand'], low: ['merge open', 'mint'] }, go: [['hn', 'msg'], ['nl', 'msg', 1000]] }] },
    { t: 'Compare with main', obj: { who: SAM, hub: CI, near: ['Eval gate', 'gate', { state: 'open' }], far: ['Main results', 'ledger', { rows: 8 }], low: ['Main branch', 'box', { mat: 'blue' }], in: ['This change', 'form', { rows: [{}, {}] }] },
      links: [SH, ['hi', 'hub', 'in', 'both'], HN, ['nf', 'far', 'near', 'end', 'V'], NL], label: 'The change of Sam passes 6 of 10 smoke cases, and main passes 8. The gate allows one lost case, so it blocks the merge.',
      beats: [
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('6 pass', 'ok'), r('4 fail', 'bad')] } }, note: { in: ['6 of 10', 'danger'] }, go: [['hi', 'msg', 0, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['8 of 10', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'near', hot: 'hn', set: { near: { state: 'closed' } }, note: { near: ['2 lost, 1 allowed', 'danger'] }, go: [['hn', 'poison']] },
        { hi: 'who', hot: 'sh', ask: 'Back to 0.5.', go: [['sh', 'req']] }] },
    { t: 'Cost limits and keys', obj: { who: SAM, hub: CI, near: ['GitHub secrets', 'vault'], far: ['Paid judge', 'model', { mat: 'purple' }], low: ['A stranger', 'person', { role: 'person', cut: 'crop', hair: '#8C9099', shirt: '#7C5468', skin: 'light' }], in: ['Local model', 'model', { mat: 'green' }] },
      links: [SH, ['hi', 'hub', 'in', 'both'], ['hn', 'near', 'hub', 'end', 'V'], NF, ['nl', 'near', 'low', 'end', 'V', 1]], label: 'Pull requests use a free local model. The paid judge runs at night with a key that has a monthly limit. The pull request of a stranger gets no key.',
      beats: [
        { hi: 'in', hot: 'hi', note: { in: ['free', 'mint'] }, go: [['hi', 'msg'], ['hi', 'back', 1000, 1]] },
        { hi: 'near far', hot: 'nf', note: { near: ['a monthly limit', 'sand'], far: ['only at night', 'violet'] }, go: [['nf', 'mine']] },
        { hi: 'low', hot: '', note: { low: ['gets no key', 'danger'] } }] },
    { t: 'Prove it, then switch', obj: { who: SAM, hub: CI, near: ['Cloud Run', 'post', { route: 'far' }], far: ['Old version', 'app'], low: ['New version', 'app'], in: ['Smoke test', 'form', { rows: [r('a fact'), r('topic')] }] },
      links: [SH, HI, HN, NF, NL], label: 'Cloud Run sends all users to the old version while a smoke test asks the new version real questions. Then all users move to the new version. If the live check fails, they go back.',
      beats: [
        { hi: 'low', hot: 'hn nl', note: { far: ['all users', 'mint'], low: ['no users yet', 'sand'] }, go: [['hn', 'mine'], ['nl', 'mine', 1000]] },
        { hi: 'in low', hot: 'hi', set: { in: { rows: [r('a fact', 'ok'), r('topic', 'ok')] } }, note: { in: ['real questions', 'violet'] }, go: [['hi', 'req']] },
        { hi: 'near low', hot: 'nl', set: { near: { route: 'low' } }, note: { far: ['kept', 'sand'], low: ['all users', 'mint'] }, go: [['nl', 'back'], ['nl', 'back', 300], ['nl', 'back', 600]] },
        { hi: 'near far', hot: 'nf', set: { near: { route: 'far' } }, note: { far: ['all users', 'mint'], low: ['live check fails', 'danger'] }, go: [['nf', 'back'], ['nf', 'back', 300], ['nf', 'back', 600]] }] },
    { t: 'Pin, then roll out slowly', obj: { who: SAM, hub: CI, near: ['Cloud Run', 'post', { route: 'far' }], far: ['Old model', 'model'], low: ['New model', 'model', { mat: 'green' }], in: ['Pinned', 'form', { rows: [{}, {}, {}] }] },
      links: [SH, HI, HN, NF, NL], label: 'Sam pins the packages, the image and the model. A new model first answers copies of real questions, then it gets 10 percent of the users, and then all of them.',
      beats: [
        { hi: 'who in', hot: 'hi', set: { in: { rows: [r('code', 'ok'), r('image', 'ok'), r('model', 'ok')] } }, go: [['hi', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['hidden answers', 'violet'], far: ['all users', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'low', hot: 'nl nf', set: { near: { route: 'both' } }, note: { low: ['10% of users', 'sand'], far: ['90% of users', 'mint'] }, go: [['nl', 'back'], ['nf', 'back'], ['nf', 'back', 300], ['nf', 'back', 600]] },
        { hi: 'low', hot: 'nl', set: { near: { route: 'low' } }, note: { low: ['all users', 'mint'], far: ['kept', 'sand'] }, go: [['nl', 'back'], ['nl', 'back', 300], ['nl', 'back', 600]] }] },
    { t: 'How much pipeline do you need?', obj: { who: SAM, hub: CI, near: ['Eval gate', 'gate', { state: 'open' }], far: ['The team', 'person', { role: 'engineer', cut: 'pony', hair: '#5B3A2A', shirt: '#5E9698', skin: 'light' }], low: ['Customers', 'person', { role: 'customer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }], in: ['Fast tests', 'form', { rows: [r('lint', 'ok'), r('API', 'ok'), r('page', 'ok')] }] },
      links: [SH, HI, HN, NF, NL], label: 'A demo needs only fast tests. A bot for the team needs the eval and the gate. A bot for customers also needs a start without users and a way back.',
      beats: [
        { hi: 'who in', hot: 'sh hi', note: { in: ['a demo', 'sand'] }, go: [['hi', 'msg']] },
        { hi: 'near far', hot: 'hn nf', note: { near: ['the eval decides', 'violet'] }, go: [['hn', 'req'], ['nf', 'back', 1000]] },
        { hi: 'low', hot: 'nl', note: { low: ['no users first', 'mint'] }, go: [['nl', 'back']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var p = (F.move && F.move[s] || {})[k] || F[k]; O[k] = OUT[A.obj[k][1]](p[0], p[1]); });
    var links = A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[5] ? 'cut' : hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], phone: phone }, A.obj[k][2], opt[k]);
      if (A.obj[k][1] === 'model' && hi[k]) o.glow = true;
      if (A.obj[k][1] === 'person') o.face = (o.x < O.hub.x) ? 'right' : 'left';
      return DRAW[A.obj[k][1]](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of `in` at its left side, the note of a high thing at `far` above it; on the phone the note of `near` above it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in' && SIDE[kind]) { x = o.x - SIDE[kind][0] - wide(q.t) / 2; y = o.y + SIDE[kind][1]; }
      if (!phone && k === 'far' && HIGH[kind]) y = o.y - HIGH[kind];
      if (phone && k === 'near') y = o.y - TOP[kind];
      if (phone) x = Math.max(-172 + wide(q.t) / 2, Math.min(172 - wide(q.t) / 2, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d9', title: 'CI/CD: eval gates and deploy', level: 'Intermediate',
    legend: [['a change', '#f3b47f'], ['users', '#9fd28f'], ['key or new version', '#b79ce6'], ['results', '#efb041', 1], ['worse', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.187, "beats": [{"t": 0.5, "d": 3.949, "text": "Sam raises one number in the bot, to cut answers that are off topic."}, {"t": 5.199, "d": 3.533, "text": "Every unit test passes, but those tests fake the model."}, {"t": 9.482, "d": 5.405, "text": "So the pipeline has three loops: each pull request, each merge, and each night."}], "rule": ["insight", "Key idea", "Cheap checks often. Paid checks rarely."]}, {"dur": 17.747, "beats": [{"t": 0.5, "d": 4.955, "text": "Fast tests run on every pull request, with a fake model, so they cost nothing."}, {"t": 6.205, "d": 4.785, "text": "Sam changed a search setting, so the path filter starts the smoke eval too."}, {"t": 11.74, "d": 4.707, "text": "If only the read me changes, the filter skips the eval, and the merge stays open."}], "rule": ["warn", "The trap", "Filter the job, never the workflow. A skipped workflow never reports, so it blocks the merge."]}, {"dur": 21.384, "beats": [{"t": 0.5, "d": 4.365, "text": "The smoke eval has ten cases, and the change of Sam passes six."}, {"t": 5.615, "d": 4.371, "text": "The saved results of main show eight, so the change lost two cases."}, {"t": 10.736, "d": 5.174, "text": "One lost case can be chance, but two are too many, so the gate blocks it."}, {"t": 16.66, "d": 3.424, "text": "Sam reads the two cases, and puts the old number back."}], "rule": ["tip", "Rule", "Compare like with like: the same cases, the same model, the same number of tries."]}, {"dur": 14.636, "beats": [{"t": 0.5, "d": 4.435, "text": "Each pull request uses a small local model, so its evals are free."}, {"t": 5.685, "d": 4.221, "text": "The paid judge runs only at night, and its key has a monthly limit."}, {"t": 10.656, "d": 2.68, "text": "The pull request of a stranger gets no key at all."}], "rule": ["warn", "The trap", "The Default Workspace has no spend limit."]}, {"dur": 20.284, "beats": [{"t": 0.5, "d": 4.393, "text": "After the merge, the pipeline starts the new version, and no user sees it."}, {"t": 5.643, "d": 4.083, "text": "A smoke test asks it real questions, at an address of its own."}, {"t": 10.476, "d": 3.753, "text": "The answers are right, so all users move to the new version."}, {"t": 14.979, "d": 4.006, "text": "If the live check fails, the users go back to the old version at once."}], "rule": ["tip", "Rule", "Prove the new version before users see it."]}, {"dur": 22.621, "beats": [{"t": 0.5, "d": 5.208, "text": "Sam pins the packages, the image and the model, to ship what the pipeline tested."}, {"t": 6.458, "d": 5.262, "text": "A new model first answers a copy of real questions, and users never see those answers."}, {"t": 12.47, "d": 3.896, "text": "Then it gets a small share of the users, for example 10%."}, {"t": 17.115, "d": 4.206, "text": "If the votes, the errors and the cost stay good, it gets all users."}], "rule": ["next", "Rule", "Ship what you tested. Then give a new model to a few users first."]}, {"dur": 15.455, "beats": [{"t": 0.5, "d": 3.458, "text": "For a demo that only Sam uses, the fast tests are enough."}, {"t": 4.708, "d": 3.806, "text": "When the team uses the bot, the eval and the gate come in."}, {"t": 9.264, "d": 4.891, "text": "When customers use it, a new version starts with no users, and the old one stays ready."}], "rule": ["tip", "Rule", "Add a gate for each group of people that can get hurt."]}]} };
  window.LESSON_STAGE = keep;
})();
