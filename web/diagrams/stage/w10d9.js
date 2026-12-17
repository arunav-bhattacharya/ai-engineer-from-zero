/* w10d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d9 · CI/CD: eval gates and deploy: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The developer stands 8 cells along -V from the CI run (a conveyor). From the CI run, the gate sits 8 cells along U,
   the local model 8 cells along -U and the CI key 8 cells along V. From the gate, main's last results sit 8 cells
   along V and the image (a container) 8 cells along U. The new revision sits 8 cells along V from the image, the users
   8 more along V, and the old revision 8 cells along -U from the users, so the users reach both revisions on the axes.
   Each step is a run of beats (content/w10d9.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { dev: G.person(-392, 0), ci: G.conveyor(-280, -56, 4, 'V'), gate: G.gate(-168, 0), model: G.model(-392, -112), key: G.key(-168, -112),
    base: G.ledger(-56, -56), img: G.container(-56, 56), neu: G.app(56, 0), users: G.person(168, -56), old: G.app(56, -112) };
  var SAY = { x: -320, y: 118 };   // the developer's bubble, under the developer
  var R = function (i) { return { x: 316, y: -74 + i * 34 }; };   // the right column of notes
  var STEPS = [
    { t: 'Three loops: pull request, main, nightly', short: 'Fast checks', sec: 0 },
    { t: 'Fast checks fake the model', short: 'Path filters', sec: 1 },
    { t: 'Filter jobs, never the workflow', short: 'The gate', sec: 1 },
    { t: 'The gate compares with main', short: 'Cost and keys', sec: 2 },
    { t: 'Paid runs at night, with a capped key', short: 'Deploy', sec: 3 },
    { t: 'Deploy with no traffic, then prove it', short: 'Roll out', sec: 4 },
    { t: 'Pin versions, then roll out slowly', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, gate = 'open', items = ['blue', 'green'], rows = 4, pn = {};
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    if (s === 0) [function () { on('dev', 'ci'); heat('dc'); }, function () { on('ci', 'img'); heat('cg', 'gi', 'in'); }, function () { on('ci', 'model'); heat('cm', 'ck'); },
      function () { on('ci'); }][b]();
    if (s === 1) { cut.cm = 1; cut.ck = 1; [function () { on('ci'); heat('dc'); }, function () { on('ci'); }, function () { on('ci'); }, function () { on('ci'); }][b](); }
    if (s === 2) [function () { on('dev'); heat('dc'); }, function () { on('gate'); gate = 'closed'; pn.gate = ['required check: Pending', 'danger']; },
      function () { on('gate'); gate = 'closed'; pn.gate = ['required check: Pending', 'danger']; }, function () { on('gate', 'ci'); heat('cg'); pn.gate = ['evals job: skipped, success', 'mint']; }][b]();
    if (s === 3) [function () { on('base'); heat('gl'); }, function () { on('ci', 'model'); heat('cm'); }, function () { on('gate'); heat('gl', 'cg'); gate = 'closed'; },
      function () { on('gate'); gate = 'closed'; }][b]();
    if (s === 4) [function () { on('key', 'model'); heat('ck', 'cm'); }, function () { on('key'); heat('ck'); }, function () { on('dev', 'key'); cut.ck = 1; heat('dc'); },
      function () { on('key'); heat('ck'); }][b]();
    if (s === 5) [function () { on('img'); heat('gi'); }, function () { on('neu'); heat('in'); }, function () { on('neu'); heat('in'); }, function () { on('users', 'neu'); heat('nu'); }][b]();
    if (s === 6) [function () { on('img', 'neu'); }, function () { on('old', 'neu'); heat('ou'); }, function () { on('neu', 'users'); heat('ou', 'nu'); }, function () { on('users'); heat('ou', 'nu'); }][b]();
    if (s === 0 && b === 3) heat('dc', 'cg', 'cm', 'ck');

    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var C = function (a, z, id, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: v(id) }); };
    var L = { dc: C('dev', 'ci', 'dc'), cg: C('ci', 'gate', 'cg'), cm: C('ci', 'model', 'cm', 'both'), ck: C('ci', 'key', 'ck', 'both'), gl: C('gate', 'base', 'gl', 'both'),
      gi: C('gate', 'img', 'gi'), in: C('img', 'neu', 'in'), nu: C('users', 'neu', 'nu', 'both'), ou: C('users', 'old', 'ou', 'both') };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ents = D.App({ x: O.old.x, y: O.old.y, highlight: hi.old }) + D.Key({ x: O.key.x, y: O.key.y, highlight: hi.key }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Ledger({ x: O.base.x, y: O.base.y, rows: rows, highlight: hi.base }) + D.Person({ x: O.users.x, y: O.users.y, role: 'customer', face: 'left', highlight: hi.users }) +
      D.Conveyor({ x: O.ci.x, y: O.ci.y, cells: 4, axis: 'V', items: items, highlight: hi.ci }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: gate, highlight: hi.gate }) + D.App({ x: O.neu.x, y: O.neu.y, highlight: hi.neu }) +
      D.Container({ x: O.img.x, y: O.img.y, highlight: hi.img }) + D.Person({ x: O.dev.x, y: O.dev.y, role: 'person', face: 'right', highlight: hi.dev });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx, dy) { var p = pn[k] || [text, tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]) + (dy || 0), text: p[0], tone: p[1] }); };
    var newName = s === 5 ? ['image: tag = commit id', 'candidate: 0% traffic', 'candidate: 0% traffic', 'new revision: 100%'][b] : s === 6 && b >= 1 ? (b === 1 ? 'new: a copy, unseen' : 'new revision: 10%') : 'new revision';
    var over = name('dev', 'Developer') + name('ci', 'CI run') + name('gate', 'eval gate') + name('base', "main's results", 0, -4) + name('img', 'image') +
      name('neu', s === 5 && b === 0 ? 'new revision' : newName) + name('users', 'Users') + name('old', 'old revision', 0, -4) +
      P({ x: O.model.x + 64, y: O.model.y, text: 'local model', tone: tone('model') }) + P({ x: O.key.x + 70, y: O.key.y - 4, text: 'CI key', tone: tone('key') });

    var pk = '', anims = [];
    var say = function (text, tn, k, w) { return S({ x: SAY.x, y: SAY.y, text: text, tone: tn, tail: 'tl', max: w || 150, enter: now(k) }); };
    var note = function (i, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(i).x, y: R(i).y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    if (s === 0) {
      over += note(0, 'pull request: fast checks, smoke eval', 'sand', 0);
      if (at(1)) over += note(1, 'merge: build, deploy, test, switch on', 'mint', 1);
      if (at(2)) over += note(2, 'night: full suite, paid judge', 'violet', 2);
      if (at(3)) over += note(3, 'cheap things often, paid things rarely', 'mint', 3);
      if (now(0)) { over += say('open a pull request', 'ask', 0); go('dc', 'p', 'req'); }
      if (now(1)) { go('cg', 'a', 'req'); go('gi', 'b', 'mine', { delay: 900 }); go('in', 'c', 'mine', { delay: 1800 }); }
      if (now(2)) { go('cm', 'm', 'req'); go('ck', 'k', 'req', { delay: 400 }); }
    }
    if (s === 1) {
      over += note(0, 'ruff: syntax errors, unknown names', 'sand', 0);
      if (at(1)) over += note(1, 'test_app.py: fake search, fake tokens', 'mint', 1);
      if (at(2)) over += note(2, 'AppTest: the page, with no browser', 'mint', 2);
      if (at(3)) over += note(3, 'a fake model = a fake payment gateway', 'violet', 3);
      if (now(0)) go('dc', 'p', 'req');
    }
    if (s === 2) {
      if (now(0)) { over += say('edit README.md only', 'ask', 0); go('dc', 'p', 'req'); }
      over += note(0, 'paths: on the whole workflow', 'sand', 0);
      if (at(1)) over += note(1, 'a skipped workflow never reports', 'danger', 1);
      if (at(2)) over += note(2, 'the merge stays blocked', 'danger', 2);
      if (at(3)) over += note(3, 'filter the job: skipped = success', 'mint', 3);
      if (now(3)) go('cg', 'a', 'mine');
    }
    if (s === 3) {
      over += note(0, "main saves smoke results as an artifact", 'sand', 0);
      if (at(1)) over += note(1, 'same set, same model, one trial', 'mint', 1);
      if (at(2)) over += note(2, '7 of 10 pass, main had 9: blocked', 'danger', 2);
      if (at(3)) over += note(3, 'one flip: noise · two flips: a look', 'violet', 3);
      if (now(0)) go('gl', 'r', 'back', { back: true });
      if (now(1)) { go('cm', 'm', 'req'); go('cm', 'n', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('cg', 'a', 'req'); go('gl', 'r', 'back', { back: true, delay: 300 }); }
    }
    if (s === 4) {
      over += note(0, 'the paid judge: nightly only', 'sand', 0);
      if (at(1)) over += note(1, 'a CI workspace with a spend cap', 'mint', 1);
      if (at(2)) over += note(2, 'a fork gets no secrets', 'violet', 2);
      if (at(3)) over += note(3, 'Google Cloud: a short-lived token', 'mint', 3);
      if (now(2)) over += say('pull request from a fork', 'ask', 2);
      if (now(0)) go('ck', 'k', 'req');
      if (now(2)) go('dc', 'p', 'poison');
    }
    if (s === 5) {
      over += note(0, 'build once, for linux/amd64', 'sand', 0);
      if (at(1)) over += note(1, 'deploy with no traffic, tag candidate', 'mint', 1);
      if (at(2)) over += note(2, 'smoke.py asks the tag URL', 'mint', 2);
      if (at(3)) over += note(3, 'live check fails → back to old', 'violet', 3);
      if (now(0)) go('gi', 'b', 'mine');
      if (now(1)) go('in', 'c', 'mine');
      if (now(2)) { go('in', 'q', 'req'); go('in', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('nu', 'u', 'req'); go('nu', 'w', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 6) {
      over += note(0, 'pin the lock file, digest, model id', 'sand', 0);
      if (at(1)) over += note(1, 'shadow: users see only old answers', 'mint', 1);
      if (at(2)) over += note(2, 'canary: 10% to the new revision', 'mint', 2);
      if (at(3)) over += note(3, 'watch thumbs, stops, errors and cost', 'violet', 3);
      if (now(1)) { go('ou', 'u', 'req'); go('ou', 'v', 'back', { back: true, delay: 1000 }); }
      if (now(2) || now(3)) { go('ou', 'u', 'req'); go('nu', 'w', 'req', { delay: 500 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A CI/CD pipeline on an isometric floor. A developer opens a pull request into a CI run. The run uses a local model and a CI key, and an eval gate compares results with main. Past the gate, an image deploys as a new revision, next to the old revision that users reach.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[['Fast checks', 'Build and deploy', 'Full suite, judge', 'All three'][b], 'good'], [b === 2 ? 'Yes, at night' : 'No', b === 2 ? 'warn' : 'good'], [b === 1 ? 'Yes, after checks' : 'No', 'good']],
      [['Lint and unit tests', 'good'], ['No', 'good'], ['No', 'good']],
      [[b < 3 ? 'Nothing: Pending' : 'Fast checks', b < 3 ? 'warn' : 'good'], ['No', 'good'], [b < 3 ? 'Blocked' : 'Yes', b < 3 ? 'warn' : 'good']],
      [['The smoke eval', 'good'], ['No', 'good'], [b < 2 ? 'Not yet' : 'Blocked', b < 2 ? 'warn' : 'warn']],
      [[b === 2 ? 'A fork: no secrets' : 'The nightly suite', 'good'], [b === 2 ? 'No' : 'Yes, capped', b === 2 ? 'good' : 'warn'], ['No', 'good']],
      [['The deploy job', 'good'], ['No', 'good'], [b < 3 ? 'Not yet: 0% traffic' : 'Yes', b < 3 ? 'warn' : 'good']],
      [['A model change', 'good'], [b < 2 ? 'Shadow calls' : 'Canary calls', 'warn'], [b === 1 ? 'Only old answers' : b === 0 ? 'Not yet' : '10% see it', b === 0 ? 'warn' : 'good']]
    ][s];
    return [['What runs now?', C[0][0], C[0][1]], ['Does it spend money?', C[1][0], C[1][1]], ['Do users get it?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d9', title: 'CI/CD: eval gates and deploy', level: 'Intermediate',
    legend: [['change or request', '#f3b47f'], ['result', '#9fd28f'], ['blocked', '#e5534b'], ['release', '#b79ce6']],
    viewBox: [-440, -177, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 31.795, "beats": [{"t": 0.5, "d": 8.026, "text": "A developer opens a pull request. CI runs fast checks with no model, then a smoke eval if an AI file changed."}, {"t": 9.276, "d": 7.795, "text": "A merge to main runs the same checks. Then the image is built, deployed with no traffic, tested from outside and switched on."}, {"t": 17.821, "d": 5.929, "text": "Every night, the full suite runs with three trials and the paid judge, a second model that grades answers."}, {"t": 24.5, "d": 5.995, "text": "Cheap, fast things run often. Slow and paid things run only when they can change the outcome."}], "rule": ["insight", "Key idea", "Cheap checks often. Paid checks rarely."]}, {"dur": 31.446, "beats": [{"t": 0.5, "d": 7.178, "text": "The test job never calls a model. Ruff, a fast Python linter, catches syntax errors and unknown names."}, {"t": 8.428, "d": 9.186, "text": "test_app.py swaps search and the model for fakes. It checks the event order, the error event, a refusal and the feedback line."}, {"t": 18.365, "d": 4.494, "text": "The page tests drive the chat page with AppTest and a fake stream, with no browser."}, {"t": 23.609, "d": 6.538, "text": "Faking the model is the same move as faking a payment gateway. It tests your code, and it costs nothing."}], "rule": ["tip", "Rule", "Fake the model in unit tests."]}, {"dur": 28.237, "beats": [{"t": 0.5, "d": 7.567, "text": "A pull request edits only the README. The workflow has paths: on its trigger, so it runs only for AI files."}, {"t": 8.817, "d": 5.429, "text": "The workflow is skipped, so it never reports. GitHub still waits for the required check."}, {"t": 14.996, "d": 3.916, "text": "The required check stays Pending, and the merge stays blocked."}, {"t": 19.663, "d": 7.275, "text": "So filter the job, never the workflow. A job skipped by an if condition reports success, and the merge goes through."}], "rule": ["warn", "Trap", "A skipped workflow blocks the merge."]}, {"dur": 30.257, "beats": [{"t": 0.5, "d": 7.368, "text": "On every push to main, the evals job saves its smoke results as an artifact. That file is the baseline."}, {"t": 8.618, "d": 6.745, "text": "A pull request downloads the results from main and runs the same smoke set, with the same model and one trial."}, {"t": 16.113, "d": 6.617, "text": "Seven of ten cases pass, and main had nine. Two fewer cases pass, so gate.py blocks the merge."}, {"t": 23.48, "d": 5.478, "text": "One case can flip by chance on ten cases. Two flips in the same direction deserve a look."}], "rule": ["tip", "Rule", "Compare like with like."]}, {"dur": 31.069, "beats": [{"t": 0.5, "d": 6.874, "text": "The paid judge runs only at night. Pull requests use code checks on the local model, so they cost nothing."}, {"t": 8.124, "d": 7.288, "text": "The nightly key belongs to a CI workspace with a monthly spend cap. The Default Workspace cannot have one."}, {"t": 16.161, "d": 5.548, "text": "A pull request from a fork gets no secrets. A stranger cannot read your key."}, {"t": 22.459, "d": 7.31, "text": "For Google Cloud, store no key at all. GitHub gives the job a short-lived token, and Google trades it for short-lived credentials."}], "rule": ["warn", "Trap", "The Default Workspace has no spend limit."]}, {"dur": 29.236, "beats": [{"t": 0.5, "d": 6.492, "text": "The deploy job builds the image once, for linux/amd64, and tags it with the commit id."}, {"t": 7.742, "d": 6.397, "text": "It deploys a new revision with no traffic and the tag candidate. Users still see the old revision."}, {"t": 14.889, "d": 6.076, "text": "smoke.py asks the candidate URL real questions, such as a known fact and an off-topic one."}, {"t": 21.715, "d": 6.221, "text": "Then all traffic moves to the new revision. If the live check fails, traffic goes back to the old one."}], "rule": ["tip", "Rule", "Prove the revision before users see it."]}, {"dur": 30.426, "beats": [{"t": 0.5, "d": 7.475, "text": "Pin every layer: the lock file, the image digest and the model id. What you tested is what you ship."}, {"t": 8.725, "d": 7.024, "text": "A new model first gets shadow traffic. It answers a copy of real questions, and users see only the old answers."}, {"t": 16.499, "d": 5.343, "text": "Then a canary: the new revision gets a small share of traffic, such as 10%."}, {"t": 22.592, "d": 6.534, "text": "Watch the thumbs, the stops, the errors and the cost. Then send it all traffic, or roll back."}], "rule": ["next", "Rule", "Test what you ship. Ship what you tested."]}]} };
  window.LESSON_STAGE = keep;
})();
