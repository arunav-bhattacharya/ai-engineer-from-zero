/* pyd7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd7 · Build a bill-summary CLI: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/pyd7.tour.json). A file of payments (in) goes through a tool or a model (rule) into billsum (app), and out is what it prints or sends. */
(function () {
  var APP = 'billsum';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]];
  var WAIT = { rows: [{}, {}, { short: true }] };
  var PAY = ['Payments', 'Docs', {}], API = { units: 1, a: 33 };
  var TALE = [
    { t: 'Four files, four jobs', label: 'A file of payments goes into the tool billsum, and a summary comes out. The code has four files with one job each, and the tests pass after each step.', beats: [
      { in: PAY, out: ['Summary', 'Receipt', { lines: 3 }], hi: ['app'], hot: ['ia', 'ao'], notes: { in: ['a JSON file', 'sand'] }, go: [['ia', 'msg'], ['ao', 'msg', 1000]] },
      { rule: ['Four files', 'Docs', { count: 4 }], hi: ['rule'], hot: ['ir', 'ra'], notes: { rule: ['one job each', 'violet'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000]] },
      { hi: ['app'], hot: ['ao'], notes: { app: ['tests pass', 'mint'] }, say: ['Now the next step.', 'ask'], go: [['ao', 'back']] }] },
    { t: 'An empty project', label: 'The tool uv turns an empty folder into a project, adds the libraries, and the first run prints a greeting.', beats: [
      { in: ['Empty folder', 'Container', { label: 'empty' }], rule: ['uv init', 'Tool', { mat: 'purple' }], out: ['Project file', 'Form', WAIT], hi: ['rule'], hot: ['ir'], go: [['ir', 'msg']] },
      { rule: ['uv add', 'Tool', { mat: 'purple' }], out: ['Project file', 'Form', { rows: [row('pydantic', 'ok'), row('httpx', 'ok'), row('pytest', 'ok')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['two libraries', 'violet'], out: ['all recorded', 'mint'] }, go: ALL },
      { rule: ['uv run', 'Tool', { mat: 'green' }], hi: ['app'], hot: ['ra', 'ya'], notes: { rule: null, app: ['it says hello', 'mint'] }, go: [['ra', 'msg'], ['ya', 'back', 1000, true]] }] },
    { t: 'Two bad rows', label: 'Two of ten payments break a rule. A Pydantic model skips them with a message, and the other eight give the total.', beats: [
      { in: ['10 payments', 'Form', { rows: [row('row 8', 'ok'), row('row 9', 'bad'), row('row 10', 'bad')] }], out: ['Summary', 'Receipt', { lines: 3, total: '?' }], hi: ['in'], hot: ['ia'], notes: { in: ['two bad rows', 'danger'] }, go: [['ia', 'heavy']] },
      { rule: ['Pydantic', 'Funnel', { in: 10, out: 8 }], hi: ['rule'], hot: ['ir'], notes: { rule: ['skips 9 and 10', 'violet'] }, go: [['ir', 'heavy']] },
      { out: ['Summary', 'Receipt', { lines: 3, total: '1,777.45' }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['8 good rows', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'A post without a network', label: 'The tool sends a summary to a server. A test passes in a fake client, which answers 503 and then 201, and both tries send the same key.', beats: [
      { in: ['Bill summary', 'Receipt', { lines: 3 }], out: ['Server', 'Server', API], hi: ['out'], hot: ['ia', 'ao'], notes: { out: ['not in a test', 'danger'] }, go: [['ia', 'msg'], ['ao', 'msg', 1000]] },
      { rule: ['Fake client', 'Tool', { mat: 'purple' }], out: ['Fake answers', 'Form', WAIT], hi: ['rule'], hot: ['ir', 'ra'], notes: { rule: ['passed in', 'violet'], out: null }, go: [['ir', 'msg'], ['ra', 'msg', 1000]] },
      { out: ['Fake answers', 'Form', { rows: [row('503', 'bad'), row('201', 'ok')] }], hi: ['out'], hot: ['ao'], notes: { out: ['the same key', 'mint'] }, go: [['ao', 'poison'], ['ao', 'back', 1200]] }] },
    { t: 'Two output streams', label: 'The problems go to the error stream, and only the report goes to the normal output, so other tools can read it.', beats: [
      { in: PAY, out: ['Output', 'Form', { rows: [row('skipped', 'bad'), row('report', 'ok')] }], hi: ['out'], hot: ['ia', 'ao'], notes: { in: ['two bad rows', 'sand'], out: ['mixed', 'danger'] }, go: [['ia', 'msg'], ['ao', 'poison', 1000]] },
      { out: ['stderr', 'Form', { rows: [row('skip 9', 'bad'), row('skip 10', 'bad')] }], hi: ['out'], hot: ['ao', 'ya'], notes: { out: ['the problems', 'violet'] }, go: [['ao', 'poison'], ['ya', 'back', 1000, true]] },
      { out: ['stdout', 'Form', { rows: [row('report', 'ok')] }], hi: ['out'], hot: ['ao'], notes: { out: ['clean JSON', 'mint'] }, go: [['ao', 'back']] }] },
    { t: 'The same file twice', label: 'Victor posts the same file two times. A hash of the file gives the same key, and the server returns the first result.', beats: [
      { in: ['The same file', 'Docs', { count: 2 }], out: ['Server', 'Server', API], hi: ['you'], hot: ['ia', 'ao'], say: ['Did I send it twice?', 'ask'], go: [['ia', 'msg'], ['ao', 'msg', 1000]] },
      { rule: ['File hash', 'Tool', { mat: 'purple' }], hi: ['rule'], hot: ['ir', 'ra'], notes: { rule: ['the same key', 'violet'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000]] },
      { hi: ['out'], hot: ['ao'], notes: { out: ['still one copy', 'mint'] }, say: null, go: [['ao', 'msg'], ['ao', 'back', 1000, true]] }] },
    { t: 'Script or tool?', app: 'Your program', label: 'One run on your own data needs only a script. Data from a partner needs a check for each row. A tool that sends something needs a key and a fake client.', beats: [
      { in: ['Your own data', 'Docs', {}], out: ['Total', 'Receipt', { lines: 2 }], hi: ['app'], hot: ['ia', 'ao'], notes: { app: ['ten lines', 'mint'] }, go: [['ia', 'msg'], ['ao', 'msg', 1000]] },
      { in: ['Partner file', 'Docs', {}], rule: ['Row check', 'Funnel', { in: 10, out: 8 }], hi: ['rule'], hot: ['ir', 'ra'], notes: { app: null, rule: ['names bad rows', 'violet'] }, go: [['ir', 'heavy'], ['ra', 'msg', 1000]] },
      { out: ['Server', 'Server', API], hi: ['out'], hot: ['ao'], notes: { rule: null, out: ['one key', 'mint'] }, go: [['ao', 'msg'], ['ao', 'back', 1000, true]] }] }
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
  window.LESSON_STAGE = { id: 'pyd7', title: 'Build: a bill-summary CLI', level: 'Beginner',
    legend: [['data', '#efb041', 1], ['works', '#9fd28f'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.875, "beats": [{"t": 0.5, "d": 3.979, "text": "Victor builds a small tool that reads a file of payments and prints a summary."}, {"t": 5.229, "d": 4.498, "text": "He gives each file one job: the data, the sums, the call and the command line."}, {"t": 10.477, "d": 4.098, "text": "He builds it in steps, and after each step the tests must pass."}], "rule": ["next", "Rule", "Move on only when the checkpoint passes."]}, {"dur": 15.8, "beats": [{"t": 0.5, "d": 3.767, "text": "One command turns an empty folder into a project of its own."}, {"t": 5.017, "d": 5.391, "text": "He adds two libraries and the test tool, and the project file records them."}, {"t": 11.158, "d": 3.342, "text": "The first run prints a greeting, so the empty tool works."}], "rule": ["tip", "Checkpoint", "uv run billsum prints Hello from billsum!"]}, {"dur": 14.02, "beats": [{"t": 0.5, "d": 3.286, "text": "The file has ten payments, and two of them break a rule."}, {"t": 4.536, "d": 3.868, "text": "A model checks each row, and a bad row gets a clear message."}, {"t": 9.153, "d": 3.567, "text": "The other eight rows give the summary, and the money stays exact."}], "rule": ["tip", "Checkpoint", "3 passed for the summary tests."]}, {"dur": 16.487, "beats": [{"t": 0.5, "d": 4.767, "text": "The tool sends its summary to a server, but a test must not need the network."}, {"t": 6.017, "d": 3.853, "text": "So Victor passes the client in, and the test gives a fake one."}, {"t": 10.62, "d": 4.568, "text": "The fake is busy one time, then it accepts, and both tries send the same key."}], "rule": ["insight", "Key idea", "Pass the client in, and the tests never touch the network."]}, {"dur": 14.782, "beats": [{"t": 0.5, "d": 4.207, "text": "The tool prints problems and a report, and together they break the output."}, {"t": 5.457, "d": 3.555, "text": "So the problems go to the error stream, and Victor still reads them there."}, {"t": 9.763, "d": 3.719, "text": "Only the report goes to the normal output, so other tools can read it."}], "rule": ["warn", "Rule", "Print problems with file=sys.stderr."]}, {"dur": 16.197, "beats": [{"t": 0.5, "d": 4.171, "text": "Victor posts a summary, and later he posts the same file again."}, {"t": 5.421, "d": 4.64, "text": "The tool makes a key from the bytes of the file, so both keys match."}, {"t": 10.811, "d": 4.085, "text": "The server knows this key, returns the first result, and saves nothing new."}], "rule": ["tip", "Analogy", "A small batch job on a payments platform, with the network at the edge."]}, {"dur": 16.123, "beats": [{"t": 0.5, "d": 3.547, "text": "For one run on your own data, ten lines of Python are enough."}, {"t": 4.797, "d": 4.39, "text": "When a partner sends the data, check each row and name the bad ones."}, {"t": 9.938, "d": 4.885, "text": "When your tool sends something, give the request a key and test with a fake client."}], "rule": ["next", "Rule", "Add a part when you can name its reason."]}]} };
  window.LESSON_STAGE = keep;
})();
