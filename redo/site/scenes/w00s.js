/* w00s · Set up your Mac: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The tool chain runs up the V axis: Homebrew -V(10)-> uv -V(10)-> Your code -V(10)-> Ollama app.
   The key chain: Keychain -V(10)-> direnv -U(10)-> Your code.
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
    key: B(-280, -28), direnv: G.gate(-140, -98), pg: { x: 140, y: 42, a: 34, t: 30 }, phx: B(280, 112), capp: B(280, -28)
  };
  var NX = 260, LOW = 160, TY = [-170, -142];
  var STEPS = [
    { t: 'Three layers on one Mac', short: 'Homebrew', sec: 0 },
    { t: 'Homebrew installs the other tools', short: 'uv and the repo', sec: 1 },
    { t: 'uv owns Python and the repo', short: 'Local models', sec: 2 },
    { t: 'Models run on the GPU, outside containers', short: 'Containers', sec: 4 },
    { t: 'Databases run in containers on 127.0.0.1', short: 'Keys', sec: 5 },
    { t: 'A key travels from the Keychain to your code', short: '', sec: 6 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ALL = ['brew', 'uv', 'code', 'ollama', 'key', 'direnv', 'pg', 'phx', 'capp'];
  var SHOW = [ALL, ['brew', 'uv', 'code', 'ollama'], ['brew', 'uv', 'code'], ['uv', 'code', 'ollama'],
    ['code', 'ollama', 'pg', 'phx', 'capp'], ['key', 'direnv', 'code', 'ollama']];
  var HI = [[['code'], ['brew', 'ollama'], ['pg', 'phx'], ['key']], [['brew'], ['brew'], ['uv'], ['brew']],
    [['uv'], ['uv'], ['code'], ['code']], [['ollama'], ['ollama'], ['ollama'], ['ollama']],
    [['pg', 'phx'], ['pg'], ['pg'], ['capp']], [['key'], ['direnv'], ['code'], ['code']]];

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
    if (show.capp && show.ollama) L.ao = D.Connect(O.capp, O.ollama, { id: 'ao', variant: s === 4 && b === 3 ? 'solid' : 'dashed' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = (show.brew ? block('brew', O.brew, 'orange', 'zap', hi.brew) : '') +
      (show.key ? block('key', O.key, 'yellow', 'lock', hi.key) : '') +
      (show.uv ? block('uv', O.uv, 'green', 'zap', hi.uv) : '') +
      (show.direnv ? D.Gate({ x: O.direnv.x, y: O.direnv.y, state: s === 5 && b < 1 ? 'closed' : 'open', highlight: hi.direnv }) : '') +
      (show.code ? D.App({ x: O.code.x, y: O.code.y, highlight: hi.code }) : '') +
      (show.ollama ? D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'purple', highlight: hi.ollama, glow: hi.ollama }) : '') +
      (show.capp ? block('capp', O.capp, 'blue', 'server', hi.capp) : '') +
      (show.pg ? D.Cylinder({ x: O.pg.x, y: O.pg.y, rx: 34, h: 30, icon: 'database', highlight: hi.pg }) : '') +
      (show.phx ? block('phx', O.phx, 'blue', 'eye', hi.phx) : '');
    var names = {
      brew: 'Homebrew', uv: 'uv · Python 3.13', code: 'Your code', ollama: 'Ollama app', key: 'Keychain', direnv: 'direnv',
      pg: 'Postgres + pgvector', phx: 'Phoenix', capp: 'App in a container'
    };
    var over = Object.keys(names).map(function (k) {
      if (!show[k]) return '';
      var q = O[k]; return P({ x: q.x, y: G.under(q), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, opt) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, opt || {})]); };
    if (s === 0) {
      over += note(0, TY[0], 'everything runs on one Mac', 'sand', 0);
      // the three layers read left to right on one row: 1 | 2 | 3
      if (at(1)) over += note(-NX, TY[1], '1 · tools, straight on macOS', 'mint', 1);
      if (at(2)) over += note(0, TY[1], '2 · services, in containers', 'mint', 2);
      if (at(3)) over += note(NX, TY[1], '3 · secrets, in the Keychain', 'mint', 3);
      if (now(1)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
      if (now(2)) { go('cp', 'q', 'req'); go('cp', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) { go('kd', 'k', 'msg'); go('dc', 'k2', 'msg', { delay: 1300 }); }
    }
    if (s === 1) {
      over += note(-NX, TY[0], 'one command installs or updates a tool', 'sand', 0);
      if (at(1)) over += note(-NX, TY[1], 'Apple Silicon: /opt/homebrew', 'mint', 1);
      if (at(2)) over += note(NX, TY[0], 'git · uv · direnv · Temporal CLI · VS Code', 'violet', 2);
      if (at(3)) over += note(NX, TY[1], 'brew --prefix → /usr/local: Intel mode, emulated', 'danger', 3);
      if (now(2)) { go('bu', 't', 'write'); go('bu', 't2', 'write', { delay: 500 }); }
    }
    if (s === 2) {
      over += note(0, TY[0], 'Python 3.13 for the project', 'mint', 0);
      if (at(1)) over += note(-NX, TY[0], '.venv · exact versions in uv.lock', 'violet', 1);
      if (at(2)) over += note(NX, TY[0], 'uv sync · uv add · uv run python', 'violet', 2);
      if (at(3)) over += note(-NX, TY[1], 'envs/: frameworks that clash', 'sand', 3) + note(NX, TY[1], 'never pip install', 'danger', 3);
      if (now(1)) go('bu', 'p', 'write');
      if (now(2)) { go('uc', 'r', 'msg'); go('uc', 'r2', 'msg', { delay: 500 }); }
    }
    if (s === 3) {
      over += note(0, TY[0], 'the Apple GPU, through Metal', 'mint', 0);
      if (at(1)) over += note(-NX, TY[0], 'localhost:11434 · OpenAI format', 'violet', 1);
      if (at(2)) over += note(-NX, LOW, '32 GB unified memory: one pool for CPU and GPU', 'sand', 2) + note(NX, LOW, 'GPU share: about 21 GB by default', 'sand', 2);
      if (at(3)) over += note(NX, TY[0], 'default context: 4,096 tokens · longer input cut, no error', 'danger', 3);
      if (now(1)) { go('co', 'q', 'req'); go('co', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) go('co', 'big', 'heavy');
    }
    if (s === 4) {
      over += note(0, TY[0], 'containers: a Linux VM with no GPU', 'sand', 0);
      if (at(1)) over += note(NX, TY[0], 'make up: Postgres · Phoenix · Oracle on request', 'violet', 1);
      if (at(2)) over += note(-NX, TY[0], 'every port binds to 127.0.0.1', 'mint', 2);
      if (at(3)) over += note(-NX, TY[1], 'in a container, localhost = that container', 'danger', 3) + note(NX, TY[1], 'to your Mac: host.docker.internal:11434', 'mint', 3);
      if (now(1)) { go('cp', 'q', 'req'); go('cp', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) go('ao', 'q', 'req');
    }
    if (s === 5) {
      over += note(0, TY[0], 'the API key, encrypted', 'sand', 0);
      if (at(1)) over += note(-NX, TY[0], 'cd into the repo → direnv runs .envrc', 'violet', 1);
      if (at(2)) over += note(NX, TY[0], 'ANTHROPIC_API_KEY → the SDK', 'violet', 2);
      if (at(3)) over += note(-NX, LOW, 'make doctor: red FAIL → fix it first', 'danger', 3) + note(NX, LOW, 'yellow warn → it can wait', 'sand', 3);
      if (now(1)) go('kd', 'k', 'msg');
      if (now(2)) { go('dc', 'k', 'msg'); go('co', 'q', 'req', { delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'One Mac on an isometric floor. Homebrew installs uv, uv runs your code, and your code calls the Ollama app. Postgres, Phoenix and an app run in containers to the right. A key travels from the Keychain through direnv into your code.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var part = s === 0 ? [['One Mac', 'good'], ['Tools', 'good'], ['Services', 'good'], ['Secrets', 'good']][b]
      : s === 1 ? ['Homebrew', 'good'] : s === 2 ? (b < 2 ? ['uv', 'good'] : ['Your code', 'good']) : s === 3 ? ['Ollama app', 'good']
      : s === 4 ? (b < 3 ? ['Postgres, Phoenix', 'good'] : ['App in a container', 'good']) : (b < 3 ? ['An API key', 'good'] : ['make doctor', 'good']);
    var where = s === 0 ? [['Three layers', 'good'], ['Straight on macOS', 'good'], ['Containers', 'good'], ['The Keychain', 'good']][b]
      : s === 1 ? (b < 3 ? ['/opt/homebrew', 'good'] : ['/usr/local', 'warn']) : s === 2 ? ['.venv in the repo', 'good'] : s === 3 ? ['The Apple GPU', 'good']
      : s === 4 ? (b < 2 ? ['A Linux VM', 'good'] : ['127.0.0.1 only', 'good']) : [['The Keychain', 'good'], ['direnv', 'good'], ['An env variable', 'good'], ['Every part', 'good']][b];
    var risk = s === 0 ? ['Models in containers: no GPU', 'warn'] : s === 1 ? (b < 3 ? ['Old tools after an upgrade', 'warn'] : ['Emulated packages', 'warn'])
      : s === 2 ? (b < 3 ? ['pip into the wrong Python', 'warn'] : ['"No solution found"', 'warn']) : s === 3 ? (b < 2 ? ['Memory is shared', 'warn'] : b < 3 ? ['Memory is shared', 'warn'] : ['Input cut at 4,096', 'warn'])
      : s === 4 ? (b < 3 ? ['A port open to Wi-Fi', 'warn'] : ['localhost is the container', 'warn']) : (b < 3 ? ['A key in a file', 'warn'] : ['A red FAIL line', 'warn']);
    return [['Which part?', part[0], part[1]], ['Where does it live?', where[0], where[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w00s', title: 'Set up your Mac', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['install', '#5d5466', 1], ['key', '#efb041', 1]],
    viewBox: [-440, -187, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
