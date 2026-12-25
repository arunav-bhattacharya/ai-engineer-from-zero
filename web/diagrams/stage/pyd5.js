/* pyd5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd5 · Errors, HTTP and async: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/pyd5.tour.json). A file, a block or the partner API (in) goes through a branch or a tool (rule) into the screen (app), and out is the result. */
(function () {
  var APP = 'Support screen';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]], ANSWER = [['ir', 'back'], ['ra', 'back', 1000], ['ao', 'back', 2000]];
  var WAIT = { rows: [{}, {}, { short: true }] };
  var OPEN = { state: 'open', arm: '-V' }, SHUT = { state: 'closed', arm: '-V' };
  var API = ['Partner API', 'Server', { a: 33 }], ABC = ['Amount', 'Form', { rows: [row('abc', 'bad')] }];
  var TALE = [
    { t: 'One bad amount', label: 'A test file holds amounts, and one is only letters. The except branch skips it, and the total holds the good amounts.', beats: [
      { in: ['Test file', 'Form', { rows: [row('84.20'), row('abc', 'bad'), row('59.99')] }], out: ['Total', 'Receipt', { lines: 2, total: '?' }], hi: ['in'], hot: ['ia'], notes: { in: ['one bad amount', 'danger'] }, go: [['ia', 'msg']] },
      { rule: ['except', 'Funnel', { in: 4, out: 2 }], hi: ['rule'], hot: ['ir'], notes: { rule: ['skip abc', 'violet'] }, go: [['ir', 'msg']] },
      { out: ['Total', 'Receipt', { lines: 2, total: '144.19' }], hi: ['out'], hot: ['ra', 'ao'], notes: { app: ['else: add it', 'sand'], out: ['the good rows', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'An error of your own', label: 'Python reports a ValueError. Victor raises his own error with a clear name, and it keeps the first error as its cause.', beats: [
      { in: ABC, out: ['ValueError', 'Form', { rows: [row('abc', 'bad')] }], hi: ['out'], hot: ['ia', 'ao'], notes: { in: ['not a number', 'sand'], out: ['a vague name', 'danger'] }, go: [['ia', 'msg'], ['ao', 'poison', 1000]] },
      { rule: ['raise', 'Tool', { mat: 'purple' }], out: ['Own error', 'Form', { rows: [row('abc', 'bad')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { out: ['InvalidAmount', 'mint'] }, go: ALL },
      { rule: ['raise', 'Tool', { mat: 'purple' }], out: ['Own error', 'Form', { rows: [row('abc', 'bad'), row('cause', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['... from e', 'violet'], out: ['+ ValueError', 'mint'] }, go: ALL }] },
    { t: 'Clean-up that always runs', label: 'An error in a block jumps over the clean-up. The with statement runs the clean-up each time.', beats: [
      { in: ['Your block', 'Docs', {}], out: ['Clean-up', 'Form', { rows: [row('close')] }], hi: ['in'], hot: ['ia'], notes: { in: ['opens a client', 'sand'] }, go: [['ia', 'msg']] },
      { out: ['Clean-up', 'Form', { rows: [row('close', 'bad')] }], hi: ['out'], hot: ['ia'], notes: { in: ['an error', 'danger'], out: ['still open', 'danger'] }, go: [['ia', 'poison']] },
      { rule: ['with', 'Tool', { mat: 'green' }], out: ['Clean-up', 'Form', { rows: [row('close', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['like use { }', 'violet'], out: ['always runs', 'mint'] }, go: ALL }] },
    { t: 'A call with a timeout', label: 'The screen asks the partner API for a status. A 404 becomes an error, and a slow answer stops at the timeout.', beats: [
      { in: API, out: ['Status', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['GET /status', 'sand'] }, go: [['ia', 'req', 0, true], ['ia', 'back', 1000]] },
      { rule: ['Status check', 'Lens', {}], out: ['Status', 'Form', { rows: [row('404', 'bad')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['unknown id', 'sand'], rule: ['404: raise', 'violet'], out: ['an error', 'danger'] }, go: [['ir', 'poison'], ['ra', 'poison', 1000], ['ao', 'poison', 2000]] },
      { rule: ['Timeout', 'Stopwatch', { value: 1 }], out: ['Status', 'Form', { rows: [row('late', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['a slow answer', 'sand'], rule: ['1 second', 'violet'], out: ['ReadTimeout', 'danger'] }, go: [['ir', 'heavy']] }] },
    { t: 'Try again, with a limit', label: 'The partner API is busy two times. The retry loop waits and tries again, and the third try works. A 422 stops at once.', beats: [
      { in: API, out: ['Status', 'Form', { rows: [row('503', 'bad'), row('503', 'bad'), {}] }], hi: ['in'], hot: ['ia', 'ao'], notes: { in: ['503: busy', 'danger'] }, go: [['ia', 'poison'], ['ao', 'poison', 1000]] },
      { rule: ['Retry loop', 'Gate', OPEN], out: ['Status', 'Form', { rows: [row('503', 'bad'), row('503', 'bad'), row('200', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['0.2 s, 0.4 s', 'violet'], out: ['third try', 'mint'] }, go: ANSWER },
      { rule: ['Retry loop', 'Gate', SHUT], out: ['Status', 'Form', { rows: [row('422', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['422: bad request', 'danger'], rule: ['no retry', 'violet'], out: ['fails at once', 'danger'] }, go: [['ir', 'poison']] }] },
    { t: 'Three calls at once', label: 'One after another, three calls take three seconds. With gather, one thread waits for all three, and the answers arrive in about one second.', beats: [
      { in: API, out: ['Answers', 'Form', { rows: [row('1', 'ok'), {}, {}] }], hi: ['app'], hot: ['ia', 'ao'], notes: { app: ['3 seconds', 'danger'] }, go: [['ia', 'back'], ['ia', 'back', 1000], ['ia', 'back', 2000]] },
      { rule: ['gather', 'Hourglass', {}], hi: ['rule'], hot: ['ir'], notes: { app: null, rule: ['3 waits, 1 thread', 'violet'] }, go: [['ir', 'req', 0, true], ['ir', 'req', 250, true], ['ir', 'req', 500, true]] },
      { out: ['Answers', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('3', 'ok')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { app: ['1 second', 'mint'] }, say: ['Fast enough.', 'ask'], go: ANSWER }] }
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
  window.LESSON_STAGE = { id: 'pyd5', title: 'Errors, HTTP and async', level: 'Beginner',
    legend: [['call or data', '#efb041', 1], ['works', '#9fd28f'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.499, "beats": [{"t": 0.5, "d": 4.44, "text": "Victor adds up the amounts of a test file, and one amount says abc."}, {"t": 5.69, "d": 4.243, "text": "The except branch catches this one error, and the script skips the bad row."}, {"t": 10.683, "d": 3.516, "text": "The else branch adds the good amounts, and Victor gets his total: 144.19."}], "rule": ["next", "Rule", "Keep the try block small. Catch the narrowest error."]}, {"dur": 16.577, "beats": [{"t": 0.5, "d": 4.693, "text": "Python reports a ValueError, and this name says nothing about payments."}, {"t": 5.943, "d": 4.547, "text": "Victor raises his own error, InvalidAmount, and the name says the problem."}, {"t": 11.24, "d": 4.037, "text": "With the word from, his error keeps the first error as its cause."}], "rule": ["tip", "Kotlin twin", "raise is throw, and from e is the cause argument."]}, {"dur": 15.894, "beats": [{"t": 0.5, "d": 3.809, "text": "A block of code opens a connection, so it needs a clean-up at the end."}, {"t": 5.059, "d": 4.47, "text": "An error in the block jumps over the clean-up, and the connection stays open."}, {"t": 10.279, "d": 4.315, "text": "The with statement runs the clean-up each time, also after an error."}], "rule": ["tip", "Kotlin twin", "with works like use { } in Kotlin."]}, {"dur": 15.205, "beats": [{"t": 0.5, "d": 3.561, "text": "Now the screen asks the partner for the status of a payment."}, {"t": 4.811, "d": 4.434, "text": "An unknown payment gives a 404, and a status check makes it an error."}, {"t": 9.995, "d": 3.91, "text": "A slow answer runs into the timeout, and the call stops after one second."}], "rule": ["warn", "Rule", "Set the timeout yourself on every client."]}, {"dur": 15.877, "beats": [{"t": 0.5, "d": 3.475, "text": "On a busy day, the first two tries get a 503."}, {"t": 4.725, "d": 4.939, "text": "The retry loop waits longer after each try, and the third try gets the answer."}, {"t": 10.414, "d": 4.163, "text": "A 422 means a bad request, so the loop stops at once."}], "rule": ["insight", "Key idea", "Retry only timeouts, connection errors, 429 and 5xx, with backoff and a limit."]}, {"dur": 16.286, "beats": [{"t": 0.5, "d": 5.014, "text": "One after another, three calls take three seconds, and most of it is a wait."}, {"t": 6.264, "d": 4.173, "text": "With gather, one thread waits for all three calls at the same time."}, {"t": 11.187, "d": 3.799, "text": "All three answers arrive in about one second, and the screen is fast enough."}], "rule": ["tip", "Analogy", "A cashier who serves the next customer while the first one searches for a card."]}]} };
  window.LESSON_STAGE = keep;
})();
