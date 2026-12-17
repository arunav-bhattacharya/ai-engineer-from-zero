/* w10d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d8 · A chat UI with sources and streaming: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Mia stands 10 cells along -V from the chat page (a laptop), and the page sits 10 cells along -U from the FastAPI app.
   From the app, the help docs sit 10 cells along V, the model 8 cells along U, and the log (traces, feedback and quiet
   signals, all keyed by the trace id) 8 cells along -V. The last step keeps the app and swaps the client.
   The story, in seven lines:
   1. The place: the Acme BillPay help chat, a Streamlit page in front of your FastAPI app.
   2. The people: Mia, a customer, and you, who read the logs.
   3. The stake: the page shows an answer to a question that Mia did not ask, with a source chip, so it looks sure.
   4. The search: one answer on the wire: start, status, sources, 30 tokens, done; a thread makes her follow-up work.
   5. The first fix: the follow-up rewrite; it fixes "and on weekends?", and it turns her football question into an
      AutoPay question, three times of three.
   6. The turn: keep the words of the user, show what the bot searched for, give each ending its look, key each vote
      to the trace id.
   7. The return: Mia's chat again, with a calm refusal and a vote that leads to a trace; in your code, find where the
      page shows what the bot searched for.
   Each step is a run of beats (content/w10d8.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the drawing, centred on the stage (x 29)
  var O = { user: G.person(-224, 56), page: G.device(-84, -14), app: G.app(56, 56), docs: G.shelf(196, -14), model: G.model(168, 112),
    log: G.ledger(-56, 112) };
  var SAY = { x: 94, y: -102 };   // the bubbles on the page: the question, then what the page shows (up and right of it, clear of the screen)
  // notes in two columns 290 px either side of the stage centre, from y -134: two left, two right
  var R = function (i) { return { x: i < 2 ? -261 : 319, y: -134 + 34 * (i % 2) }; };
  var STEPS = [
    { t: 'Mia gets 30 tokens and a done, and her follow-up finds the AutoPay doc', short: 'Stop', sec: 0 },
    { t: 'Mia presses stop, and the note comes on the next run', short: 'Honest page', sec: 1 },
    { t: 'A football question gets an AutoPay answer with a source chip', short: 'Feedback', sec: 2 },
    { t: 'Mia\'s thumbs down leads to the chunk and a new eval case', short: 'Other clients', sec: 3 },
    { t: 'The same events reach every client, and Mia\'s chat is honest', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ASK = 'When does AutoPay run?', FOLLOW = 'and on weekends?', BALL = 'Who won the 1998 football World Cup?';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, rows = 2;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    if (s === 0) [function () { on('user', 'page'); heat('up', 'pa'); }, function () { on('docs'); heat('pa', 'ad'); }, function () { on('model'); heat('am', 'pa'); },
      function () { on('app'); heat('up', 'pa', 'ad'); }][b]();
    if (s === 1) [function () { on('page'); heat('up'); }, function () { on('page'); heat('pa', 'am'); }, function () { on('log'); heat('al'); cut.pa = 1; cut.am = 1; rows = 3; },
      function () { on('page'); heat('up'); rows = 3; }][b]();
    if (s === 2) [function () { on('user'); heat('up', 'pa'); }, function () { on('app'); heat('pa', 'ad'); }, function () { on('app'); heat('ad'); },
      function () { on('page'); heat('pa', 'up'); }][b]();
    if (s === 3) [function () { on('user'); heat('up', 'pa'); }, function () { on('log'); heat('pa', 'al'); }, function () { on('docs'); heat('al'); },
      function () { on('log'); }][b]();
    if (s === 4) [function () { on('page'); heat('pa'); }, function () { on('page'); heat('pa'); }, function () { on('page'); heat('pa'); }, function () { on('user'); heat('up', 'pa'); }][b]();
    if (s >= 1) rows = 3;
    if (s >= 3) rows = 4;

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
    var client = s === 4 ? ['the old CLI client', 'plain HTML page', 'Gradio page', 'Streamlit page'][b] : 'Streamlit page';
    var over = name('user', 'Mia') + name('page', client) + name('app', 'FastAPI app') + name('docs', 'help docs') + name('log', 'logs, by trace id') +
      P({ x: O.model.x + 80, y: O.model.y, text: 'the model', tone: tone('model') });

    var pk = '', anims = [];
    var say = function (text, tn, k, w) { return S({ x: SAY.x, y: SAY.y, text: text, tone: tn, tail: 'bl', max: w || 150, enter: now(k) }); };
    var note = function (i, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(i).x, y: R(i).y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    var back = function (n, d0, kind) { for (var k = 0; k < n; k++) go('pa', 'b' + k, kind || 'back', { back: true, delay: d0 + k * 450, duration: 600 }); };
    var ask = function () { go('up', 'q', 'req'); go('pa', 'r', 'req', { delay: 900 }); };
    if (s === 0) {
      if (now(0)) over += say(ASK, 'ask', 0);
      if (now(3)) over += say(FOLLOW, 'ask', 3);
      over += note(0, 'POST /ask/stream, with a thread id', 'sand', 0);
      if (at(1)) over += note(1, 'start · status · sources: 4 chunks', 'mint', 1);
      if (at(2)) over += note(2, '30 tokens, done after 0.47 to 0.73 s', 'mint', 2);
      if (at(3)) over += note(3, 'the thread: an AutoPay question', 'violet', 3);
      if (now(0)) ask();
      if (now(1)) { go('ad', 'd', 'req'); go('ad', 'e', 'back', { back: true, delay: 900 }); back(2, 1800, 'msg'); }
      if (now(2)) { go('am', 'm', 'req'); back(4, 900); }
      if (now(3)) { ask(); go('ad', 'd', 'req', { delay: 1800 }); go('ad', 'e', 'back', { back: true, delay: 2700 }); }
    }
    if (s === 1) {
      if (now(1)) over += say('[stop]', 'ask', 1, 80);
      if (now(3)) over += say('Stopped. The answer above is incomplete.', 'bad', 3);
      over += note(0, 'each click runs the script again', 'sand', 0);
      if (at(1)) over += note(1, 'the turns live in st.session_state', 'mint', 1);
      if (at(2)) over += note(2, 'the trace: stopped after 1.2 s', 'violet', 2);
      if (at(3)) over += note(3, 'the note comes on the next run', 'mint', 3);
      if (now(0)) for (var c = 0; c < 3; c++) go('up', 'c' + c, 'req', { delay: c * 800, duration: 600 });
      if (now(1)) { back(3, 0); go('up', 's', 'poison', { delay: 1600 }); }
      if (now(2)) go('al', 'l', 'mine');
      if (now(3)) { go('up', 'q', 'req'); go('pa', 'x', 'mine', { delay: 900 }); }
    }
    if (s === 2) {
      if (now(0)) over += say(BALL, 'ask', 0);
      if (now(1)) over += say('AutoPay runs the business day before … [1]', 'bad', 1);
      if (now(3)) over += say('The help docs do not cover this.', 'bot', 3);
      over += note(0, 'the docs say nothing about football', 'sand', 0);
      if (at(1)) over += note(1, 'rewrite: an AutoPay question, 3 of 3', 'danger', 1);
      if (at(2)) over += note(2, 'keeps_words(): search her own words', 'mint', 2);
      if (at(3)) over += note(3, 'best 0.434, gate 0.5: a refusal', 'violet', 3);
      if (now(0)) ask();
      if (now(1)) { go('ad', 'd', 'req'); go('ad', 'e', 'back', { back: true, delay: 900 }); back(3, 1800, 'poison'); }
      if (now(2)) go('ad', 'd', 'req');
      if (now(3)) back(1, 0, 'msg');
    }
    if (s === 3) {
      if (now(0)) over += say('credit card or gift card … [4] · thumbs down', 'bad', 0);
      over += note(0, 'an answer that turns its chunk around', 'danger', 0);
      if (at(1)) over += note(1, 'feedback.jsonl: score 0, trace id', 'mint', 1);
      if (at(2)) over += note(2, 'the trace: the right chunk, 1 of 31', 'violet', 2);
      if (at(3)) over += note(3, 'a new eval case: type refuse', 'mint', 3);
      if (now(0)) { go('up', 'v', 'mine'); }
      if (now(1)) { go('pa', 'w', 'mine'); go('al', 'l', 'mine', { delay: 900 }); }
      if (now(2)) go('al', 'f', 'mine', { back: true });
    }
    if (s === 4) {
      if (now(3)) over += say('The help docs do not cover this.', 'bot', 3);
      over += note(0, 'client.py: the answer, exit 0', 'mint', 0);
      if (at(1)) over += note(1, 'HTML: fetch, not EventSource', 'sand', 1);
      if (at(2)) over += note(2, 'Gradio: a stop button by default', 'sand', 2);
      if (at(3)) over += note(3, 'show what the bot searched for', 'violet', 3);
      if (now(0) || now(1) || now(2)) back(3, 0);
      if (now(3)) back(1, 0, 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A chat page in front of the bill-pay bot on an isometric floor. Mia uses a Streamlit page on a laptop, which talks to the FastAPI app. The app searches the help docs, calls the model, and writes traces, feedback and quiet signals to a log keyed by the trace id.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[b < 2 ? 'Nothing yet' : b < 3 ? 'The answer, with [2]' : 'The weekend answer', b < 2 ? 'warn' : 'good'], [['none yet', 'start, status, sources', 'tokens, done', 'Searched for, tokens, done'][b], 'good'], ['Nowhere yet', 'warn']],
      [[b < 2 ? 'A long answer' : b < 3 ? 'The words so far' : 'The words, marked stopped', b < 3 ? 'warn' : 'good'], [b < 2 ? 'tokens' : 'no done event', b < 2 ? 'good' : 'warn'], [b < 3 ? 'Nowhere yet' : 'A stop signal, by trace id', b < 3 ? 'warn' : 'good']],
      [[b < 1 ? 'Nothing yet' : b < 3 ? 'An AutoPay answer, with a chip' : 'A calm refusal', b < 1 ? 'warn' : b < 3 ? 'warn' : 'good'], [b < 3 ? 'sources, tokens, done' : 'done: refused', 'good'], ['Nowhere yet', 'warn']],
      [['A wrong answer, with [4]', 'warn'], ['done', 'good'], [b < 1 ? 'POST /feedback' : 'feedback.jsonl, by trace id', 'good']],
      [[b < 3 ? 'The same answer' : 'A calm refusal', 'good'], ['The same events', 'good'], ['feedback.jsonl, by trace id', 'good']]
    ][s];
    return [['What does Mia see?', C[0][0], C[0][1]], ['Which events arrived?', C[1][0], C[1][1]], ['Where does a vote go?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d8', title: 'A chat UI with sources and streaming', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['token event', '#9fd28f'], ['stop, error or wrong answer', '#e5534b'], ['vote or record', '#b79ce6']],
    viewBox: [-411, -157, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.977, "beats": [{"t": 0.5, "d": 5.0, "text": "Mia opens the Acme BillPay help chat and asks: when does AutoPay run?"}, {"t": 5.75, "d": 5.769, "text": "A start event brings the trace id. A status event and four numbered sources follow."}, {"t": 11.769, "d": 7.692, "text": "On our test Mac, 30 token events follow, and a done event ends the stream after 0.47 to 0.73 s."}, {"t": 19.712, "d": 9.615, "text": "Mia asks: and on weekends? The thread holds her first turn, so the rewrite makes an AutoPay question. Then she asks for everything about AutoPay."}], "silent": true, "rule": ["insight", "Key idea", "The done event says how the answer ended."]}, {"dur": 34.977, "beats": [{"t": 0.5, "d": 8.846, "text": "The page is a Streamlit script. Each message or click runs it again from the top, so the turns live in session state."}, {"t": 9.596, "d": 5.385, "text": "A long answer streams in. Mia has what she needs, and she presses stop."}, {"t": 15.231, "d": 9.615, "text": "The stop ends the script run, and the words stay. The server sees the closed stream and writes the turn as stopped after 1.2 s."}, {"t": 25.096, "d": 9.231, "text": "On her next message, the page finds the turn still marked as running, and it shows the stopped note. Then Mia asks about football."}], "silent": true, "rule": ["tip", "Rule", "Save the turn before it streams."]}, {"dur": 36.9, "beats": [{"t": 0.5, "d": 7.308, "text": "In the same chat, Mia asks who won the 1998 football World Cup. The docs say nothing about football."}, {"t": 8.058, "d": 8.077, "text": "The rewrite reads her AutoPay turns and makes an AutoPay question. The page shows an AutoPay answer with a source chip."}, {"t": 16.385, "d": 8.846, "text": "Now a check reads the rewrite. The words football and World Cup are not in it, so the server searches her own words."}, {"t": 25.481, "d": 10.769, "text": "The best match scores 0.434, under the gate of 0.5. Mia gets a calm note: the help docs do not cover this. But another answer still goes wrong."}], "silent": true, "rule": ["warn", "Trap", "Show what the bot searched for."]}, {"dur": 34.592, "beats": [{"t": 0.5, "d": 8.077, "text": "Mia asks how to add a crypto wallet. The answer says that a credit card is fine. She clicks thumbs down."}, {"t": 8.827, "d": 5.0, "text": "The vote goes to feedback.jsonl, with the trace id from the start event."}, {"t": 14.077, "d": 9.615, "text": "The trace shows the right chunk: no other credit card, no gift card, no cash. The model turned it around, in 1 run of 31."}, {"t": 23.942, "d": 10.0, "text": "The question becomes an eval case that expects a refusal. It passed 5 of 5 at temperature 0. Then the team asks for a second page."}], "silent": true, "rule": ["tip", "Rule", "A vote with no trace id teaches you nothing."]}, {"dur": 33.054, "beats": [{"t": 0.5, "d": 6.538, "text": "Other clients read the same events. The old command-line client prints the answer and exits with 0."}, {"t": 7.288, "d": 6.154, "text": "A plain HTML page reads the stream with fetch, because EventSource cannot send a POST body."}, {"t": 13.692, "d": 6.923, "text": "Gradio shows a stop button by default. That comes from its docs, and we did not run it."}, {"t": 20.865, "d": 11.538, "text": "Back to Mia: her football question gets a calm refusal, and each vote carries a trace id. In your code, find where the page shows what the bot searched for."}], "silent": true, "rule": ["next", "Rule", "The page is a client of the event contract."]}]} };
  window.LESSON_STAGE = keep;
})();
