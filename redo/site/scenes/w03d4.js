/* w03d4 · Structured JSON output: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). Sam stands 12 cells along -U (up-left) and the model sits 12 cells along V (up-right).
   A check in your code (json.loads, then Pydantic, then business rules) stands 6 cells along -V, and the payment-job queue
   lies 12 cells along -V behind it. In the providers step, OpenAI sits 12 cells along U and Ollama 12 cells along -V instead.
   Each step is a run of beats (content/w03d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    sam: G.person(-168, -84), app: G.app(0, 0), model: G.model(168, -84), gate: G.gate(-84, 42), jobs: G.dot(-168, 84, 34),
    openai: G.model(168, 84), ollama: G.model(-168, 84)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var TOP = { x: 0, y: -152 }, TOP2 = { x: 0, y: -118 }, RT = { x: 326, y: -128 }, RT2 = { x: 326, y: -96 }, RM = { x: 326, y: -36 }, RM2 = { x: 326, y: -4 },
    RB = { x: 304, y: 120 }, RB2 = { x: 304, y: 88 }, LM = { x: -322, y: 34 }, LM2 = { x: -322, y: 2 }, CLN = { x: 300, y: -136 }, OAN = { x: 318, y: 118 }, VE = { x: -300, y: 2 }, OLN = { x: -312, y: 84 },
    BOT = { x: 0, y: 152 }, RQ1 = { x: 250, y: 56 }, RQ2 = { x: 250, y: 88 }, LT = { x: -300, y: -128 }, SAM_SAY = { x: -300, y: -150 }, BOT_SAY = { x: 290, y: -150 },
    // mirror pairs: the same row, the same distance left and right of the centre
    ML = { x: -300, y: -40 }, MR = { x: 300, y: -40 }, NL = { x: -290, y: 0 }, NR = { x: 290, y: 0 }, NL2 = { x: -272, y: 30 }, NR2 = { x: 272, y: 30 }, JL = { x: -300, y: 12 }, JR = { x: 300, y: 12 }, TOPC = { x: 0, y: -128 },
    UL = { x: -240, y: -150 }, UR = { x: 240, y: -150 }, CL = { x: -300, y: -136 }, CR = { x: 300, y: -136 }, PL = { x: -300, y: 20 }, PR = { x: 300, y: 20 },
    KL1 = { x: -288, y: -44 }, KR1 = { x: 288, y: -44 }, KL2 = { x: -288, y: -6 }, KR2 = { x: 288, y: -6 }, KL3 = { x: -268, y: 26 }, KR3 = { x: 268, y: 26 };
  var STEPS = [
    { t: 'JSON please, and hope', short: 'A schema', sec: 0 },
    { t: 'Send a schema', short: 'The mask', sec: 0 },
    { t: 'Constrained decoding', short: 'Providers', sec: 1 },
    { t: 'One class, three providers', short: 'Retry', sec: 2 },
    { t: 'Validate and retry', short: 'Values', sec: 3 },
    { t: 'A valid shape, a wrong value', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var GOOD = '{"amount": 120.5, "due_date": "2026-11-20"}';
  // links that carry traffic in each beat (sa = Sam to code, am = code and model, ag = code to the check, gj = check to the queue,
  // ap = code and OpenAI, ao = code and Ollama)
  var HOT = [[['sa', 'am'], ['am', 'ag', 'gj'], ['am'], ['ag']], [['am'], ['am'], ['ag', 'gj'], []], [['am'], ['am'], ['am'], []],
    [[], ['am'], ['ap'], ['ao']], [['am'], ['am', 'ag'], ['am', 'ag', 'gj'], []], [['am'], [], ['ag'], []]];
  var HI = [[['sam'], ['gate'], ['model'], ['gate']], [['app'], ['model'], ['gate'], ['jobs']], [['model'], ['model'], ['model'], ['model']],
    [['app'], ['model'], ['openai'], ['ollama']], [['model'], ['gate'], ['gate'], ['app']], [['model'], ['app'], ['gate'], ['gate']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var three = s === 3, local = s === 4, check = !three;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      sa: D.Connect(O.sam, O.app, { id: 'sa', variant: v('sa') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') })
    };
    if (check) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gj = D.Connect(O.gate, O.jobs, { id: 'gj', variant: v('gj') });
    }
    if (three) {
      L.ap = D.Connect(O.app, O.openai, { id: 'ap', heads: 'both', variant: v('ap') });
      L.ao = D.Connect(O.app, O.ollama, { id: 'ao', heads: 'both', variant: v('ao') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the check: open when the reply passes, closed when it fails
    var open = (s === 0 && b === 1) || (s === 1 && b >= 2) || (s === 4 && b >= 2) || (s === 5 && b < 2);
    var ents =
      (check ? D.Cylinder({ x: O.jobs.x, y: O.jobs.y, mat: 'purple', icon: 'database' }) : '') +
      (three ? D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'green', highlight: hi.ollama, glow: hi.ollama }) : '') +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', highlight: hi.sam }) +
      (check ? D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, mat: local ? 'green' : 'blue', highlight: hi.model, glow: hi.model }) +
      (three ? D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, glow: hi.openai }) : '');
    var names = { sam: 'Sam', app: 'Your code', model: local ? 'Ollama (your Mac)' : 'Claude' };
    if (check) { names.gate = s === 0 ? 'json.loads' : s === 5 ? 'Business rules' : 'Pydantic check'; names.jobs = 'Payment jobs'; }
    if (three) { names.openai = 'OpenAI'; names.ollama = 'Ollama'; }
    var over = Object.keys(names).map(function (k) {
      var o = O[k], y = G.under(o), x = o.x;
      if (check && k === 'app') y = -52;
      if (k === 'gate') { x = -28; y = 100; }  // the gate arm lies under your code, so both names move: yours on top, the check's clear of the queue
      if (k === 'jobs') y = 161;  // clear of the queue's drum
      if (k === 'model' && local) x = 200;  // the long name stays clear of the link to your code
      return P({ x: x, y: y, text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k, max) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: max || 220, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(SAM_SAY, 'Please pay 120.50 on 20 November.', 'ask', 'br', 0);
      over += note(TOP2, 'prompt: "reply in JSON"', 'violet', 0);
      if (b === 1) { over += say(BOT_SAY, GOOD, 'bot', 'bl', 1, 230); over += note(MR, 'most replies parse', 'mint', 1); }
      if (at(2)) over += say(BOT_SAY, 'Sure! Here it is: ' + GOOD, 'bot', 'bl', 2, 230);
      if (at(3)) { over += note(MR, 'json.loads: Expecting value', 'danger', 3); over += note(ML, '1 in 50 fails: many a day', 'sand', 3); }
      if (now(0)) { go('sa', 'm', 'msg', { duration: 1000 }); go('am', 'q', 'req', { duration: 1100, delay: 1000 }); }
      if (now(1)) { go('am', 'r', 'back', { back: true, duration: 1000 }); go('ag', 'o', 'back', { duration: 900, delay: 1000 }); go('gj', 'j', 'write', { duration: 900, delay: 1900 }); }
      if (now(2)) go('am', 'r', 'back', { back: true, duration: 1100 });
      if (now(3)) go('ag', 'x', 'poison', { duration: 1000 });
    }
    if (s === 1) {
      over += note(TOPC, 'schema: amount is a number, due_date is a string', 'violet', 0);
      if (at(1)) over += say(BOT_SAY, GOOD, 'bot', 'bl', 1, 230);
      if (at(1)) over += note(NR, 'no sentence, no code fence', 'mint', 1);
      if (at(2)) over += note(NL, 'a typed PaymentRequest', 'mint', 2);
      if (at(3)) over += note(NR2, 'the same shape, every reply', 'mint', 3);
      if (now(0)) go('am', 'q', 'req', { duration: 1100 });
      if (now(1)) go('am', 'r', 'back', { back: true, duration: 1100 });
      if (now(2)) { go('ag', 'o', 'back', { duration: 900 }); go('gj', 'j', 'write', { duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      over += note(UL, 'so far: {"amount": ', 'ink', 0);
      over += note(TOP2, 'each step: score every next token', 'violet', 0);
      if (at(1)) over += note(ML, '42: allowed', 'mint', 1);
      if (at(2)) over += note(MR, '"about": blocked, chance 0', 'danger', 2);
      if (at(3)) over += note(UR, 'first call: build the grammar · cached 24 h', 'sand', 3);
      if (now(0)) go('am', 'q', 'req', { duration: 1100 });
      if (b === 1 || b === 2) go('am', 't', 'back', { back: true, duration: 1000 });
    }
    if (s === 3) {
      over += note(CL, 'class PaymentRequest(BaseModel)', 'ink', 0);
      if (at(1)) over += note(CR, 'messages.parse, then parsed_output', 'violet', 1);
      if (at(2)) over += note(PR, 'responses.parse, then output_parsed', 'violet', 2);
      if (at(3)) over += note(PL, 'the schema goes in format', 'violet', 3);
      if (now(1)) { go('am', 'q', 'req', { duration: 1000 }); go('am', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
      if (now(2)) { go('ap', 'q', 'req', { duration: 1000 }); go('ap', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
      if (now(3)) { go('ao', 'q', 'req', { duration: 1000 }); go('ao', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
    }
    if (s === 4) {
      over += note(TOP2, 'the schema in the system prompt · temperature 0', 'violet', 0);
      if (b < 2) over += say(BOT_SAY, '{"amount": 120.5}', 'bot', 'bl', 0, 230);
      else over += say(BOT_SAY, GOOD, 'bot', 'bl', 2, 230);
      if (b === 1) over += note(JL, 'ValidationError: due_date required', 'danger', 1);
      if (at(2)) over += note(TOP, 'try 2 passes', 'mint', 2);
      if (at(3)) over += note(JL, 'MAX_TRIES = 3 · log every retry', 'sand', 3);
      if (now(0)) { go('am', 'q', 'req', { duration: 1000 }); go('am', 'r', 'back', { back: true, duration: 1000, delay: 1100 }); }
      if (now(1)) { go('ag', 'o', 'back', { duration: 900 }); go('am', 'x', 'poison', { duration: 1100, delay: 1000 }); }
      if (now(2)) { go('am', 'r', 'back', { back: true, duration: 1000 }); go('ag', 'o', 'back', { duration: 900, delay: 1000 }); go('gj', 'j', 'write', { duration: 900, delay: 1900 }); }
    }
    if (s === 5) {
      over += say(BOT_SAY, '{"amount": -120.5, "due_date": "2025-11-20"}', 'bot', 'bl', 0, 230);
      over += note(KR1, 'schema: ok', 'mint', 0);
      if (at(1)) { over += note(KR2, 'refusal: HTTP 200, still billed', 'sand', 1); over += note(KR3, 'max_tokens: JSON cut off · Pay_Bill, not pay_bill', 'sand', 1); }
      if (at(2)) { over += note(KL1, 'amount must be above zero', 'danger', 2); over += note(KL2, 'pay_date is in the past', 'danger', 2); }
      if (at(3)) over += note(KL3, 'log the raw text next to the object', 'ink', 3);
      if (now(0)) go('am', 'r', 'back', { back: true, duration: 1100 });
      if (now(2)) go('ag', 'x', 'back', { duration: 1000 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. Sam, a customer, stands to the upper left and the model sits to the upper right. A check in your code, drawn as a barrier, stands to the lower left of your code, with a queue of payment jobs behind it. In the providers step, OpenAI sits to the lower right and Ollama to the lower left.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var parse = s === 0 ? (b === 0 ? ['Not known yet', 'warn'] : b === 1 ? ['This time, yes', 'warn'] : ['No: a sentence came first', 'bad'])
      : s === 1 ? (b === 0 ? ['Not known yet', 'warn'] : ['Yes, every time', 'good'])
      : s === 4 ? (b === 0 ? ['No: due_date is absent', 'bad'] : b === 1 ? ['Not yet: retry with the error', 'warn'] : ['Yes, on try 2', 'good'])
      : s === 5 && b === 1 ? ['Not on a refusal or cut-off JSON', 'warn'] : ['Yes, every time', 'good'];
    var shape = s === 0 ? ['Only a polite request', 'bad'] : s === 1 ? ['A JSON schema', 'good'] : s === 2 ? ['Constrained decoding', 'good']
      : s === 3 ? ['One Pydantic class', 'good'] : s === 4 ? ['Validate and retry', b < 2 ? 'warn' : 'good'] : ['The schema', 'good'];
    var vals = s < 5 ? ['Nobody checks them yet', 'warn'] : b < 2 ? ['No: below zero, in the past', 'bad'] : ['Caught by business rules', 'good'];
    return [['Can code parse the reply?', parse[0], parse[1]], ['What holds the shape?', shape[0], shape[1]], ['Are the values right?', vals[0], vals[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d4', title: 'Structured JSON output', level: 'Beginner',
    legend: [['email', '#efb041', 1], ['request', '#f3b47f'], ['reply', '#9fd28f'], ['payment job', '#5d5466', 1], ['error', '#e5534b', 1]],
    viewBox: [-440, -186, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
