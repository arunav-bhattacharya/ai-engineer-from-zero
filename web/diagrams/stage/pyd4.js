/* pyd4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd4 · Projects and tooling: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: a Python file (an App). Its four spokes run 10 cells along U and V: NW -(U)-> hub (pyproject.toml, the repo,
   a module or a .env file), NE -(-V)-> hub (You, a teammate or a test file), hub -(-V)-> SW (uv.lock, a key or a result),
   hub -(U)-> SE (.venv, a result or the tests). The import step puts a Signpost 6 cells down U, with routes of 8 cells
   to the folder of the script (V) and to .venv (U): .venv stands at the end of that route. The guard step puts a Gate
   5 cells down U, then its result.
   The stage centre is the middle of the objects (x -20). Notes stand in two columns 270 px either side of it, mostly on
   the top band, as pairs on one row (the direct run faces the import); a step's odd note stands on the centre line.
   Each step is a run of beats (content/pyd4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    app: G.app(-84, -14),
    neP: G.person(56, -84), neF: G.form(56, -84),
    nwD: G.docs(-224, -84), nwP: G.person(-224, -84), nwR: G.receipt(-224, -84),
    swR: G.receipt(-224, 56), swC: G.card(-224, 56),
    seT: G.tool(56, 56), seR: G.receipt(56, 56), seF: G.form(56, 56),
    or: G.signpost(0, 28), up: G.docs(112, -28), dn: G.tool(112, 84), gate: G.gate(-14, 21)
  };
  var CX = -20, LX = CX - 270, RX = CX + 270, TOP = [-160, -132], MID = [-40, -10, 20, 50];
  var STEPS = [
    { t: 'It runs on one Mac only', short: 'uv add', sec: 0 },
    { t: 'uv add writes two files', short: 'uv sync', sec: 1 },
    { t: 'uv sync fills the toolbox', short: 'Imports', sec: 1 },
    { t: 'An import searches a path', short: 'The guard', sec: 2 },
    { t: 'The main guard', short: 'Settings', sec: 3 },
    { t: 'Settings from the environment', short: 'pytest', sec: 4 },
    { t: 'pytest checks every machine', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {}, E = [], over = '', pk = '', anims = [];
    var link = function (id, a, c, o) { L[id] = D.Connect(a, c, Object.assign({ id: id }, o || {})); };
    var put = function (o, svg, fade) { E.push([o.y, o.x, fade ? '<g opacity=".4">' + svg + '</g>' : svg]); };
    var name = function (o, text, tone) { over += P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var nt = function (x, y, text, tone, k) { over += note(x, y, text, tone, k); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var app = function (text, hi, tone) { put(O.app, D.App({ x: O.app.x, y: O.app.y, highlight: hi })); name(O.app, text, hi ? (tone || 'mint') : 'plain'); };
    var venv = function (text, hi, tone, fade, enter, o) {  // o: where it stands, SE of the hub unless a route ends elsewhere
      o = o || O.seT; put(o, D.Tool({ x: o.x, y: o.y, highlight: hi, enter: enter }), fade); name(o, text, tone || (hi ? 'mint' : 'plain'));
    };
    var who = function (text, role, hi) { put(O.neP, D.Person({ x: O.neP.x, y: O.neP.y, role: role, face: 'left', highlight: hi })); name(O.neP, text, hi ? 'mint' : 'plain'); };

    if (s === 0) {  // your Mac runs; a teammate's Mac fails
      var theirs = at(1);
      link('na', O.neP, O.app, { heads: 'both', variant: 'dashed' }); link('ae', O.app, O.seT, { variant: theirs ? 'off' : 'solid' });
      if (theirs) link('ra', O.nwD, O.app, {});
      app(theirs ? 'app.py · their Mac' : 'app.py · your Mac', now(2), 'danger');
      who(theirs ? 'a teammate' : 'You', theirs ? 'person' : 'engineer', now(0) || now(1));
      venv(theirs ? 'their .venv: no httpx' : 'your .venv: httpx', !theirs || now(2), theirs ? 'danger' : 'mint', theirs);
      if (theirs) { put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(1) || now(3), enter: now(1) })); name(O.nwD, at(3) ? 'the repo: code, and no list' : 'the repo, cloned', now(3) ? 'danger' : 'plain'); }
      nt(CX, TOP[0], 'import httpx', 'violet', 0);  // the line over the stage, its error under it, the cause as a pair beside it
      if (at(2)) nt(CX, 150, "ModuleNotFoundError: No module named 'httpx'", 'danger', 2);
      if (at(3)) { nt(LX, MID[2], 'your Mac: pip install httpx', 'sand', 3); nt(RX, MID[2], 'recorded in no file', 'danger', 3); }
      if (now(0)) { go('na', 'r', 'req', { back: true }); go('ae', 'h', 'back', { delay: 1200 }); }
      if (now(1)) go('ra', 'c', 'write', { duration: 1400 });
      if (now(2)) { go('na', 'r', 'req', { back: true }); go('ae', 'x', 'poison', { delay: 1200 }); }
    }
    if (s === 1) {  // uv add on your Mac
      link('na', O.neP, O.app, { heads: 'both', variant: 'dashed' }); link('ae', O.app, O.seT, {});
      if (at(1)) link('pa', O.nwD, O.app, {});
      if (at(2)) link('al', O.app, O.swR, {});
      app('app.py · your Mac', now(0));
      who('You', 'engineer', now(0));
      venv(at(3) ? '.venv: httpx installed' : '.venv', now(3), null, !at(3), now(3));
      if (at(1)) { put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(1), enter: now(1) })); name(O.nwD, 'pyproject.toml: the list', now(1) ? 'mint' : 'plain'); }
      if (at(2)) { put(O.swR, D.Receipt({ x: O.swR.x, y: O.swR.y, lines: 3, total: '0.28.1', highlight: now(2), enter: now(2) })); name(O.swR, 'uv.lock: the receipt', now(2) ? 'mint' : 'plain'); }
      nt(LX, TOP[0], 'uv add httpx', 'violet', 0);
      if (at(1)) nt(LX, TOP[1], 'dependencies = ["httpx>=0.28.1"]', 'plain', 1);
      if (at(2)) nt(RX, TOP[0], 'uv.lock: exact versions, httpx and all it needs', 'plain', 2);
      if (at(3)) nt(RX, TOP[1], '.venv: the toolbox of this project', 'mint', 3);
      if (now(0)) go('na', 'r', 'req', { back: true });
      if (now(1)) go('pa', 'w', 'write', { back: true });
      if (now(2)) go('al', 'w', 'write');
      if (now(3)) go('ae', 'h', 'back');
    }
    if (s === 2) {  // uv sync on their Mac
      link('na', O.neP, O.app, { heads: 'both', variant: 'dashed' }); link('pa', O.nwD, O.app, {}); link('al', O.app, O.swR, {});
      link('ae', O.app, O.seT, { variant: at(2) ? 'solid' : 'off' });
      app('app.py · their Mac', now(3));
      who('a teammate', 'person', now(1));
      put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(0) })); name(O.nwD, 'pyproject.toml · in git', now(0) ? 'mint' : 'plain');
      put(O.swR, D.Receipt({ x: O.swR.x, y: O.swR.y, lines: 3, total: '0.28.1', highlight: now(0) || now(2) })); name(O.swR, 'uv.lock · in git', now(0) || now(2) ? 'mint' : 'plain');
      venv(at(2) ? '.venv: filled from uv.lock' : '.venv: never in git', now(2), now(0) ? 'danger' : null, !at(2), now(2));
      nt(LX, TOP[0], 'commit: pyproject.toml and uv.lock', 'mint', 0); nt(RX, TOP[0], 'never commit: .venv', 'danger', 0);
      if (at(1)) nt(LX, TOP[1], 'git pull, then uv sync', 'violet', 1);
      if (at(2)) nt(RX, TOP[1], 'the same versions, exactly', 'mint', 2);
      if (at(3)) nt(CX, 166, 'uv run python app.py → it runs', 'mint', 3);
      if (now(1)) go('na', 'r', 'req', { back: true });
      if (now(2)) { go('al', 'l', 'write', { back: true }); go('ae', 'h', 'back', { delay: 1200 }); }
      if (now(3)) { go('na', 'r', 'req', { back: true }); go('ae', 'h', 'back', { delay: 1200 }); }
    }
    if (s === 3) {  // an import runs a file, and searches sys.path
      link('ma', O.nwD, O.app, { variant: now(3) ? 'off' : 'solid' });
      if (at(1)) { link('ao', O.app, O.or, { variant: now(3) ? 'off' : 'solid' }); link('ou', O.or, O.up, {}); link('od', O.or, O.dn, { variant: now(3) ? 'off' : 'solid' }); }
      app('use_fees.py', now(0) || now(3), now(3) ? 'danger' : 'mint');
      put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(0) })); name(O.nwD, 'pya/billing/fees.py', now(0) ? 'mint' : 'plain');
      if (at(1)) {
        put(O.or, D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: '1st', on: true }, { dir: 'U', label: '2nd', on: !at(2) }], highlight: now(1) }));
        over += P({ x: O.or.x - 40, y: O.or.y + 70, text: 'sys.path, in order', tone: now(1) ? 'mint' : 'plain' });  // clear of the signpost's base
        put(O.up, D.Docs({ x: O.up.x, y: O.up.y, highlight: now(2) })); name(O.up, at(2) ? 'json.py · your notes' : 'the folder of the script', now(2) ? 'danger' : 'plain');
        venv('.venv: the libraries', now(1), null, at(2), false, O.dn);
      }
      // the import, over fees.py | the hidden json, over json.py; the bare run on the side with fewer objects
      nt(LX, TOP[0], 'from pya.billing.fees import late_fee', 'violet', 0); nt(LX, TOP[1], 'runs fees.py, top to bottom, once', 'sand', 0);
      if (at(2)) { nt(RX, TOP[0], 'import json → your notes file', 'danger', 2); nt(RX, TOP[1], "no attribute 'loads'", 'danger', 2); }
      if (at(3)) nt(LX, 150, "python3 use_fees.py → No module named 'pya'", 'danger', 3);
      if (now(0)) go('ma', 'w', 'write', { back: true, duration: 1400 });
      if (now(1)) { go('ao', 'q', 'req', { duration: 800 }); go('ou', 'a', 'req', { duration: 800, delay: 800 }); go('od', 'b', 'req', { duration: 800, delay: 1700 }); }
      if (now(2)) { go('ao', 'q', 'req', { duration: 800 }); go('ou', 'x', 'poison', { duration: 800, delay: 800 }); }
      if (now(3)) go('ma', 'x', 'poison', { back: true });
    }
    if (s === 4) {  // the __main__ guard
      var direct = now(1) || now(2), open = now(2);
      link('ya', O.nwP, O.app, { variant: direct ? 'solid' : 'dashed' }); link('ta', O.neF, O.app, { variant: direct ? 'dashed' : 'solid' });
      link('ag', O.app, O.gate, {}); link('gc', O.gate, O.seR, { variant: open ? 'solid' : 'off' });
      app('fees.py', true, 'violet');
      put(O.nwP, D.Person({ x: O.nwP.x, y: O.nwP.y, role: 'engineer', face: 'right', highlight: direct })); name(O.nwP, 'You: a direct run', direct ? 'mint' : 'plain');
      put(O.neF, D.Form({ x: O.neF.x, y: O.neF.y, title: 'test', rows: [{ label: 'import' }, { label: 'fees' }], highlight: !direct })); name(O.neF, 'a test imports fees', !direct ? 'mint' : 'plain');
      put(O.gate, D.Gate({ x: O.gate.x, y: O.gate.y, arm: '-V', state: open ? 'open' : 'closed', highlight: at(2) }));
      over += P({ x: O.gate.x - 46, y: O.gate.y + 67, text: 'the main guard', tone: at(2) ? 'mint' : 'plain' });
      put(O.seR, D.Receipt({ x: O.seR.x, y: O.seR.y, lines: 2, total: '6.0', highlight: open }), !open); name(O.seR, open ? 'quick check: 6.0' : 'quick check: silent', open ? 'mint' : 'plain');
      // the direct run (over You) faces the import (over the test)
      nt(RX, TOP[0], '__name__ == "pya.billing.fees"', now(0) ? 'violet' : 'plain', 0);
      if (at(1)) nt(LX, TOP[0], '__name__ == "__main__"', now(1) || now(2) ? 'violet' : 'plain', 1);
      if (at(2)) nt(LX, TOP[1], 'if __name__ == "__main__":', 'mint', 2);
      if (at(3)) nt(RX, TOP[1], 'through an import: no quick check', 'mint', 3);
      if (now(0) || now(3)) { go('ta', 'i', 'req'); go('ag', 'n', 'req', { delay: 1200, duration: 900 }); }
      if (direct) { go('ya', 'r', 'req'); go('ag', 'n', 'req', { delay: 1200, duration: 900 }); }
      if (open) go('gc', 'c', 'back', { delay: 2100, duration: 900 });
    }
    if (s === 5) {  // settings from the environment
      link('ae', O.app, O.seR, {});
      if (at(2)) link('ea', O.nwD, O.app, {});
      if (at(3)) link('ka', O.swC, O.app, { variant: 'dashed' });
      app('settings.py', now(0));
      put(O.seR, D.Receipt({ x: O.seR.x, y: O.seR.y, lines: 2, total: now(1) ? 'KeyError' : 'test', highlight: now(1) || now(2), enter: now(1) }), !at(1));
      name(O.seR, at(2) ? "REGION: 'test'" : at(1) ? "KeyError: 'REGION'" : 'REGION: unset', now(1) ? 'danger' : now(2) ? 'mint' : 'plain');
      if (at(2)) { put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(2), enter: now(2) })); name(O.nwD, 'pya/demo.env', now(2) ? 'mint' : 'plain'); }
      if (at(3)) { put(O.swC, D.Card({ x: O.swC.x, y: O.swC.y, mask: true, last4: '7f3a', highlight: true, enter: now(3) })); name(O.swC, 'API keys: in the Keychain', 'mint'); }
      nt(RX, TOP[0], 'os.getenv("PAYMENTS_TIMEOUT", "5") → "5"', now(0) ? 'mint' : 'plain', 0);
      if (at(1)) nt(RX, TOP[1], 'os.environ["REGION"] → KeyError', now(1) ? 'danger' : 'plain', 1);
      if (at(2)) nt(LX, TOP[0], 'uv run --env-file pya/demo.env …', 'violet', 2);
      if (at(3)) nt(LX, TOP[1], '.env: only safe settings, never keys', 'mint', 3);
      if (now(1)) go('ae', 'x', 'poison');
      if (now(2)) { go('ea', 'w', 'write'); go('ae', 'v', 'back', { delay: 1200 }); }
      if (now(3)) go('ka', 'k', 'msg', { duration: 1400 });
    }
    if (s === 6) {  // pytest
      link('na', O.neP, O.app, { heads: 'both', variant: 'dashed' }); link('at', O.app, O.seF, {});
      if (at(3)) { link('la', O.nwR, O.app, {}); link('ar', O.app, O.swR, {}); }
      var marks = now(0) ? [] : now(1) ? ['ok', 'bad', 'ok', 'ok'] : ['ok', 'ok', 'ok', 'ok'];
      app('fees.py', false);
      who('You: uv run pytest -q', 'engineer', now(3));
      put(O.seF, D.Form({ x: O.seF.x, y: O.seF.y, title: 'tests', rows: ['on_time', 'capped', 'table', 'text'].map(function (l, i) { return { label: l, mark: marks[i] }; }), highlight: !now(3) }));
      name(O.seF, 'test_billing_fees.py', now(1) ? 'danger' : !now(3) ? 'mint' : 'plain');
      if (at(3)) {
        put(O.nwR, D.Receipt({ x: O.nwR.x, y: O.nwR.y, lines: 3, total: '0.28.1' })); name(O.nwR, 'uv.lock: the same set');
        put(O.swR, D.Receipt({ x: O.swR.x, y: O.swR.y, lines: 2, total: '6 passed', highlight: true, enter: true })); name(O.swR, '6 passed, on any Mac', 'mint');
      }
      nt(RX, TOP[0], 'def test_fee_is_capped():', 'violet', 0); nt(RX, TOP[1], '    assert late_fee(10_000.0, 5) == 25.0', 'plain', 0);
      if (at(1)) nt(LX, TOP[0], 'a failure shows both sides: 25.0 == 20.0', 'danger', 1);
      if (at(2)) nt(LX, TOP[1], 'parametrize: one test per row · pytest.raises', 'violet', 2);
      if (now(0)) go('at', 't', 'req', { back: true });
      if (now(1)) go('at', 'x', 'poison', { back: true });
      if (now(2)) go('at', 't', 'back', { back: true });
      if (now(3)) { go('na', 'r', 'req', { back: true }); go('ar', 'p', 'back', { delay: 1200 }); }
    }
    E.sort(function (a, c) { return a[0] - c[0] || a[1] - c[1]; });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { links: links, ents: E.map(function (e) { return e[2]; }).join(''), packets: pk, over: over, anims: anims,
      label: 'A Python file on an isometric floor, with its project files around it. A teammate fails to import httpx, uv add writes pyproject.toml and uv.lock and fills .venv, uv sync fills the same .venv on another Mac, a signpost shows the import search path, a gate stands for the main guard, a receipt shows a KeyError for a missing setting, and a form lists passing tests.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['Your Mac', 'A teammate clones', 'Their run', 'What changed?'],
      ['uv add httpx', 'The list', 'The receipt', 'The toolbox'],
      ['Into git', 'git pull', 'uv sync', 'uv run'],
      ['An import', 'sys.path', 'json.py', 'A bare python3'],
      ['Through an import', 'A direct run', 'The guard', 'From a test'],
      ['An optional setting', 'A required one', 'A .env file', 'An API key'],
      ['A test', 'A failure', 'Many rows', 'Every machine']][s][b];
    var does = s === 0 ? [['Finds httpx in .venv', 'good'], ['Clones the code only', 'warn'], ['No httpx anywhere', 'bad'], ['pip recorded nothing', 'bad']][b]
      : s === 1 ? [['Adds a library', 'good'], ['A line in pyproject.toml', 'good'], ['Exact versions in uv.lock', 'good'], ['Installs into .venv', 'good']][b]
      : s === 2 ? [['Two files, no .venv', 'good'], ['Reads uv.lock', 'good'], ['Fills .venv, exactly', 'good'], ['Runs in that .venv', 'good']][b]
      : s === 3 ? [['Runs fees.py once', 'warn'], ['Script folder, then .venv', 'good'], ['Finds your notes first', 'bad'], ['No module named pya', 'bad']][b]
      : s === 4 ? [['__name__: the dotted name', 'good'], ['__name__: "__main__"', 'good'], ['Runs the quick check', 'good'], ['Skips the quick check', 'good']][b]
      : s === 5 ? [['A default: "5"', 'good'], ['KeyError', 'bad'], ['Loads it for one command', 'good'], ['Keychain, then direnv', 'good']][b]
      : [['Runs every test_ function', 'good'], ['Shows both sides', 'warn'], ['One test per row', 'good'], ['6 passed', 'good']][b];
    var ok = s === 0 ? (b < 2 ? ['On your Mac', 'warn'] : ['No', 'bad'])
      : s === 1 ? (b < 2 ? ['Not yet', 'warn'] : ['Recorded now', 'good'])
      : s === 2 ? (b < 2 ? ['Not yet', 'warn'] : ['Yes', 'good'])
      : s === 3 ? (b < 2 ? ['With uv run', 'good'] : ['No: a hidden module', 'bad'])
      : s === 4 ? (b === 0 ? ['Noisy on import', 'warn'] : ['Yes: quiet on import', 'good'])
      : s === 5 ? (b === 1 ? ['Stops at start: good', 'warn'] : ['Yes', 'good'])
      : (b === 1 ? ['Not until you fix it', 'bad'] : ['Yes, with the same lock', 'good']);
    return [['What happens?', ask, 'warn'], ['What does the tool do?', does[0], does[1]], ['Does it run everywhere?', ok[0], ok[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd4', title: 'Projects and tooling', level: 'Beginner',
    legend: [['a command', '#f3b47f'], ['a good result', '#9fd28f'], ['an error', '#e5534b', 1], ['a file', '#efb041', 1]],
    viewBox: [-460, -184, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.767, "beats": [{"t": 0.5, "d": 6.963, "text": "Your script calls a payments API with httpx. On your Mac, it runs."}, {"t": 8.213, "d": 3.93, "text": "Then a teammate clones the repo, and runs the same script."}, {"t": 12.894, "d": 4.517, "text": "Their run stops: ModuleNotFoundError: No module named 'httpx'."}, {"t": 18.161, "d": 4.306, "text": "You ran pip install httpx once. No file recorded it."}], "rule": ["warn", "The trap", "pip install on one machine records nothing for the next one."]}, {"dur": 20.143, "beats": [{"t": 0.5, "d": 3.826, "text": "uv add httpx asks uv for the library."}, {"t": 5.076, "d": 3.356, "text": "pyproject.toml gets one line: httpx>=0.28.1."}, {"t": 9.182, "d": 4.754, "text": "uv.lock gets the exact version of httpx, and of every library that it needs."}, {"t": 14.686, "d": 4.157, "text": "The library lands in .venv, the toolbox of this project."}], "rule": ["tip", "Analogy", "The list of tools, the receipt with model numbers, and the toolbox on the bench."]}, {"dur": 18.859, "beats": [{"t": 0.5, "d": 5.124, "text": "Commit pyproject.toml and uv.lock. Never commit .venv."}, {"t": 6.374, "d": 2.649, "text": "Your teammate pulls, and runs uv sync."}, {"t": 9.773, "d": 4.007, "text": "Their .venv fills from the lock file, with exactly your versions."}, {"t": 14.53, "d": 3.029, "text": "uv run python app.py now runs on their Mac too."}], "rule": ["insight", "Key idea", "Commit pyproject.toml and uv.lock. Never commit .venv."]}, {"dur": 26.555, "beats": [{"t": 0.5, "d": 4.139, "text": "from pya.billing.fees import late_fee runs fees.py, from top to bottom, the first time."}, {"t": 5.389, "d": 6.716, "text": "Python tries the folders of sys.path in order: the folder of the script, then .venv."}, {"t": 12.854, "d": 5.655, "text": "A notes file called json.py, next to the script, hides the real json module."}, {"t": 19.259, "d": 5.995, "text": "A bare python3 has no .venv and no repo root on its path: No module named 'pya'."}], "rule": ["next", "Rule", "Never give a file the name of a library that you use."]}, {"dur": 20.41, "beats": [{"t": 0.5, "d": 5.987, "text": "Every module has a name, __name__. Through an import, it holds pya.billing.fees."}, {"t": 7.237, "d": 3.778, "text": "Run the file directly, and __name__ holds \"__main__\"."}, {"t": 11.765, "d": 2.981, "text": "if __name__ == \"__main__\": runs the quick check only on a direct run."}, {"t": 15.496, "d": 3.614, "text": "Import fees from a test, and the check stays silent."}], "rule": ["tip", "Kotlin twin", "if __name__ == \"__main__\": plays the role of fun main()."]}, {"dur": 20.362, "beats": [{"t": 0.5, "d": 3.846, "text": "os.getenv(\"PAYMENTS_TIMEOUT\", \"5\") returns a default when nobody sets the variable."}, {"t": 4.596, "d": 5.0, "text": "os.environ[\"REGION\"] raises KeyError when nobody sets REGION. A required setting fails at start."}, {"t": 9.846, "d": 4.231, "text": "uv run --env-file pya/demo.env loads a .env file for one command."}, {"t": 14.327, "d": 5.385, "text": "API keys stay in one shell session. A .env file holds only safe settings."}], "silent": true, "rule": ["warn", "Rule", "API keys stay in one shell session, never in a .env file."]}, {"dur": 23.475, "beats": [{"t": 0.5, "d": 3.664, "text": "A test is a plain function whose name starts with test_."}, {"t": 4.914, "d": 6.304, "text": "assert late_fee(400.0, 3) == 6.0. A failure shows both sides."}, {"t": 11.968, "d": 4.104, "text": "parametrize runs one test for each row. pytest.raises expects an error."}, {"t": 16.823, "d": 5.353, "text": "uv run pytest -q: 6 passed, on any Mac with the same lock file."}], "rule": ["next", "Rule", "Keep tests fast and offline. Pass a fake client in."]}]} };
  window.LESSON_STAGE = keep;
})();
