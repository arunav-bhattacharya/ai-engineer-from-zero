/* pyd5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd5 · Errors, HTTP and async: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: your Python script (an App). The amounts file (Docs) sits 10 cells up U. The try step puts a Signpost 6 cells
   down U, with routes of 8 cells to the skipped row (V) and to the total (U), as Receipts. The fake API (a Tool) sits
   10 cells down U; the error classes (a Form) and a status (a Receipt) sit 10 cells up V; the traceback or a status sits
   10 cells down -V. The with step puts the timer (a Gate) 5 cells down U, then its report (a Receipt) 5 cells more.
   The stage centre is x -20, as in the other pyd lessons. Notes stand in two columns 270 px either side of it, on the top
   band or beside the objects, as pairs on one row (the except line faces the else line); a code block or a traceback
   keeps its lines together in one column, and a step's odd note stands on the centre line.
   Each step is a run of beats (content/pyd5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    app: G.app(-84, -14), nwD: G.docs(-224, -84),
    neF: G.form(56, -84), neR: G.receipt(56, -84), swR: G.receipt(-224, 56),
    seT: G.tool(56, 56), seR: G.receipt(56, 56),
    or: G.signpost(0, 28), up: G.receipt(112, -28), dn: G.receipt(112, 84), gate: G.gate(-14, 21)
  };
  var CX = -20, LX = CX - 270, RX = CX + 270, TOP = [-160, -132, -104], MID = [-40, -10, 20, 50];
  var STEPS = [
    { t: 'Skip the bad row', short: 'raise', sec: 0 },
    { t: 'Raise your own error, with its cause', short: 'with', sec: 1 },
    { t: 'with always cleans up', short: 'httpx', sec: 2 },
    { t: 'One call, with a timeout', short: 'Retry', sec: 3 },
    { t: 'Retry the 503, never the 422', short: 'async', sec: 4 },
    { t: 'Three calls in one second', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {}, E = [], over = '', pk = '', anims = [];
    var link = function (id, a, c, o) { L[id] = D.Connect(a, c, Object.assign({ id: id }, o || {})); };
    var put = function (o, svg, fade) { E.push([o.y, o.x, fade ? '<g opacity=".4">' + svg + '</g>' : svg]); };
    var name = function (o, text, tone) { over += P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var nt = function (x, y, text, tone, k) { over += note(x, y, text, tone, k); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var app = function (text, hi, tone) { put(O.app, D.App({ x: O.app.x, y: O.app.y, highlight: hi })); name(O.app, text, hi ? (tone || 'mint') : 'plain'); };
    var docs = function (text, hi) { put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: hi })); name(O.nwD, text, hi ? 'mint' : 'plain'); };
    var api = function (text, hi, tone) { put(O.seT, D.Tool({ x: O.seT.x, y: O.seT.y, highlight: hi })); name(O.seT, text, tone || (hi ? 'mint' : 'plain')); };
    var rec = function (o, total, text, hi, tone, lines, fade, enter) { put(o, D.Receipt({ x: o.x, y: o.y, lines: lines || 2, total: total, highlight: hi, enter: enter }), fade); name(o, text, tone || (hi ? 'mint' : 'plain')); };

    if (s === 0) {  // try, except, else, finally
      link('fa', O.nwD, O.app, {}); link('ao', O.app, O.or, {});
      link('ou', O.or, O.up, { variant: at(1) ? 'solid' : 'off' }); link('od', O.or, O.dn, { variant: at(2) ? 'solid' : 'off' });
      app('errors_demo.py', now(1) || now(3));
      docs('raw_amounts', now(0));
      put(O.or, D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: 'except', on: at(1) }, { dir: 'U', label: 'else', on: at(2) }], highlight: now(1) || now(2) }));
      over += P({ x: O.or.x - 40, y: O.or.y + 70, text: 'try: float(text)', tone: now(1) ? 'mint' : 'plain' });  // clear of the signpost's base
      rec(O.up, 'skip', "skip 'abc', skip ''", now(1), now(1) ? 'danger' : null, 2, !at(1));
      rec(O.dn, '144.19', at(3) ? 'total 144.19' : 'the total', now(2) || now(3), null, 3, !at(2));
      // the input on the centre line; the except line faces the else line; finally on the side with fewer objects
      nt(CX, TOP[0], '"84.20", "abc", "", "59.99"', 'sand', 0);
      if (at(1)) nt(LX, MID[2], "ValueError: could not convert 'abc'", 'danger', 1);
      if (at(2)) nt(RX, MID[2], 'else: total += amount', 'mint', 2);
      if (at(3)) nt(LX, MID[3], 'finally: checked, for every value', 'violet', 3);
      if (now(0)) go('fa', 'w', 'write', { duration: 1400 });
      if (now(1)) { go('ao', 'a', 'req', { duration: 800 }); go('ou', 'x', 'poison', { duration: 900, delay: 800 }); }
      if (now(2) || now(3)) { go('ao', 'a', 'req', { duration: 800 }); go('od', 'g', 'back', { duration: 900, delay: 800 }); }
    }
    if (s === 1) {  // raise your own, from e
      link('fa', O.nwD, O.app, {}); link('ca', O.neF, O.app, { variant: 'dashed' }); if (at(1)) link('at', O.app, O.swR, {});
      app('raise_demo.py', now(1));
      docs('"abc"', false);
      put(O.neF, D.Form({ x: O.neF.x, y: O.neF.y, title: 'errors', rows: [{ label: 'PaymentError' }, { label: 'InvalidAmount' }], highlight: now(0), enter: now(0) }));
      name(O.neF, 'your error classes', now(0) ? 'mint' : 'plain');
      if (at(1)) rec(O.swR, '2 errors', 'the traceback', now(2) || now(3), now(2) || now(3) ? 'violet' : null, 4, false, now(1));
      // the code faces the traceback it prints, both on the top band; the traceback keeps its three lines in order
      nt(LX, TOP[0], 'class InvalidAmount(PaymentError):', 'violet', 0);
      if (at(1)) nt(LX, TOP[1], "raise InvalidAmount(\"not a number: 'abc'\") from e", 'mint', 1);
      if (at(2)) nt(RX, TOP[0], "ValueError: could not convert … 'abc'", 'sand', 2) + nt(RX, TOP[1], 'The above exception was the direct cause…', 'plain', 2);
      if (at(3)) nt(RX, TOP[2], "InvalidAmount: not a number: 'abc'   ← read first", 'danger', 3);
      if (now(1)) { go('fa', 'w', 'poison', { duration: 1000 }); go('at', 'e', 'poison', { delay: 1000 }); }
      if (now(0)) go('ca', 'c', 'write', { back: true });
    }
    if (s === 2) {  // with: set-up, block, clean-up
      var fail = now(2);
      link('ag', O.app, O.gate, {}); link('gr', O.gate, O.seR, {});
      if (at(3)) link('fa', O.nwD, O.app, { variant: 'dashed' });
      app('timer.py', now(0));
      put(O.gate, D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: now(0) || now(1) }));
      over += P({ x: O.gate.x - 46, y: O.gate.y + 67, text: 'with timed("sleep"):', tone: now(0) ? 'mint' : 'plain' });
      rec(O.seR, fail ? '0 ms' : '200 ms', fail ? 'failing block took 0 ms' : at(1) ? 'sleep took 200 ms' : 'the report', at(1), null, 2, !at(1));
      if (at(3)) docs('a file: closed? True', true);
      // the definition over the stage, the good run faces the failing run, the other uses under the stage
      nt(CX, TOP[0], '@contextmanager', 'violet', 0); nt(CX, TOP[1], 'def timed(label): start … try: yield … finally: print', 'plain', 0);
      if (at(1)) nt(LX, MID[2], 'time.sleep(0.2) → sleep took 200 ms', 'mint', 1);
      if (at(2)) nt(RX, MID[2], 'the block raises → the timer still prints', 'danger', 2);
      if (at(3)) nt(CX, 172, 'with open(path) · with httpx.Client()', 'violet', 3);
      if (now(0) || now(1)) { go('ag', 's', 'req', { duration: 900 }); go('gr', 'r', 'back', { duration: 900, delay: 1100 }); }
      if (fail) { go('ag', 's', 'poison', { duration: 900 }); go('gr', 'r', 'back', { duration: 900, delay: 1100 }); }
    }
    if (s === 3) {  // one call, with a timeout
      link('ap', O.app, O.seT, {}); if (at(1)) link('as', O.app, O.neR, {});
      app('http_demo.py', false);
      api('fake API · 127.0.0.1:8765', now(0) || now(3), now(3) ? 'danger' : null);
      if (at(1)) rec(O.neR, now(1) ? 'settled' : now(2) ? '404' : 'timeout', now(1) ? 'P-1001: settled' : now(2) ? 'HTTPStatusError: 404' : 'ReadTimeout', true, now(1) ? 'mint' : 'danger');
      // the client and the good call face the two calls that fail
      nt(LX, MID[0], 'httpx.Client(base_url=…, timeout=2.0)', 'violet', 0);
      if (at(1)) nt(LX, MID[1], 'GET /status/P-1001 → 200', 'mint', 1);
      if (at(2)) nt(RX, MID[0], 'GET /status/P-9999 → 404 · raise_for_status()', 'danger', 2);
      if (at(3)) nt(RX, MID[1], 'GET /slow, timeout=1.0 → ReadTimeout', 'danger', 3);
      if (now(1)) { go('ap', 'q', 'req'); go('ap', 'a', 'back', { back: true, delay: 1200 }); }
      if (now(2)) { go('ap', 'q', 'req'); go('ap', 'a', 'poison', { back: true, delay: 1200 }); }
      if (now(3)) go('ap', 'q', 'req', { duration: 2400 });
    }
    if (s === 4) {  // retry with backoff
      var bad = now(3);
      link('ap', O.app, O.seT, { variant: bad ? 'dashed' : 'solid' }); link('al', O.app, O.swR, {});
      app('retry_http.py', false);
      api(bad ? 'the API: 422' : at(2) ? 'the API: 200' : 'the API: 503', true, bad || !at(2) ? 'danger' : 'mint');
      rec(O.swR, bad ? 'raised' : at(2) ? 'call 3' : 'attempt ' + (b + 1), bad ? 'raise at once' : at(2) ? 'success' : 'attempt ' + (b + 1) + ': HTTP 503', true, bad ? 'danger' : at(2) ? 'mint' : 'sand', 3);
      // the two retries face the two endings, high, so the stage stays level with the receipt below
      nt(LX, -130, 'attempt 1: HTTP 503 · wait 0.2 s', now(0) ? 'danger' : 'plain', 0);
      if (at(1)) nt(LX, -100, 'attempt 2: HTTP 503 · wait 0.4 s', now(1) ? 'danger' : 'plain', 1);
      if (at(2)) nt(RX, -130, "success: {'ok': True, 'call': 3}", 'mint', 2);
      if (at(3)) nt(RX, -100, '422: no retry · a bad request stays bad', 'danger', 3);
      if (b < 3) { go('ap', 'q', 'req'); go('ap', 'a', at(2) ? 'back' : 'poison', { back: true, delay: 1200 }); go('al', 'r', 'write', { delay: 2400 }); }
      if (bad) { go('ap', 'q', 'req'); go('ap', 'a', 'poison', { back: true, delay: 1200 }); }
    }
    if (s === 5) {  // three calls at once
      var par = at(2);
      link('a1', O.app, O.neR, {}); link('a2', O.app, O.seR, {}); link('a3', O.app, O.swR, {});
      app('async_demo.py', now(1), 'violet');
      var done = now(3) || now(0);
      rec(O.neR, 'settled', 'P-1001: settled', done, null, 2, false);
      rec(O.seR, 'pending', 'P-1002: pending', done, null, 2, false);
      rec(O.swR, 'unknown', 'P-9999: unknown', done, null, 2, false);
      // the timing and the gather (left, one object) face the coroutine (right, two objects), on the top band
      nt(LX, TOP[0], now(0) ? 'one by one: 3.0 s' : par ? 'gather: 1.0 s' : 'async def · await', now(0) ? 'danger' : par ? 'mint' : 'violet', b);
      if (at(1)) { nt(RX, TOP[0], 'async def fetch(client, s):', 'violet', 1); nt(RX, TOP[1], '    await client.get(…)', 'violet', 1); }
      if (at(2)) nt(LX, TOP[1], 'await asyncio.gather(f(1), f(2), f(3))', 'mint', 2);
      if (at(3)) nt(LX, TOP[2], 'results [1.0, 1.0, 1.0]', 'mint', 3);
      if (now(0)) { go('a1', 'x', 'req', { duration: 900 }); go('a2', 'y', 'req', { duration: 900, delay: 1000 }); go('a3', 'z', 'req', { duration: 900, delay: 2000 }); }
      if (par) { go('a1', 'x', 'req', { duration: 1100 }); go('a2', 'y', 'req', { duration: 1100 }); go('a3', 'z', 'req', { duration: 1100 }); }
    }
    E.sort(function (a, c) { return a[0] - c[0] || a[1] - c[1]; });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { links: links, ents: E.map(function (e) { return e[2]; }).join(''), packets: pk, over: over, anims: anims,
      label: 'A Python script on an isometric floor. A signpost splits a bad amount from the good ones, a form lists your error classes and a receipt holds a traceback with its cause, a gate stands for a with block that always reports, a tool stands for a fake payments API that answers, fails and times out, retries back off, and three status calls run at once.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['Four amounts', 'The bad one', 'The good ones', 'Every value'],
      ['Your classes', 'raise … from e', 'The traceback', 'Bottom up'],
      ['The set-up', 'The block', 'A failure', 'Files, clients'],
      ['The fake API', 'A known id', 'An unknown id', 'A slow answer'],
      ['Attempt 1', 'Attempt 2', 'Attempt 3', 'A 422'],
      ['One by one', 'async, await', 'gather', 'The result']][s][b];
    var py = s === 0 ? [['Reads text', 'good'], ['ValueError', 'bad'], ['else adds them', 'good'], ['finally runs', 'good']][b]
      : s === 1 ? [['Your own family', 'good'], ['Chains the cause', 'good'], ['Shows both errors', 'good'], ['Last line first', 'good']][b]
      : s === 2 ? [['Starts the timer', 'good'], ['Prints 200 ms', 'good'], ['Prints anyway', 'good'], ['Closes them', 'good']][b]
      : s === 3 ? [['Listens on 8765', 'good'], ['200: settled', 'good'], ['HTTPStatusError', 'bad'], ['ReadTimeout', 'bad']][b]
      : s === 4 ? [['503: wait 0.2 s', 'warn'], ['503: wait 0.4 s', 'warn'], ['200: success', 'good'], ['Raises at once', 'bad']][b]
      : [['3.0 s', 'bad'], ['Marks the waits', 'good'], ['Overlaps the waits', 'good'], ['1.0 s', 'good']][b];
    var ok = s === 0 ? (b === 1 ? ['One row skipped', 'warn'] : ['Yes', 'good'])
      : s === 1 ? ['Yes: the cause stays', 'good']
      : s === 2 ? ['Yes: always cleaned up', 'good']
      : s === 3 ? (b < 2 ? ['Yes', 'good'] : ['An error, at once', 'warn'])
      : s === 4 ? (b < 2 ? ['Not yet', 'warn'] : b === 2 ? ['Yes', 'good'] : ['No: and no retry', 'bad'])
      : (b === 0 ? ['Too slow', 'bad'] : ['Yes: in one second', 'good']);
    return [['What happens?', ask, 'warn'], ['What does Python do?', py[0], py[1]], ['Does the screen work?', ok[0], ok[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd5', title: 'Errors, HTTP and async', level: 'Beginner',
    legend: [['a call', '#f3b47f'], ['a good answer', '#9fd28f'], ['an error', '#e5534b', 1], ['data in', '#efb041', 1]],
    viewBox: [-460, -181, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.034, "beats": [{"t": 0.5, "d": 3.601, "text": "raw_amounts holds \"84.20\", \"abc\", \"\" and \"59.99\"."}, {"t": 4.851, "d": 6.311, "text": "try: amount = float(text). For \"abc\", float raises ValueError."}, {"t": 11.913, "d": 4.64, "text": "except ValueError skips the row. else adds the good ones."}, {"t": 17.303, "d": 4.431, "text": "finally runs every time. The total is 144.19."}], "rule": ["next", "Rule", "Keep the try block small. Catch the narrowest error."]}, {"dur": 20.538, "beats": [{"t": 0.5, "d": 5.226, "text": "class PaymentError(Exception), and class InvalidAmount(PaymentError)."}, {"t": 6.476, "d": 2.667, "text": "raise InvalidAmount(\"not a number: 'abc'\") from e"}, {"t": 9.892, "d": 3.587, "text": "The traceback shows both errors: the direct cause, then yours."}, {"t": 14.229, "d": 5.01, "text": "Read it from the bottom up: the type and the message, then the line that raised it."}], "rule": ["tip", "Kotlin twin", "raise is throw, and from e is the cause argument."]}, {"dur": 18.741, "beats": [{"t": 0.5, "d": 2.993, "text": "with timed(\"sleep\"): starts a timer, then runs the block."}, {"t": 4.242, "d": 4.164, "text": "The block sleeps 0.2 seconds. The clean-up prints: sleep took 200 ms."}, {"t": 9.157, "d": 4.113, "text": "A block that raises still gets its clean-up, from the finally after yield."}, {"t": 14.02, "d": 3.421, "text": "with open(path) and with httpx.Client() close in the same way."}], "rule": ["tip", "Kotlin twin", "with works like use { } in Kotlin."]}, {"dur": 22.283, "beats": [{"t": 0.5, "d": 2.941, "text": "The fake API runs on 127.0.0.1:8765."}, {"t": 4.191, "d": 5.074, "text": "GET /status/P-1001 → 200 {'status': 'settled'}"}, {"t": 10.014, "d": 6.191, "text": "GET /status/P-9999 → 404. raise_for_status() turns it into HTTPStatusError."}, {"t": 16.955, "d": 4.028, "text": "A slow endpoint, with timeout=1.0 → ReadTimeout."}], "rule": ["warn", "Rule", "Set the timeout yourself on every client."]}, {"dur": 19.179, "beats": [{"t": 0.5, "d": 4.203, "text": "attempt 1: HTTP 503. Wait 0.2 seconds."}, {"t": 5.453, "d": 4.702, "text": "attempt 2: HTTP 503. Wait 0.4 seconds."}, {"t": 10.905, "d": 1.683, "text": "attempt 3: success: {'ok': True, 'call': 3}"}, {"t": 13.338, "d": 4.541, "text": "A 422 answer raises at once. A bad request stays bad."}], "rule": ["insight", "Key idea", "Retry only timeouts, connection errors, 429 and 5xx, with backoff and a limit."]}, {"dur": 18.983, "beats": [{"t": 0.5, "d": 3.799, "text": "One by one, three calls of one second take 3.0 seconds."}, {"t": 5.049, "d": 4.052, "text": "async def fetch(...) and await client.get(...) mark the waits."}, {"t": 9.851, "d": 5.141, "text": "asyncio.gather(...) starts all three. The event loop runs another call while one waits."}, {"t": 15.742, "d": 1.941, "text": "gather: 1.0 s, results [1.0, 1.0, 1.0]"}], "rule": ["tip", "Analogy", "A cashier who serves the next customer while the first one searches for a card."]}]} };
  window.LESSON_STAGE = keep;
})();
