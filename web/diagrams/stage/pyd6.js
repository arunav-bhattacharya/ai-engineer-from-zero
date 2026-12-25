/* pyd6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd6 · Drills day: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/pyd6.tour.json). A drill (in) goes past a clock or a test (rule) into the runner (app), and out is the result. */
(function () {
  var APP = 'Drill runner';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]];
  var WAIT = { rows: [{}, {}, { short: true }] };
  var CLOCK = function (v) { return ['Clock', 'Stopwatch', { value: v }]; };
  var TALE = [
    { t: 'One drill on the clock', label: 'Victor has a drill with a blank body. The runner starts a clock, he types the answer, and a test says pass.', beats: [
      { in: ['Drill 7', 'Form', WAIT], out: ['Result', 'Form', WAIT], hi: ['you'], hot: ['ia'], notes: { in: ['a blank body', 'danger'] }, say: ['How does it start?', 'ask'], go: [['ia', 'msg']] },
      { rule: CLOCK(.3), hi: ['rule'], hot: ['ir'], notes: { rule: ['1 minute', 'violet'] }, say: null, go: [['ir', 'msg']] },
      { in: ['Drill 7', 'Form', { rows: [row('swap', 'ok')] }], out: ['Result', 'Form', { rows: [row('PASS', 'ok')] }], hi: ['out'], hot: ['ya', 'ao'], notes: { in: ['from memory', 'sand'], out: ['test passed', 'mint'] }, go: [['ya', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'Warm-up: ten drills', label: 'Ten drills on the basics go past a clock with one minute for each. All ten pass.', beats: [
      { in: ['Warm-up', 'Docs', { count: 10 }], out: ['Results', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['text and lists', 'sand'] }, go: [['ia', 'heavy']] },
      { rule: CLOCK(.3), hi: ['rule'], hot: ['ir'], notes: { rule: ['1 minute each', 'violet'] }, go: [['ir', 'heavy']] },
      { out: ['Results', 'Form', { rows: [row('d01', 'ok'), row('d02', 'ok'), row('...', 'ok')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['10 passed', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'Core: twelve drills', label: 'Twelve drills on data. Victor runs his two slowest drills again, and the second run is usually faster.', beats: [
      { in: ['Core', 'Docs', { count: 12 }], out: ['Times', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['totals, sorts', 'sand'] }, go: [['ia', 'heavy']] },
      { in: ['Two drills', 'Docs', { count: 2 }], rule: CLOCK(.6), out: ['Times', 'Form', { rows: [row('run 1', 'bad'), {}] }], hi: ['in'], hot: ['ir', 'ra'], notes: { in: ['the slowest', 'danger'], rule: ['2 minutes each', 'violet'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000]] },
      { out: ['Times', 'Form', { rows: [row('run 1', 'bad'), row('run 2', 'ok')] }], hi: ['out'], hot: ['ao'], notes: { out: ['faster', 'mint'] }, go: [['ao', 'back']] }] },
    { t: 'Stretch: eight drills', label: 'Eight larger drills. One fails, Victor reads its test, and then all 30 tests pass.', beats: [
      { in: ['Stretch', 'Docs', { count: 8 }], out: ['Results', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['models to async', 'sand'] }, go: [['ia', 'heavy']] },
      { rule: ['The test', 'Lens', {}], out: ['Results', 'Form', { rows: [row('FAIL', 'bad')] }], hi: ['rule'], hot: ['ra', 'ya'], notes: { rule: ['read it first', 'violet'], out: ['one drill fails', 'danger'] }, go: [['ra', 'msg'], ['ya', 'back', 1000, true]] },
      { out: ['Results', 'Form', { rows: [row('PASS', 'ok')] }], hi: ['out'], hot: ['ya', 'ao'], notes: { out: ['30 passed', 'mint'] }, go: [['ya', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'A slow pass', label: 'The log shows a time for each drill. Drill 12 passed in four minutes with a target of two, so it goes on the list for tomorrow.', beats: [
      { in: ['Log', 'Form', { rows: [row('d11', 'ok'), row('d12', 'ok'), row('d13', 'ok')] }], out: ['Tomorrow', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['the best times', 'sand'] }, go: [['ia', 'msg']] },
      { in: ['Drill 12', 'Form', { rows: [row('PASS', 'ok')] }], rule: ['Target', 'Stopwatch', { value: 1 }], hi: ['rule'], hot: ['ir'], notes: { in: ['took 4 minutes', 'danger'], rule: ['2 minutes', 'violet'] }, go: [['ir', 'msg']] },
      { out: ['Tomorrow', 'Form', { rows: [row('d12')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['on the list', 'violet'] }, go: [['ra', 'msg'], ['ao', 'msg', 1000]] }] },
    { t: 'Repeat after a gap', label: 'Victor repeats the slow drill after one day, after three days and after a week. The recall gets harder, and the memory lasts longer.', beats: [
      { in: ['Drill 12', 'Form', WAIT], rule: ['Gap', 'Hourglass', {}], out: ['Repeats', 'Form', { rows: [row('1 day', 'ok'), {}, {}] }], hi: ['in'], hot: ['ir', 'ra', 'ao'], notes: { in: ['blank again', 'sand'], rule: ['1 day', 'violet'] }, go: ALL },
      { out: ['Repeats', 'Form', { rows: [row('1 day', 'ok'), row('3 days', 'ok'), row('week', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['3 days, a week', 'violet'] }, go: ALL },
      { hi: ['out'], hot: ['ya', 'ao'], notes: { out: ['it lasts', 'mint'] }, say: ['Now I know it.', 'ask'], go: [['ya', 'msg'], ['ao', 'back', 1000]] }] }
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
  window.LESSON_STAGE = { id: 'pyd6', title: 'Drills day', level: 'Beginner',
    legend: [['a drill', '#efb041', 1], ['passed', '#9fd28f'], ['failed', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.541, "beats": [{"t": 0.5, "d": 3.252, "text": "Victor can read Python code, but a blank file stops him."}, {"t": 4.502, "d": 3.275, "text": "The runner shows him one small task, and it starts a clock."}, {"t": 8.527, "d": 3.715, "text": "He types the answer from memory, and a test says pass or fail."}], "rule": ["next", "Rule", "Type every drill. Never paste."]}, {"dur": 13.652, "beats": [{"t": 0.5, "d": 3.972, "text": "The first tier has ten drills on the basics, such as text and lists."}, {"t": 5.222, "d": 2.534, "text": "The clock allows one minute for each drill."}, {"t": 8.506, "d": 3.847, "text": "Ten tests check the ten answers, and each result shows its time."}], "rule": ["tip", "Target", "One minute for each drill."]}, {"dur": 16.37, "beats": [{"t": 0.5, "d": 5.341, "text": "The next tier has twelve drills on data: totals, sorts and JSON."}, {"t": 6.591, "d": 3.987, "text": "Victor picks his two slowest drills, and he runs each one again."}, {"t": 11.328, "d": 3.742, "text": "The second run is usually faster, and that gain is the aim."}], "rule": ["tip", "Target", "Two minutes for each drill."]}, {"dur": 13.996, "beats": [{"t": 0.5, "d": 4.295, "text": "The last tier has eight drills, from a data model to async calls."}, {"t": 5.545, "d": 3.456, "text": "One drill fails, so Victor reads its test before the solution."}, {"t": 9.751, "d": 2.945, "text": "He repairs his code, and now all 30 tests pass."}], "rule": ["warn", "Rule", "Read the test before the solution."]}, {"dur": 14.559, "beats": [{"t": 0.5, "d": 3.201, "text": "The log shows the best time of Victor for each drill."}, {"t": 4.451, "d": 4.059, "text": "Drill 12 passed, but it took 4 minutes, and the target is 2."}, {"t": 9.259, "d": 4.0, "text": "A slow pass is not enough, so this drill goes on the list for tomorrow."}], "rule": ["insight", "Key idea", "A slow pass means that the recall is not automatic yet."]}, {"dur": 15.149, "beats": [{"t": 0.5, "d": 4.201, "text": "After one day, Victor types the slow drill again from memory."}, {"t": 5.451, "d": 3.331, "text": "He repeats it after three days, and then after a week."}, {"t": 9.531, "d": 4.317, "text": "Each gap makes the recall harder, and so the memory lasts longer."}], "rule": ["tip", "Analogy", "Scales for a musician: practice that frees the mind for the music."]}]} };
  window.LESSON_STAGE = keep;
})();
