/* pyd7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd7 · Build: a bill-summary CLI: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: cli.py (an App). The payments file (Docs), or uv (a Tool), sits 12 cells up U. models.py (a Form), or an
   output (a Receipt), sits 12 cells up V (clear of the gate's arm). summary.py, or another output (a Receipt), sits 12 cells down -V (all four spokes 12 cells). client.py
   (a Gate) sits 7 cells down U, and the fake API (a Tool) 7 cells more (5 left no room for an arrowhead). The rows step puts a Signpost 6 cells down U, with
   routes of 8 cells to the skipped rows (V) and the valid rows (U), as Receipts.
   The stage centre is the hub (x -84): the files stand in a diamond round it. Notes stand in two columns 280 px either
   side of the hub, at the corner of the spoke they belong to (TOP, LOW) or as pairs on one row; a step's odd note stands
   on the centre line.
   Each step is a run of beats (content/pyd7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    app: G.app(-84, -14), nwD: G.docs(-252, -98), nwT: G.tool(-252, -98),
    neF: G.form(84, -98), neR: G.receipt(84, -98), swR: G.receipt(-252, 70),
    gate: G.gate(14, 35), seT: G.tool(112, 84), seR: G.receipt(84, 70),
    or: G.signpost(0, 28), up: G.receipt(112, -28), dn: G.receipt(112, 84)
  };
  var CX = -84, LX = CX - 280, RX = CX + 280, TOP = [-142, -114], LOW = 184, MID = [-40, -10];
  var STEPS = [
    { t: 'Four files, one job each', short: 'uv', sec: 0 },
    { t: 'uv init, add, run', short: 'Rows', sec: 1 },
    { t: 'Two bad rows skipped, eight summed', short: 'The post', sec: 2 },
    { t: 'A post with retries, through a mock', short: 'Streams', sec: 3 },
    { t: 'Problems to stderr, the report to stdout', short: 'The key', sec: 4 },
    { t: 'The same file, the same key', short: '', sec: 4 }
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
    var tool = function (o, text, hi, tone) { put(o, D.Tool({ x: o.x, y: o.y, highlight: hi })); name(o, text, tone || (hi ? 'mint' : 'plain')); };
    var rec = function (o, total, text, hi, tone, lines, fade) { put(o, D.Receipt({ x: o.x, y: o.y, lines: lines || 2, total: total, highlight: hi }), fade); name(o, text, tone || (hi ? 'mint' : 'plain')); };
    var gate = function (hi, text, state) {
      put(O.gate, D.Gate({ x: O.gate.x, y: O.gate.y, state: state || 'open', highlight: hi }));
      over += P({ x: O.gate.x - 46, y: O.gate.y + 67, text: text, tone: hi ? 'mint' : 'plain' });
    };

    if (s === 0) {  // four files
      link('da', O.nwD, O.app, {}); link('ma', O.neF, O.app, { variant: 'dashed' }); link('as', O.app, O.swR, {});
      link('ag', O.app, O.gate, {}); link('gt', O.gate, O.seT, {});
      docs('payments.json', now(0));
      put(O.neF, D.Form({ x: O.neF.x, y: O.neF.y, title: 'models', rows: [{ label: 'Payment' }, { label: 'Summary' }], highlight: now(1) }));
      name(O.neF, 'models.py', now(1) ? 'mint' : 'plain');
      app('cli.py', now(3));
      rec(O.swR, '$1,777.45', 'summary.py', now(2), null, 3);
      gate(now(3), 'client.py');
      tool(O.seT, 'the fake API', now(3));
      // each file's job at the corner of its spoke: payments.json NW, models.py NE, summary.py SW, client.py SE
      nt(LX, TOP[0], '10 rows of fake bill payments', 'sand', 0);
      if (at(1)) nt(RX, TOP[0], 'the shapes: Payment, Summary', 'violet', 1);
      if (at(2)) nt(LX, LOW, 'the logic: check rows, add totals', 'violet', 2);
      if (at(3)) nt(RX, LOW, 'only client.py touches the network', 'mint', 3);
      if (now(0)) go('da', 'w', 'write', { duration: 1400 });
      if (now(1)) go('ma', 'm', 'msg', { back: true });
      if (now(2)) go('as', 's', 'write');
      if (now(3)) { go('ag', 'q', 'req', { duration: 900 }); go('gt', 'r', 'req', { duration: 900, delay: 1000 }); }
    }
    if (s === 1) {  // uv init, add, run
      link('ta', O.nwT, O.app, {}); link('ap', O.app, O.neR, { variant: at(1) ? 'solid' : 'off' });
      link('al', O.app, O.swR, { variant: at(1) ? 'solid' : 'off' }); link('ar', O.app, O.seR, { variant: at(3) ? 'solid' : 'off' });
      tool(O.nwT, 'uv', now(0) || now(1));
      app('pya/billsum', now(0));
      rec(O.neR, 'deps', 'pyproject.toml', now(1) || now(2), null, 3, !at(1));
      rec(O.swR, 'lock', 'uv.lock', now(1), null, 3, !at(1));
      rec(O.seR, 'Hello', at(3) ? 'Hello from billsum!' : 'the greeting', now(3), null, 2, !at(3));
      // the uv commands by uv and uv.lock (left), the project entries by pyproject.toml and the greeting (right)
      nt(LX, TOP[0], 'uv init --python 3.13 --no-workspace', 'violet', 0);
      if (at(1)) nt(LX, LOW, 'uv add pydantic httpx · uv add --dev pytest', 'violet', 1);
      if (at(2)) nt(RX, TOP[0], '[project.scripts] billsum = "billsum:main"', 'sand', 2);
      if (at(3)) nt(RX, LOW, 'uv run billsum', 'mint', 3);
      if (now(0)) go('ta', 'i', 'write', { duration: 1400 });
      if (now(1)) { go('ap', 'p', 'write'); go('al', 'l', 'write', { delay: 300 }); }
      if (now(3)) go('ar', 'h', 'back', { duration: 1400 });
    }
    if (s === 2) {  // bad rows skipped, good rows summed
      link('fa', O.nwD, O.app, {}); link('ao', O.app, O.or, {});
      link('ou', O.or, O.up, { variant: at(1) ? 'solid' : 'off' }); link('od', O.or, O.dn, { variant: at(3) ? 'solid' : 'off' });
      docs('payments.json', now(0));
      app('load_payments', now(0));
      put(O.or, D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: 'skip', on: at(1) }, { dir: 'U', label: 'valid', on: at(3) }], highlight: now(1) || now(2) || now(3) }));
      over += P({ x: O.or.x - 40, y: O.or.y + 70, text: 'model_validate(row)', tone: b > 0 ? 'mint' : 'plain' });  // clear of the signpost's base
      rec(O.up, now(1) ? 'row 9' : '2 rows', now(1) ? 'row 9' : 'rows 9 and 10', now(1) || now(2), now(1) || now(2) ? 'danger' : null, 2, !at(1));
      rec(O.dn, '$1,777.45', '8 valid', now(3), null, 3, !at(3));
      // the loop on the centre line, the two bad rows face each other, then the two results
      nt(CX, TOP[0], 'enumerate(rows, start=1)', 'violet', 0);
      if (at(1)) nt(LX, TOP[1], 'row 9: bad amount', 'danger', 1);
      if (at(2)) nt(RX, TOP[1], 'row 10: three bad fields', 'danger', 2);
      if (at(3)) { nt(LX, TOP[1] + 28, '8 valid, 2 skipped', 'mint', 3); nt(RX, TOP[1] + 28, 'settled total: $1,777.45', 'mint', 3); }
      if (now(0)) go('fa', 'w', 'write', { duration: 1400 });
      if (now(1) || now(2)) { go('ao', 'a', 'req', { duration: 800 }); go('ou', 'x', 'poison', { duration: 900, delay: 800 }); }
      if (now(3)) { go('ao', 'a', 'req', { duration: 800 }); go('od', 'g', 'back', { duration: 900, delay: 800 }); }
    }
    if (s === 3) {  // a post with retries, through a mock
      var ok = at(2);
      link('ag', O.app, O.gate, {}); link('gt', O.gate, O.seT, {});
      link('aw', O.app, O.swR, { variant: at(1) ? 'solid' : 'off' }); link('ap', O.app, O.neR, { variant: at(3) ? 'solid' : 'off' });
      app('a test', now(3));
      gate(now(0) || now(1) || now(2), 'post_summary');
      tool(O.seT, now(1) ? 'MockTransport: 503' : ok ? 'MockTransport: 201' : 'MockTransport', b > 0, now(1) ? 'danger' : null);
      rec(O.swR, '[0.2]', 'the fake sleep: waits [0.2]', now(1), null, 2, !at(1));
      rec(O.neR, '4 passed', '4 passed', now(3), null, 2, !at(3));
      // the call over the stage, the retry (by the fake sleep) faces the success (by the mock), the moral under the stage
      nt(CX, TOP[0], 'post_summary(client, url, summary, key, sleep=…)', 'violet', 0);
      if (at(1)) nt(LX, TOP[1], '503 → wait 0.2 s, no real wait', now(1) ? 'danger' : 'plain', 1);
      if (at(2)) nt(RX, TOP[1], '201 · the same Idempotency-Key', 'mint', 2);
      if (at(3)) nt(CX, LOW, 'no network at all', 'mint', 3);
      if (now(0)) go('ag', 'q', 'req');
      if (now(1)) { go('ag', 'q', 'req', { duration: 800 }); go('gt', 'g', 'req', { duration: 800, delay: 800 }); go('gt', 'e', 'poison', { back: true, duration: 800, delay: 1600 }); go('aw', 'w', 'write', { delay: 2400 }); }
      if (now(2)) { go('ag', 'q', 'req', { duration: 800 }); go('gt', 'g', 'req', { duration: 800, delay: 800 }); go('gt', 'o', 'back', { back: true, duration: 800, delay: 1600 }); }
      if (now(3)) go('ap', 'p', 'back');
    }
    if (s === 4) {  // two streams
      link('ae', O.app, O.swR, {}); link('ao', O.app, O.neR, { variant: at(1) ? 'solid' : 'off' });
      app('cli.py: main()', now(0) || now(1));
      rec(O.swR, 'row 9', 'stderr: the skipped rows', now(0), now(0) ? 'danger' : null, 2);
      rec(O.neR, '{ }', 'stdout: the report', now(1) || now(2) || now(3), null, 3, !at(1));
      // stderr faces stdout beside the stage, the pipe faces the rule under them
      nt(LX, MID[0], 'print(msg, file=sys.stderr)', 'danger', 0);
      if (at(1)) nt(RX, MID[0], 'print(report)', 'mint', 1);
      if (at(2)) nt(LX, MID[1], '--json | python3 -m json.tool', 'violet', 2);
      if (at(3)) nt(RX, MID[1], 'only stdout: valid JSON', 'mint', 3);
      if (now(0)) go('ae', 'e', 'poison');
      if (now(1) || now(2) || now(3)) go('ao', 'o', 'back');
    }
    if (s === 5) {  // the same file, the same key
      var dup = at(2);
      link('fa', O.nwD, O.app, {}); link('ag', O.app, O.gate, {}); link('gt', O.gate, O.seT, {});
      link('ap', O.app, O.neR, { variant: at(1) ? 'solid' : 'off' });
      docs('payments.json', now(0));
      app('cli.py', now(0));
      gate(now(0) || now(3), 'Idempotency-Key');
      tool(O.seT, 'the fake API', now(1) || now(2));
      rec(O.neR, 'S-0001', 'posted: S-0001', now(1) || now(2), dup ? 'sand' : null, 2, !at(1));
      // the key over the stage, the first post faces the replay, the moral under the stage
      nt(CX, TOP[0], 'key = sha256(the bytes of the file)', 'violet', 0);
      if (at(1)) nt(LX, TOP[1], 'posted: S-0001 (duplicate: False)', 'mint', 1);
      if (at(2)) nt(RX, TOP[1], 'posted: S-0001 (duplicate: True)', 'sand', 2);
      if (at(3)) nt(CX, LOW, 'a replayed file never counts twice', 'mint', 3);
      if (now(0)) go('fa', 'w', 'write', { duration: 1400 });
      if (now(1) || now(2)) { go('ag', 'q', 'req', { duration: 800 }); go('gt', 'g', 'req', { duration: 800, delay: 800 }); go('ap', 'r', 'back', { delay: 1600 }); }
    }
    E.sort(function (a, c) { return a[0] - c[0] || a[1] - c[1]; });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { links: links, ents: E.map(function (e) { return e[2]; }).join(''), packets: pk, over: over, anims: anims,
      label: 'A command-line tool on an isometric floor. A payments file feeds cli.py, a form holds the models, a receipt holds the summary, a gate stands for the client at the edge before a fake API, a signpost splits bad rows from valid ones, two receipts split standard error from standard output, and one key makes a second post a duplicate.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['A file comes in', 'The shapes', 'The logic', 'The call'],
      ['uv init', 'uv add', 'The entry point', 'uv run'],
      ['The loader', 'Row 9', 'Row 10', 'The rest'],
      ['The post', 'A 503', 'A 201', 'The tests'],
      ['A bad row', 'The report', 'A pipe', 'The result'],
      ['The key', 'Post 1', 'Post 2', 'A replay']][s][b];
    var file = s === 0 ? [['payments.json', 'good'], ['models.py', 'good'], ['summary.py', 'good'], ['client.py, cli.py', 'good']][b]
      : s === 1 ? [['A new project', 'good'], ['pyproject.toml', 'good'], ['[project.scripts]', 'good'], ['billsum:main', 'good']][b]
      : s === 2 ? [['summary.py', 'good'], ['models.py rejects it', 'bad'], ['models.py rejects it', 'bad'], ['summary.py', 'good']][b]
      : s === 3 ? [['client.py', 'good'], ['client.py waits', 'warn'], ['client.py', 'good'], ['test_client.py', 'good']][b]
      : s === 4 ? [['stderr', 'warn'], ['stdout', 'good'], ['stdout only', 'good'], ['cli.py', 'good']][b]
      : [['cli.py', 'good'], ['client.py', 'good'], ['client.py', 'good'], ['The server', 'good']][b];
    var ok = s === 0 ? (b < 3 ? ['Not yet', 'warn'] : ['One job each', 'good'])
      : s === 1 ? (b < 3 ? ['Not yet', 'warn'] : ['Yes: a greeting', 'good'])
      : s === 2 ? (b < 3 ? ['Skipped, with a message', 'warn'] : ['Yes: 3 passed', 'good'])
      : s === 3 ? (b === 1 ? ['A retry', 'warn'] : b < 2 ? ['Not yet', 'warn'] : ['Yes: 4 passed', 'good'])
      : s === 4 ? (b < 3 ? ['Two streams', 'good'] : ['Yes: valid JSON', 'good'])
      : (b === 2 ? ['Yes: the same id', 'good'] : b === 3 ? ['Yes: 9 passed', 'good'] : ['Not yet', 'warn']);
    return [['What happens?', ask, 'warn'], ['Which file?', file[0], file[1]], ['Does it pass?', ok[0], ok[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd7', title: 'Build: a bill-summary CLI', level: 'Beginner',
    legend: [['data in', '#efb041', 1], ['a request', '#f3b47f'], ['a good answer', '#9fd28f'], ['an error', '#e5534b', 1]],
    viewBox: [-524, -160, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.34, "beats": [{"t": 0.5, "d": 2.408, "text": "payments.json goes in: 10 rows of fake bill payments."}, {"t": 3.658, "d": 1.761, "text": "models.py holds the shapes: Payment and Summary."}, {"t": 6.169, "d": 3.353, "text": "summary.py checks the rows, and computes the totals."}, {"t": 10.272, "d": 5.768, "text": "client.py posts the summary. cli.py reads the arguments, and prints."}], "rule": ["next", "Rule", "Move on only when the checkpoint passes."]}, {"dur": 19.212, "beats": [{"t": 0.5, "d": 3.469, "text": "uv init --python 3.13 --no-workspace pya/billsum"}, {"t": 4.719, "d": 5.123, "text": "uv add pydantic httpx · uv add --dev pytest"}, {"t": 10.592, "d": 3.25, "text": "[project.scripts]: billsum = \"billsum:main\""}, {"t": 14.592, "d": 3.32, "text": "uv run billsum → Hello from billsum!"}], "rule": ["tip", "Checkpoint", "uv run billsum prints Hello from billsum!"]}, {"dur": 15.91, "beats": [{"t": 0.5, "d": 2.237, "text": "load_payments makes one Payment for each row."}, {"t": 3.487, "d": 2.665, "text": "skipped row 9: bad amount"}, {"t": 6.902, "d": 3.398, "text": "skipped row 10: bad account, payment_id, status"}, {"t": 11.05, "d": 3.56, "text": "payments: 8 valid, 2 skipped · settled total: $1,777.45"}], "rule": ["tip", "Checkpoint", "3 passed for the summary tests."]}, {"dur": 17.4, "beats": [{"t": 0.5, "d": 3.819, "text": "post_summary(client, url, summary, key, sleep=...)"}, {"t": 5.069, "d": 3.909, "text": "The MockTransport answers 503. Wait 0.2 seconds."}, {"t": 9.728, "d": 3.01, "text": "The MockTransport answers 201. The Idempotency-Key stays the same."}, {"t": 13.489, "d": 2.611, "text": "4 passed, with no network."}], "rule": ["insight", "Key idea", "Pass the client in, and the tests never touch the network."]}, {"dur": 15.003, "beats": [{"t": 0.5, "d": 2.312, "text": "print(msg, file=sys.stderr) for each skipped row"}, {"t": 3.562, "d": 1.866, "text": "print(report) goes to standard output."}, {"t": 6.178, "d": 4.18, "text": "--json | python3 -m json.tool reads only stdout."}, {"t": 11.108, "d": 2.595, "text": "So the JSON stays valid."}], "rule": ["warn", "Rule", "Print problems with file=sys.stderr."]}, {"dur": 14.541, "beats": [{"t": 0.5, "d": 2.895, "text": "key = sha256(the bytes of the file)"}, {"t": 4.145, "d": 2.071, "text": "posted: S-0001 (duplicate: False)"}, {"t": 6.967, "d": 3.361, "text": "posted: S-0001 (duplicate: True)"}, {"t": 11.078, "d": 2.163, "text": "A replayed file never counts twice."}], "rule": ["tip", "Analogy", "A small batch job on a payments platform, with the network at the edge."]}]} };
  window.LESSON_STAGE = keep;
})();
