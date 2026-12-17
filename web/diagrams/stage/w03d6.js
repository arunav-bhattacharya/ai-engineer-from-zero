/* w03d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d6 · Cost, latency, caching: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). The customer stands 12 cells along -U (up-left) and Claude sits 12 cells along V (up-right).
   The prompt cache lies 10 cells along U from Claude, at the provider. The lower-left spot (12 cells along -V) holds
   Haiku 5.5 in the price step and the policy document in the cache step. The dispute notes take the customer's place in the batch step.
   The stopwatch and the hourglass stand on the centre line under your code.
   Each step is a run of beats (content/w03d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    user: G.person(-168, -84), notes: G.docs(-168, -84), app: G.app(0, 0), model: G.model(168, -84), cache: G.dot(308, -14, 30),
    small: G.model(-168, 84), policy: G.docs(-168, 84), glass: G.hourglass(0, 98), watch: G.stopwatch(0, 98)
  };
  // free cells for notes (checked against every object's outline)
  var TOP2 = { x: 0, y: -118 }, RT = { x: 316, y: -128 }, RT2 = { x: 316, y: -96 }, RM = { x: 316, y: -36 },
    R3 = { x: 304, y: 84 }, R4 = { x: 304, y: 116 }, LM = { x: -322, y: 34 }, BOT = { x: 0, y: 170 },
    LT1 = { x: -316, y: -128 }, LT2 = { x: -316, y: -96 },
    // two note columns at the same distance left and right of the centre
    UL = { x: -300, y: -128 }, UR = { x: 300, y: -128 }, UL2 = { x: -300, y: -96 }, UR2 = { x: 300, y: -96 },
    ML = { x: -300, y: 2 }, MR = { x: 300, y: 2 }, ML2 = { x: -300, y: 34 }, MR2 = { x: 300, y: 34 },
    LR3 = { x: 300, y: 84 }, LR4 = { x: 300, y: 116 }, BOTW = { x: 0, y: 176 },
    NL = { x: -300, y: 30 }, NR = { x: 300, y: 30 }, NL2 = { x: -300, y: 62 }, NR2 = { x: 300, y: 62 },
    VL = { x: -290, y: -128 }, VR = { x: 290, y: -128 }, VL2 = { x: -290, y: 34 };
  var COL = -300;  // the column of prompt parts in the order step
  var STEPS = [
    { t: 'Two meters: in and out', short: 'Price it', sec: 0 },
    { t: 'Price a call by hand', short: 'The wait', sec: 1 },
    { t: 'Where the time goes', short: 'The cache', sec: 2 },
    { t: 'A cache write, then reads', short: 'Prompt order', sec: 3 },
    { t: 'Order the prompt for the cache', short: 'Batch', sec: 4 },
    { t: 'Batch the night work', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat (ua = customer to code, am = code and Claude, as = code and Haiku,
  // pa = policy to code, mc = Claude and the cache, na = notes to code)
  var HOT = [[['ua', 'am'], ['am'], ['am'], ['am']], [['am'], ['am'], ['as'], []], [['am'], ['am'], ['am'], ['am', 'ua']],
    [['pa', 'am'], ['mc'], ['mc'], ['am', 'ua']], [[], ['mc'], [], ['mc']], [['na'], ['am'], [], ['am']]];
  var HI = [[['user'], ['app'], ['model'], ['model']], [['app'], ['model'], ['small'], ['small']], [['model'], ['model'], ['app'], ['user']],
    [['policy'], ['cache'], ['cache'], ['model']], [['app'], ['cache'], ['app'], ['cache']], [['notes'], ['app'], ['glass'], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var batch = s === 5, small = s === 1, wait = s === 2 || batch, cache = s >= 3, policy = s === 3, order = s === 4;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {};
    if (batch) L.na = D.Connect(O.notes, O.app, { id: 'na', variant: v('na') });
    else L.ua = D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') });
    L.am = D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') });
    if (small) L.as = D.Connect(O.app, O.small, { id: 'as', heads: 'both', variant: b >= 2 ? v('as') : 'off' });
    if (policy) L.pa = D.Connect(O.policy, O.app, { id: 'pa', variant: v('pa') });
    if (cache) L.mc = D.Connect(O.model, O.cache, { id: 'mc', heads: 'both', variant: (s === 3 && b === 0) ? 'off' : v('mc') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var dimSmall = small && b < 2;
    var ents =
      (small ? (dimSmall ? '<g opacity=".35">' : '') + D.Model({ x: O.small.x, y: O.small.y, mat: 'green', highlight: hi.small, glow: hi.small }) + (dimSmall ? '</g>' : '') : '') +
      (policy ? D.Docs({ x: O.policy.x, y: O.policy.y, highlight: hi.policy }) : '') +
      (s === 2 ? D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: [.2, .85, .5, .5][b], highlight: hi.glass }) : batch ? D.Hourglass({ x: O.glass.x, y: O.glass.y, highlight: hi.glass }) : '') +
      (batch ? D.Docs({ x: O.notes.x, y: O.notes.y, count: 500, highlight: hi.notes }) : D.Person({ x: O.user.x, y: O.user.y, role: 'customer', highlight: hi.user })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      (cache ? D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 30, mat: 'yellow', icon: 'zap', highlight: hi.cache }) : '');
    var names = { app: 'Your code', model: s === 1 ? 'Sonnet 5.5' : 'Claude' };
    if (batch) names.notes = 'Dispute notes'; else names.user = 'Customer';
    if (small) names.small = 'Haiku 5.5';
    if (policy) names.policy = 'Policy, 5,000 tokens';
    if (cache) names.cache = 'Prompt cache';
    if (batch) names.glass = 'Within 24 h';
    if (s === 2) names.watch = 'The wait';
    var over = Object.keys(names).map(function (k) {
      var o = O[k], p = P({ x: o.x, y: G.under(o) + (k === 'cache' ? 8 : 0), text: names[k], tone: hi[k] || (k === 'watch' && hi.glass) ? 'mint' : 'plain' });
      return (k === 'small' && dimSmall) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var stream = function (link, n, gap, d0) { for (var i = 0; i < n; i++) go(link, 'o' + link + i, 'back', { back: true, duration: 800, delay: (d0 || 0) + i * gap }); };
    if (s === 0) {
      over += note(TOP2, 'two meters: tokens in, tokens out', 'violet', 0);
      if (at(1)) over += note(UL, 'input: everything you send', 'sand', 1);
      if (at(2)) over += note(UR, 'output: 5 × the input price', 'sand', 2);
      if (at(3)) over += note(BOT, 'hidden thinking: billed as output', 'danger', 3);
      if (now(0)) { go('ua', 'q', 'msg', { duration: 900 }); go('am', 'r', 'req', { duration: 1000, delay: 900 }); }
      if (now(1)) go('am', 'h', 'heavy', { duration: 1200 });
      if (now(2) || now(3)) stream('am', 4, 600);
    }
    if (s === 1) {
      over += note(TOP2, '2,000 tokens in · 500 tokens out', 'violet', 0);
      if (at(1)) { over += note(MR, 'Sonnet 5.5: $2 in, $10 out', 'sand', 1); over += note(MR2, '$0.004 + $0.005 = $0.009', 'sand', 1); }
      if (at(2)) over += note(ML, 'Haiku 5.5: $0.00045', 'mint', 2);
      if (at(3)) over += note(BOT, '1 million turns a month: $9,000 against $450', 'violet', 3);
      if (now(0) || now(1)) { go('am', 'h', 'heavy', { duration: 1000 }); stream('am', 2, 600, 1000); }
      if (now(2)) { go('as', 'h', 'heavy', { duration: 1000 }); stream('as', 2, 600, 1000); }
    }
    if (s === 2) {
      over += note(NL, 'read: all input tokens at once', 'mint', 0);
      if (at(1)) over += note(NR, 'write: 1 token at a time', 'sand', 1);
      if (at(2)) { over += note(NR2, 'half the output: half the wait', 'mint', 2); over += note(NL2, '1 output token: the time of 12 input tokens', 'sand', 2); }
      if (at(3)) over += note(BOTW, 'shorter answers, and a stream', 'mint', 3);
      if (now(0)) go('am', 'h', 'heavy', { duration: 700 });
      if (now(1)) stream('am', 6, 550);
      if (now(2)) stream('am', 3, 550);
      if (now(3)) { stream('am', 3, 700); stream('ua', 3, 700, 500); }
    }
    if (s === 3) {
      over += note(TOP2, 'the same policy starts every call', 'violet', 0);
      if (at(1)) { over += note(UL, 'call 1: a cache write', 'sand', 1); over += note(UL2, 'write: 1.25 × the input price', 'sand', 1); }
      if (at(2)) { over += note(LR3, 'read: 0.1 × or less', 'mint', 2); over += note(LR4, 'lives 5 min, each read renews it', 'mint', 2); }
      if (at(3)) over += note(BOT, 'a fresh answer, at the full output price', 'sand', 3);
      if (now(0)) { go('pa', 'p', 'mine', { duration: 900 }); go('am', 'h', 'heavy', { duration: 1000, delay: 900 }); }
      if (now(1)) go('mc', 'w', 'mine', { duration: 1000 });
      if (now(2)) for (var i = 0; i < 3; i++) go('mc', 'r' + i, 'mine', { back: true, duration: 800, delay: i * 1200 });
      if (now(3)) { stream('am', 3, 600); stream('ua', 3, 600, 600); }
    }
    if (s === 4) {
      var parts = [['tools', 'stable'], ['system prompt', 'stable'], ['history', 'change'], ['new question', 'change']];
      var y0 = 36;
      if (at(2)) over += note({ x: COL, y: y0 - 32 }, 'Time: 14:03:22', 'danger', 2);
      parts.forEach(function (p, i) {
        var tone = !at(1) ? 'plain' : p[1] === 'stable' ? (at(2) ? 'plain' : 'mint') : 'sand';
        over += P({ x: COL, y: y0 + i * 32, text: (i + 1) + '  ' + p[0], tone: tone });
      });
      over += note(TOP2, 'Claude reads: tools, system prompt, messages', 'violet', 0);
      if (at(1)) over += note(UR, 'stable first: the cache hits', 'mint', 1);
      if (at(2)) over += note(UR2, 'a timestamp at the top', 'danger', 2);
      if (at(3)) over += note(LR3, 'every call: a full write', 'danger', 3);
      if (now(1)) for (var j = 0; j < 2; j++) go('mc', 'r' + j, 'mine', { back: true, duration: 800, delay: j * 1400 });
      if (now(3)) for (var m = 0; m < 2; m++) { go('mc', 'x' + m, 'poison', { back: true, duration: 700, delay: m * 1800 }); go('mc', 'w' + m, 'mine', { duration: 800, delay: m * 1800 + 800 }); }
    }
    if (s === 5) {
      over += note(TOP2, 'nobody waits for the night labels', 'violet', 0);
      if (at(1)) over += note(VL, 'one job · a custom_id for each', 'ink', 1);
      if (at(2)) over += note(VR, 'within 24 h · half the price', 'sand', 2);
      if (at(3)) over += note(VL2, 'any order: match each result by custom_id', 'mint', 3);  // the extra note: the side with fewer objects
      if (now(0)) for (var n = 0; n < 3; n++) go('na', 'n' + n, 'msg', { duration: 800, delay: n * 500 });
      if (now(1)) go('am', 'j', 'write', { duration: 1300 });
      if (now(3)) stream('am', 3, 700);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. A customer stands to the upper left and Claude sits to the upper right. A yellow prompt cache sits beside Claude, at the provider. The lower left holds Haiku 5.5 in the price step and the policy document in the cache step. In the batch step, the dispute notes take the customer\'s place.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var cost = s === 0 ? [['Tokens in and out', 'warn'], ['Input: all that you send', 'warn'], ['Output: 5 × the price', 'warn'], ['Thinking counts as output', 'bad']][b]
      : s === 1 ? (b === 0 ? ['2,000 in · 500 out', 'warn'] : b === 1 ? ['$0.009 on Sonnet', 'warn'] : ['$0.00045 on Haiku', 'good'])
      : s === 2 ? (b < 2 ? ['$0.009 on Sonnet', 'warn'] : ['Shorter output: less', 'good'])
      : s === 3 ? [['Full input price', 'warn'], ['Write: 1.25 × input', 'warn'], ['Read: 0.1 × input', 'good'], ['Output: full price', 'warn']][b]
      : s === 4 ? (b < 2 ? ['Read: 0.1 × input', 'good'] : ['A full write every call', 'bad'])
      : (b === 0 ? ['Full price', 'warn'] : ['Half price', 'good']);
    var wait = s === 2 ? [['Reading: fast', 'good'], ['Writing: most of it', 'warn'], ['Half the output: half', 'good'], ['It starts with a stream', 'good']][b]
      : s === 3 ? (b < 2 ? ['A few seconds', 'warn'] : ['Less: the prefix is ready', 'good'])
      : s === 4 ? (b < 2 ? ['Less: the prefix is ready', 'good'] : ['More: a full prefix again', 'bad'])
      : s === 5 ? ['Nobody waits', 'good'] : ['A few seconds', 'warn'];
    var cached = s < 3 ? ['Nothing yet', 'warn'] : s === 3 ? (b === 0 ? ['Nothing yet', 'warn'] : ['The policy prefix', 'good'])
      : s === 4 ? (b < 2 ? ['Tools and system prompt', 'good'] : ['Nothing: the prefix changed', 'bad'])
      : ['The shared instructions', 'good'];
    return [['What does a call cost?', cost[0], cost[1]], ['How long does the user wait?', wait[0], wait[1]], ['What is cached?', cached[0], cached[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d6', title: 'Cost, latency, caching', level: 'Beginner',
    legend: [['question', '#efb041', 1], ['input tokens', '#e8834d', 1], ['output tokens', '#9fd28f'], ['cached prefix', '#b79ce6'], ['batch job', '#5d5466', 1], ['cache miss', '#e5534b', 1]],
    viewBox: [-440, -161, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.6, "beats": [{"t": 0.5, "d": 4.468, "text": "A customer asks the support bot a question. Your code sends it to Claude."}, {"t": 5.718, "d": 5.658, "text": "Everything that your code sends is input: the system prompt, the history and the new question."}, {"t": 12.125, "d": 7.198, "text": "Everything that the model writes is output. On Claude 5.5, an output token costs 5 times as much."}, {"t": 20.073, "d": 4.227, "text": "Hidden thinking is output too. You pay for it, and you never see it."}], "rule": ["warn", "Watch out", "Hidden thinking is billed as output."]}, {"dur": 27.65, "beats": [{"t": 0.5, "d": 3.881, "text": "Take one answer: 2,000 tokens in, and 500 tokens out."}, {"t": 5.131, "d": 10.326, "text": "On Sonnet 5.5, input costs $2 per million tokens, and output costs $10. The call costs $0.009."}, {"t": 16.206, "d": 4.397, "text": "On Haiku 5.5, the same call costs $0.00045, about 20 times less."}, {"t": 21.353, "d": 4.997, "text": "At a million turns a month, that is $9,000 against $450."}], "rule": ["tip", "Tip", "Send easy requests to a small model."]}, {"dur": 25.331, "beats": [{"t": 0.5, "d": 5.612, "text": "First, the model reads your input. It reads all the tokens together, so this part is fast."}, {"t": 6.862, "d": 5.424, "text": "Then it writes the output, one token at a time. This part usually takes most of the wait."}, {"t": 13.036, "d": 6.532, "text": "Half the output cuts the wait by about half. One output token took the time of about 12 input tokens."}, {"t": 20.318, "d": 3.713, "text": "So ask for shorter answers, and stream, so that the reader starts early."}], "rule": ["next", "Rule", "Cut the output first. It drives most of the wait."]}, {"dur": 25.731, "beats": [{"t": 0.5, "d": 3.178, "text": "The bot sends the same long policy at the start of every call."}, {"t": 4.428, "d": 6.209, "text": "The first call writes that prefix into the prompt cache. The write costs 1.25 times the input price."}, {"t": 11.387, "d": 6.161, "text": "The next calls within 5 minutes read the prefix. A read costs a tenth of the input price, or less."}, {"t": 18.297, "d": 6.134, "text": "Only the prompt is cached. The model still writes a fresh answer, at the full output price."}], "rule": ["tip", "Analogy", "A prep station: slow for the first dish, quick after that."]}, {"dur": 23.534, "beats": [{"t": 0.5, "d": 5.015, "text": "Claude reads a prompt in a fixed order: the tools, then the system prompt, then the messages."}, {"t": 6.265, "d": 4.511, "text": "So stable parts go first. The history and the new question go last."}, {"t": 11.526, "d": 5.386, "text": "Now put a timestamp at the top of the system prompt. Every call starts with different text."}, {"t": 17.662, "d": 4.572, "text": "The prefix never matches, so every call pays for a full cache write again."}], "rule": ["next", "Rule", "Stable content first, changing content last."]}, {"dur": 20.187, "beats": [{"t": 0.5, "d": 2.617, "text": "Nobody waits for the night labels of the dispute notes."}, {"t": 3.867, "d": 5.267, "text": "Your code submits them as one batch job, and gives each request its own custom id."}, {"t": 9.884, "d": 3.527, "text": "The provider runs the batch within 24 hours, at half the price."}, {"t": 14.161, "d": 4.725, "text": "The results come back in any order. Your code matches them by custom id."}], "rule": ["insight", "Key idea", "On Claude, caching stacks with the batch discount."]}]} };
  window.LESSON_STAGE = keep;
})();
