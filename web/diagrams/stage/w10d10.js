/* w10d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d10 · User feedback: signals, design and traps: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer stands 10 cells along -V from the chat page (a laptop), and the FastAPI app 10 cells along U from it.
   The trace log sits 8 cells along V from the app. From the log, the dashboard (a gauge) sits 8 cells along -U and the
   review (a lens) 8 cells along U. From the lens, the test set sits 8 cells along U and the preference pairs (scales)
   8 cells along -V, under the log (its name sits to its right, inside the frame).
   Each step is a run of beats (content/w10d10.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-392, 28), page: G.device(-252, -42), app: G.app(-112, 28), log: G.ledger(0, -28), dash: G.gauge(-112, -84),
    lens: G.lens(112, 28), tests: G.table(224, 84, 4, 3), pairs: G.scales(0, 84) };
  var SAY = { x: -320, y: 128 };   // the customer's bubble, under the customer
  var R = function (i) { return { x: 322, y: -74 + i * 34 }; };   // the right column of notes
  var STEPS = [
    { t: 'Ask once, after the answer ends', short: 'Coverage', sec: 0 },
    { t: 'Few people rate', short: 'Actions', sec: 0 },
    { t: 'What users do says more', short: 'The next message', sec: 1 },
    { t: 'The next message judges the last answer', short: 'Raters', sec: 2 },
    { t: 'Raters are not typical', short: 'A UI default', sec: 3 },
    { t: 'A UI change moved the rate', short: 'Signal to test', sec: 3 },
    { t: 'From a signal to a test case', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], rows = 5, gauge = .6, pn = {};
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    if (s === 0) [function () { on('user', 'page'); heat('up', 'pa'); }, function () { on('page'); heat('up', 'pa'); }, function () { on('page', 'log'); heat('up', 'pa', 'al'); },
      function () { on('user'); heat('up'); }][b]();
    if (s === 1) { rows = 9; [function () { on('log'); }, function () { on('log'); }, function () { on('log', 'dash'); heat('ld'); gauge = .62; }, function () { on('dash'); heat('ld'); gauge = .62; }][b](); }
    if (s === 2) [function () { on('user', 'page'); heat('up'); }, function () { on('page'); heat('up', 'pa'); }, function () { on('page'); heat('up', 'pa'); },
      function () { on('app', 'log'); heat('pa', 'al'); }][b]();
    if (s === 3) [function () { on('page'); heat('up', 'pa'); }, function () { on('user'); heat('up', 'pa'); }, function () { on('app', 'log'); heat('al'); }, function () { on('log'); heat('al'); }][b]();
    if (s === 4) { rows = 9; [function () { on('log'); }, function () { on('log'); }, function () { on('user'); heat('up'); }, function () { on('page'); }][b](); }
    if (s === 5) { gauge = .95; heat('ld'); [function () { on('dash'); }, function () { on('log'); }, function () { on('page'); heat('up'); }, function () { on('dash'); }][b](); }
    if (s === 6) { rows = 9; [function () { on('lens'); heat('ll'); }, function () { on('tests'); heat('ll', 'lt'); }, function () { on('pairs'); heat('ll', 'lp'); },
      function () { on('lens', 'tests'); heat('ll', 'lt'); }][b](); }

    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var C = function (a, z, id, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: v(id) }); };
    var L = { up: C('user', 'page', 'up', 'both'), pa: C('page', 'app', 'pa', 'both'), al: C('app', 'log', 'al'), ld: C('log', 'dash', 'ld'),
      ll: C('log', 'lens', 'll'), lt: C('lens', 'tests', 'lt'), lp: C('lens', 'pairs', 'lp') };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ents = D.Gauge({ x: O.dash.x, y: O.dash.y, value: gauge, highlight: hi.dash }) + D.Device({ x: O.page.x, y: O.page.y, highlight: hi.page }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: rows, highlight: hi.log }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens }) + D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user }) +
      D.Table({ x: O.tests.x, y: O.tests.y, rows: 4, cols: 3, hl: s === 6 && b >= 1 ? 3 : null, status: s === 6 && b >= 1 ? ['ok', 'ok', 'ok', 'bad'] : null, highlight: hi.tests }) +
      D.Scales({ x: O.pairs.x, y: O.pairs.y, tilt: s === 6 && b >= 2 ? 1 : 0, left: 'orange', right: 'green', highlight: hi.pairs });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx, dy) { var p = pn[k] || [text, tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]) + (dy || 0), text: p[0], tone: p[1] }); };
    var over = name('user', 'Customer') + name('page', 'chat page') + name('app', 'FastAPI app') + name('log', 'trace log', 0, -4) +
      name('lens', 'review queue') + name('tests', 'test set') + name('pairs', 'pairs (optional)', 78, -30) +
      P({ x: O.dash.x + 70, y: O.dash.y - 4, text: 'dashboard', tone: tone('dash') });

    var pk = '', anims = [];
    var say = function (text, tn, k, w) { return S({ x: SAY.x, y: SAY.y, text: text, tone: tn, tail: 'tl', max: w || 150, enter: now(k) }); };
    var note = function (i, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(i).x, y: R(i).y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    if (s === 0) {
      over += note(0, 'thumbs: only after the stream ends', 'sand', 0);
      if (at(1)) over += note(1, 'mid-stream, nobody read it yet', 'danger', 1);
      if (at(2)) over += note(2, 'one tap; reason chips optional', 'mint', 2);
      if (at(3)) over += note(3, 'after a task: one question', 'violet', 3);
      if (now(0)) { over += say('When does AutoPay run?', 'ask', 0); go('up', 'q', 'req'); go('pa', 'r', 'req', { delay: 900 }); }
      if (now(1)) { go('pa', 'a', 'back', { back: true }); go('up', 'b', 'back', { back: true, delay: 900 }); }
      if (now(2)) { over += say('thumbs up', 'ask', 2); go('up', 'q', 'mine'); go('pa', 'r', 'mine', { delay: 900 }); go('al', 'l', 'mine', { delay: 1800 }); }
      if (now(3)) over += say('Did this get it done?', 'bot', 3);
    }
    if (s === 1) {
      over += note(0, 'the fake week: 1783 answers', 'sand', 0);
      if (at(1)) over += note(1, '138 of them got a rating', 'mint', 1);
      if (at(2)) over += note(2, 'coverage: about 8%', 'violet', 2);
      if (at(3)) over += note(3, 'nine in ten: no rating at all', 'danger', 3);
      if (now(2)) go('ld', 'd', 'mine');
    }
    if (s === 2) {
      over += note(0, 'copy: worth keeping', 'mint', 0);
      if (at(1)) over += note(1, 'regenerate: the first one missed', 'sand', 1);
      if (at(2)) over += note(2, 'stop: wrong way, or too long', 'sand', 2);
      if (at(3)) over += note(3, 'each click: events.jsonl', 'violet', 3);
      if (now(0)) { over += say('copy', 'ask', 0); go('up', 'c', 'back'); }
      if (now(1)) { over += say('regenerate', 'ask', 1); go('up', 'q', 'req'); go('pa', 'r', 'req', { delay: 900 }); }
      if (now(2)) { over += say('stop', 'bad', 2); go('up', 'q', 'poison'); go('pa', 'r', 'poison', { delay: 900 }); }
      if (now(3)) { go('pa', 'r', 'mine'); go('al', 'l', 'mine', { delay: 900 }); }
    }
    if (s === 3) {
      over += note(0, 'turn 2: the answer', 'sand', 0);
      if (at(1)) over += note(1, 'turn 3: the same question again', 'danger', 1);
      if (at(2)) over += note(2, 'charge it to the trace of turn 2', 'mint', 2);
      if (at(3)) over += note(3, 'word overlap 0.56: a rephrase', 'violet', 3);
      if (now(0)) { over += say('when does autopay take the money', 'ask', 0); go('pa', 'a', 'back', { back: true }); go('up', 'b', 'back', { back: true, delay: 900 }); }
      if (now(1)) { over += say('when exactly does autopay take money from my account', 'ask', 1, 170); go('up', 'q', 'poison'); go('pa', 'r', 'poison', { delay: 900 }); }
      if (now(2)) go('al', 'l', 'mine');
    }
    if (s === 4) {
      over += note(0, 'all turns: 20% bad answers', 'sand', 0);
      if (at(1)) over += note(1, 'rated turns: 45% bad answers', 'danger', 1);
      if (at(2)) over += note(2, 'upset users click more', 'sand', 2);
      if (at(3)) over += note(3, 'votes reward long, sure answers', 'violet', 3);
      if (now(2)) { over += say('thumbs down', 'bad', 2); go('up', 'q', 'poison'); }
      if (now(3)) over += say('no, there is no late fee', 'bot', 3);
    }
    if (s === 5) {
      over += note(0, 'day 6: 100% thumbs up', 'mint', 0);
      if (at(1)) over += note(1, 'copies and rephrases: flat', 'sand', 1);
      if (at(2)) over += note(2, 'new UI: thumbs only after a copy', 'danger', 2);
      if (at(3)) over += note(3, 'compare within one UI version', 'mint', 3);
      if (now(0)) go('ld', 'd', 'mine');
      if (now(2)) { over += say('copy, then thumbs up', 'ask', 2); go('up', 'q', 'back'); }
    }
    if (s === 6) {
      over += note(0, 'the worst traces, plus a random few', 'sand', 0);
      if (at(1)) over += note(1, 'a confirmed failure: a test case', 'mint', 1);
      if (at(2)) over += note(2, 'a rejected and a better answer', 'violet', 2);
      if (at(3)) over += note(3, 'feedback picks; the eval set judges', 'mint', 3);
      if (now(0)) go('ll', 'r', 'mine');
      if (now(1)) go('lt', 't', 'mine');
      if (now(2)) go('lp', 'p', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'User feedback on an isometric floor. A customer uses a chat page that calls the FastAPI app. The app writes every turn, rating and click to a trace log. The log feeds a dashboard gauge and a review queue, shown as a magnifying glass. The review leads to a test set and, optionally, to preference pairs on a balance under the log.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['The user, on purpose', 'good'], [b < 2 ? 'Nothing yet' : 'Clear, but rare', 'warn'], [b < 2 ? 'Nowhere yet' : 'feedback.jsonl', b < 2 ? 'warn' : 'good']],
      [['A few users', 'warn'], [b < 2 ? 'Clear, but rare' : '8% coverage', 'warn'], [b < 2 ? 'feedback.jsonl' : 'The dashboard', 'good']],
      [['Every user', 'good'], ['Vague alone', 'warn'], [b < 3 ? 'The page sees it' : 'events.jsonl', 'good']],
      [['The next message', 'good'], [b < 3 ? 'Strong' : 'Word overlap: crude', b < 3 ? 'good' : 'warn'], [b < 2 ? 'Not yet charged' : 'The trace of turn 2', b < 2 ? 'warn' : 'good']],
      [[b < 2 ? 'Who chose to rate' : 'Upset users, mostly', 'warn'], ['Biased', 'warn'], ['The dashboard', 'good']],
      [['Only pleased users', 'warn'], ['Misleading', 'warn'], [b < 3 ? 'The dashboard' : 'Split by UI version', 'good']],
      [['Every signal, joined', 'good'], ['Read each trace', 'good'], [['Error analysis', 'The test set', 'Fine-tune pairs', 'The eval set'][b], 'good']]
    ][s];
    return [['Who gives it?', C[0][0], C[0][1]], ['Can you trust it?', C[1][0], C[1][1]], ['Where does it go?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d10', title: 'User feedback: signals, design and traps', level: 'Intermediate',
    legend: [['question or click', '#f3b47f'], ['answer', '#9fd28f'], ['bad sign', '#e5534b'], ['to review', '#b79ce6']],
    viewBox: [-432, -163, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.084, "beats": [{"t": 0.5, "d": 6.628, "text": "A customer asks when AutoPay runs. The page sends the question to the app, and the answer streams back."}, {"t": 7.878, "d": 5.782, "text": "While words still arrive, the page shows no thumbs. A half-read answer gets no fair vote."}, {"t": 14.41, "d": 7.461, "text": "When the stream ends, the thumbs appear. One tap saves the vote with the trace id of the answer, and reason chips stay optional."}, {"t": 22.62, "d": 5.164, "text": "After a task, such as a scheduled payment, the bot asks one question: did this get it done?"}], "rule": ["tip", "Rule", "Ask after the answer, with one tap."]}, {"dur": 23.144, "beats": [{"t": 0.5, "d": 4.234, "text": "The fake week holds 1783 answers in the trace log."}, {"t": 5.484, "d": 2.762, "text": "Only 138 of them got a thumb."}, {"t": 8.996, "d": 6.216, "text": "That share is the coverage: about 8%. The dashboard shows it next to the thumbs-up rate."}, {"t": 15.962, "d": 5.882, "text": "So more than nine answers in ten carry no rating at all. The rate speaks for a small group."}], "rule": ["insight", "Key idea", "Show coverage next to every rate."]}, {"dur": 25.723, "beats": [{"t": 0.5, "d": 5.433, "text": "A copy says that the answer was worth keeping. Usually, a copy is a good sign."}, {"t": 6.683, "d": 5.721, "text": "A regenerate says that the first answer missed. Or the user just wanted another version."}, {"t": 13.153, "d": 4.233, "text": "A stop says that the answer went the wrong way, or ran too long."}, {"t": 18.137, "d": 6.286, "text": "Each click goes to events.jsonl with the trace id of its answer. Never trust one click alone."}], "rule": ["warn", "Trap", "Never trust one signal alone."]}, {"dur": 27.981, "beats": [{"t": 0.5, "d": 3.674, "text": "In turn 2, the bot answers a question about AutoPay."}, {"t": 4.924, "d": 6.44, "text": "In turn 3, the customer asks the same thing in new words. That rephrase is a bad sign."}, {"t": 12.113, "d": 4.595, "text": "The rephrase judges the answer in turn 2, so the signal goes to the trace of turn 2."}, {"t": 17.458, "d": 9.223, "text": "The two questions share many words. Their overlap score is 0.56, over the 0.4 line, so the check counts a rephrase."}], "rule": ["tip", "Rule", "Charge the next message to the turn before."]}, {"dur": 22.602, "beats": [{"t": 0.5, "d": 3.933, "text": "Across all turns in the fake week, 20% of the answers were bad."}, {"t": 5.183, "d": 3.962, "text": "Across rated turns, 45% were bad, more than twice as many."}, {"t": 9.895, "d": 7.196, "text": "Upset users click more, so the people who rate differ from the people who do not. That difference is selection bias."}, {"t": 17.841, "d": 3.461, "text": "People also vote for a long, confident answer, even a wrong one."}], "rule": ["warn", "Trap", "The rate describes the raters, not the bot."]}, {"dur": 27.012, "beats": [{"t": 0.5, "d": 3.57, "text": "On the sixth day, the thumbs-up rate jumps to 100%."}, {"t": 4.82, "d": 6.459, "text": "But copies and rephrases stay flat. Better answers bring more copies and fewer rephrases."}, {"t": 12.029, "d": 6.959, "text": "A new UI went out that morning. It shows the thumbs only after a copy, so only pleased users can rate."}, {"t": 19.738, "d": 5.974, "text": "So compare rates within one UI version, and tag every span with the app version."}], "rule": ["warn", "Trap", "Compare rates within one UI version."]}, {"dur": 30.769, "beats": [{"t": 0.5, "d": 6.12, "text": "The worst traces go to a review queue, plus a few random unrated ones, because raters are not typical."}, {"t": 7.37, "d": 6.804, "text": "Error analysis names what went wrong. Each confirmed failure becomes a test case with the expected fact."}, {"t": 14.925, "d": 8.756, "text": "Optionally, a rejected answer and a better one form a pair for fine-tuning. Keep a pair only when the better answer is also correct."}, {"t": 24.431, "d": 5.038, "text": "Feedback chooses which traces to read. The eval set decides whether a change helped."}], "rule": ["next", "Rule", "Feedback picks the traces. The eval set judges."]}]} };
  window.LESSON_STAGE = keep;
})();
