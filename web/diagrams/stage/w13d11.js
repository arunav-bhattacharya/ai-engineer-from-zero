/* w13d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d11 · Portfolio workshop: check each project in a clean folder. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - The left pair: your repo (docs, top) and the project picker (form, bottom). Both feed the manifest (form) on the
     left vertex: the repo gives files, the picker gives the chosen projects.
   - The manifest sends only the listed files on V to the clean folder (container), the folder runs the five checks
     (form; four rows, the last one is docs and keys) on U, and a pass reaches the reviewer (person) on U in the lower right.
   - A first draft (receipt, bottom middle) goes on V straight to the checks in the last step. A key (top right) marks
     the secrets check.
   Each step is a run of beats (content/w13d11.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    repo: G.docs(-224, -56), pick: G.form(-224, 56), man: G.form(-112, 0), clean: G.container(0, -56), checks: G.form(112, 0),
    rev: G.person(224, 56), draft: G.receipt(0, 56), key: G.key(224, -56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: '"It works on my machine" is not a portfolio', short: 'Choose projects', sec: 0 },
    { t: 'Choose two or three projects', short: 'Clean folder', sec: 1 },
    { t: 'A clean folder that cannot see your repo', short: 'Five checks', sec: 2 },
    { t: 'Results, documentation and secrets', short: 'A first draft', sec: 3 },
    { t: 'A first draft that fails five checks', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['rev'], ['rev'], ['repo'], ['repo']], [['pick'], ['pick'], ['pick'], ['man']], [['clean'], ['clean'], ['checks'], ['clean', 'man']],
      [['checks'], ['checks'], ['key'], ['rev']], [['draft'], ['draft'], ['draft', 'key'], ['checks']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['cr'], ['cr'], [], []], [['pm'], ['pm'], ['pm'], ['rm', 'pm']], [['mc'], ['mc'], ['cc'], ['cc']],
      [['cc'], ['cc'], ['cc'], ['cr']], [['dc'], ['dc'], ['dc'], ['dc']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (id === 'dc') return s === 4 ? (hot[id] ? 'solid' : 'dashed') : 'off';
      if (s === 0 && (id === 'pm' || id === 'rm' || id === 'mc')) return 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      rm: D.Connect(O.repo, O.man, { id: 'rm', variant: v('rm') }),
      pm: D.Connect(O.pick, O.man, { id: 'pm', variant: v('pm') }),
      mc: D.Connect(O.man, O.clean, { id: 'mc', variant: v('mc') }),
      cc: D.Connect(O.clean, O.checks, { id: 'cc', variant: v('cc') }),
      cr: D.Connect(O.checks, O.rev, { id: 'cr', variant: v('cr') }),
      dc: D.Connect(O.draft, O.checks, { id: 'dc', variant: v('dc') })
    };
    if (s !== 4) delete L.dc;   // the draft exists only in the last step
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var draftMode = s === 4;
    var ok = s === 3 && at(3);
    var checkRows = ['deps', 'results', 'tests', 'docs, keys'].map(function (n, i) {
      var mark = null;
      if (draftMode && at(1)) mark = i === 0 || (at(2) && true) || at(3) ? 'bad' : null;
      else if (s === 2 && at(2)) mark = i === 2 ? 'bad' : 'ok';
      else if (s === 3) mark = (b === 0 && i <= 1) || (b === 1 && i <= 3) || at(2) ? 'ok' : null;
      return { label: n, mark: mark };
    });
    var pickRows = [{ label: 'helper', mark: s >= 1 ? 'ok' : null }, { label: 'retrieval', mark: s >= 1 && (s > 1 || at(1)) ? 'ok' : null },
      { label: 'research', mark: s === 1 && b === 2 ? 'bad' : s >= 2 ? 'ok' : null }];
    var ents =
      D.Docs({ x: O.repo.x, y: O.repo.y, highlight: hi.repo }) +
      (s >= 3 ? D.Key({ x: O.key.x, y: O.key.y, highlight: hi.key }) : '') +
      D.Container({ x: O.clean.x, y: O.clean.y, mat: s >= 2 ? 'green' : 'blue', label: 'clean', highlight: hi.clean, dim: s < 2 }) +
      D.Form({ x: O.man.x, y: O.man.y, title: 'manifest', rows: [{ label: 'files' }, { label: 'deps' }, { label: 'results' }], highlight: hi.man, dim: s === 0 }) +
      D.Form({ x: O.checks.x, y: O.checks.y, title: 'checks', rows: checkRows, highlight: hi.checks, dim: s < 2 }) +
      D.Form({ x: O.pick.x, y: O.pick.y, title: 'projects', rows: pickRows, highlight: hi.pick }) +
      (s === 4 ? D.Receipt({ x: O.draft.x, y: O.draft.y, lines: 3, total: 'draft', highlight: hi.draft, enter: now(0) }) : '') +
      D.Person({ x: O.rev.x, y: O.rev.y, role: 'engineer', face: 'left', highlight: hi.rev });
    var NAMES = {
      repo: s === 0 && at(2) ? 'Laptop: editable install' : 'Your repo', pick: 'Choose 2 or 3', man: 'Manifest',
      clean: s >= 2 ? 'Clean folder: python -S' : 'Clean folder', checks: draftMode && at(3) ? 'Draft: 5 of 5 fail' : ok ? '3 of 3 pass' : 'Five checks',
      rev: 'Reviewer', draft: 'First draft', key: 'No keys, no .env'
    };
    if (s !== 4) delete NAMES.draft;
    if (s < 3) delete NAMES.key;
    var TONE = { rev: s === 0 && at(1) ? 'danger' : null, checks: draftMode && at(3) ? 'danger' : ok ? 'mint' : null, repo: s === 0 && at(2) ? 'sand' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Copy, then run the first command', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'ModuleNotFoundError', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'Every course file importable', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'Passes for you, fails for them', 'danger');
      if (now(0)) go('cr', 'q', 'back', { duration: 900, back: true });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Three projects in the course', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'Capstone always; retrieval short', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], 'Research: after E4 and E5', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'Files, deps, result lines, README', 'mint');
      if (now(3)) { go('rm', 'f', 'msg', { duration: 800 }); go('pm', 'p', 'msg', { duration: 800 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Only the listed files arrive', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], '-S: the repo is out of reach', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Scan ok, one test fails', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'importlib hid a file', 'sand');
      if (now(0)) go('mc', 'f', 'msg', { duration: 900 });
      if (now(2)) go('cc', 'x', 'poison', { duration: 900 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Result lines print in the clean run', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'README quotes them word for word', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Keys come from the environment', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'helper, retrieval, research: PASS', 'mint');
      if (now(3)) go('cr', 'a', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'A first draft of the retrieval project', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Undeclared package, missing file', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Key in code, .env, two sections', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Fix deps first; check every push', 'sand');
      if (now(0)) go('dc', 'd', 'poison', { duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Your repo and a project picker feed a manifest. The manifest sends only the listed files to a clean folder, which runs five checks; a pass reaches a reviewer. A first draft goes straight to the checks and fails.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Does it run for a reviewer?', ['Testing', 'No', 'Laptop hides it', 'Only for you'][b], b === 0 ? 'warn' : 'bad'],
      ['How many projects?', ['3 options', '2 now', 'Third after E5', 'Each with a manifest'][b], 'good'],
      ['Can the repo fill a gap?', ['No', 'No: -S', 'Scan says ok', 'Clean run finds it'][b], b === 2 ? 'warn' : 'good'],
      ['Do all three pass?', ['Results ok', 'Docs ok', 'No secrets', 'Yes: 3 of 3'][b], 'good'],
      ['Does the draft pass?', ['Checking', 'No: deps', 'No: secrets', 'No: 5 fail'][b], b === 0 ? 'warn' : 'bad']
    ][s];
    return [
      ['Where does it run?', s < 2 ? 'Your laptop' : 'A clean folder', s < 2 ? 'bad' : 'good'],
      ['What lists the project?', s === 0 ? 'Nothing yet' : 'The manifest', s === 0 ? 'warn' : 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w13d11', title: 'Portfolio workshop: check each project in a clean folder', level: 'Intermediate',
    legend: [['files', '#efb041', 1], ['failure', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.652, "beats": [{"t": 0.5, "d": 3.698, "text": "A reviewer copies your project and runs the first command in the README."}, {"t": 4.948, "d": 3.588, "text": "ModuleNotFoundError. The reviewer closes the tab."}, {"t": 9.286, "d": 5.798, "text": "On your laptop, the same project works. An editable install puts the whole course folder on the path."}, {"t": 15.833, "d": 4.518, "text": "So a project that forgets a file still passes for you, and fails for everyone else."}], "rule": ["warn", "The trap", "Your laptop can import files that your repo does not list."]}, {"dur": 22.551, "beats": [{"t": 0.5, "d": 1.952, "text": "Three projects come from this course."}, {"t": 3.202, "d": 5.503, "text": "The capstone helper is always in. The retrieval project adds a short second piece."}, {"t": 9.454, "d": 5.21, "text": "The research project unlocks after the two research lessons, because it quotes their results."}, {"t": 15.415, "d": 5.836, "text": "Each project has a manifest: files, pinned dependencies, result lines, tests and README."}], "rule": ["next", "Rule", "The manifest is the project; nothing else is."]}, {"dur": 26.751, "beats": [{"t": 0.5, "d": 3.996, "text": "The checker copies only the files in the manifest into a new, empty folder."}, {"t": 5.246, "d": 7.947, "text": "Python runs there with the S flag. The editable install never loads, so the repo is out of reach."}, {"t": 13.942, "d": 4.127, "text": "The first helper run passes the import scan, but one test fails."}, {"t": 18.819, "d": 6.632, "text": "The check file loads the starter by name at run time. The manifest forgot it, and only the clean run noticed."}], "rule": ["next", "Rule", "Run the project where the rest of the repo is not importable."]}, {"dur": 21.859, "beats": [{"t": 0.5, "d": 4.49, "text": "Each result command runs in the clean folder and must print its result line."}, {"t": 5.74, "d": 4.6, "text": "The README must have four sections, and quote each result line word for word."}, {"t": 11.09, "d": 4.646, "text": "The secrets check looks for keys in the code, private key blocks and env files."}, {"t": 16.486, "d": 4.073, "text": "Three projects, five checks each. All three pass."}], "rule": ["insight", "Key idea", "A number in a README is a claim; the clean run is its evidence."]}, {"dur": 23.519, "beats": [{"t": 0.5, "d": 2.86, "text": "Now a first draft of the retrieval project."}, {"t": 4.11, "d": 4.574, "text": "It imports a package that it never declares, and a file that it never includes."}, {"t": 9.435, "d": 6.276, "text": "It keeps a key in the code and an env file in the folder. Its README skips two sections."}, {"t": 16.461, "d": 5.758, "text": "Five checks fail. Fix the dependencies first, then run the checker before every push."}], "rule": ["insight", "Key idea", "Fix the dependencies first, then the rest."]}]} };
  window.LESSON_STAGE = keep;
})();
