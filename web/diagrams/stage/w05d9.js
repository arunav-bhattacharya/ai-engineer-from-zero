/* w05d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d9 · Inside a vector database: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 0: the write path. Insert -(U)-> WAL (a ledger) -(V)-> appendable segment -(U)-> sealed segment with HNSW.
   Step 1: deletes. Delete -(U)-> segment with tombstones -(V)-> compaction (a belt) -(U)-> live rows; a RAM gauge apart.
   Step 2: the on-disk graph. Question -(V)-> PQ codes in RAM -(U)-> SSD sectors -(V)-> top k; a stopwatch apart.
   Step 3: shards. A diamond: query -(U and V)-> two shards -(V and U)-> merge -(U)-> filter -(V)-> hits.
   Step 4: the workload. Person -(V)-> five questions -(U)-> signpost -(V)-> Postgres, -(U)-> engine;
   Postgres -(U)-> outbox -(-V)-> engine: the sync.
   Each step is centred on the stage (viewBox x0 -440) on the middle of its chain or diamond, a few rows lower than
   before for the vertical balance; the RAM gauge and the stopwatch stand on the centre line below the chain. The notes
   stand in two columns at the same distance either side of the centre, in two rows above the objects.
   Each step is a run of beats (content/w05d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'Every write starts in the WAL', short: 'Deletes', sec: 0 },
    { t: 'A delete only leaves a mark', short: 'On disk', sec: 1 },
    { t: 'The on-disk graph keeps codes in RAM', short: 'Shards', sec: 2 },
    { t: 'Shards split the data, replicas copy it', short: 'Workload', sec: 3 },
    { t: 'Start from the workload', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o) + (o.r ? 8 : 0), text: text, tone: tone || 'plain' }); };  // a drum's name clears its side
    var pk = '', anims = [], ents = '', over_ = '', L = {};
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var notes = function (list, d) { list.forEach(function (n, k) { if (at(k)) over_ += note(k % 2 ? d : -d, k < 2 ? -150 : -116, n[0], n[1], k); }); };  // two columns at -d and +d, two rows

    if (s === 0) {
      var A = G.app(-168, 28), W = G.ledger(-56, 84), Sg = G.table(56, 28, 4, 3), Sl = G.vdb(168, 84);
      L.aw = D.Connect(A, W, { id: 'aw', variant: 'solid' });
      L.ws = D.Connect(W, Sg, { id: 'ws', variant: at(1) ? 'solid' : 'dashed' });
      L.ss = D.Connect(Sg, Sl, { id: 'ss', variant: at(2) ? 'solid' : 'dashed' });
      ents += D.App({ x: A.x, y: A.y, highlight: now(0) }) + D.Ledger({ x: W.x, y: W.y, rows: at(1) ? 9 : 6, highlight: now(0) }) +
        D.Table({ x: Sg.x, y: Sg.y, rows: 4, cols: 3, header: false, hl: now(1) ? 3 : null, highlight: now(1), dim: !at(1) }) +
        D.VectorDB({ x: Sl.x, y: Sl.y, highlight: now(2) || now(3), dim: !at(2) });
      over_ += name(A, 'Insert') + name(W, 'WAL', now(0) ? 'violet' : 'plain') +
        P({ x: Sg.x, y: Sg.y - 42, text: 'Appendable segment', tone: now(1) ? 'violet' : 'plain' }) +
        name(Sl, now(3) ? '10 sealed segments' : 'Sealed + HNSW', at(2) ? 'mint' : 'plain');
      notes([['every change gets a sequence number in the WAL', 'violet'], ['new points: an appendable segment, no index', 'ink'],
        ['past the threshold: sealed, with HNSW', 'mint'], ['a search covers all 10 segments', 'sand']], 262);
      if (now(0)) go('aw', 'p', 'req');
      if (now(1)) go('ws', 'p', 'mine');
      if (now(2)) go('ss', 'p', 'mine');
      return out(L, ents, over_);
    }

    if (s === 1) {
      var Dl = G.app(-168, -42), Tb = G.table(-56, 14, 5, 3), Cv = G.conveyor(56, -42, 6, 'V'), Lv = G.table(168, 14, 3, 3), Gg = G.gauge(0, 98);
      var dead = at(1) ? ['bad', 'ok', 'bad', 'bad', 'ok'] : ['bad', 'ok', 'bad', 'ok', 'ok'];
      L.dt = D.Connect(Dl, Tb, { id: 'dt', variant: 'solid' });
      L.tc = D.Connect(Tb, Cv, { id: 'tc', variant: at(2) ? 'solid' : 'dashed' });
      L.cl = D.Connect(Cv, Lv, { id: 'cl', variant: at(3) ? 'solid' : at(2) ? 'dashed' : 'off' });
      ents += D.App({ x: Dl.x, y: Dl.y, highlight: now(0) }) +
        D.Table({ x: Tb.x, y: Tb.y, rows: 5, cols: 3, header: false, status: dead, highlight: now(0) || now(1), dim: at(3) }) +
        D.Conveyor({ x: Cv.x, y: Cv.y, cells: 6, axis: 'V', items: at(2) ? ['purple', 'purple'] : [], highlight: now(2), dim: !at(2) }) +
        D.Table({ x: Lv.x, y: Lv.y, rows: 3, cols: 3, header: false, status: ['ok', 'ok', 'ok'], highlight: now(3), dim: !at(3) }) +
        D.Gauge({ x: Gg.x, y: Gg.y, value: at(3) ? 0.45 : 0.85, highlight: now(3) });
      over_ += P({ x: Dl.x - (now(1) ? 36 : 0), y: G.under(Dl), text: now(1) ? 'Delete 30%, update 10%' : 'Delete 30%', tone: now(0) || now(1) ? 'sand' : 'plain' })  // the long name clears the table +
        name(Tb, at(1) ? '11,000 rows · 4,000 dead' : 'Tombstones', now(1) ? 'danger' : now(0) ? 'sand' : 'plain') +
        name(Cv, 'Compaction', now(2) ? 'violet' : 'plain') + name(Lv, '7,000 live rows', at(3) ? 'mint' : 'plain') +
        name(Gg, at(3) ? 'RAM falls now' : 'RAM: no change', at(3) ? 'mint' : 'danger');
      notes([['a delete marks the point: a tombstone', 'violet'], ['an update adds a row: 36% of the rows are dead', 'danger'],
        ['vacuum at 20% dead · merge small ones', 'ink'], ['7,000 live rows in 7 segments', 'mint']], 262);
      if (now(0)) go('dt', 'p', 'poison');
      if (now(2)) go('tc', 'p', 'mine');
      if (now(3)) go('cl', 'p', 'back');
      return out(L, ents, over_);
    }

    if (s === 2) {
      var Q = G.person(-182, 35), Pc = G.brick(-70, -21, 3), Sd = G.table(42, 35, 4, 3), Tk = G.podium(154, -21), Sw = G.stopwatch(0, 112);
      var slow = now(0);
      L.qp = D.Connect(Q, Pc, { id: 'qp', variant: 'solid' });
      L.ps = D.Connect(Pc, Sd, { id: 'ps', variant: slow ? 'dashed' : 'solid' });
      L.st = D.Connect(Sd, Tk, { id: 'st', variant: at(2) ? 'solid' : 'dashed' });
      ents += D.Person({ x: Q.x, y: Q.y }) + D.Brick({ x: Pc.x, y: Pc.y, n: 3, label: 'PQ codes', mat: 'green', highlight: now(1), dim: slow }) +
        D.Table({ x: Sd.x, y: Sd.y, rows: 4, cols: 3, header: false, hl: at(2) ? 1 : null, highlight: slow || now(2) }) +
        D.Podium({ x: Tk.x, y: Tk.y, highlight: now(3), dim: !at(2) }) +
        D.Stopwatch({ x: Sw.x, y: Sw.y, value: slow ? 0.85 : at(3) ? 0.1 : 0.3, highlight: slow || now(3) });
      over_ += name(Q, 'Question') + P({ x: Pc.x, y: Pc.y - 34, text: 'RAM', tone: now(1) ? 'mint' : 'plain' }) +
        name(Sd, now(2) ? 'One 4 KB sector per node' : 'SSD', now(2) ? 'sand' : slow ? 'danger' : 'plain') +
        P({ x: Tk.x, y: Tk.y - 40, text: 'Top k', tone: at(2) ? 'mint' : 'plain' }) +
        P({ x: Sw.x + (slow ? 96 : 74), y: Sw.y + 15, text: slow ? 'a random read per hop' : at(3) ? 'under 3 ms' : 'p95', tone: slow ? 'danger' : at(3) ? 'mint' : 'plain' });
      notes([['plain HNSW on disk: a random SSD read per hop', 'danger'], ['PQ codes in RAM guide the search', 'ink'],
        ['one read: neighbors + full vector', 'sand'], ['1 billion vectors, 64 GB of RAM', 'mint']], 262);
      if (now(0)) go('ps', 'p', 'poison');
      if (now(1)) go('qp', 'q', 'req');
      if (now(2)) go('ps', 'p', 'mine');
      if (now(3)) go('st', 'p', 'back');
      return out(L, ents, over_);
    }

    if (s === 3) {
      var Ap = G.app(-196, 14), S1 = G.vdb(-84, 70), S2 = G.vdb(-84, -42), F = G.funnel(28, 14), Gt = G.gate(140, 70), Hd = G.docs(224, 28);
      var filt = at(2);
      L.a1 = D.Connect(Ap, S1, { id: 'a1', variant: 'solid' });
      L.a2 = D.Connect(Ap, S2, { id: 'a2', variant: 'solid' });
      L.f1 = D.Connect(S1, F, { id: 'f1', variant: at(1) ? 'solid' : 'dashed' });
      L.f2 = D.Connect(S2, F, { id: 'f2', variant: at(1) ? 'solid' : 'dashed' });
      L.fg = D.Connect(F, Gt, { id: 'fg', variant: filt ? 'solid' : 'off' });
      L.gh = D.Connect(Gt, Hd, { id: 'gh', variant: filt ? 'solid' : 'off' });
      ents += D.App({ x: Ap.x, y: Ap.y, highlight: now(0) }) + D.VectorDB({ x: S1.x, y: S1.y, highlight: now(0) }) + D.VectorDB({ x: S2.x, y: S2.y, highlight: now(0) }) +
        D.Funnel({ x: F.x, y: F.y, in: 7, out: 3, highlight: now(1) }) + D.Gate({ x: Gt.x, y: Gt.y, state: now(3) ? 'open' : 'closed', highlight: filt, dim: !filt }) +
        D.Docs({ x: Hd.x, y: Hd.y, count: now(2) ? 4 : now(3) ? 10 : null, highlight: filt, dim: !filt });
      over_ += name(Ap, 'Query') + name(S1, 'Shard 2') + P({ x: S2.x - 84, y: S2.y + 2, text: 'Shard 1', tone: 'plain' }) +
        name(F, 'Merge', now(1) ? 'sand' : 'plain') + P({ x: Gt.x - 10, y: Gt.y - 44, text: now(3) ? 'Payload index' : 'Filter after scan', tone: now(3) ? 'mint' : now(2) ? 'danger' : 'plain' }) +
        name(Hd, now(2) ? 'About 4 of 40' : 'Hits', now(2) ? 'danger' : now(3) ? 'mint' : 'plain');
      notes([['a query goes to every shard · a replica is a copy', 'violet'], ['the slowest shard sets the latency', 'sand'],
        ['filter after the scan: about 4 of 40', 'danger'], ['payload index first, then load data', 'mint']], 262);
      if (now(0)) { go('a1', 'p', 'req', { duration: 900 }); go('a2', 'q', 'req', { duration: 900 }); }
      if (now(1)) { go('f1', 'p', 'back', { duration: 700 }); go('f2', 'q', 'back', { duration: 1300 }); }
      if (now(2)) go('fg', 'p', 'poison');
      if (now(3)) go('gh', 'p', 'back');
      return out(L, ents, over_);
    }

    // s === 4: five questions pick the store; a second store needs a sync
    var Pr = G.person(-238, 21), Fm = G.form(-126, -35), Sp = G.signpost(-14, 21), Pg = G.table(98, -35, 4, 3), En = G.vdb(98, 77), Ob = G.ledger(210, 21);
    L.pf = D.Connect(Pr, Fm, { id: 'pf', variant: 'solid' });
    L.fs = D.Connect(Fm, Sp, { id: 'fs', variant: at(1) ? 'solid' : 'dashed' });
    L.sp = D.Connect(Sp, Pg, { id: 'sp', variant: now(1) || now(3) ? 'solid' : at(1) ? 'dashed' : 'off' });
    L.se = D.Connect(Sp, En, { id: 'se', variant: now(2) || now(3) ? 'solid' : at(1) ? 'dashed' : 'off' });
    L.po = D.Connect(Pg, Ob, { id: 'po', variant: at(3) ? 'solid' : 'off' });
    L.oe = D.Connect(Ob, En, { id: 'oe', variant: at(3) ? 'solid' : 'off' });
    ents += D.Person({ x: Pr.x, y: Pr.y, role: 'engineer' }) +
      D.Form({ x: Fm.x, y: Fm.y, rows: [{ label: 'rows', mark: at(1) ? 'ok' : '' }, { label: 'churn', mark: at(1) ? 'ok' : '' }, { label: 'filters', mark: at(1) ? 'ok' : '' }, { label: 'p95', mark: at(1) ? 'ok' : '' }], highlight: now(0) }) +
      D.Signpost({ x: Sp.x, y: Sp.y, arms: [{ dir: 'V', label: 'small', on: now(1) }, { dir: 'U', label: 'large', on: now(2) }], highlight: now(1) || now(2), dim: !at(1) }) +
      D.Table({ x: Pg.x, y: Pg.y, rows: 4, cols: 3, header: true, highlight: now(1), dim: !at(1) }) +
      D.VectorDB({ x: En.x, y: En.y, highlight: now(2), dim: !at(2) }) +
      D.Ledger({ x: Ob.x, y: Ob.y, rows: 5, highlight: now(3), dim: !at(3) });
    over_ += name(Pr, 'Your team') + name(Fm, 'Workload: 5 questions', now(0) ? 'violet' : 'plain') +
      P({ x: Pg.x, y: Pg.y - 42, text: 'Postgres: next to the rows', tone: now(1) ? 'mint' : 'plain' }) +
      name(En, 'Engine: shards + codes', now(2) ? 'mint' : 'plain') + name(Ob, 'Outbox', now(3) ? 'sand' : 'plain');
    notes([['rows · bytes · churn · filters · p95 · your database', 'violet'], ['up to 10 million, a Postgres shop: one store', 'mint'],
      ['bigger: shards, int8 or binary codes in RAM', 'ink'], ['two stores: an outbox syncs every change', 'sand']], 258);
    if (now(0)) go('pf', 'p', 'req');
    if (now(1)) go('sp', 'p', 'req');
    if (now(2)) go('se', 'p', 'req');
    if (now(3)) { go('po', 'p', 'msg', { duration: 800 }); go('oe', 'q', 'msg', { duration: 800, delay: 800 }); }
    return out(L, ents, over_);

    function out(Ls, e, o) {
      return { links: Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join(''), ents: e, packets: pk, over: o, anims: anims,
        label: 'Inside a vector database on an isometric floor: every insert goes to the write-ahead log, then to an appendable segment that gets sealed with an HNSW index; a delete leaves a tombstone until compaction; an on-disk graph keeps product-quantized codes in RAM; a query goes to every shard; and the workload picks the store.' };
    }
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 0) return [['Where is the point?', ['In the WAL', 'In a segment', 'Sealed, indexed', 'In 1 of 10 segments'][b], 'good'],
      ['Safe from a crash?', 'Yes, after the WAL', 'good'], ['What can go wrong?', b === 3 ? 'Many small segments' : 'Low', b === 3 ? 'warn' : 'good']];
    if (s === 1) return [['Rows stored?', b === 0 ? '10,000' : b === 3 ? '7,000' : '11,000', b === 3 ? 'good' : 'warn'],
      ['RAM?', b === 3 ? 'Falls now' : 'No change', b === 3 ? 'good' : 'bad'], ['What can go wrong?', b === 2 ? 'Extra room for the swap' : b === 3 ? 'Low' : 'Dead rows', b === 3 ? 'good' : 'warn']];
    if (s === 2) return [['What sits in RAM?', b === 0 ? 'Graph and vectors' : 'Only the PQ codes', b === 0 ? 'bad' : 'good'],
      ['Reads per hop?', b === 0 ? 'One slow random read' : 'One 4 KB sector', b === 0 ? 'bad' : 'good'], ['What can go wrong?', 'Measure p95 first', 'warn']];
    if (s === 3) return [['Shards searched?', 'All of them', 'good'], ['Who sets the latency?', 'The slowest shard', 'warn'],
      ['What can go wrong?', b === 2 ? 'Too few rows pass' : b === 3 ? 'Index after the load' : 'Low', b >= 2 ? 'warn' : 'good']];
    return [['First question?', 'How many vectors', 'good'], ['Pick?', b === 1 ? 'Postgres' : b === 2 ? 'An engine with shards' : b === 3 ? 'Both, with a sync' : 'Not yet', b === 3 ? 'warn' : 'good'],
      ['What can go wrong?', b === 3 ? 'Two stores drift' : 'A product-first choice', 'warn']];
  }
  window.LESSON_STAGE = {
    id: 'w05d9', title: 'Inside a vector database', level: 'Intermediate',
    legend: [['write', '#f3b47f'], ['data', '#b79ce6'], ['results', '#a9c5e8'], ['dead rows', '#f2a7a0']],
    viewBox: [-440, -183, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.62, "beats": [{"t": 0.5, "d": 6.907, "text": "Each insert goes to the WAL first, with a sequence number."}, {"t": 8.157, "d": 5.455, "text": "Then the point goes into an appendable segment, with no vector index."}, {"t": 14.362, "d": 6.107, "text": "Past the indexing threshold, Qdrant seals the segment and builds an HNSW index."}, {"t": 21.219, "d": 6.101, "text": "10,000 points: 10 segments of 1,000. A search covers all 10, and merges the results."}], "rule": ["insight", "Key idea", "A search covers every segment, so many small segments make each query slower."]}, {"dur": 31.952, "beats": [{"t": 0.5, "d": 6.226, "text": "Delete 30%: each point gets a mark, a tombstone, and stays in memory."}, {"t": 7.476, "d": 9.946, "text": "Update 10%: new rows, old rows dead. 11,000 rows, 4,000 dead: 36%."}, {"t": 18.171, "d": 6.085, "text": "Compaction rebuilds a segment past 20% dead, and merges small segments."}, {"t": 25.006, "d": 5.646, "text": "7,000 live rows in 7 segments. RAM falls only now."}], "rule": ["next", "Rule", "A delete frees memory only after compaction. Plan for it."]}, {"dur": 32.434, "beats": [{"t": 0.5, "d": 6.355, "text": "Plain HNSW on an SSD: each hop is a slow random read."}, {"t": 7.605, "d": 6.577, "text": "DiskANN keeps only PQ codes in RAM. They choose which nodes to read."}, {"t": 14.932, "d": 7.556, "text": "One 4 KB sector holds the neighbors of a node and its full vector."}, {"t": 23.239, "d": 7.896, "text": "1 billion vectors, 64 GB of RAM: over 5,000 queries per second, under 3 ms."}], "rule": ["insight", "Key idea", "One disk read gives the next hops and an exact distance."]}, {"dur": 28.978, "beats": [{"t": 0.5, "d": 7.395, "text": "A query goes to every shard. A replica is a copy of a shard on another node."}, {"t": 8.645, "d": 4.796, "text": "The database merges the results. The slowest shard sets the latency."}, {"t": 14.192, "d": 6.503, "text": "pgvector filters after the scan: a 10% filter keeps about 4 of 40 rows."}, {"t": 21.445, "d": 6.234, "text": "Qdrant adds graph edges per payload value. Create the payload index before you load data."}], "rule": ["warn", "Watch for", "Create the payload index before you load data."]}, {"dur": 36.382, "beats": [{"t": 0.5, "d": 13.546, "text": "Five questions: rows and bytes, churn, filters, p95, and your database today."}, {"t": 14.796, "d": 7.264, "text": "Up to about 10 million, in a Postgres shop: keep the vectors next to the rows."}, {"t": 22.81, "d": 5.393, "text": "Hundreds of millions: an engine with shards, and codes in RAM."}, {"t": 28.952, "d": 6.129, "text": "Two stores need a sync: an outbox row in the same transaction."}], "rule": ["next", "Rule", "Size the store from the workload, never from a product name."]}]} };
  window.LESSON_STAGE = keep;
})();
