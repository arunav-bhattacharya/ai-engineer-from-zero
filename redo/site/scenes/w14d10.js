/* w14d10 · The Kotlin path: the same helper on the JVM. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - A diamond on the centre line: the shared files (docs, top), the Python path (app, left), the Kotlin path (app, right)
     and the parity check (scales, bottom).
   - Two mirror pairs out to the sides: training, which stays in Python (hourglass, upper left), and the Temporal workflow
     (ledger, upper right); SQLite (cylinder, lower left) and Postgres with pgvector (vector store, lower right).
   - Notes stand in two equal columns under the floor, 270 px either side of the centre. The vector store stands taller
     than its round outline, so its name card sits 16 px lower.
   Each step is a run of beats (content/w14d10.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    files: G.docs(0, -84), py: G.app(-112, -28), kt: G.app(112, -28), parity: G.scales(0, 28),
    train: G.hourglass(-224, -84), flow: G.ledger(224, -84), sqlite: G.dot(-224, 28, 34), pg: G.vdb(224, 28)
  };
  var ROW = [[-270, 138], [-270, 168], [270, 138], [270, 168]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'One helper, two languages', short: 'Shared files', sec: 0 },
    { t: 'One set of files for both paths', short: 'Postgres', sec: 1 },
    { t: 'Postgres does both jobs', short: 'The workflow', sec: 2 },
    { t: 'The approval waits in a workflow', short: 'Compare', sec: 3 },
    { t: 'Compare the two paths', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['py'], ['kt'], ['train'], ['parity']], [['files'], ['files'], ['kt'], ['kt']], [['kt'], ['pg'], ['pg'], ['sqlite', 'pg']],
      [['flow'], ['flow'], ['flow'], ['kt']], [['parity'], ['py', 'kt'], ['parity'], ['parity']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['ps'], ['fk'], ['tp'], ['pp', 'kp']], [['fp', 'fk'], ['fp', 'fk'], ['fk'], ['fk']], [['ks'], ['ks'], ['ks'], ['ps', 'ks']],
      [['kf'], ['kf'], ['kf'], ['kf']], [['pp', 'kp'], ['pp', 'kp'], ['pp', 'kp'], ['pp', 'kp']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var show = {
      files: s >= 1, py: true, kt: s > 0 || at(1), parity: s > 0 || at(3), train: true,
      flow: s >= 3, sqlite: true, pg: s >= 2
    };
    var link = function (id, a, z) { return show[a] && show[z] ? D.Connect(O[a], O[z], { id: id, variant: hot[id] ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('fp', 'files', 'py') + link('fk', 'files', 'kt') + link('pp', 'py', 'parity') + link('kp', 'kt', 'parity') +
      link('tp', 'train', 'py') + link('ps', 'py', 'sqlite') + link('ks', 'kt', 'pg') + link('kf', 'kt', 'flow');
    var same = s === 4 && at(3);
    var ents =
      D.Hourglass({ x: O.train.x, y: O.train.y, fill: 0.6, highlight: hi.train, dim: s > 0 }) +
      D.Cylinder({ x: O.sqlite.x, y: O.sqlite.y, rx: 34, h: 30, mat: 'purple', icon: 'database' }) +
      D.App({ x: O.py.x, y: O.py.y, highlight: hi.py }) +
      (show.files ? D.Docs({ x: O.files.x, y: O.files.y, highlight: hi.files, enter: s === 1 && now(0) }) : '') +
      (show.kt ? D.App({ x: O.kt.x, y: O.kt.y, highlight: hi.kt, enter: s === 0 && now(1) }) : '') +
      (show.pg ? D.VectorDB({ x: O.pg.x, y: O.pg.y, highlight: hi.pg, hit: s === 2 && b === 1 ? ['#9fd28f'] : null, enter: s === 2 && now(0) }) : '') +
      (show.flow ? D.Ledger({ x: O.flow.x, y: O.flow.y, rows: s === 3 && b === 0 ? 3 : 6, highlight: hi.flow, enter: s === 3 && now(0) }) : '') +
      (show.parity ? D.Scales({ x: O.parity.x, y: O.parity.y, tilt: 0, left: 'green', right: 'green', highlight: hi.parity, dim: s > 0 && s < 4, enter: s === 0 && now(3) }) : '');
    var NAMES = {
      files: 'Shared files', py: 'Python path', kt: 'Kotlin path', parity: same ? '23 of 23 the same' : s === 0 ? 'The same?' : 'Parity check',
      train: 'Training: Python only', flow: 'Temporal workflow', sqlite: 'SQLite', pg: 'Postgres + pgvector'
    };
    var TONE = { parity: same ? 'mint' : s === 0 && now(3) ? 'danger' : null };
    var over = Object.keys(NAMES).filter(function (k) { return show[k]; }).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o) + (k === 'pg' ? 16 : 0), text: NAMES[k], tone: tone });   // the vector store stands taller than its outline
    }).join('');
    var pk = '', anims = [];
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'The helper runs in Python', 'violet');
      if (at(1)) over += note(b, 1, ROW[2], 'Write it again in Kotlin', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], 'Model training stays in Python', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'Does it do the same thing?', 'danger');
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Read in place, never copied', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'Tasks, replies, refusal', 'violet');
      if (at(2)) over += note(b, 2, ROW[1], 'Typed client, recorded replies', 'mint');
      if (at(3)) over += note(b, 3, ROW[3], 'Keyed by the masked message', 'sand');
      if (now(0)) { go('fp', 'a', 'msg', { duration: 900 }); go('fk', 'b', 'msg', { duration: 900 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[2], 'Quarkus, one Postgres pool', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'pgvector: the four closest', 'mint');
      if (at(2)) over += note(b, 2, ROW[0], 'Payment tables, same database', 'mint');
      if (at(3)) over += note(b, 3, ROW[1], 'A row lock, not a file lock', 'sand');
      if (now(1)) go('ks', 'q', 'msg', { duration: 900 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[2], 'Each proposal starts a workflow', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Approve: decide, then pay once', 'mint');
      if (at(2)) over += note(b, 2, ROW[0], 'No answer in 15 min: expired', 'danger');
      if (at(3)) over += note(b, 3, ROW[1], 'Spans: ids, never text', 'sand');
      if (now(0)) go('kf', 'w', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Two clean copies', 'violet');
      if (at(1)) over += note(b, 1, ROW[2], '23 tasks on both paths', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], 'Sources, decisions, rows, checks', 'mint');
      if (at(3)) over += note(b, 3, ROW[3], 'Drills: 3 of 3 the same', 'sand');
      if (now(1)) { go('pp', 'l', 'msg', { duration: 900 }); go('kp', 'r', 'msg', { duration: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Shared files feed a Python path and a Kotlin path. The Python path keeps training and writes to SQLite. The Kotlin path writes to Postgres with pgvector and waits in a Temporal workflow. A parity check compares both paths.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Is it proved?', ['Not yet', 'Not yet', 'Not yet', 'No: no test'][b], b === 3 ? 'bad' : 'warn'],
      ['Are the inputs shared?', ['Yes', 'Three files', 'No key', 'Masked text'][b], 'good'],
      ['Where is the data?', ['Postgres', 'pgvector', 'Same database', 'Row lock'][b], 'good'],
      ['Who approves?', ['A person', 'Pays once', 'Silence: no', 'Spans kept'][b], b === 2 ? 'warn' : 'good'],
      ['Is it the same?', ['Clean copies', '23 tasks', 'Four things', '23 of 23'][b], 'good']
    ][s];
    return [
      ['Which model?', 'Recorded replies', 'good'],
      ['Which languages?', s === 0 && b === 0 ? 'Python' : 'Python, Kotlin', 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w14d10', title: 'The Kotlin path: the same helper on the JVM', level: 'Intermediate',
    legend: [['shared inputs', '#efb041', 1], ['failure', '#e5534b', 1]],
    viewBox: [-440, -176, 880, 366],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
