/* w10d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d5 · Cost control and model routing: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer, 6 cells along U the bill-pay bot (an app), 6 along V the router post, then the cheap model 6 more along V
   and the strong model 6 along U from the post. The eval table (or the price coins, or the budget gauge) closes the
   diamond. The trace log is 8 cells along U from the bot, the prompt cache 8 along -V. Each step is a run of beats
   (content/w10d5.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the drawing, centred on the stage (rule 4: a chain into the routing diamond)
  var O = { user: G.person(-196, 0), app: G.app(-112, 42), post: G.signpost(-28, 0), small: G.model(56, -42), large: G.model(56, 42),
    side: G.table(140, 0, 4, 3), coins: G.coins(140, 0, [1, 5, 10]), gauge: G.gauge(140, 0), log: G.ledger(0, 98), cache: { x: -224, y: 98, a: 34, t: 30 } };
  var USER_SAY = { x: -160, y: -84 }, MODEL_SAY = { x: 120, y: -118 };
  // notes in two columns 290 px either side of the stage centre, from y -142: the first NL[s] on the left. An odd note goes
  // to the side with fewer objects (the right in steps 2 and 6; with equal sides, the left). Step 4 alternates sides, so
  // its second note sits right while the customer's second question shows on the left.
  var NL = [3, 2, 3, 2, 3, 2, 3];
  var R = function (s, i) {
    var left = s === 3 ? i % 2 === 0 : i < NL[s], row = s === 3 ? i >> 1 : left ? i : i - NL[s];
    return { x: left ? -290 : 290, y: -142 + 34 * row };
  };
  var STEPS = [
    { t: 'Price every call', short: 'The whole trace', sec: 0 },
    { t: 'Price the whole trace', short: 'Pick the model', sec: 0 },
    { t: 'The model choice outweighs every trim', short: 'Routing', sec: 1 },
    { t: 'Route easy questions to the cheap model', short: 'Quality per tier', sec: 2 },
    { t: 'Check quality per tier', short: 'Cache and batch', sec: 2 },
    { t: 'Cache the stable start, batch what can wait', short: 'Caps', sec: 3 },
    { t: 'Cap every level, and know how each cap fails', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var EASY = 'When does AutoPay run?', HARD = 'Why did my payment fail twice this month?';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], pn = {};
    var routed = s >= 3, evals = s === 4, cache = s === 5, gauge = s === 6, coins = s === 0 && at(3) || s === 2;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) [function () { on('user'); heat('ua'); }, function () { on('small'); heat('am'); }, function () { on('log'); heat('al'); }, function () { on('coins'); }][b]();
    if (s === 1) [function () { on('small', 'app'); heat('am'); }, function () { on('log'); heat('al'); }, function () { on('log'); }, function () { on('app'); }][b]();
    if (s === 2) [function () { on('small', 'coins'); }, function () { on('coins'); }, function () { on('coins'); }, function () { on('small'); heat('am'); }][b]();
    if (s === 3) [function () { on('post', 'small'); heat('ap', 'ps'); }, function () { on('post', 'large'); heat('ap', 'pl'); }, function () { on('small', 'large'); heat('ps', 'pl'); }, function () { on('large'); }][b]();
    if (s === 4) [function () { on('small'); heat('ps'); }, function () { on('side'); heat('se', 'le'); }, function () { on('side'); }, function () { on('side'); }][b]();
    if (s === 5) [function () { on('cache'); heat('ac'); }, function () { on('cache'); }, function () { on('cache'); heat('ac'); }, function () { on('app'); }][b]();
    if (s === 6) [function () { on('small', 'large'); }, function () { on('app'); }, function () { on('gauge'); }, function () { on('app'); }][b]();

    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }), al: D.Connect(O.app, O.log, { id: 'al', heads: 'end', variant: v('al') }) };
    if (!routed) L.am = D.Connect(O.app, O.small, { id: 'am', heads: 'both', variant: v('am') });
    else {
      L.ap = D.Connect(O.app, O.post, { id: 'ap', heads: 'end', variant: v('ap') });
      L.ps = D.Connect(O.post, O.small, { id: 'ps', heads: 'both', variant: v('ps') });
      L.pl = D.Connect(O.post, O.large, { id: 'pl', heads: 'both', variant: v('pl') });
    }
    if (evals) { L.se = D.Connect(O.small, O.side, { id: 'se', heads: 'end', variant: v('se') }); L.le = D.Connect(O.large, O.side, { id: 'le', heads: 'end', variant: v('le') }); }
    if (cache) L.ac = D.Connect(O.app, O.cache, { id: 'ac', heads: 'both', variant: v('ac') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var arm = function (dir, label, lit) { return { dir: dir, label: label, on: lit }; };
    var big = s === 2 ? ['Haiku 5.5', 'Sonnet 5.5', 'Opus 5.5', 'Haiku 5.5'][b] : 'Sonnet 5.5';
    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 1 && at(1) ? 5 : 3, highlight: hi.log }) +
      (cache ? D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', highlight: hi.cache }) : '') +
      (routed ? D.Model({ x: O.large.x, y: O.large.y, highlight: hi.large, glow: hi.large }) : '') +
      (evals ? D.Table({ x: O.side.x, y: O.side.y, rows: 4, cols: 3, status: at(2) ? ['ok', 'bad', 'ok', 'ok'] : ['', '', '', ''], highlight: hi.side }) : '') +
      (coins ? D.Coins({ x: O.coins.x, y: O.coins.y, stacks: s === 2 ? [1, 5, 10] : [1, 1, 1], highlight: hi.coins }) : '') +
      (gauge ? D.Gauge({ x: O.gauge.x, y: O.gauge.y, value: at(2) ? .84 : .5, highlight: hi.gauge }) : '') +
      D.Model({ x: O.small.x, y: O.small.y, highlight: hi.small, glow: hi.small }) +
      (routed ? D.Signpost({ x: O.post.x, y: O.post.y, highlight: hi.post, arms: [arm('V', 'small', s === 3 && (now(0) || now(2))), arm('U', 'large', s === 3 && (now(1) || now(2)))] }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]), text: p[0], tone: p[1] }); };
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) + name('app', 'Bill-pay bot') +
      P({ x: O.log.x + 30, y: O.log.y + 46, text: s === 1 && at(1) ? 'trace: 5 calls' : s === 0 && at(2) ? 'trace: 1,500 in, 200 out' : 'trace', tone: tone('log') }) +
      P({ x: O.small.x + (routed ? 96 : 80), y: O.small.y - 4, text: routed ? 'small: Haiku 5.5' : big, tone: tone('small') });
    if (routed) over += P({ x: O.large.x + 44, y: O.large.y + 56, text: 'large: Sonnet 5.5', tone: tone('large') });
    if (cache) over += P({ x: O.cache.x, y: O.cache.y + 52, text: 'prompt cache', tone: tone('cache') });
    if (evals) over += P({ x: O.side.x + 84, y: O.side.y + 54, text: 'eval suite, per tier', tone: tone('side') });
    if (gauge) over += P({ x: O.gauge.x + 86, y: O.gauge.y + 46, text: at(2) ? 'daily budget: 84%' : 'daily budget', tone: at(2) ? 'sand' : tone('gauge') });
    if (coins) over += P({ x: O.coins.x + 24, y: O.coins.y + 68, text: s === 2 ? 'price per question' : 'half a cent', tone: tone('coins') });

    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 170, enter: now(k) }); };
    var note = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, EASY, 'ask', 0);
      over += note(0, 'cost = tokens × price, in and out', 'violet', 0);
      if (at(1)) over += note(1, 'in: 1,500 × $2 per million = $0.003', 'sand', 1);
      if (at(1)) over += note(2, 'out: 200 × $10 per million = $0.002', 'sand', 1);
      if (at(2)) over += note(3, 'the tracer records both counts', 'mint', 2);
      if (at(3)) over += note(4, 'one question: half a cent', 'violet', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('am', 'm', 'req'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'l', 'mine');
    }
    if (s === 1) {
      over += note(0, 'an agent: four tools, five model calls', 'sand', 0);
      if (at(1)) over += note(1, 'price every call in the trace', 'mint', 1);
      if (at(2)) over += note(2, 'a stream: usage is a running total', 'sand', 2);
      if (at(2)) over += note(3, 'take the last value; do not add them', 'danger', 2);
      if (at(3)) over += note(4, 'cost per feature, not one average', 'violet', 3);
      if (now(0)) for (var k = 0; k < 3; k++) { go('am', 'm' + k, 'req', { delay: k * 900 }); go('am', 'b' + k, 'back', { back: true, delay: k * 900 + 450 }); }
      if (now(1)) go('al', 'l', 'mine');
    }
    if (s === 2) {
      over += note(0, 'Haiku 5.5: $0.10 in, $0.50 out', 'mint', 0);
      if (at(1)) { over += note(1, 'Sonnet 5.5: $2 in, $10 out', 'sand', 1); over += note(2, 'Opus 5.5: $4 in, $20 out', 'sand', 1); }
      if (at(2)) over += note(3, 'Opus per token: 40 × Haiku', 'danger', 2);
      if (at(3)) over += note(4, 'Haiku over 100K tokens: 5 × the base', 'sand', 3);
      if (now(3)) { go('am', 'm', 'req'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, EASY, 'ask', 0);
      if (now(1)) over += say(USER_SAY, HARD, 'ask', 1);
      if (now(2)) over += say(MODEL_SAY, 'NOT SURE', 'bot', 2);
      over += note(0, 'easy: the cheap model', 'mint', 0);
      if (at(1)) over += note(1, 'long, multi-part or why: the strong model', 'violet', 1);
      if (at(2)) over += note(2, 'NOT SURE: escalate once', 'sand', 2);
      if (at(3)) over += note(3, 'an escalated question pays for both calls', 'danger', 3);
      if (now(0)) { go('ap', 'q', 'req'); go('ps', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('ap', 'q', 'req'); go('pl', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('ps', 'u', 'back', { back: true }); go('pl', 'e', 'req', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note(0, 'a worse answer raises no error', 'danger', 0);
      if (at(1)) over += note(1, 'the eval suite, with the router on', 'mint', 1);
      if (at(2)) over += note(2, 'compare the pass rates per tier', 'violet', 2);
      if (at(3)) { over += note(3, 'a gateway fallback can swap the model', 'sand', 3); over += note(4, 'report the pass rate next to the saving', 'mint', 3); }
      if (now(0)) go('ps', 'a', 'back', { back: true });
      if (now(1)) { go('se', 's', 'mine'); go('le', 'l', 'mine', { delay: 500 }); }
    }
    if (s === 5) {
      over += note(0, 'prompt cache: the stable start', 'mint', 0);
      if (at(1)) { over += note(1, 'cache write: 1.25 × input, for 5 minutes', 'sand', 1); over += note(2, 'cache read: 0.1 × input, or less', 'mint', 1); }
      if (at(2)) over += note(3, 'stable text first, the question last', 'violet', 2);
      if (at(3)) over += note(4, 'Batch API: half price, for work that can wait', 'mint', 3);
      if (now(0)) go('ac', 'c', 'req');
      if (now(2)) go('ac', 'c', 'back', { back: true });
    }
    if (s === 6) {
      over += note(0, 'per call: max_tokens, a cut-off', 'mint', 0);
      if (at(1)) over += note(1, 'per agent run: a turn limit', 'mint', 1);
      if (at(2)) { over += note(2, 'per user, per day: a budget', 'mint', 2); over += note(3, 'alert at 80 percent', 'sand', 2); }
      if (at(3)) over += note(4, 'a spend-cap 429: never retry in a loop', 'danger', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot on an isometric floor. Questions pass a router post that sends easy ones to a cheap model and hard ones to a strong model, the bot writes each call to a trace, and an eval table checks both tiers.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 3 ? ['Work it out', 'warn'] : ['Half a cent', 'warn'], ['Sonnet 5.5', 'warn'], ['Nothing yet', 'warn']],
      [['Five calls, one trace', 'warn'], ['Sonnet 5.5', 'warn'], ['Nothing yet', 'warn']],
      [['A fortieth of a cent', 'good'], ['Your choice of model', 'good'], ['Nothing yet', 'warn']],
      [['Less, on easy questions', 'good'], ['A router', 'good'], ['Escalation', 'good']],
      [['Less, on easy questions', 'good'], ['A router', 'good'], ['Evals per tier', 'good']],
      [['Less again: cache, batch', 'good'], ['A router', 'good'], ['Evals per tier', 'good']],
      [['Capped per day', 'good'], ['A router', 'good'], ['Evals per tier', 'good']]
    ][s];
    return [['Cost of one question', C[0][0], C[0][1]], ['Who answers?', C[1][0], C[1][1]], ['What guards quality?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d5', title: 'Cost control and model routing', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['model call', '#efb041', 1], ['trace record', '#b79ce6'], ['escalation', '#e5534b', 1]],
    viewBox: [-440, -170, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 30.42, "beats": [{"t": 0.5, "d": 7.694, "text": "A customer asks the bill-pay bot: when does AutoPay run? Every request like this has a price that you can work out."}, {"t": 8.944, "d": 10.17, "text": "The prompt has 1,500 input tokens, and the answer has 200 output tokens. On Sonnet 5.5, they cost $0.003 and $0.002."}, {"t": 19.864, "d": 3.907, "text": "The tracer from Lesson 83: Tracing records both token counts for every call."}, {"t": 24.52, "d": 4.6, "text": "So one question costs half a cent. Measure like this before you cut anything."}], "rule": ["insight", "Key idea", "Measure before you cut."]}, {"dur": 25.685, "beats": [{"t": 0.5, "d": 5.863, "text": "An agent that calls four tools makes five model calls: one for each tool, and one for the answer."}, {"t": 7.113, "d": 3.587, "text": "So price every call in the trace, not only the first one."}, {"t": 11.45, "d": 6.915, "text": "In a Claude stream, each usage event holds the running total. Take the last value, and do not add them up."}, {"t": 19.116, "d": 5.27, "text": "Measure per feature too. One average across all features hides the expensive path."}], "rule": ["warn", "Trap", "Price every call in the trace."]}, {"dur": 27.484, "beats": [{"t": 0.5, "d": 6.793, "text": "Haiku 5.5 costs $0.10 per million input tokens, and $0.50 per million output tokens."}, {"t": 8.043, "d": 6.152, "text": "Sonnet 5.5 costs 20 times that, and Opus 5.5 costs 40 times that."}, {"t": 14.945, "d": 5.169, "text": "No prompt trim comes close to 40 times. So pick the model first."}, {"t": 20.864, "d": 5.32, "text": "One trap: a Haiku prompt over 100K tokens costs 5 times the base price."}], "rule": ["insight", "Key idea", "Pick the model first."]}, {"dur": 24.801, "beats": [{"t": 0.5, "d": 3.785, "text": "An easy question, such as when AutoPay runs, goes to the cheap model."}, {"t": 5.035, "d": 4.897, "text": "A rule sends long, multi-part or why questions straight to the strong model."}, {"t": 10.681, "d": 4.468, "text": "When the cheap model replies NOT SURE, the strong model gets one try."}, {"t": 15.9, "d": 7.602, "text": "An escalated question pays for both calls. So escalation saves money only while most questions stay on the cheap model."}], "rule": ["tip", "Rule", "An escalated question pays for both calls."]}, {"dur": 22.201, "beats": [{"t": 0.5, "d": 3.784, "text": "The cheap model gives a worse answer, and nothing raises an error."}, {"t": 5.034, "d": 2.641, "text": "So run your eval suite with the router on."}, {"t": 8.425, "d": 4.382, "text": "Compare the pass rates per tier, and find the questions that the cheap model fails."}, {"t": 13.558, "d": 7.343, "text": "A gateway can also fall back to another model and still report success. So report the pass rate next to the saving."}], "rule": ["warn", "Problem", "A router changes quality quietly."]}, {"dur": 29.136, "beats": [{"t": 0.5, "d": 5.87, "text": "Prompt caching reuses the stable start of a prompt, such as the system prompt and the policy docs."}, {"t": 7.12, "d": 7.879, "text": "A cache write costs 1.25 times the input price, for 5 minutes. A cache read costs a tenth of it, or less."}, {"t": 15.748, "d": 5.958, "text": "Put the stable text first and the question last. A timestamp at the top breaks every hit."}, {"t": 22.456, "d": 5.379, "text": "Work that can wait, such as nightly eval runs, goes to the Batch API at half price."}], "rule": ["tip", "Rule", "Put the stable text first and the question last."]}, {"dur": 27.641, "beats": [{"t": 0.5, "d": 4.387, "text": "Put a cap at each level. Per call, max_tokens is a cut-off."}, {"t": 5.637, "d": 3.593, "text": "Per agent run, limit the turns and the tool calls."}, {"t": 9.98, "d": 9.125, "text": "Per user, set a daily budget, and alert at 80 percent. A LiteLLM budget without its database applies no limit at all."}, {"t": 19.854, "d": 6.486, "text": "A spend-cap 429 has no retry-after header. Never retry it in a loop."}], "rule": ["next", "Rule", "Alert at 80 percent of the budget."]}]} };
  window.LESSON_STAGE = keep;
})();
