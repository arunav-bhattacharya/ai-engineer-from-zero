/* w03d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d5 · Errors, retries, rate limits: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). The dispute notes lie 12 cells along -U (up-left) and Claude sits 12 cells along V (up-right).
   The lower-left spot (12 cells along -V) holds the on-call engineer, then the bucket of request slots, then Ollama.
   The case system lies 12 cells along U in the idempotency step. An hourglass waits under your code, on the centre line, in the SDK step.
   Each step is a run of beats (content/w03d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    notes: G.docs(-168, -84), app: G.app(0, 0), model: G.model(168, -84), eng: G.person(-168, 84), bucket: G.bucket(-168, 84),
    ollama: G.model(-168, 84), cases: G.dot(168, 84, 34), glass: G.hourglass(0, 98)
  };
  // free cells for notes (checked against every object's outline)
  var TOP = { x: 0, y: -152 }, TOP2 = { x: 0, y: -118 }, RT = { x: 316, y: -128 }, RT2 = { x: 316, y: -96 }, RM = { x: 316, y: -36 }, RM2 = { x: 316, y: -4 },
    RB = { x: 318, y: 150 }, LM = { x: -322, y: 34 }, LM2 = { x: -322, y: 2 }, LT = { x: -322, y: -30 }, LW = { x: -300, y: 34 }, BOT = { x: 0, y: 152 },
    LTOP = { x: -316, y: -128 }, RQ = { x: 250, y: 56 }, BL1 = { x: -250, y: 56 }, BL2 = { x: -250, y: 88 }, BL3 = { x: -250, y: 120 }, BR2 = { x: 250, y: 88 },
    // mirror pairs: the same row, the same distance left and right of the centre
    UL = { x: -300, y: -128 }, UR = { x: 300, y: -128 }, ML = { x: -300, y: 2 }, MR = { x: 300, y: 2 }, ML2 = { x: -300, y: 34 }, MR2 = { x: 300, y: 34 }, BOT2 = { x: 0, y: 188 };
  var STEPS = [
    { t: 'Who has to act?', short: 'The SDK', sec: 0 },
    { t: 'What the SDK already does', short: 'The bucket', sec: 1 },
    { t: 'A token bucket', short: 'A key', sec: 2 },
    { t: 'A key for the side effect', short: 'One layer', sec: 3 },
    { t: 'One layer of retries', short: 'Fall back', sec: 4 },
    { t: 'Retry, then fall back', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat (na = notes to code, am = code and Claude, ae = code to the engineer,
  // ba = bucket to code, ac = code to the case system, ao = code and Ollama)
  var HOT = [[['na', 'am'], ['am'], ['am'], ['am', 'ae']], [['am'], ['am'], [], ['am']], [[], ['ba', 'am'], ['ba', 'am'], []],
    [['am'], ['ac'], ['ac'], []], [['am'], ['am'], ['am'], []], [['am'], ['am'], ['am'], ['ao']]];
  var HI = [[['notes'], ['app'], ['model'], ['eng']], [['app'], ['glass'], ['app'], ['model']], [['bucket'], ['bucket'], ['bucket'], ['app']],
    [['model'], ['cases'], ['cases'], ['cases']], [['app'], ['model'], ['app'], ['app']], [['app'], ['app'], ['app'], ['ollama']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var eng = s === 0, wait = s === 1, bucket = s === 2, cases = s === 3, fall = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      na: D.Connect(O.notes, O.app, { id: 'na', variant: v('na') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') })
    };
    if (eng) L.ae = D.Connect(O.app, O.eng, { id: 'ae', variant: b >= 3 ? 'solid' : 'off' });
    if (bucket) L.ba = D.Connect(O.bucket, O.app, { id: 'ba', variant: v('ba') });
    if (cases) L.ac = D.Connect(O.app, O.cases, { id: 'ac', heads: 'both', variant: v('ac') });
    if (fall) L.ao = D.Connect(O.app, O.ollama, { id: 'ao', heads: 'both', variant: b >= 3 ? 'solid' : 'off' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var dimEng = eng && b < 3, dimOl = fall && b < 3;
    var ents =
      (eng ? (dimEng ? '<g opacity=".35">' : '') + D.Person({ x: O.eng.x, y: O.eng.y, role: 'engineer', highlight: hi.eng }) + (dimEng ? '</g>' : '') : '') +
      (bucket ? D.Bucket({ x: O.bucket.x, y: O.bucket.y, fill: [1, .8, 0, 1][b], drip: b === 0 || b === 3, highlight: hi.bucket }) : '') +
      (fall ? (dimOl ? '<g opacity=".35">' : '') + D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'green', highlight: hi.ollama, glow: hi.ollama }) + (dimOl ? '</g>' : '') : '') +
      (wait ? D.Hourglass({ x: O.glass.x, y: O.glass.y, highlight: hi.glass }) : '') +
      D.Docs({ x: O.notes.x, y: O.notes.y, count: 2000, highlight: hi.notes }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      (cases ? D.Cylinder({ x: O.cases.x, y: O.cases.y, mat: 'purple', icon: 'database' }) : '');
    var names = { notes: 'Dispute notes', app: s === 5 ? 'retry.py' : 'Your code', model: 'Claude' };
    if (eng) names.eng = 'On-call engineer';
    if (bucket) names.bucket = 'Request slots';
    if (cases) names.cases = 'Case system';
    if (fall) names.ollama = 'Ollama (your Mac)';
    if (wait) names.glass = 'Backoff';
    var over = Object.keys(names).map(function (k) {
      var o = O[k], y = G.under(o), x = o.x, p;
      if (k === 'cases') y += 7;  // clear of the drum
      if (k === 'glass') y -= 4;  // room for the note under it
      p = P({ x: x, y: y, text: names[k], tone: hi[k] ? 'mint' : 'plain' });
      return ((k === 'eng' && dimEng) || (k === 'ollama' && dimOl)) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var tries = function (link, n, gap) { for (var i = 0; i < n; i++) { go(link, 'q' + i, 'req', { duration: 800, delay: i * gap }); go(link, 'x' + i, 'poison', { back: true, duration: 700, delay: i * gap + 800 }); } };
    if (s === 0) {
      over += note(TOP2, 'who has to act before a retry can work?', 'violet', 0);
      if (at(1)) over += note(UR, '400: you fix the request', 'danger', 1);
      if (at(2)) over += note(UL, '529 overloaded: wait, then retry', 'sand', 2);
      if (at(3)) over += note(RQ, '429 spend cap: a human acts', 'violet', 3);
      if (now(0)) { go('na', 'n', 'msg', { duration: 900 }); go('am', 'q', 'req', { duration: 1000, delay: 900 }); }
      if (b >= 1 && b <= 3) go('am', 'x', 'poison', { back: true, duration: 1000 });
      if (now(3)) go('ae', 'a', 'msg', { duration: 1000, delay: 1000 });
    }
    if (s === 1) {
      over += note(TOP2, 'the SDK retries twice by default', 'violet', 0);
      if (at(1)) { over += note(MR, 'retry-after, if the server sends it', 'mint', 1); over += note(MR2, 'else 0.5 s, doubled, up to 8 s', 'sand', 1); }
      if (at(2)) over += note(ML, 'default timeout: 10 minutes', 'danger', 2);
      if (at(2)) over += note(ML2, 'Anthropic(timeout=20.0, max_retries=0)', 'ink', 2);
      if (at(3)) over += note(BOT2, 'OverloadedError: its own class, not an InternalServerError', 'danger', 3);
      if (now(0)) tries('am', 3, 1700);
      if (now(1)) tries('am', 2, 2000);
      if (now(3)) go('am', 'x', 'poison', { back: true, duration: 1000 });
    }
    if (s === 2) {
      var slots = b === 0 ? 5 : b === 1 ? 4 : b === 2 ? 0 : 5;
      over += note(ML, 'slots left: ' + slots + ' of 5', slots ? 'mint' : 'danger', b);
      over += note(TOP2, 'refills about 1 slot per second', 'violet', 0);
      if (at(1)) over += note(MR, 'steady: 1 a second, never empty', 'mint', 1);
      if (at(2)) over += note(MR2, 'a burst of 30 in 2 s: 429', 'danger', 2);
      if (at(3)) over += note(ML2, '60 a minute can mean 1 a second', 'sand', 3);
      if (now(1)) for (var i = 0; i < 3; i++) { go('ba', 's' + i, 'mine', { duration: 700, delay: i * 1400 }); go('am', 'q' + i, 'req', { duration: 700, delay: i * 1400 + 700 }); }
      if (now(2)) { for (var j = 0; j < 5; j++) go('ba', 's' + j, 'mine', { duration: 600, delay: j * 160 }); go('am', 'x', 'poison', { back: true, duration: 900, delay: 1300 }); }
    }
    if (s === 3) {
      over += note(TOP2, 'model call: no side effect, retry freely', 'mint', 0);
      if (at(1)) over += note(MR, 'timeout, but the case exists', 'danger', 1);
      if (at(2)) over += note(ML2, 'key: wf-8812:open_case', 'ink', 2);
      if (at(2)) over += note(BOT, 'same key: the first case comes back', 'mint', 2);
      if (at(3)) over += note(ML, 'one label · one case · one bill', 'violet', 3);
      if (now(0)) { go('am', 'q', 'req', { duration: 1000 }); go('am', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
      if (now(1)) { go('ac', 'c', 'write', { duration: 1000 }); go('ac', 'x', 'poison', { back: true, duration: 900, delay: 1100 }); }
      if (now(2)) { go('ac', 'c', 'write', { duration: 1000 }); go('ac', 'r', 'back', { back: true, duration: 900, delay: 1100 }); }
    }
    if (s === 4) {
      over += note(BL1, 'SDK: 3 tries', 'violet', 0);
      over += note(BL2, 'your loop: 3 tries', 'violet', 0);
      over += note(BL3, 'Temporal: 3 tries', 'violet', 0);
      if (at(1)) over += note(BR2, '1 user request: 27 calls', 'danger', 1);
      if (at(2)) over += note(TOP2, 'keep one layer: retry-after, or full jitter', 'mint', 2);
      if (at(3)) over += note(BOT, 'cap tries and time · budget about 10%', 'sand', 3);
      if (b < 2) tries('am', b === 0 ? 3 : 6, b === 0 ? 1500 : 700);
      if (now(2)) tries('am', 2, 2200);
    }
    if (s === 5) {
      over += note(TOP2, 'MAX_TRIES = 4 · full jitter', 'violet', 0);
      if (at(1)) over += note(MR, 'spend cap: stop at once', 'violet', 1);
      if (at(2)) over += note(MR2, '400, 401: log request_id, fail fast', 'danger', 2);
      if (at(3)) over += note(ML, 'fallback: llm.chat() on Ollama', 'mint', 3);
      if (now(0)) tries('am', 3, 1800);
      if (now(1) || now(2)) go('am', 'x', 'poison', { back: true, duration: 1000 });
      if (now(3)) { go('ao', 'q', 'req', { duration: 1000 }); go('ao', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. A stack of dispute notes lies to the upper left and Claude sits to the upper right. The lower left holds an on-call engineer, then a bucket of request slots, then Ollama on your Mac. In the idempotency step, the case system lies to the lower right.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = s === 0 ? (b === 0 ? ['Not known yet', 'warn'] : b === 1 ? ['You: fix the request', 'bad'] : b === 2 ? ['Nobody: wait', 'good'] : ['A human', 'bad'])
      : s === 2 && b === 2 ? ['Nobody: wait for a slot', 'warn']
      : s === 5 ? (b === 1 ? ['A human: spend cap', 'bad'] : b === 2 ? ['You: fix the request', 'bad'] : ['Nobody: wait', 'good'])
      : ['Nobody: wait', 'good'];
    var safe = s === 0 ? (b === 0 ? ['It depends on the error', 'warn'] : b === 2 ? ['Yes, after a wait', 'good'] : ['No: it fails again', 'bad'])
      : s === 1 ? ['Yes: the SDK does it', 'good'] : s === 2 ? ['Yes, after retry-after', 'good']
      : s === 3 ? (b === 0 ? ['Yes: no side effect', 'good'] : b === 1 ? ['Only with a key', 'warn'] : ['Yes: same key, same case', 'good'])
      : s === 4 ? (b < 2 ? ['Not in three layers', 'bad'] : ['Yes, in one layer', 'good'])
      : (b === 1 || b === 2 ? ['No: stop now', 'bad'] : ['Yes, then fall back', 'good']);
    var calls = s === 0 ? ['1 for each note', 'good'] : s === 1 ? ['Up to 3', 'warn'] : s === 2 ? (b === 2 ? ['30 in 2 s: too fast', 'bad'] : ['1 a second', 'good'])
      : s === 3 ? ['1 model call, 2 case calls', 'good'] : s === 4 ? (b === 0 ? ['3 × 3 × 3', 'warn'] : b === 1 ? ['27', 'bad'] : ['3 at most', 'good'])
      : (b === 3 ? ['4, then Ollama', 'warn'] : ['Up to 4', 'warn']);
    return [['Who has to act?', who[0], who[1]], ['Is a retry safe?', safe[0], safe[1]], ['Calls for one request', calls[0], calls[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d5', title: 'Errors, retries, rate limits', level: 'Beginner',
    legend: [['note or alert', '#efb041', 1], ['request', '#f3b47f'], ['reply', '#9fd28f'], ['error', '#e5534b', 1], ['slot', '#b79ce6'], ['case write', '#5d5466', 1]],
    viewBox: [-440, -158, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.159, "beats": [{"t": 0.5, "d": 4.314, "text": "A night job sends dispute notes to Claude. Three errors come back."}, {"t": 5.564, "d": 6.261, "text": "A 400 means a broken request. You fix the request, because a retry only sends it again."}, {"t": 12.576, "d": 4.692, "text": "A 529 means that the provider has trouble. You wait, then retry."}, {"t": 18.017, "d": 4.841, "text": "A 429 with a spend cap never clears with retries. A human must act."}], "rule": ["insight", "Key idea", "Ask who has to act. Retry only the errors that clear with time."]}, {"dur": 27.843, "beats": [{"t": 0.5, "d": 4.753, "text": "Before your code sees an error, the SDK already retries twice."}, {"t": 6.003, "d": 6.835, "text": "It honors retry-after. Without it, the SDK backs off from about half a second, and doubles the wait."}, {"t": 13.588, "d": 5.325, "text": "The default timeout is 10 minutes. Set timeout and max_retries yourself."}, {"t": 19.663, "d": 6.88, "text": "In the anthropic package, OverloadedError is its own class. A catch of InternalServerError alone misses it."}], "rule": ["warn", "Watch out", "A spend-cap 429 can fail both SDK retries. Your code must spot it and stop."]}, {"dur": 25.211, "beats": [{"t": 0.5, "d": 5.211, "text": "Your allowance is a bucket of slots. It refills about one slot per second."}, {"t": 6.461, "d": 4.662, "text": "Each request takes a slot. A steady stream never empties the bucket."}, {"t": 11.873, "d": 6.103, "text": "A burst of 30 requests in two seconds empties it. The next request gets a 429."}, {"t": 18.726, "d": 5.185, "text": "So 60 requests per minute can mean one per second. Smooth bursts with a queue."}], "rule": ["tip", "Tip", "Put big jobs on a queue with a fixed number of workers, and ramp up slowly."]}, {"dur": 24.695, "beats": [{"t": 0.5, "d": 6.425, "text": "The model call only turns text into text. A retry of it costs tokens, and nothing else."}, {"t": 7.675, "d": 5.734, "text": "The case call changes the world. Its response times out, after the case already exists."}, {"t": 14.159, "d": 5.231, "text": "The retry carries the same idempotency key, so the case system returns the first case."}, {"t": 20.14, "d": 3.255, "text": "The result: one label, one case, and one model bill."}], "rule": ["next", "Rule", "Retry the model call freely. Give every side effect an idempotency key."]}, {"dur": 24.292, "beats": [{"t": 0.5, "d": 5.905, "text": "Three layers each try 3 times: the SDK, your own loop, and Temporal."}, {"t": 7.155, "d": 4.961, "text": "In an outage, one user request turns into 27 calls to the provider."}, {"t": 12.866, "d": 4.827, "text": "Keep one layer. Honor retry-after, or back off with full jitter."}, {"t": 18.443, "d": 4.549, "text": "Cap the attempts and the total time, and keep a retry budget of about 10%."}], "rule": ["warn", "The trap", "Stacked retries multiply in an outage."]}, {"dur": 18.652, "beats": [{"t": 0.5, "d": 3.885, "text": "The loop retries what clears with time, with jittered waits."}, {"t": 5.135, "d": 2.338, "text": "A spend cap stops the loop at once."}, {"t": 8.224, "d": 5.04, "text": "A 400 or a 401 prints its request id, and fails fast."}, {"t": 14.014, "d": 3.338, "text": "After the last try, the loop falls back to Ollama on your Mac."}], "rule": ["tip", "Analogy", "A busy signal: call again. A wrong number: stop. A dropped cancel: get an order number first."]}]} };
  window.LESSON_STAGE = keep;
})();
