/* w13d3 · Deploy (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The helper's container sits where two axis lines cross. The visitor is 12 cells up the -U line, the hosted models 8 cells
   along V, Ollama on your Mac 8 cells along U (out of reach once the helper is in a container) and Secret Manager (a vault)
   8 cells along -V. Step 5 adds a stopwatch for the cold start; step 6 adds the smoke test's checklist by the visitor.
   Each step is a run of beats (content/w13d3.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { user: G.person(-280, -70), box: G.container(-112, 14), model: G.model(0, -42), mac: G.model(0, 70),
    vault: G.vault(-224, 70), watch: G.stopwatch(-196, -98), form: G.form(-336, 28) };
  var R = function (i) { return { x: 300, y: -74 + i * 34 }; };   // the right column of notes
  var STEPS = [
    { t: 'One HTTP front door', short: 'Inside a container', sec: 0 },
    { t: 'Inside a container, localhost is the container', short: 'A new score scale', sec: 1 },
    { t: 'A new model, a new score scale', short: 'An image with no keys', sec: 1 },
    { t: 'A small image with no keys inside', short: 'Free hosting', sec: 2 },
    { t: 'Free hosting changed', short: 'Deploy and prove it', sec: 3 },
    { t: 'Deploy, then prove it from outside', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['box'], ['user', 'box'], ['box'], ['box']], [['box'], ['mac'], ['model'], ['model']], [['box'], ['box'], ['box'], ['box']],
    [['box'], ['box'], ['box'], ['vault']], [['box'], ['watch'], ['watch'], ['model']], [['vault'], ['box'], ['form'], ['form']]];
  var HOT = [[[], ['uc'], ['uc'], ['uc']], [[], [], ['cm'], ['cm']], [['cm'], ['cm'], [], []], [[], [], [], ['vc']],
    [['uc'], ['uc'], [], ['cm']], [['vc'], [], ['uc'], ['uc']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var cut = s > 1 || (s === 1 && at(1));   // once the helper is in a container, Ollama on the Mac is out of reach
    var L = {
      uc: D.Connect(O.user, O.box, { id: 'uc', heads: 'both', variant: v('uc') }),
      cm: D.Connect(O.box, O.model, { id: 'cm', heads: 'both', variant: s === 0 ? 'off' : v('cm') }),
      cx: D.Connect(O.box, O.mac, { id: 'cx', heads: 'end', variant: cut ? 'cut' : 'dashed' }),
      vc: D.Connect(O.vault, O.box, { id: 'vc', heads: 'end', variant: s < 3 || (s === 3 && b < 3) ? 'off' : v('vc') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = D.Model({ x: O.mac.x, y: O.mac.y, dim: cut, highlight: hi.mac }) +
      D.Vault({ x: O.vault.x, y: O.vault.y, highlight: hi.vault, dim: s < 3 }) +
      D.Container({ x: O.box.x, y: O.box.y, label: 'helper', highlight: hi.box }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model, dim: s === 0 }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user });
    if (s === 4 && at(1)) ents += D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: .7, highlight: hi.watch, enter: now(1) });
    if (s === 5 && at(2)) ents += D.Form({ x: O.form.x, y: O.form.y, title: 'SMOKE',
      rows: [{ label: 'health', mark: 'ok' }, { label: 'policy', mark: 'ok' }, { label: 'approval', mark: 'ok' }, { label: 'passcode', mark: b < 3 ? '' : 'ok' }],
      highlight: hi.form, enter: now(2) });
    var over = P({ x: O.user.x - 66, y: O.user.y + 20, text: s === 5 && at(2) ? 'smoke.py' : 'a reviewer', tone: tone('user') }) +
      P({ x: O.box.x - 4, y: G.under(O.box), text: s < 3 ? 'the helper' : 'helper image', tone: tone('box') }) +
      P({ x: O.model.x + 84, y: O.model.y - 4, text: 'hosted models', tone: tone('model') }) +
      P({ x: O.mac.x + 6, y: G.under(O.mac) + 4, text: 'Ollama on your Mac', tone: cut ? 'danger' : tone('mac') }) +
      P({ x: O.vault.x, y: G.under(O.vault), text: 'Secret Manager', tone: tone('vault') });
    if (s === 4 && at(1)) over += P({ x: O.watch.x + 76, y: O.watch.y + 14, text: 'cold start', tone: tone('watch') });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(R(0), 'a reviewer needs a URL', 'sand', 0);
      if (at(1)) over += note(R(1), 'POST /chat: one turn, a trace id', 'mint', 1);
      if (at(2)) over += note(R(2), 'POST /approve: a person taps', 'mint', 2);
      if (at(3)) { over += note(R(3), 'GET /health · GET /ready', 'violet', 3); over += note(R(4), 'X-Demo-Key: a shared passcode', 'sand', 3); }
      if (now(1)) { go('uc', 'q', 'req'); go('uc', 'a', 'back', { back: true, delay: 1100 }); }
      if (now(2)) go('uc', 'p', 'req');
      if (now(3)) go('uc', 'h', 'req');
    }
    if (s === 1) {
      over += note(R(0), 'localhost: the container itself', 'violet', 0);
      if (at(1)) over += note(R(1), 'Ollama on the Mac: out of reach', 'danger', 1);
      if (at(2)) over += note(R(2), 'router and answers: gpt-6-luna', 'mint', 2);
      if (at(3)) over += note(R(3), 'agent and screen: Claude Haiku 5.5', 'mint', 3);
      if (now(1)) go('cx', 'x', 'poison');
      if (now(2) || now(3)) { go('cm', 'm', 'msg'); go('cm', 'm2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += note(R(0), 'search with the model of the index', 'violet', 0);
      if (at(1)) over += note(R(1), 'index: text-embedding-3-small', 'mint', 1);
      if (at(2)) over += note(R(2), 'the old 0.5 line: fair questions refused', 'danger', 2);
      if (at(3)) over += note(R(3), 'HELPER_MIN_SCORE from an eval run', 'mint', 3);
      if (now(0) || now(1)) { go('cm', 'e', 'msg'); go('cm', 'e2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(R(0), 'stage 1 builds the index, stage 2 runs', 'violet', 0);
      if (at(1)) over += note(R(1), 'pinned base · allow-list · not root', 'mint', 1);
      if (at(2)) { over += note(R(2), 'ARG and ENV persist in the image', 'danger', 2); over += note(R(3), 'a secret mount: one line only', 'mint', 2); }
      if (at(3)) over += note(R(4), 'keys from Secret Manager at run time', 'mint', 3);
      if (now(3)) go('vc', 'k', 'mine');
    }
    if (s === 4) {
      over += note(R(0), 'Cloud Run: 2M requests a month free', 'mint', 0);
      if (at(1)) over += note(R(1), 'scale to zero, then a cold start', 'sand', 1);
      if (at(2)) over += note(R(2), 'Render: sleeps after 15 minutes', 'sand', 2);
      if (at(3)) over += note(R(3), 'the real cost: the model calls', 'violet', 3);
      if (now(0)) go('uc', 'q', 'req');
      if (now(1)) go('uc', 'q', 'req', { duration: 2200 });
      if (now(3)) { go('cm', 'm', 'msg'); go('cm', 'm2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += note(R(0), 'gcp_setup.sh: keys into Secret Manager', 'violet', 0);
      if (at(1)) over += note(R(1), 'deploy.sh: amd64, one instance', 'mint', 1);
      if (at(2)) over += note(R(2), 'smoke.py: 10 checks from outside', 'sand', 2);
      if (at(3)) over += note(R(3), '10/10 checks passed', 'mint', 3);
      if (now(0)) go('vc', 'k', 'mine');
      if (now(2) || now(3)) { go('uc', 's', 'req'); go('uc', 's2', 'back', { back: true, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone helper deployed on an isometric floor. A reviewer calls the helper container over HTTP. The container calls hosted models, cannot reach Ollama on your Mac, and gets its keys from Secret Manager at run time. Later steps add a stopwatch for the cold start and the smoke test checklist.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 1 ? ['Not yet', 'warn'] : ['Over HTTP', 'good'], ['Ollama on the Mac', 'warn'], ['Not decided', 'warn']],
      [['Over HTTP', 'good'], b < 2 ? ['Out of reach', 'warn'] : ['Hosted models', 'good'], ['Not decided', 'warn']],
      [['Over HTTP', 'good'], ['Hosted models', 'good'], ['Not decided', 'warn']],
      [['Over HTTP', 'good'], ['Hosted models', 'good'], b < 3 ? ['Not in the image', 'good'] : ['Secret Manager', 'good']],
      [['Over HTTP', 'good'], ['Hosted models', 'good'], ['Secret Manager', 'good']],
      [b < 3 ? ['Over HTTP', 'good'] : ['Live, 10/10 checks', 'good'], ['Hosted models', 'good'], ['Secret Manager', 'good']]
    ][s];
    return [['Can a reviewer reach it?', C[0][0], C[0][1]], ['Which models answer?', C[1][0], C[1][1]], ['Where do the keys live?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d3', title: 'Deploy', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['model call', '#efb041', 1], ['key', '#b79ce6'], ['blocked', '#e5534b', 1]],
    viewBox: [-415, -163, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
