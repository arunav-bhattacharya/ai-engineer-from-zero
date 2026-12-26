/* pyd5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd5 · Errors, HTTP and async: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/pyd5.tour.json). A file, a block or the partner API (in) goes through a branch or a tool (rule) into the screen (app), and out is the result. */
(function () {
  var APP = 'Support screen';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]], ANSWER = [['ir', 'back'], ['ra', 'back', 1000], ['ao', 'back', 2000]];
  var WAIT = { rows: [{}, {}, { short: true }] };
  var OPEN = { state: 'open', arm: '-V' }, SHUT = { state: 'closed', arm: '-V' };
  var API = ['Partner API', 'Server', { a: 33 }], ABC = ['Amount', 'Form', { rows: [row('abc', 'bad')] }];
  var TALE = [
    { t: 'The screen stays empty', label: 'The support screen asks a partner about three payments. The second answer is a 503, the script stops, and the screen is empty.', beats: [
      { in: API, out: ['Rows', 'Form', { rows: [row('1', 'ok'), {}, {}] }], hi: ['in'], hot: ['ia', 'ao'], notes: { out: ['one is there', 'mint'] }, go: [['ia', 'back'], ['ao', 'back', 1000]] },
      { out: ['Rows', 'Form', { rows: [row('1', 'ok'), row('503', 'bad'), {}] }], hi: ['in'], hot: ['ia'], notes: { in: ['503: busy', 'danger'], out: null }, go: [['ia', 'poison'], ['ao', 'poison', 1000]] },
      { out: ['Rows', 'Form', { rows: [{}, {}, {}] }], hi: ['app', 'out'], hot: ['ao'], notes: { app: ['no plan', 'danger'], out: ['all empty', 'danger'] }, go: [['ao', 'poison']] }] },
    { t: 'Errors with names', label: 'A test file holds amounts, and one is only letters. The except branch skips it, and the total holds the good amounts.', beats: [
      { in: ['Test file', 'Form', { rows: [row('84.20'), row('abc', 'bad'), row('59.99')] }], out: ['Total', 'Receipt', { lines: 2, total: '?' }], hi: ['in'], hot: ['ia'], notes: { in: ['one bad amount', 'danger'] }, go: [['ia', 'msg']] },
      { rule: ['except', 'Funnel', { in: 4, out: 2 }], hi: ['rule'], hot: ['ir'], notes: { rule: ['skip abc', 'violet'] }, go: [['ir', 'msg']] },
      { out: ['Total', 'Receipt', { lines: 2, total: '144.19' }], hi: ['out'], hot: ['ra', 'ao'], notes: { app: ['else: add it', 'sand'], out: ['the good rows', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] },
      { in: ABC, rule: ['raise', 'Tool', { mat: 'purple' }], out: ['Own error', 'Form', { rows: [row('abc', 'bad'), row('cause', 'ok')] }], hi: ['rule', 'out'], hot: ['ir', 'ra', 'ao'], notes: { in: ['not a number', 'sand'], app: null, rule: ['... from e', 'violet'], out: ['InvalidAmount', 'mint'] }, go: ALL }] },
    { t: 'Clean-up that always runs', label: 'An error in a block jumps over the clean-up. The with statement runs the clean-up each time.', beats: [
      { in: ['Your block', 'Docs', {}], out: ['Clean-up', 'Form', { rows: [row('close')] }], hi: ['in'], hot: ['ia'], notes: { in: ['opens a client', 'sand'] }, go: [['ia', 'msg']] },
      { out: ['Clean-up', 'Form', { rows: [row('close', 'bad')] }], hi: ['out'], hot: ['ia'], notes: { in: ['an error', 'danger'], out: ['still open', 'danger'] }, go: [['ia', 'poison']] },
      { rule: ['with', 'Tool', { mat: 'green' }], out: ['Clean-up', 'Form', { rows: [row('close', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['like use { }', 'violet'], out: ['always runs', 'mint'] }, go: ALL }] },
    { t: 'A call with a timeout', label: 'The screen asks the partner API for a status. A 404 becomes an error, and a slow answer stops at the timeout.', beats: [
      { in: API, out: ['Status', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['GET /status', 'sand'] }, go: [['ia', 'req', 0, true], ['ia', 'back', 1000]] },
      { rule: ['Status check', 'Lens', {}], out: ['Status', 'Form', { rows: [row('404', 'bad')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['unknown id', 'sand'], rule: ['404: raise', 'violet'], out: ['an error', 'danger'] }, go: [['ir', 'poison'], ['ra', 'poison', 1000], ['ao', 'poison', 2000]] },
      { rule: ['Timeout', 'Stopwatch', { value: 1 }], out: ['Status', 'Form', { rows: [row('late', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['a slow answer', 'sand'], rule: ['the limit', 'violet'], out: ['ReadTimeout', 'danger'] }, go: [['ir', 'heavy']] }] },
    { t: 'Try again, with a limit', label: 'The partner API is busy two times. The retry loop waits and tries again, and the third try works. A 422 stops at once.', beats: [
      { in: API, out: ['Status', 'Form', { rows: [row('503', 'bad'), row('503', 'bad'), {}] }], hi: ['in'], hot: ['ia', 'ao'], notes: { in: ['503: busy', 'danger'] }, go: [['ia', 'poison'], ['ao', 'poison', 1000]] },
      { rule: ['Retry loop', 'Gate', OPEN], out: ['Status', 'Form', { rows: [row('503', 'bad'), row('503', 'bad'), row('200', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['0.2 s, 0.4 s', 'violet'], out: ['third try', 'mint'] }, go: ANSWER },
      { rule: ['Retry loop', 'Gate', SHUT], out: ['Status', 'Form', { rows: [row('422', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['422: bad request', 'danger'], rule: ['no retry', 'violet'], out: ['fails at once', 'danger'] }, go: [['ir', 'poison']] }] },
    { t: 'Three calls at once', label: 'One after another, three calls take three seconds. With gather, one thread waits for all three, and the answers arrive in about one second.', beats: [
      { in: API, out: ['Answers', 'Form', { rows: [row('1', 'ok'), {}, {}] }], hi: ['app'], hot: ['ia', 'ao'], notes: { app: ['3 seconds', 'danger'] }, go: [['ia', 'back'], ['ia', 'back', 1000], ['ia', 'back', 2000]] },
      { rule: ['gather', 'Hourglass', {}], hi: ['rule'], hot: ['ir'], notes: { app: null, rule: ['3 waits, 1 thread', 'violet'] }, go: [['ir', 'req', 0, true], ['ir', 'req', 250, true], ['ir', 'req', 500, true]] },
      { out: ['Answers', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('3', 'ok')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { app: ['1 second', 'mint'] }, say: ['Fast enough.', 'ask'], go: ANSWER }] },
    { t: 'The full job', label: 'One function holds the limit, the retry and the 404. gather runs it for each payment, and the screen shows three rows.', beats: [
      { in: API, rule: ['one()', 'Tool', { mat: 'green' }], out: ['Rows', 'Form', { rows: [{}, {}, {}] }], hi: ['rule'], hot: ['ir'], notes: { rule: ['limit, 4 tries', 'violet'] }, go: [['ir', 'req', 0, true]] },
      { hi: ['app', 'rule'], hot: ['ir', 'ra'], notes: { app: ['gather', 'sand'] }, go: [['ir', 'req', 0, true], ['ir', 'req', 250, true], ['ir', 'req', 500, true]] },
      { out: ['Rows', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('?')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { out: ['0.5 seconds', 'mint'] }, go: ANSWER }] },
    { t: 'When to use which, dos and don’ts', label: 'One call needs no async code. Many calls that wait need gather. Each call needs a time limit.', beats: [
      { in: API, out: ['Status', 'Form', { rows: [row('1', 'ok')] }], hi: ['app'], hot: ['ia', 'ao'], notes: { app: ['normal code', 'mint'] }, go: [['ia', 'back'], ['ao', 'back', 1000]] },
      { rule: ['gather', 'Hourglass', {}], out: ['Status', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('3', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra'], notes: { app: null, rule: ['many waits', 'violet'] }, go: ANSWER },
      { rule: ['Timeout', 'Stopwatch', { value: 1 }], hi: ['rule'], hot: ['ir'], notes: { rule: ['on each call', 'violet'] }, go: [['ir', 'heavy']] }] }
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.014, "beats": [{"t": 0.5, "d": 4.033, "text": "The support screen asks a partner about three payments, one by one."}, {"t": 5.283, "d": 3.896, "text": "The second reply is a 503, and nobody planned for it."}, {"t": 9.929, "d": 2.785, "text": "The script stops, and the row that was there is gone too."}], "rule": ["warn", "The trap", "One error without a plan costs the whole screen."]}, {"dur": 21.71, "beats": [{"t": 0.5, "d": 4.561, "text": "Victor adds up the amounts of a test file, and one amount says abc."}, {"t": 5.811, "d": 4.397, "text": "The except branch catches this one error, and the bad row is out."}, {"t": 10.958, "d": 4.395, "text": "The else branch adds the good amounts: 144.19."}, {"t": 16.103, "d": 4.306, "text": "For payments, he raises his own error, and it keeps the first one as its cause."}], "rule": ["next", "Rule", "Keep the try block small. Catch the narrowest error."]}, {"dur": 14.294, "beats": [{"t": 0.5, "d": 3.761, "text": "A block of code opens a connection, so it needs a clean-up."}, {"t": 5.011, "d": 4.443, "text": "An error in the block skips the clean-up, and the connection is never free again."}, {"t": 10.204, "d": 2.79, "text": "The with statement runs the clean-up each time."}], "rule": ["tip", "Kotlin twin", "with works like use { } in Kotlin."]}, {"dur": 15.167, "beats": [{"t": 0.5, "d": 3.171, "text": "Now the screen asks the partner for the status of a payment."}, {"t": 4.421, "d": 4.506, "text": "An unknown payment gives a 404, and a status check makes it an error."}, {"t": 9.677, "d": 4.19, "text": "A slow reply runs into the timeout, and the call ends at this limit."}], "rule": ["warn", "Rule", "Set the timeout yourself on every client."]}, {"dur": 15.451, "beats": [{"t": 0.5, "d": 3.441, "text": "On a busy day, the first two tries get a 503."}, {"t": 4.691, "d": 4.455, "text": "The retry loop waits longer after each try, and then a 200 comes."}, {"t": 9.896, "d": 4.254, "text": "A 422 means a bad request, so the loop ends at once."}], "rule": ["insight", "Key idea", "Retry only timeouts, connection errors, 429 and 5xx, with backoff and a limit."]}, {"dur": 14.298, "beats": [{"t": 0.5, "d": 4.723, "text": "One after another, three calls take three seconds, and most of it is a wait."}, {"t": 5.973, "d": 3.594, "text": "With gather, one thread waits for all three at the same time."}, {"t": 10.317, "d": 2.68, "text": "All replies are there after about one second."}], "rule": ["tip", "Kotlin twin", "async def is suspend fun, and gather is awaitAll."]}, {"dur": 14.189, "beats": [{"t": 0.5, "d": 4.437, "text": "Now one small function holds the limit, the retry and the 404."}, {"t": 5.687, "d": 1.851, "text": "gather runs it for each payment."}, {"t": 8.289, "d": 4.6, "text": "A busy partner costs half a second, and an unknown payment is only one row."}], "rule": ["insight", "Key idea", "Handle the error where it happens, in the function for one call."]}, {"dur": 10.534, "beats": [{"t": 0.5, "d": 2.279, "text": "One call needs no async code."}, {"t": 3.529, "d": 2.107, "text": "Many calls that wait need gather."}, {"t": 6.386, "d": 2.848, "text": "And each call needs a limit, sync or async."}], "rule": ["next", "Rule", "Async helps when code waits, and not when it calculates."]}]} };
  window.LESSON_STAGE = keep;
})();
