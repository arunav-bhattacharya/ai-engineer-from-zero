/* w10d8 · A chat UI with sources and streaming: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer stands 10 cells along -V from the chat page (a laptop), and the page sits 10 cells along -U from the
   FastAPI app. From the app, the help docs sit 10 cells along V, the model 8 cells along U, and the log (traces,
   feedback and quiet signals, all keyed by the trace id) 8 cells along -V. Step 7 keeps the app and swaps the
   client. Each step is a run of beats (content/w10d8.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the drawing, centred on the stage (x 29)
  var O = { user: G.person(-224, 56), page: G.device(-84, -14), app: G.app(56, 56), docs: G.shelf(196, -14), model: G.model(168, 112),
    log: G.ledger(-56, 112) };
  var SAY = { x: 94, y: -102 };   // the bubbles on the page: the question, then what the page shows (up and right of it, clear of the screen)
  // notes in two columns 290 px either side of the stage centre, from y -134: two left, two right
  var R = function (i) { return { x: i < 2 ? -261 : 319, y: -134 + 34 * (i % 2) }; };
  var STEPS = [
    { t: 'Named events, in order', short: 'One thread', sec: 0 },
    { t: 'One thread, six messages', short: 'Reruns', sec: 0 },
    { t: 'Streamlit reruns the whole script', short: 'Stop', sec: 1 },
    { t: 'Stop ends the run, and the model', short: 'Four endings', sec: 1 },
    { t: 'Four honest endings', short: 'Feedback', sec: 2 },
    { t: 'Feedback keyed to the trace id', short: 'Other clients', sec: 3 },
    { t: 'The event contract is the interface', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ASK = 'When does AutoPay run?', FOLLOW = 'and on weekends?';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, rows = 2;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    if (s === 0) [function () { on('user', 'page'); heat('up', 'pa'); }, function () { on('app'); heat('pa'); }, function () { on('docs'); heat('ad', 'pa', 'am'); },
      function () { on('page'); heat('pa'); }][b]();
    if (s === 1) [function () { on('user', 'page'); heat('up', 'pa'); }, function () { on('app'); }, function () { on('model'); heat('am'); },
      function () { on('docs'); heat('ad', 'pa'); }][b]();
    if (s === 2) [function () { on('page'); heat('up'); }, function () { on('page'); }, function () { on('page'); heat('pa'); }, function () { on('page'); }][b]();
    if (s === 3) [function () { on('user'); heat('up'); }, function () { on('app', 'model'); cut.pa = 1; cut.am = 1; }, function () { on('log'); heat('al'); cut.pa = 1; rows = 3; },
      function () { on('page'); }][b]();
    if (s === 4) [function () { on('page'); }, function () { on('page'); cut.pa = 1; }, function () { on('page'); }, function () { on('page', 'docs'); }][b]();
    if (s === 5) [function () { on('user'); heat('up', 'pa'); }, function () { on('log'); heat('al'); rows = 3; }, function () { on('log'); rows = 3; },
      function () { on('log'); rows = 3; }][b]();
    if (s === 6) [function () { on('page'); heat('pa'); }, function () { on('page'); heat('pa'); }, function () { on('page'); heat('pa'); }, function () { on('app'); heat('pa'); }][b]();
    if (s >= 3) rows = Math.max(rows, 3);

    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var C = function (a, z, id, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }); };
    var L = { up: C('user', 'page', 'up'), pa: C('page', 'app', 'pa'), ad: C('app', 'docs', 'ad'), am: C('app', 'model', 'am'), al: C('app', 'log', 'al', 'end') };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: rows, highlight: hi.log }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Device({ x: O.page.x, y: O.page.y, highlight: hi.page }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx, dy) { return P({ x: O[k].x + (dx || 0), y: G.under(O[k]) + (dy || 0), text: text, tone: tone(k) }); };
    var client = s === 6 ? ['Streamlit page', 'plain HTML page', 'Gradio page', 'the old CLI client'][b] : 'Streamlit page';
    var over = name('user', 'Customer') + name('page', client) + name('app', 'FastAPI app') + name('docs', 'help docs') + name('log', 'logs, by trace id') +
      P({ x: O.model.x + 80, y: O.model.y, text: 'the model', tone: tone('model') });

    var pk = '', anims = [];
    var say = function (text, tn, k, w) { return S({ x: SAY.x, y: SAY.y, text: text, tone: tn, tail: 'bl', max: w || 150, enter: now(k) }); };
    var note = function (i, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(i).x, y: R(i).y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    var back = function (n, d0, kind) { for (var k = 0; k < n; k++) go('pa', 'b' + k, kind || 'back', { back: true, delay: d0 + k * 450, duration: 600 }); };
    if (s === 0) {
      if (now(0)) over += say(ASK, 'ask', 0);
      if (now(3)) over += say('AutoPay runs 2 days before the due date. [1]', 'bot', 3);
      over += note(0, 'POST /ask/stream, with a thread id', 'sand', 0);
      if (at(1)) over += note(1, 'start: the trace id · status: a step', 'mint', 1);
      if (at(2)) over += note(2, 'sources: numbered chunks · token × many', 'mint', 2);
      if (at(3)) over += note(3, 'done: refused, cited, weak', 'violet', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'r', 'req', { delay: 900 }); }
      if (now(1)) back(2, 0, 'msg');
      if (now(2)) { go('ad', 'd', 'req'); go('ad', 'e', 'back', { back: true, delay: 900 }); back(1, 1800, 'msg'); go('am', 'm', 'req', { delay: 2300 }); back(3, 3200); }
      if (now(3)) back(1, 0, 'mine');
    }
    if (s === 1) {
      if (now(0)) over += say(FOLLOW, 'ask', 0);
      over += note(0, 'the same thread id: t-demo-1', 'sand', 0);
      if (at(1)) over += note(1, 'the last six messages of each thread', 'mint', 1);
      if (at(2)) over += note(2, '"and on weekends?" → a full question', 'violet', 2);
      if (at(3)) over += note(3, 'then search, and the answer streams', 'mint', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'r', 'req', { delay: 900 }); }
      if (now(2)) { go('am', 'm', 'req'); go('am', 'n', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('ad', 'd', 'req'); go('ad', 'e', 'back', { back: true, delay: 900 }); back(3, 1800); }
    }
    if (s === 2) {
      over += note(0, 'each click reruns the script from the top', 'sand', 0);
      if (at(1)) over += note(1, 'st.session_state: lives with the tab', 'mint', 1);
      if (at(2)) over += note(2, 'text_only(): tokens out, events aside', 'violet', 2);
      if (at(3)) over += note(3, 'save the turn before it streams', 'mint', 3);
      if (now(0)) for (var k = 0; k < 3; k++) go('up', 'c' + k, 'req', { delay: k * 800, duration: 600 });
      if (now(2)) { back(1, 0, 'msg'); back(3, 600); }
    }
    if (s === 3) {
      if (now(0)) over += say('[stop]', 'ask', 0, 80);
      if (now(3)) over += say('AutoPay runs 2 days … Stopped. The answer above is incomplete.', 'bad', 3);
      over += note(0, 'stop ends the script run', 'danger', 0);
      if (at(1)) over += note(1, 'the stream closes: the model stops', 'mint', 1);
      if (at(2)) over += note(2, 'the trace: status "stopped"', 'violet', 2);
      if (at(3)) over += note(3, 'next rerun: still "running" → stopped', 'sand', 3);
      if (now(0)) go('up', 's', 'poison');
      if (now(2)) go('al', 'l', 'mine');
    }
    if (s === 4) {
      over += say(['The help docs do not cover this, so the bot did not guess.', 'AutoPay runs 2 days … The answer stopped early. (request 7e4a…)', 'Low confidence: no source supports this well.', 'AutoPay runs 2 days before the due date. [1]'][b], ['bot', 'bad', 'bad', 'bot'][b], b);
      over += note(0, 'refused: a calm note, never an error', 'mint', 0);
      if (at(1)) over += note(1, 'error: keep the text, show the id', 'sand', 1);
      if (at(2)) over += note(2, 'weak: a warning in words, no score', 'sand', 2);
      if (at(3)) over += note(3, 'chips: only the cited chunks', 'violet', 3);
    }
    if (s === 5) {
      if (now(0)) over += say('thumbs down', 'ask', 0, 110);
      over += note(0, 'st.feedback: thumbs, 0 or 1', 'sand', 0);
      if (at(1)) over += note(1, 'feedback.jsonl: score + trace id', 'mint', 1);
      if (at(2)) over += note(2, 'the trace: question, chunks, answer', 'violet', 2);
      if (at(3)) over += note(3, 'a bad answer → a new test case', 'mint', 3);
      if (now(0)) { go('up', 'v', 'mine'); go('pa', 'w', 'mine', { delay: 900 }); }
      if (now(1)) go('al', 'l', 'mine');
    }
    if (s === 6) {
      over += note(0, 'Streamlit: one Python file, AppTest', 'mint', 0);
      if (at(1)) over += note(1, 'plain HTML: fetch + AbortController', 'sand', 1);
      if (at(2)) over += note(2, 'Gradio: a stop button, flagging', 'sand', 2);
      if (at(3)) over += note(3, 'the old client still works', 'violet', 3);
      if (now(0) || now(1) || now(2)) back(3, 0);
      if (now(3)) back(2, 0);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A chat page in front of the bill-pay bot on an isometric floor. The customer uses a Streamlit page on a laptop, which talks to the FastAPI app. The app searches the help docs, calls the model, and writes traces, feedback and quiet signals to a log keyed by the trace id.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[b < 2 ? 'Nothing yet' : b < 3 ? 'Words, streaming' : 'The answer, with [1]', b < 2 ? 'warn' : 'good'], [['none yet', 'start, status', 'sources, tokens', 'done'][b], 'good'], ['Nowhere yet', 'warn']],
      [[b < 3 ? 'The thread so far' : 'The weekend answer', 'good'], [b < 3 ? 'start, status' : 'sources, tokens, done', 'good'], ['Nowhere yet', 'warn']],
      [['The turns in session state', 'good'], ['Tokens, to write_stream', 'good'], ['Nowhere yet', 'warn']],
      [[b < 3 ? 'Partial text' : 'Partial text, marked stopped', b < 3 ? 'warn' : 'good'], ['No done event', 'warn'], ['A stop signal, by trace id', 'good']],
      [[['A calm refusal', 'Text, plus the request id', 'The text, plus a warning', 'The text, plus chips'][b], 'good'], [['done: refused', 'error', 'done: weak', 'done: cited 1'][b], 'good'], ['Nowhere yet', 'warn']],
      [['The answer, with thumbs', 'good'], ['done', 'good'], [b < 1 ? 'POST /feedback' : 'feedback.jsonl, by trace id', 'good']],
      [['The same answer', 'good'], ['The same events', 'good'], ['feedback.jsonl, by trace id', 'good']]
    ][s];
    return [['What does the page show?', C[0][0], C[0][1]], ['Which events arrived?', C[1][0], C[1][1]], ['Where does a vote go?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d8', title: 'A chat UI with sources and streaming', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['token event', '#9fd28f'], ['stop or error', '#e5534b'], ['vote or record', '#b79ce6']],
    viewBox: [-411, -157, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
