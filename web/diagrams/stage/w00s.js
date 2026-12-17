/* w00s: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w00s · Set up your Mac: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The tool chain runs up the V axis: Homebrew -V(10)-> uv -V(10)-> Your code -V(10)-> Ollama app.
   The key chain (optional, for a paid API): A key -V(10)-> Shell session -U(10)-> Your code. The gate is the shell session:
   it is shut until the learner gives a key with hidden input. In the last step, Your code -U(10)-> Paid API, at the place
   of Postgres (Postgres is not on the stage in that step).
   Your code -U(10)-> Postgres. An app in a container reaches Ollama along -U (10 cells): host.docker.internal.
   Phoenix sits with the containers and links to nothing on the stage: it stands at the mirror of Homebrew.
   Notes are rows of mirror pairs 260 px either side of Your code (x 0), on the top band (y -170 and -142) or on the
   bottom row (y 160); a step's first claim stands on the centre line.
   Each step is a run of beats (content/w00s.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var B = function (x, y) { return { x: x, y: y, a: 30, t: 24 }; };
  var O = {
    brew: B(-280, 112), uv: B(-140, 42), code: G.app(0, -28), ollama: G.model(140, -98),
    key: B(-280, -28), direnv: G.gate(-140, -98), pg: { x: 140, y: 42, a: 34, t: 30 }, phx: B(280, 112), capp: B(280, -28),
    paid: G.globe(140, 42)
  };
  var NX = 260, LOW = 160, TY = [-170, -142];
  var STEPS = [
    { t: 'Four parts on one computer', short: 'Homebrew', sec: 0 },
    { t: 'Homebrew installs the other tools', short: 'uv and the repo', sec: 1 },
    { t: 'uv owns Python and the repo', short: 'Local models', sec: 2 },
    { t: 'The model runs on the GPU, outside containers', short: 'Containers', sec: 4 },
    { t: 'Databases run in containers on 127.0.0.1', short: 'A key', sec: 5 },
    { t: 'A key is your choice, and it stays in memory', short: '', sec: 6 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ALL = ['brew', 'uv', 'code', 'ollama', 'key', 'direnv', 'pg', 'phx', 'capp'];
  var SHOW = [ALL, ['brew', 'uv', 'code', 'ollama'], ['brew', 'uv', 'code'], ['uv', 'code', 'ollama'],
    ['code', 'ollama', 'pg', 'phx', 'capp'], ['key', 'direnv', 'code', 'ollama', 'paid']];
  var HI = [[['code'], ['brew', 'ollama'], ['pg', 'phx'], ['ollama']], [['brew'], ['brew'], ['uv'], ['brew']],
    [['uv'], ['uv'], ['code'], ['uv']], [['ollama'], ['ollama'], ['ollama'], ['ollama']],
    [['pg', 'phx'], ['pg'], ['pg'], ['capp']], [['ollama'], ['key'], ['paid'], ['direnv']]];

  function block(k, o, mat, ic, hi) { return D.Block({ x: o.x, y: o.y, a: o.a, t: o.t, mat: mat, icon: ic, label: '', highlight: hi }); }
  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {};
    if (show.brew && show.uv) L.bu = D.Connect(O.brew, O.uv, { id: 'bu' });
    if (show.uv && show.code) L.uc = D.Connect(O.uv, O.code, { id: 'uc' });
    if (show.code && show.ollama) L.co = D.Connect(O.code, O.ollama, { id: 'co', heads: 'both' });
    if (show.key && show.direnv) L.kd = D.Connect(O.key, O.direnv, { id: 'kd' });
    if (show.direnv && show.code) L.dc = D.Connect(O.direnv, O.code, { id: 'dc' });
    if (show.code && show.pg) L.cp = D.Connect(O.code, O.pg, { id: 'cp', heads: 'both' });
    if (show.code && show.paid) L.cx = D.Connect(O.code, O.paid, { id: 'cx', variant: s === 5 && b >= 2 ? 'solid' : 'dashed' });
    if (show.capp && show.ollama) L.ao = D.Connect(O.capp, O.ollama, { id: 'ao', variant: s === 4 && b === 3 ? 'solid' : 'dashed' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = (show.brew ? block('brew', O.brew, 'orange', 'zap', hi.brew) : '') +
      (show.key ? block('key', O.key, 'yellow', 'lock', hi.key) : '') +
      (show.uv ? block('uv', O.uv, 'green', 'zap', hi.uv) : '') +
      (show.direnv ? D.Gate({ x: O.direnv.x, y: O.direnv.y, state: s === 5 && b >= 1 ? 'open' : 'closed', highlight: hi.direnv }) : '') +
      (show.code ? D.App({ x: O.code.x, y: O.code.y, highlight: hi.code }) : '') +
      (show.ollama ? D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'purple', highlight: hi.ollama, glow: hi.ollama }) : '') +
      (show.capp ? block('capp', O.capp, 'blue', 'server', hi.capp) : '') +
      (show.pg ? D.Cylinder({ x: O.pg.x, y: O.pg.y, rx: 34, h: 30, icon: 'database', highlight: hi.pg }) : '') +
      (show.paid ? D.Globe({ x: O.paid.x, y: O.paid.y, highlight: hi.paid }) : '') +
      (show.phx ? block('phx', O.phx, 'blue', 'eye', hi.phx) : '');
    var names = {
      brew: 'Homebrew', uv: 'uv · Python 3.13', code: 'Your code', ollama: 'Ollama app', key: 'A key (optional)', direnv: 'Shell session',
      pg: 'Postgres + pgvector', phx: 'Phoenix', capp: 'App in a container', paid: 'Paid API'
    };
    var over = Object.keys(names).map(function (k) {
      if (!show[k]) return '';
      var q = O[k]; return P({ x: q.x, y: G.under(q), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, opt) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, opt || {})]); };
    if (s === 0) {
      over += note(0, TY[0], 'everything runs on your computer', 'sand', 0);
      // the parts read left to right on one row: 1 | 2 | 3
      if (at(1)) over += note(-NX, TY[1], '1 · tools, on your system', 'mint', 1);
      if (at(2)) over += note(0, TY[1], '2 · services, in containers', 'mint', 2);
      if (at(3)) over += note(NX, TY[1], '3 · no API key needed', 'mint', 3);
      if (now(1)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
      if (now(2)) { go('cp', 'q', 'req'); go('cp', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
    }
    if (s === 1) {
      over += note(-NX, TY[0], 'one command installs or updates a tool', 'sand', 0);
      if (at(1)) over += note(-NX, TY[1], 'Apple Silicon: /opt/homebrew', 'mint', 1);
      if (at(2)) over += note(NX, TY[0], 'git · uv · direnv · Temporal CLI · VS Code', 'violet', 2);
      if (at(3)) over += note(NX, TY[1], 'brew --prefix → /usr/local: Intel mode, slow', 'danger', 3);
      if (now(2)) { go('bu', 't', 'write'); go('bu', 't2', 'write', { delay: 500 }); }
    }
    if (s === 2) {
      over += note(0, TY[0], 'Python 3.13 for the project', 'mint', 0);
      if (at(1)) over += note(-NX, TY[0], '.venv · exact versions in uv.lock', 'violet', 1);
      if (at(2)) over += note(NX, TY[0], 'uv sync · uv add · uv run python', 'violet', 2);
      if (at(3)) over += note(-NX, TY[1], 'before each run: uv checks .venv', 'mint', 3) + note(NX, TY[1], 'do not use pip install', 'danger', 3);
      if (now(1)) go('bu', 'p', 'write');
      if (now(2)) { go('uc', 'r', 'msg'); go('uc', 'r2', 'msg', { delay: 500 }); }
      if (now(3)) go('uc', 'r', 'msg');
    }
    if (s === 3) {
      over += note(0, TY[0], 'a normal app: it can use the GPU', 'mint', 0);
      if (at(1)) over += note(-NX, TY[0], 'localhost:11434 · no data leaves', 'violet', 1);
      if (at(2)) over += note(-NX, LOW, 'chat model: 4.1 GB of memory', 'sand', 2) + note(NX, LOW, 'ollama ps shows it', 'sand', 2);
      if (at(3)) over += note(NX, TY[0], '53,000 tokens: 100 s · 2 GB more', 'danger', 3);
      if (now(1)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) go('co', 'big', 'heavy');
    }
    if (s === 4) {
      over += note(0, TY[0], 'containers: a Linux VM with no GPU', 'sand', 0);
      if (at(1)) over += note(NX, TY[0], 'make up: Postgres · Phoenix', 'violet', 1);
      if (at(2)) over += note(-NX, TY[0], 'each port binds to 127.0.0.1', 'mint', 2);
      if (at(3)) over += note(-NX, TY[1], 'in a container, localhost = that container', 'danger', 3) + note(NX, TY[1], 'to your Mac: host.docker.internal:11434', 'mint', 3);
      if (now(1)) { go('cp', 'q', 'req'); go('cp', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) go('ao', 'q', 'req');
    }
    if (s === 5) {
      over += note(0, TY[0], 'no key needed: the local model answers', 'mint', 0);
      if (at(1)) over += note(-NX, TY[1], 'hidden input, one shell session', 'violet', 1);
      if (at(2)) over += note(NX, TY[1], 'the key stays in memory', 'violet', 2);
      if (at(3)) over += note(-NX, LOW, 'no file · no log · no screen', 'danger', 3) + note(NX, LOW, 'make doctor checks the setup', 'sand', 3);
      if (now(0)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
      if (now(1)) go('kd', 'k', 'msg');
      if (now(2)) { go('dc', 'k', 'msg'); go('cx', 'q', 'req', { delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'One computer on an isometric floor. Homebrew installs uv, uv runs your code, and your code calls the Ollama app. Postgres, Phoenix and an app run in containers to the right. A key is optional: it goes from hidden input through one shell session into your code, and your code calls a paid API.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var part = s === 0 ? [['Your computer', 'good'], ['Tools', 'good'], ['Services', 'good'], ['The local model', 'good']][b]
      : s === 1 ? ['Homebrew', 'good'] : s === 2 ? (b === 2 ? ['Your code', 'good'] : ['uv', 'good']) : s === 3 ? ['Ollama app', 'good']
      : s === 4 ? (b < 3 ? ['Postgres, Phoenix', 'good'] : ['App in a container', 'good']) : [['The local model', 'good'], ['A key', 'good'], ['A paid API', 'good'], ['make doctor', 'good']][b];
    var where = s === 0 ? [['Four parts', 'good'], ['On your system', 'good'], ['Containers', 'good'], ['On your computer', 'good']][b]
      : s === 1 ? (b < 3 ? ['/opt/homebrew', 'good'] : ['/usr/local', 'warn']) : s === 2 ? ['.venv in the repo', 'good'] : s === 3 ? ['The GPU', 'good']
      : s === 4 ? (b < 2 ? ['A Linux VM', 'good'] : ['127.0.0.1 only', 'good']) : [['On your computer', 'good'], ['One shell session', 'good'], ['In memory', 'good'], ['Each part', 'good']][b];
    var risk = s === 0 ? ['A model in a container: no GPU', 'warn'] : s === 1 ? (b < 3 ? ['Old tools after an upgrade', 'warn'] : ['Slow packages', 'warn'])
      : s === 2 ? (b < 3 ? ['pip into the wrong Python', 'warn'] : ['Old libraries', 'warn']) : s === 3 ? (b < 3 ? ['Memory is shared', 'warn'] : ['A long input is slow', 'warn'])
      : s === 4 ? (b < 3 ? ['A port open to Wi-Fi', 'warn'] : ['localhost is the container', 'warn']) : (b < 1 ? ['No cost, no key', 'good'] : b < 3 ? ['A key in a file', 'warn'] : ['A red FAIL line', 'warn']);
    return [['Which part?', part[0], part[1]], ['Where does it run?', where[0], where[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w00s', title: 'Set up your Mac', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['install', '#5d5466', 1], ['key', '#efb041', 1]],
    viewBox: [-440, -187, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w00s"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.754, "beats": [{"t": 0.5, "d": 4.795, "text": "Your whole course runs on one computer: yours. The setup has four parts."}, {"t": 6.045, "d": 5.14, "text": "Tools run on your system: Homebrew, git, uv with Python, and the Ollama app."}, {"t": 11.935, "d": 4.504, "text": "Services run in containers: Postgres with pgvector, and Phoenix for traces."}, {"t": 17.189, "d": 5.265, "text": "You need no API key. Each lab runs on the local model, at no cost."}], "rule": ["insight", "Key idea", "The model stays outside the containers, so it can use the GPU."]}, {"dur": 27.466, "beats": [{"t": 0.5, "d": 5.829, "text": "Homebrew is a package manager for macOS. One command installs or updates a tool."}, {"t": 7.079, "d": 3.309, "text": "On Apple Silicon, Homebrew is in /opt/homebrew."}, {"t": 11.138, "d": 7.643, "text": "It installs git, uv, direnv and the Temporal CLI, plus VS Code as an app."}, {"t": 19.532, "d": 6.635, "text": "If brew --prefix prints /usr/local, your Homebrew runs in Intel mode. Each package from it is slow."}], "rule": ["warn", "The trap", "If brew --prefix prints /usr/local, your Homebrew runs in Intel mode. Fix that first."]}, {"dur": 25.604, "beats": [{"t": 0.5, "d": 3.587, "text": "uv installs Python 3.13 for the project."}, {"t": 4.837, "d": 4.855, "text": "It builds .venv, the private library folder, and writes exact versions to uv.lock."}, {"t": 10.442, "d": 5.714, "text": "Three commands are enough for the course: uv sync, uv add and uv run python."}, {"t": 16.906, "d": 7.397, "text": "Before each run, uv checks .venv against the lock file. So your code does not run on old libraries."}], "rule": ["next", "Rule", "Let uv own Python. Do not use pip install on your computer."]}, {"dur": 25.102, "beats": [{"t": 0.5, "d": 4.762, "text": "The Ollama app runs as a normal app, so the model can use the GPU."}, {"t": 6.012, "d": 6.054, "text": "It serves the model at localhost port 11434. No data leaves your computer."}, {"t": 12.816, "d": 3.637, "text": "On the test Mac, the chat model uses 4.1 GB of memory."}, {"t": 17.203, "d": 6.599, "text": "A long input costs more: 53,000 tokens took 100 seconds and 2 GB more memory."}], "rule": ["tip", "Tip", "Run ollama ps to see the memory and the context window of a loaded model."]}, {"dur": 27.792, "beats": [{"t": 0.5, "d": 6.349, "text": "On a Mac, a container runs in a small Linux virtual machine, and that machine does not get the GPU."}, {"t": 7.599, "d": 6.243, "text": "So the databases go in containers: Postgres with pgvector, and Phoenix. make up starts them."}, {"t": 14.591, "d": 4.283, "text": "Each port binds to 127.0.0.1, so no service is open to your Wi-Fi."}, {"t": 19.624, "d": 6.867, "text": "Inside a container, localhost means that container. It gets to Ollama at host.docker.internal."}], "rule": ["tip", "Tip", "Inside a container, localhost is the container. Use host.docker.internal for your Mac."]}, {"dur": 24.08, "beats": [{"t": 0.5, "d": 4.198, "text": "You need no API key. Your code calls the local model."}, {"t": 5.448, "d": 6.062, "text": "A paid API is your choice. You type the key with hidden input, into one shell session."}, {"t": 12.26, "d": 4.358, "text": "The key stays in memory. Your code reads it and calls the paid API."}, {"t": 17.368, "d": 5.412, "text": "Close the window, and the key is gone. No file, no log and no screen holds it."}], "rule": ["next", "Rule", "No file holds a key. make doctor checks the whole setup."]}]} };
  window.LESSON_STAGE = keep;
})();
