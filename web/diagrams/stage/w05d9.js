/* w05d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d9 · Inside a vector database: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w05d9.tour.json). Grace -> the log -> the store (a Budget tray: a part is a thousand rows, live or dead) -> the disk.
   The place behind the tray holds the aid of the step: the copy job, the RAM, the five questions. In step 5 the place of the disk
   holds more computers. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  function tray(x, y, cap) { return Object.assign(G.budget(x, y, cap), { hu: 19, hv: 7 * cap + 3 }); }   // so that links reach its long side too
  // at: a free place next to the object that the note explains; store and note are left of the line from the tray to the disk
  var FORM = {
    wide: { viewBox: [-250, -186, 492, 352], cap: 12, cell: 1000,
      O: { me: G.person(-194, 76), log: G.ledger(-110, 34), db: tray(58, -50, 12), bill: G.receipt(184, 13), aid: [-54, -106] },
      at: { ask: [-146, -46, 150, 'bl'], store: [38, 14], note: [38, 37] } },
    phone: { viewBox: [-180, -176, 360, 376], cap: 6, cell: 2000,
      O: { me: G.person(10, 82), log: G.ledger(-102, 26), db: tray(10, -30, 6), bill: G.receipt(122, 26), aid: [-88, -79] },
      at: { ask: [-88, 136, 130, 'tr'], store: [2, 18], note: [6, 41] } }
  };
  var STEPS = ['The size stays the same', 'A line through the name', 'The copy frees the space', 'The log comes first', 'When the RAM is too small', 'Five questions first']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[[], ['gl', 'ld'], ['db']], [['ld'], ['ld'], []], [['da'], ['da'], ['da']], [['gl'], [], ['ld']], [['da'], ['da'], ['db']], [[], [], ['gl']]];
  var HI = [[['db'], ['me'], ['bill']], [['db'], ['db'], ['db']], [['aid'], ['aid'], ['db']], [['log'], ['db'], ['log']], [['aid'], ['aid'], ['bill']], [['aid'], ['db'], ['me']]];
  // rows in the store, in thousands: [live, dead]
  var ROWS = [[[10, 0], [10, 0], [10, 0]], [[7, 3], [7, 4], [7, 4]], [[7, 4], [7, 4], [7, 0]], [[7, 0], [5.5, 0], [7, 0]], [[7, 0], [7, 0], [7, 0]], [[7, 0], [7, 0], [7, 0]]];
  var AID = [null, null, 'Copy job', null, 'RAM', 'Questions'], DEAD = { top: '#f8d5cf', side: '#E4A79E' };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var ax = O.aid[0], ay = O.aid[1], many = s === 4 && at(2), right = many ? G.vault(O.bill.x, O.bill.y) : G.gauge(O.bill.x, O.bill.y);
    var aid = s === 2 ? G.conveyor(ax, ay, 4, 'U') : s === 4 ? G.gauge(ax, ay) : G.form(ax, ay), hasAid = !!AID[s];
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { gl: D.Connect(O.me, O.log, { id: 'gl', variant: v('gl') }), ld: D.Connect(O.log, O.db, { id: 'ld', variant: v('ld') }),
      db: D.Connect(O.db, right, { id: 'db', heads: many ? 'both' : 'end', variant: v('db') }) };
    if (hasAid) L.da = D.Connect(aid, O.db, { id: 'da', heads: s === 5 ? 'end' : 'both', variant: v('da') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var R = ROWS[s][b], parts = [], unit = 1000 / F.cell, k;
    for (k = R[0]; k > 0; k -= 2) parts.push({ n: Math.min(2, k) * unit, mat: 'green' });
    if (R[1]) parts.push({ n: R[1] * unit, mat: DEAD });
    var ents = (!hasAid ? '' : s === 2 ? D.Conveyor({ x: ax, y: ay, cells: 4, axis: 'U', items: b === 1 ? ['green', 'green'] : [], highlight: hi.aid, enter: now(0) })
        : s === 4 ? D.Gauge({ x: ax, y: ay, value: at(1) ? .12 : .95, highlight: hi.aid, enter: now(0) })
        : D.Form({ x: ax, y: ay, title: 'Store', rows: ['vectors', 'changes', 'filters', 'speed', 'today'].map(function (r) { return { label: r, mark: 'ok' }; }), highlight: hi.aid, enter: now(0) })) +
      D.Budget({ x: O.db.x, y: O.db.y, cap: F.cap, parts: parts, highlight: hi.db }) + D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 3 ? 10 : 6, highlight: hi.log }) +
      (many ? D.Server({ x: right.x, y: right.y + 18, a: 28, units: 3, mat: 'green', highlight: hi.bill, enter: true }) : D.Gauge({ x: right.x, y: right.y, value: s === 2 && at(2) || s > 2 ? .5 : .92, highlight: hi.bill })) +
      D.Person({ x: O.me.x, y: O.me.y, role: 'customer', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: '#8A5F47', face: phone ? 'left' : 'right', highlight: hi.me });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var tip = ay - (s === 2 ? 36 : 32);   // the name of the aid stands above it, and its note above the name
    var over = nm(O.me, 'Grace', 'me') + nm(O.log, 'Log', 'log') + nm(right, many ? 'Computers' : 'Disk', 'bill') + (hasAid ? P({ x: ax, y: tip, text: AID[s], tone: hi.aid ? 'mint' : 'plain' }) : '') +
      P({ x: T.store[0], y: T.store[1], text: 'Store', tone: hi.db ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var under = function (o) { return [o.x, G.under(o) + 23]; }, st = T.note, aw = [ax, tip - 23];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += note(st, at(2) ? 'not smaller' : '10,000 texts', at(2) ? 'danger' : 'violet', at(2) ? 2 : 0);
      if (at(1)) over += S({ x: T.ask[0], y: T.ask[1], text: 'Delete 3,000 old texts.', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(1) });
      if (at(2)) over += note(under(right), 'still full', 'danger', 2);
      if (now(1)) { go('gl', 'q', 'req', { duration: 900 }); go('ld', 'q2', 'req', { duration: 900, delay: 900 }); }
      if (now(2)) go('db', 'p', 'poison');
    }
    if (s === 1) {
      over += note(st, ['3,000 marked rows', '1,000 rows added', '4,000 dead rows'][b], ['sand', 'violet', 'danger'][b], b);
      if (now(0)) go('ld', 'd', 'req');
      if (now(1)) go('ld', 'c', 'msg');
    }
    if (s === 2) {
      over += note(st, at(2) ? '7,000 live rows' : '36% dead', at(2) ? 'mint' : 'danger', at(2) ? 2 : 0);
      over += note(aw, at(1) ? 'copies the live rows' : 'limit: 20% dead', at(1) ? 'mint' : 'sand', at(1) ? 1 : 0);
      if (now(1)) go('da', 'c', 'back', { back: true });
      if (now(2)) go('da', 'c', 'back');
    }
    if (s === 3) {
      over += note(under(O.log), 'each change first', 'violet', 0);
      if (at(1)) over += note(st, at(2) ? 'no row is lost' : phone ? '1,500 missing' : '1,500 changes missing', at(2) ? 'mint' : 'danger', at(2) ? 2 : 1);
      if (now(0)) go('gl', 'c', 'req');
      if (now(2)) go('ld', 'r', 'back');
    }
    if (s === 4) {
      over += note(aw, at(1) ? 'links on disk: 10 GB' : 'links in RAM: 333 GB', at(1) ? 'mint' : 'danger', at(1) ? 1 : 0);
      over += note(st, '100 million vectors', 'violet', 0);
      if (at(2)) over += note(under(right), 'one part each', 'sand', 2);
      if (now(0)) go('da', 'l', 'heavy', { back: true });
      if (now(1)) go('da', 'l', 'msg');
      if (now(2)) go('db', 'r', 'msg');
    }
    if (s === 5) {
      over += note(aw, 'five answers', 'violet', 0);
      if (at(1)) over += note(st, at(2) ? 'copy at night' : 'Postgres is enough', at(2) ? 'sand' : 'mint', at(2) ? 2 : 1);
      if (now(2)) go('gl', 'c', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Grace sends a change to the database. It goes into a log, and then into the store. The disk is as full as the store is large. ' +
        ['She deletes 3,000 texts, and the disk is still full.', 'The store holds 7,000 live rows and 4,000 dead rows.', 'A copy job moves the live rows into new segments, and the store gets smaller.', 'After a crash, the log still has the last 1,500 changes.',
          'For 100 million vectors, the links need much RAM, or a fast disk, or more computers.', 'Five questions come before the choice of the database.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d9', title: 'Inside a vector database', level: 'Intermediate',
    legend: [['live rows', '#b3d79f', 1], ['dead rows', '#f8d5cf', 1], ['a change', '#f3b47f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.59, "beats": [{"t": 0.5, "d": 4.763, "text": "The search app of Grace has 10,000 help texts, and its disk is almost full."}, {"t": 6.013, "d": 4.027, "text": "She sends a delete for 3,000 old texts to the database."}, {"t": 10.79, "d": 3.5, "text": "The delete is done, but the disk is as full as before."}], "rule": ["warn", "The trap", "A delete is not a smaller store. Look at the size before and after it."]}, {"dur": 14.286, "beats": [{"t": 0.5, "d": 3.468, "text": "The delete only puts a mark on each row, and the row stays."}, {"t": 4.718, "d": 3.137, "text": "A change marks the old row, and it adds a new one."}, {"t": 8.604, "d": 4.381, "text": "Now the store holds 11,000 rows, and 4,000 of them are dead."}], "rule": ["insight", "Key idea", "The mark is called a tombstone. Every search must step over the dead rows."]}, {"dur": 13.341, "beats": [{"t": 0.5, "d": 3.459, "text": "A background job looks at the share of dead rows in each segment."}, {"t": 4.709, "d": 3.83, "text": "Over 20 percent, it copies the live rows into new segments."}, {"t": 9.289, "d": 2.752, "text": "Then it removes the old ones, and the store gets smaller."}], "rule": ["next", "Rule", "A delete frees the disk only after this copy. Keep free space for it."]}, {"dur": 13.305, "beats": [{"t": 0.5, "d": 3.914, "text": "Before a change goes into the store, the database writes it in a log."}, {"t": 5.164, "d": 3.61, "text": "Then the power fails, and the store misses the last 1,500 changes."}, {"t": 9.524, "d": 2.482, "text": "The log still has them, so no row is lost."}], "rule": ["insight", "Key idea", "A change is safe as soon as it is in the write-ahead log."]}, {"dur": 13.575, "beats": [{"t": 0.5, "d": 3.912, "text": "A search jumps along links, and a large store needs much RAM for them."}, {"t": 5.162, "d": 2.944, "text": "With the links on a fast disk, a little RAM is enough."}, {"t": 8.855, "d": 3.42, "text": "Or the database splits the rows over several computers."}], "rule": ["tip", "Tip", "Each layout has a price: RAM, recall or disk reads. Measure before you choose."]}, {"dur": 15.102, "beats": [{"t": 0.5, "d": 3.341, "text": "Before the choice of a database, Grace answers five questions."}, {"t": 4.591, "d": 3.955, "text": "For her 10,000 texts, the Postgres of her team is enough."}, {"t": 9.296, "d": 4.506, "text": "She turns the automatic cleanup on again, and she starts the full copy at night."}], "rule": ["next", "Rule", "Size the store from the workload, and never from a product name."]}]} };
  window.LESSON_STAGE = keep;
})();
