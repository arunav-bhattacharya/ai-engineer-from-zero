/* w06d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d9 · RAG beyond text: tables, SQL and images: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub of an X, every link 8 cells: Customer -(U)-> App -(U)-> Check (wall 1) -(U)-> Read-only views
   on one line, and LLM -(-V)-> App -(-V, 16)-> Vector index on the other. In steps 5 and 6 a fee table or a picture
   stands on U before the index; the vault with the card table mirrors it beside the views (V, no link: no view exposes it).
   The gold set (step 4) mirrors the vault, on the left (no link). Notes stand in two columns at x -280 and 280 on the
   same rows; a note too wide for a column stands centred above your app (CTOP).
   Each step is a run of beats (content/w06d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cust: G.person(-112, -84), app: G.app(0, -28), llm: G.model(112, -84),
    gate: G.gate(112, 28), db: { x: 224, y: 84, a: 34, t: 30 }, vault: G.vault(336, 28),
    vdb: G.vdb(-224, 84), fee: G.table(-336, 28, 3, 3), pic: G.photo(-336, 28),
    gold: G.table(-336, 28, 3, 3), watch: G.stopwatch(308, 112)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: -300, y: -150 }, TOP = { x: 40, y: -150 }, TOP2 = { x: 40, y: -118 }, CTOP = { x: 0, y: -150 },
    RIGHT = { x: 280, y: -60 }, RIGHT2 = { x: 280, y: -28 }, LOW = { x: 0, y: 150 },
    LEFTUP = { x: -280, y: -60 }, LEFT = { x: -280, y: -10 }, LEFT2 = { x: -280, y: 22 };   // LEFTUP mirrors RIGHT
  var CL = function (i) { return { x: -280, y: -150 + i * 32 }; }, CR = function (i) { return { x: 280, y: -150 + i * 32 }; };   // the two columns
  var NAMES = { cust: 'Customer', app: 'Your app', llm: 'LLM', gate: 'Check (wall 1)', db: 'Read-only views',
    vault: 'payment_methods', vdb: 'Vector index', fee: 'Fee table in a PDF', pic: 'Chart or scan', gold: 'gold.jsonl', watch: '2 s, 50 rows' };
  var STEPS = [
    { t: 'Top k returns a sample', short: 'The schema slice', sec: 0 },
    { t: 'The model sees a slice of the schema', short: 'Four walls', sec: 1 },
    { t: 'Four walls stop dangerous SQL', short: 'Repair and score', sec: 2 },
    { t: 'Errors go back, rows get compared', short: 'Tables in documents', sec: 3 },
    { t: 'A table stays one chunk', short: 'Images', sec: 4 },
    { t: 'Images need captions or page vectors', short: '', sec: 5 }
  ];
  var NB = [4, 3, 4, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['av'], [], ['al', 'ag', 'gd']], [['al'], [], []], [['ag'], ['gd'], ['gd'], ['gd']],
    [['gd', 'al'], ['gd'], []], [[], ['sv'], ['sv']], [[], ['sv'], ['sv'], ['av']]];
  var HI = [[['cust'], ['vdb'], ['llm'], ['db']], [['llm'], ['db'], ['vault']], [['gate'], ['db'], ['db'], ['watch']],
    [['llm'], ['db'], ['gold']], [['fee'], ['fee'], ['vdb']], [['pic'], ['llm'], ['vdb'], ['vdb']]];

  // Step 3 shows the four walls as a stack of layers (iso, on the floor): a query passes them top to bottom.
  // The bottom slab sits on the grid node (-224, 70); 35 px between slabs. One wall lights up per beat.
  function wallStack(b) {
    var W = [['Wall 1: sqlglot allows one SELECT on the three views, and adds a LIMIT', 'blue'],
      ['Wall 2: a read-only connection, mode=ro', 'purple'], ['Wall 3: an authorizer allows reads only', 'green'],
      ['Wall 4: the query stops after 2 seconds, at most 50 rows', 'yellow']];
    var St = { x: -224, y: -35, t: 10, gap: 25, hot: b, side: 'right',
      layers: W.map(function (w, i) { return { name: w[0], mat: w[1], tone: i < b ? 'mint' : 'plain' }; }) };
    var x = St.x, y0 = -154, y1 = G.stackY(St, b) - 4, bad = b === 0;
    var links = '<path id="drop" d="M' + x + ' ' + y0 + ' V' + y1 + '" fill="none" stroke="none"/>';
    var over = P({ x: x, y: -154, text: bad ? 'DELETE FROM payments' : 'SELECT from the model', tone: bad ? 'danger' : 'plain' });
    if (bad) over += '<g class="ido-enter">' + P({ x: x - 120, y: -98, text: 'stopped at wall 1', tone: 'danger' }) + '</g>';
    return { links: links, ents: D.Stack(St), packets: K({ id: 'q', kind: bad ? 'poison' : 'req' }), over: over, anims: [['drop', 'q', { duration: 1100 }]],
      label: 'Four walls as a stack of layers. A query from the model passes them top to bottom. Wall 1: sqlglot allows one SELECT on the three views and adds a LIMIT; it stops a DELETE. Wall 2: a read-only connection. Wall 3: an authorizer allows reads only. Wall 4: the query stops after 2 seconds, and the code reads at most 50 rows.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 2) return wallStack(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasFee = s === 4, hasPic = s === 5, hasGold = s === 3 && b >= 2, hasWatch = s === 2 && b >= 3, src = hasFee ? O.fee : O.pic;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }),
      ag: D.Connect(O.app, O.gate, { id: 'ag', heads: 'both', variant: v('ag') }),
      gd: D.Connect(O.gate, O.db, { id: 'gd', heads: 'both', variant: v('gd') }),
      av: D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: s === 0 || s >= 4 ? v('av') : 'off' }),
      sv: D.Connect(src, O.vdb, { id: 'sv', variant: hasFee || hasPic ? v('sv') : 'off' })
    };
    // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it, over the ring
    var links = Object.keys(L).map(function (k) { return (k === 'sv' && !(hasFee || hasPic)) || k === 'ag' || k === 'gd' ? '' : L[k].svg; }).join('');
    var shut = s === 2 && b === 0;
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null, dim: s >= 1 && s <= 3 }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: shut ? 'closed' : 'open', highlight: hi.gate }) + L.ag.svg + L.gd.svg +
      D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db }) +
      D.Vault({ x: O.vault.x, y: O.vault.y, highlight: hi.vault }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      (hasFee ? D.Table({ x: O.fee.x, y: O.fee.y, rows: 3, cols: 3, hl: b >= 1 ? [0, 1, 2] : [], highlight: hi.fee, enter: b === 0 }) : '') +
      (hasPic ? D.Photo({ x: O.pic.x, y: O.pic.y, highlight: hi.pic, enter: b === 0 }) : '') +
      (hasGold ? D.Table({ x: O.gold.x, y: O.gold.y, rows: 3, cols: 3, status: ['ok', 'ok', 'bad'], highlight: hi.gold, enter: true }) : '') +
      (hasWatch ? D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: .5, highlight: hi.watch, enter: true }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'fee' && !hasFee) || (k === 'pic' && !hasPic) || (k === 'gold' && !hasGold) || (k === 'watch' && !hasWatch)) return '';
      var o = O[k], tone = hi[k] ? 'mint' : k === 'vault' ? 'danger' : 'plain';
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower, clear of it
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var trip = function (a, b2, kind) { go(a, 'q', 'req', { duration: 800 }); go(b2, 'q2', 'req', { duration: 800, delay: 800 });
      go(b2, 'r2', kind || 'back', { duration: 800, back: true, delay: 1600 }); go(a, 'r', kind || 'back', { duration: 800, back: true, delay: 2400 }); };
    if (s === 0) {
      over += say(CUST_SAY, 'How much did I pay last month?', 'ask', 0);
      if (at(1)) over += note(LEFTUP, 'top 3 rows of the 5 that match: a sample', 'violet', 1);
      if (at(2)) over += note(CTOP, 'the sum of 3 rows: a wrong total, said with confidence', 'danger', 2);
      if (at(3)) over += note(RIGHT, 'text-to-SQL: write, run, answer', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('av', 'q', 'req', { duration: 900 }); go('av', 'h', 'heavy', { duration: 900, back: true, delay: 900 }); }
      if (now(3)) { go('al', 'p', 'msg', { duration: 900 }); go('al', 'r', 'back', { duration: 900, back: true, delay: 900 }); trip('ag', 'gd'); }
    }
    if (s === 1) {
      over += note(CL(0), 'v_payments · v_bills · v_accounts', 'sand', 0);
      over += note(CR(0), 'one line per view, real sample values: POSTED', 'mint', 0);
      if (at(1)) over += note(CL(1), 'AutoPay question: only v_accounts', 'violet', 1);
      if (at(2)) over += note(CR(1), 'card digits: no view exposes them', 'danger', 2);
      if (now(0)) go('al', 'p', 'msg');
    }
    if (s === 2) {
      over += note(TOP, 'wall 1: one SELECT, only the three views, a LIMIT', 'mint', 0);
      if (now(0)) over += note(TOP2, 'DELETE FROM payments: stopped at wall 1', 'danger', 0);
      if (at(1)) over += note(RIGHT, 'wall 2: a read-only connection, mode=ro', 'mint', 1);
      if (at(2)) over += note(RIGHT2, 'wall 3: an authorizer allows reads only', 'mint', 2);
      if (at(3)) over += note(TOP2, 'wall 4: the query stops after 2 seconds, at most 50 rows', 'mint', 3);
      if (now(0)) go('ag', 'x', 'poison');
      if (now(1) || now(2)) trip('ag', 'gd');
    }
    if (s === 3) {
      over += note(CL(0), 'try 1 failed: no such column: amount_due', 'danger', 0);
      if (at(1)) over += note(CR(0), 'try 2 ran: City Power · stop after 3 tries', 'mint', 1);
      if (at(2)) over += note(CL(1), 'runs, and wrong: no error comes back', 'danger', 2);
      if (at(2)) over += note(CR(1), 'compare the rows with the gold query', 'mint', 2);
      if (now(0)) { go('gd', 'e', 'poison', { back: true, duration: 900 }); go('al', 'p', 'msg', { duration: 900, delay: 900 }); }
      if (now(1)) trip('ag', 'gd');
    }
    if (s === 4) {
      over += note(CL(1), 'flat text: 2.9% no longer lines up with Debit card', 'danger', 0);
      if (at(1)) over += note(CR(1), 'markdown or HTML · the whole table in one chunk', 'mint', 1);
      if (at(2)) over += note(CTOP, 'a one-line summary on top · data to add up goes to SQL', 'violet', 2);
      if (now(1) || now(2)) go('sv', 'w', 'write');
    }
    if (s === 5) {
      over += note(CL(1), 'charts, scans and screenshots: no text to extract', 'sand', 0);
      if (at(1)) over += note(CR(1), 'caption: a vision model writes a description', 'mint', 1);
      if (at(2)) over += note(CTOP, 'multimodal: images and text in one space · ColPali: a vector per patch', 'violet', 2);
      if (at(3)) over += note(CL(2), 'late interaction: best patch per word', 'mint', 3);   // the extra note: the side with fewer objects
      if (now(1) || now(2)) go('sv', 'w', 'write');
      if (now(3)) { go('av', 'q', 'req', { duration: 900 }); go('av', 'h', 'heavy', { duration: 900, back: true, delay: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your bot, on an isometric floor. A customer asks your app. For data questions, the LLM writes SQL, a check stops dangerous queries, and read-only views return the rows. A vault with card data has no view. On the left, a vector index takes documents, whole tables and captioned images.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s <= 3 ? ['A payments table', 'good'] : s === 4 ? ['A table in a PDF', 'good'] : ['A chart or a scan', 'good'];
    var what = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 3 ? ['Top k rows: a sample', 'bad'] : ['One SQL query', 'good'])
      : s <= 3 ? ['One SQL query', 'good'] : s === 4 ? (b < 1 ? ['A flat stream of words', 'bad'] : ['One whole table chunk', 'good'])
      : b < 1 ? ['Nothing yet', 'warn'] : b < 2 ? ['A caption', 'good'] : ['Page vectors', 'good'];
    var safe = s === 0 ? ['Not checked', 'warn'] : s === 1 ? ['A clear slice', 'good'] : s === 2 ? ['Four walls', 'good']
      : s === 3 ? (b < 2 ? ['Repaired, not scored', 'warn'] : ['Scored on a gold set', 'good']) : ['Your eval decides', 'good'];
    return [['Where is the answer?', where[0], where[1]], ['What does the bot fetch?', what[0], what[1]], ['Is it safe and right?', safe[0], safe[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d9', title: 'RAG beyond text: tables, SQL and images', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['row sample', '#e8834d', 1], ['error', '#e5534b', 1], ['chunk', '#5d5466', 1]],
    viewBox: [-440, -186, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 31.358, "beats": [{"t": 0.5, "d": 7.362, "text": "A customer asks: how much did I pay last month? The answer sits in a table of payments, in no document."}, {"t": 8.612, "d": 5.496, "text": "Put the rows into the vector index, and search returns the top k rows that look like the question."}, {"t": 14.858, "d": 6.28, "text": "A total needs every matching row. So the model adds up a sample, and it sounds sure."}, {"t": 21.888, "d": 8.169, "text": "Text-to-SQL runs in three steps. The model writes one query, your code checks and runs it, and the model answers from the rows."}], "rule": ["tip", "Analogy", "Text-to-SQL is a request to a records clerk. The clerk works in the reading room with copies, never in the vault."]}, {"dur": 23.787, "beats": [{"t": 0.5, "d": 8.76, "text": "The model sees three clear views, one line per view, and real sample values. So it writes POSTED, in capitals."}, {"t": 10.01, "d": 6.902, "text": "Schema linking picks the views that a question needs. A question about AutoPay gets only v_accounts."}, {"t": 17.662, "d": 4.825, "text": "The card table has no view. So the model never sees the card digits."}], "rule": ["insight", "Key idea", "At scale, embed a description of each table, and retrieve the top few. That is RAG over your schema."]}, {"dur": 27.253, "beats": [{"t": 0.5, "d": 8.133, "text": "Wall 1: sqlglot parses the query. The check allows one SELECT on the three views, and it adds a LIMIT."}, {"t": 9.383, "d": 5.109, "text": "Wall 2: a read-only connection. A write fails, even if the check missed it."}, {"t": 15.242, "d": 5.195, "text": "Wall 3: an authorizer allows reads only, and base tables only through a view."}, {"t": 21.188, "d": 4.765, "text": "Wall 4: the query stops after 2 seconds, and the code reads at most 50 rows."}], "rule": ["next", "Rule", "Put the rules where the model cannot change them."]}, {"dur": 27.002, "beats": [{"t": 0.5, "d": 9.618, "text": "Try 1 fails: no such column amount_due. The bad SQL and the error go back to the model."}, {"t": 10.868, "d": 6.644, "text": "Try 2 runs, and it returns City Power. After 3 failed tries, the bot stops and refuses."}, {"t": 18.262, "d": 7.44, "text": "SQL that runs and is wrong raises no error. Execution accuracy runs a gold query too, and compares the rows."}], "rule": ["warn", "The trap", "A repair loop only fixes SQL that fails. SQL that runs and is wrong needs the gold set."]}, {"dur": 21.813, "beats": [{"t": 0.5, "d": 6.266, "text": "Plain text extraction flattens a table. 2.9% no longer lines up with Debit card."}, {"t": 7.516, "d": 6.318, "text": "Extract the table as markdown or HTML. Keep the whole table in one chunk, with its heading above it."}, {"t": 14.584, "d": 5.929, "text": "Add a one-line summary on top. If the table is data that you must add up, load it into a database."}], "rule": ["warn", "The trap", "Plain text extraction flattens a table, so a fee no longer lines up with its row."]}, {"dur": 29.478, "beats": [{"t": 0.5, "d": 4.836, "text": "Charts, scanned forms and screenshots carry meaning that text extraction misses."}, {"t": 6.086, "d": 5.474, "text": "Caption them. A vision model writes a description, and you embed it like any chunk."}, {"t": 12.309, "d": 7.207, "text": "A multimodal model puts images and text in one space. ColPali embeds each page as many small patch vectors."}, {"t": 20.266, "d": 7.911, "text": "With late interaction, each query word finds its best patch. Start with captions, and move to pages when your eval shows the need."}], "rule": ["insight", "Key idea", "Move to page images only when your eval shows that text retrieval misses the charts and scans."]}]} };
  window.LESSON_STAGE = keep;
})();
