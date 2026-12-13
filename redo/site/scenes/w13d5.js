/* w13d5 · Demo notes (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The demo (a framed picture) sits where two axis lines cross. The reviewer is 12 cells up the -U line. Along the V line
   behind it run the VHS camera and the tape, so a script makes the GIF. In front, on the -V line, stand the shot list,
   then the privacy lens, then the trace ids, one per step. Step 3 adds the two candidate failure scenes: a gate that
   always blocks, and a die that blocks only sometimes. The demo stands on the stage centre line (the viewBox is centred
   on it): the reviewer and the tape are a mirror pair about it, the stopwatch (step 1) and the shot list (step 2) stand
   on the centre line above it, the gate and the die are a mirror pair below it, and the lens and the trace ids mirror the camera
   through it. The notes stand in two columns at the demo's x ± 280, above the reviewer and the tape.
   Each step is a run of beats (content/w13d5.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { user: G.person(-266, -77), demo: G.photo(-98, 7), cam: G.camera(-14, -35), tape: G.docs(70, -77),
    watch: G.stopwatch(-98, -91), list: G.form(-98, -105), lens: G.lens(-182, 49), log: G.ledger(-182, 49),
    gate: G.gate(-210, 49), dice: G.dice(14, 49) };
  var CX = -98, ROWS = [-147, -121];   // the demo's x (the stage centre line); the note rows, above the reviewer and the tape
  var LN = function (i) { return { x: CX - 280, y: ROWS[i] }; }, RN = function (i) { return { x: CX + 280, y: ROWS[i] }; };   // the two columns of notes
  var STEPS = [
    { t: 'A demo is a trailer', short: 'Shot list', sec: 0 },
    { t: 'A shot list and a talk track', short: 'The failure scene', sec: 1 },
    { t: 'The failure must fail the same way', short: 'A tape', sec: 1 },
    { t: 'A tape you can render again', short: 'Size and privacy', sec: 2 },
    { t: 'Size and privacy before you upload', short: 'The live demo', sec: 3 },
    { t: 'A plan for the live demo', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user', 'demo'], ['demo'], ['demo'], ['demo']], [['list'], ['list'], ['list'], ['list']], [['demo'], ['gate'], ['dice'], ['gate']],
    [['tape', 'cam'], ['tape'], ['cam'], ['demo']], [['demo'], ['demo'], ['lens'], ['lens']], [['user'], ['user'], ['log'], ['log']]];
  var HOT = [[['ud'], [], [], []], [[], [], [], []], [[], [], [], []], [['tc', 'cd'], ['tc'], ['tc'], ['cd']], [['ud'], [], [], []], [[], ['ud'], [], ['ud']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var L = { ud: D.Connect(O.user, O.demo, { id: 'ud', heads: 'end', variant: v('ud') }) };
    if (s >= 3) {
      L.tc = D.Connect(O.tape, O.cam, { id: 'tc', heads: 'end', variant: v('tc') });
      L.cd = D.Connect(O.cam, O.demo, { id: 'cd', heads: 'end', variant: v('cd') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = '';
    if (s >= 3) ents += D.Docs({ x: O.tape.x, y: O.tape.y, highlight: hi.tape, enter: s === 3 && now(0) }) +
      D.Camera({ x: O.cam.x, y: O.cam.y, label: 'VHS', rec: s === 3, highlight: hi.cam, enter: s === 3 && now(0) });
    if (s === 0) ents += D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: [.2, .45, .7, .95][b], highlight: hi.watch });
    ents += D.Person({ x: O.user.x, y: O.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user }) +
      D.Photo({ x: O.demo.x, y: O.demo.y, highlight: hi.demo });
    if (s === 1) ents += D.Form({ x: O.list.x, y: O.list.y, highlight: hi.list, rows: [{ label: 'answer', mark: 'ok' }, { label: 'approve', mark: 'ok' },
      { label: 'block', mark: at(1) ? 'ok' : '' }, { label: 'trace', mark: at(1) ? 'ok' : '' }, { label: 'score', mark: at(1) ? 'ok' : '' }] });
    if (s === 2) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, dim: now(2) }) +
      D.Dice({ x: O.dice.x, y: O.dice.y, value: 3, highlight: hi.dice, dim: now(3) });
    if (s === 4 && at(2)) ents += D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens, enter: now(2) });
    if (s === 5 && at(2)) ents += D.Ledger({ x: O.log.x, y: O.log.y, rows: 6, highlight: hi.log, enter: now(2) });
    var over = P({ x: O.user.x - 66, y: O.user.y + 20, text: 'a reviewer', tone: tone('user') }) +
      P({ x: O.demo.x + 6, y: G.under(O.demo) + 4, text: s >= 3 ? 'demo.gif' : 'the demo', tone: tone('demo') });
    if (s >= 3) over += P({ x: O.tape.x + 72, y: O.tape.y - 6, text: 'demo.tape', tone: tone('tape') }) +
      P({ x: O.cam.x + 76, y: O.cam.y + 26, text: 'VHS', tone: tone('cam') });
    if (s === 0) over += P({ x: O.watch.x + 98, y: O.watch.y + 16, text: 'about two minutes', tone: 'sand' });
    if (s === 1) over += P({ x: O.list.x + 70, y: O.list.y + 14, text: 'shot list', tone: tone('list') });
    if (s === 2) over += P({ x: O.gate.x + 4, y: G.under(O.gate) + 6, text: 'the injection: blocked every time', tone: now(2) ? 'plain' : 'mint' }) +
      P({ x: O.dice.x + 6, y: G.under(O.dice) + 8, text: 'late fee: 1 time in 3', tone: hi.dice ? 'danger' : 'plain' });
    if (s === 4 && at(2)) over += P({ x: O.lens.x - 6, y: O.lens.y + 68, text: 'preflight.py', tone: tone('lens') });
    if (s === 5 && at(2)) over += P({ x: O.log.x - 4, y: G.under(O.log) + 4, text: 'trace ids to open', tone: tone('log') });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(LN(0), 'one job: make them believe the README', 'violet', 0);
      if (at(1)) over += note(LN(1), '1. a cited answer, then an approval', 'mint', 1);
      if (at(2)) over += note(RN(0), '2. a failure the system handles', 'sand', 2);
      if (at(3)) over += note(RN(1), '3. the eval numbers', 'mint', 3);
      if (now(0)) go('ud', 'r', 'req');
    }
    if (s === 1) {
      over += note(LN(0), 'one line per screen, with a time', 'violet', 0);
      if (at(1)) over += note(LN(1), 'seven shots: 0:00 to 1:55', 'mint', 1);
      if (at(2)) over += note(RN(0), 'talk track: 1 or 2 sentences a shot', 'mint', 2);
      if (at(3)) over += note(RN(1), 'say why, not how', 'sand', 3);
    }
    if (s === 2) {
      over += note(LN(0), 'you record it again and again', 'violet', 0);
      if (at(1)) over += note(LN(1), 'the injection: 3 runs, 3 blocks', 'mint', 1);
      if (at(2)) over += note(RN(0), 'one time in three: ten takes', 'danger', 2);
      if (at(3)) over += note(RN(1), 'fails the same way every time', 'mint', 3);
    }
    if (s === 3) {
      over += note(LN(0), 'a .tape script in a real terminal', 'violet', 0);
      if (at(1)) over += note(LN(1), 'Type · Enter · Sleep', 'mint', 1);
      if (at(2)) over += note(RN(0), 'Hide the reset · keys from the shell', 'sand', 2);
      if (at(3)) over += note(RN(1), 'a code change: run the tape again', 'mint', 3);
      if (now(0) || now(1)) go('tc', 't', 'msg');
      if (now(0) || now(3)) go('cd', 'g', 'msg', { delay: now(0) ? 1000 : 0 });
      if (now(2)) go('tc', 't', 'mine');
    }
    if (s === 4) {
      over += note(LN(0), 'GIF and free video: 10 MB', 'sand', 0);
      if (at(1)) over += note(LN(1), 'keys, names, notifications on screen', 'danger', 1);
      if (at(2)) over += note(RN(0), 'preflight: size, keys, card numbers', 'mint', 2);
      if (at(3)) over += note(RN(1), 'no pixels: watch it once yourself', 'violet', 3);
      if (now(0)) go('ud', 'r', 'req');
    }
    if (s === 5) {
      over += note(LN(0), 'demo notes: show, say, recover', 'violet', 0);
      if (at(1)) over += note(LN(1), 'reset the data · call /health first', 'mint', 1);
      if (at(2)) over += note(RN(0), 'the video in a spare tab', 'sand', 2);
      if (at(3)) over += note(RN(1), '"Let me show you the trace."', 'mint', 3);
      if (now(1) || now(3)) go('ud', 'r', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone demo as a framed picture on an isometric floor. A reviewer watches it. Later steps add a shot list, two candidate failure scenes (a gate that always blocks and a die), a VHS camera that turns a tape script into the GIF, a privacy lens and a log of trace ids for the live demo.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 1 ? ['Not decided', 'warn'] : (b < 3 ? ['Being chosen', 'warn'] : ['Three scenes', 'good']), ['Not yet', 'warn'], ['Not checked', 'warn']],
      [['Three scenes', 'good'], ['Shot list', 'good'], ['Not checked', 'warn']],
      [['Three scenes', 'good'], ['Shot list', 'good'], ['Not checked', 'warn']],
      [['Three scenes', 'good'], ['A VHS tape', 'good'], ['Not checked', 'warn']],
      [['Three scenes', 'good'], ['A VHS tape', 'good'], b < 2 ? ['Not checked', 'warn'] : ['Preflight, then you', 'good']],
      [['Three scenes', 'good'], ['A VHS tape', 'good'], ['Preflight, then you', 'good']]
    ][s];
    return [['What does the demo show?', C[0][0], C[0][1]], ['How is it made?', C[1][0], C[1][1]], ['Is it safe to upload?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d5', title: 'Demo notes', level: 'Intermediate',
    legend: [['viewer', '#f3b47f'], ['script', '#9fd28f'], ['recording', '#efb041', 1], ['key', '#b79ce6']],
    viewBox: [-538, -207, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
