/* pyd4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd4 · Projects and tooling: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/pyd4.tour.json). A library or a file (in) goes through a tool (rule) into the script (app), and out is the teammate or the result. */
(function () {
  var APP = 'Payment script';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]];
  var MATE = ['Nina', 'Person', { role: 'engineer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'left' }];
  var LIB = ['httpx', 'Container', { label: 'httpx' }], WAIT = { rows: [{}, {}, { short: true }] };
  var OPEN = { state: 'open', arm: '-V' }, SHUT = { state: 'closed', arm: '-V' }, FEES = ['fees.py', 'Docs', {}];
  var folders = function (hit) { return { bins: [0, 1, 2, 3, 4, 5].map(function (i) { return { n: i === 1 ? 3 : i ? 2 : 1, hit: i === hit }; }) }; };
  var TALE = [
    { t: 'It runs on one Mac only', label: 'The script of Victor uses the library httpx. It runs for Victor, and it fails for Nina, because no file recorded the library.', beats: [
      { in: LIB, out: MATE, hi: ['you'], hot: ['ia', 'ya'], say: ['It runs on my Mac.', 'ask'], go: [['ia', 'msg'], ['ya', 'back', 1000, true]] },
      { hi: ['out'], hot: ['ao'], notes: { out: ['import fails', 'danger'] }, go: [['ao', 'poison']] },
      { hi: ['in'], hot: ['ia'], notes: { in: ['no file records it', 'danger'] } }] },
    { t: 'Two files and a folder', label: 'The tool uv writes the library into a project file and a lock file. Nina gets the same versions, and the script runs.', beats: [
      { in: LIB, rule: ['pyproject.toml', 'Docs', {}], out: MATE, hi: ['rule'], hot: ['ir'], notes: { in: ['uv add', 'violet'] }, go: [['ir', 'msg']] },
      { rule: ['Two files', 'Docs', { count: 2 }], hi: ['rule'], hot: ['ir'], notes: { rule: ['+ uv.lock', 'violet'] }, go: [['ir', 'msg']] },
      { hi: ['out'], hot: ['ra', 'ao'], notes: { in: null, app: ['in git', 'sand'], out: ['uv sync: it runs', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'How an import finds code', label: 'An import looks through a rack of folders in order. A file json.py in the first folder hides the real one, and httpx is in the second folder.', beats: [
      { in: ['import json', 'Form', WAIT], rule: ['sys.path', 'Trays', folders()], out: ['Module', 'Form', WAIT], hi: ['rule'], hot: ['ir'], notes: { rule: ['folders in order', 'violet'] }, go: [['ir', 'req']] },
      { rule: ['sys.path', 'Trays', folders(0)], out: ['Module', 'Form', { rows: [row('json.py', 'bad')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['script folder first', 'sand'], out: ['the wrong file', 'danger'] }, go: [['ir', 'req'], ['ra', 'poison', 1000], ['ao', 'poison', 2000]] },
      { in: ['import httpx', 'Form', WAIT], rule: ['sys.path', 'Trays', folders(1)], out: ['Module', 'Form', { rows: [row('httpx', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['found in .venv', 'mint'], out: ['the right one', 'mint'] }, go: ALL }] },
    { t: 'Run it or import it', label: 'A file has a quick check inside. An import runs it, the main guard stops it, and a direct start lets it run.', beats: [
      { in: FEES, out: ['Quick check', 'Form', { rows: [row('runs', 'bad')] }], hi: ['out'], hot: ['ia', 'ao'], notes: { in: ['on an import', 'sand'], out: ['nobody asked', 'danger'] }, go: [['ia', 'msg'], ['ao', 'poison', 1000]] },
      { rule: ['Main guard', 'Gate', SHUT], out: ['Quick check', 'Form', WAIT], hi: ['rule'], hot: ['ir'], notes: { rule: ['import: closed', 'violet'], out: ['stays silent', 'mint'] }, go: [['ir', 'msg']] },
      { rule: ['Main guard', 'Gate', OPEN], out: ['Quick check', 'Form', { rows: [row('6.0', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['a direct start', 'sand'], rule: ['start: open', 'mint'], out: ['it runs', 'mint'] }, go: ALL }] },
    { t: 'Settings from outside', label: 'Settings come from the environment. A missing timeout gets a default, and a missing region stops the program with a KeyError.', beats: [
      { in: ['Environment', 'Form', { rows: [row('URL'), row('timeout'), row('region')] }], out: ['Start', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['all text', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['os.getenv()', 'Gate', OPEN], out: ['Start', 'Form', { rows: [row('5 sec', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['no timeout', 'sand'], rule: ['default: 5', 'mint'], out: ['it starts', 'mint'] }, go: ALL },
      { rule: ['os.environ[]', 'Gate', SHUT], out: ['Start', 'Form', { rows: [row('KeyError', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['no REGION', 'danger'], rule: ['no default', 'violet'], out: ['KeyError', 'danger'] }, go: [['ir', 'poison']] }] },
    { t: 'Tests on every Mac', label: 'Six tests go through pytest. They pass on the Mac of Victor, and with the same lock file they pass on the Mac of Nina.', beats: [
      { in: ['Tests', 'Docs', { count: 6 }], out: MATE, hi: ['in'], hot: ['ia'], notes: { in: ['assert ... == 6.0', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['pytest', 'Lens', {}], hi: ['rule'], hot: ['ir', 'ra', 'ya'], notes: { rule: ['6 passed', 'mint'] }, say: ['All green here.', 'ask'], go: [['ir', 'msg'], ['ra', 'back', 1000], ['ya', 'back', 2000, true]] },
      { hi: ['out'], hot: ['ao'], notes: { app: ['same uv.lock', 'violet'], out: ['6 passed', 'mint'] }, go: [['ao', 'back']] }] },
    { t: 'What to start with, and dos and don’ts', label: 'When another person runs the code, start a uv project. For one small script, a comment at the top names the libraries. A tool for one time runs with uvx.', beats: [
      { in: ['Your code', 'Docs', {}], rule: ['uv init', 'Docs', { count: 2 }], out: MATE, hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['a project', 'violet'], out: ['runs it too', 'mint'] }, go: ALL },
      { rule: ['A comment', 'Form', { rows: [row('httpx')] }], out: ['One script', 'Docs', {}], hi: ['rule'], hot: ['ir'], notes: { rule: ['at the top', 'violet'], out: ['only for you', 'sand'] }, go: [['ir', 'msg']] },
      { rule: ['uvx', 'Lens', {}], hi: ['rule'], hot: ['ir'], notes: { rule: ['one time', 'mint'], out: null }, go: [['ir', 'msg']] }] }
  ];
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // The five places are the same in the lessons about Python: in -(U)-> rule -(U)-> app -(U)-> out, and Victor -(-V)-> app.
  // ask: the bubble of Victor, [x, y, wrap width, tail]. right: a note ends before this x.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 196, in: [-176, -133], rule: [-64, -77], app: [34, -28], you: [146, -84], out: [146, 28], ask: [92, -184, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 168, in: [0, -137], rule: [124, -75], app: [0, -13], you: [-124, 49], out: [124, 49], ask: [-106, -25, 104, 'bl'] }
  };
  var SIZE = { Table: [4, 3] };   // the outline of these objects needs their size
  var NB = TALE.map(function (t) { return t.beats.length; });
  var STEPS = TALE.map(function (t, i) { return { t: t.t, short: TALE[i + 1] ? TALE[i + 1].t : '', sec: i }; });

  // The state at a beat: each beat keeps what the beats before it put there. A new thing at a place replaces the old one, and null takes it away.
  function state(s, b) {
    var now = { obj: {}, notes: {}, from: {}, app: TALE[s].app || APP };
    TALE[s].beats.slice(0, b + 1).forEach(function (B, i) {
      ['in', 'rule', 'out'].forEach(function (k) { if (k in B) { if (i && (!now.obj[k] || !B[k] || now.obj[k][0] !== B[k][0])) now.from[k] = i; now.obj[k] = B[k]; } });
      Object.keys(B.notes || {}).forEach(function (k) { now.notes[k] = B.notes[k] && { text: B.notes[k][0], tone: B.notes[k][1], from: i }; });
      if ('say' in B) now.say = B.say && { text: B.say[0], tone: B.say[1], from: i };
    });
    return now;
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], B = TALE[s].beats[b], now = state(s, b), hi = {}, O = { app: G.app(F.app[0], F.app[1]), you: G.person(F.you[0], F.you[1]) }, N = { app: now.app, you: 'Victor' };
    (B.hi || []).forEach(function (k) { hi[k] = true; });
    ['in', 'rule', 'out'].forEach(function (k) {
      var o = now.obj[k]; if (!o) return;
      var z = SIZE[o[1]] || [], f = o[2] || {}; O[k] = G[o[1].toLowerCase()](F[k][0], F[k][1], f.rows && o[1] === 'Table' ? f.rows : z[0], f.cols || z[1]); N[k] = o[0];
    });
    var hot = B.hot || [], link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'end', variant: hot.indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = (O.rule ? link('ir', 'in', 'rule') + link('ra', 'rule', 'app') : link('ia', 'in', 'app', { prefer: 'U' })) + link('ya', 'you', 'app', { heads: 'both' }) + link('ao', 'app', 'out');
    var thing = function (k) { var o = now.obj[k]; return o ? D[o[1]](Object.assign({}, o[2], { x: O[k].x, y: O[k].y, highlight: hi[k], enter: now.from[k] === b })) : ''; };
    var ents = thing('in') + thing('rule') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'tan', wears: 'jumper', face: phone ? 'right' : 'left', highlight: hi.you }) + thing('out');
    var under = function (k) { return G.under(O[k]) + (now.obj[k] && now.obj[k][1] === 'Lens' ? 16 : 0); };   // the lens has a handle below its outline
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; on the phone the notes of `in` stand at its left side, and the notes of `rule` over it
    Object.keys(now.notes).forEach(function (k) {
      var t = now.notes[k], o = O[k]; if (!t || !o) return;
      var w = (D.measure(t.text) * 11.5 * .9 / 10.5 + 16) / 2, x = o.x, y = under(k) + 23;
      if (phone && k === 'in') { x = o.x - (now.obj.in[1] === 'Container' ? 48 : 40) - w; y = o.y + 6; }
      if (phone && k === 'rule') y = o.y - (now.obj.rule[1] === 'Gate' && now.obj.rule[2].state === 'open' ? 46 : 34);
      if (!phone && k === 'rule') x = Math.min(x, -12 - w);
      over += '<g class="' + (t.from === b ? 'ido-enter' : '') + '">' + P({ x: Math.max(Math.min(x, F.right - w), F.viewBox[0] + 8 + w), y: y, text: t.text, tone: t.tone }) + '</g>';
    });
    if (now.say) over += S({ x: F.ask[0], y: F.ask[1], text: now.say.text, tone: now.say.tone, tail: F.ask[3], max: F.ask[2], hold: phone, enter: now.say.from === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + TALE[s].t + '. ' + TALE[s].label };
  }
  window.LESSON_STAGE = { id: 'pyd4', title: 'Projects and tooling', level: 'Beginner',
    legend: [['library or file', '#efb041', 1], ['works', '#9fd28f'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.73, "beats": [{"t": 0.5, "d": 3.988, "text": "Victor sends a script to Nina, and on his own Mac it runs."}, {"t": 5.238, "d": 3.583, "text": "On the Mac of Nina, the same script stops at its first import."}, {"t": 9.571, "d": 3.859, "text": "Victor installed the library httpx by hand, and no file recorded it."}], "rule": ["warn", "The trap", "pip install on one machine records nothing for the next one."]}, {"dur": 17.039, "beats": [{"t": 0.5, "d": 4.86, "text": "Now Victor uses uv add, and it writes the library into the project file."}, {"t": 6.11, "d": 4.862, "text": "A second file, the lock file, gets the exact versions, and both files go into git."}, {"t": 11.722, "d": 4.017, "text": "Nina runs uv sync, gets the same versions, and the script starts."}], "rule": ["insight", "Key idea", "Commit pyproject.toml and uv.lock. Never commit .venv."]}, {"dur": 16.793, "beats": [{"t": 0.5, "d": 3.252, "text": "An import looks through a list of folders, one after the other."}, {"t": 4.502, "d": 5.275, "text": "The script folder comes first, so a file named json.py hides the real module."}, {"t": 10.527, "d": 4.966, "text": "The libraries of the project come next, and there the import finds the right one."}], "rule": ["next", "Rule", "Never give a file the name of a library that you use."]}, {"dur": 16.017, "beats": [{"t": 0.5, "d": 4.715, "text": "A Python import runs the full file, so a quick check inside it runs too."}, {"t": 5.965, "d": 4.056, "text": "The main guard stops this: on an import, the quick check does not run."}, {"t": 10.771, "d": 3.946, "text": "When Victor starts the file himself, the guard opens, and the check runs."}], "rule": ["tip", "Tip", "The main guard plays the role of fun main() in Kotlin."]}, {"dur": 16.076, "beats": [{"t": 0.5, "d": 4.581, "text": "The address and the timeout change from Mac to Mac, so they stay outside the code."}, {"t": 5.831, "d": 3.877, "text": "An optional setting has a default, so the program can start without it."}, {"t": 10.458, "d": 4.318, "text": "A required setting has no default, so the program stops at once and names it."}], "rule": ["warn", "Rule", "An API key stays in one shell session, never in a .env file."]}, {"dur": 15.674, "beats": [{"t": 0.5, "d": 4.013, "text": "Six small tests compare each result of the code with the expected one."}, {"t": 5.263, "d": 4.134, "text": "Victor runs them with pytest, and all 6 pass on his Mac."}, {"t": 10.147, "d": 4.226, "text": "Nina has the same lock file, so the same 6 tests pass there."}], "rule": ["next", "Rule", "Keep tests fast and offline. Pass a fake client in."]}, {"dur": 18.121, "beats": [{"t": 0.5, "d": 5.704, "text": "Does another person run the code? Then Victor starts a uv project."}, {"t": 6.954, "d": 4.553, "text": "For one small script, a comment at the top of the file names the libraries."}, {"t": 12.257, "d": 4.564, "text": "A tool for one time runs with uvx, and it leaves no line in the project."}], "rule": ["tip", "Tip", "After each git pull, run uv sync."]}]} };
  window.LESSON_STAGE = keep;
})();
