/* w05d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d8 · Shrinking vectors: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   A brick is one number of a vector: one stud is one byte (float32 = 4 studs, int8 = 1 stud).
   Step 0: the bill. Question -(V)-> index -(U)-> RAM gauge, with a float32 brick on its own to the right.
   Step 1: int8. float32 brick -(U)-> calibration set -(V)-> int8 brick -(U)-> top 10.
   Step 2: binary and the rescore. Question -(V)-> bit codes -(U)-> candidates -(V)-> full vectors -(U)-> top 10.
   Step 3: PQ. Vector -(U)-> cut into pieces -(V)-> codebook -(U)-> PQ code.
   Step 4: a shorter vector, 768 -(V)-> 256 (13 cells: a brick is long along V, so the arrow meets its end), then the trap apart: 50,000 rows -(V)-> oversample -(U)-> top 10.
   Each step is centred on the stage (viewBox x0 -440): step 0 on the index, with the float32 brick on the centre
   line above it, between the note columns; steps 1 to 4 on the middle of their chains. The notes stand in two columns at -262 and +262, in
   two rows above the objects; where the first note is too long for a column (steps 2 and 4) it is centred on top,
   and the last note is centred between the pair below it.
   Each step is a run of beats (content/w05d8.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'A billion vectors need terabytes of RAM', short: 'int8', sec: 0 },
    { t: 'int8 is 4 times smaller, with a small loss', short: 'Binary', sec: 1 },
    { t: 'Bits find candidates, full vectors rank them', short: 'PQ', sec: 2 },
    { t: 'PQ spends the same 96 bytes better', short: 'Shorter', sec: 3 },
    { t: 'Cut, normalize, and measure', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var pk = '', anims = [], ents = '', over_ = '', L = {};
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var notes = function (list, mid) {  // mid: the first note centred on top, the last one centred between the pair below
      var at2 = mid ? [[0, -150], [-262, -116], [262, -116], [0, -116]] : [[-262, -150], [262, -150], [-262, -116], [262, -116]];
      list.forEach(function (n, k) { if (at(k)) over_ += note(at2[k][0], at2[k][1], n[0], n[1], k); });
    };

    if (s === 0) {
      var Q = G.person(-112, 70), V = G.vdb(0, 14), Gg = G.gauge(112, 70), Br = G.brick(0, -140, 4);
      L.qv = D.Connect(Q, V, { id: 'qv', variant: 'solid' });
      L.vg = D.Connect(V, Gg, { id: 'vg', variant: at(3) ? 'solid' : 'dashed' });
      ents += D.Person({ x: Q.x, y: Q.y, highlight: now(0) }) + D.VectorDB({ x: V.x, y: V.y, highlight: now(1) || now(2) }) +
        D.Gauge({ x: Gg.x, y: Gg.y, value: at(3) ? 0.97 : at(2) ? 0.9 : at(1) ? 0.82 : 0.3, highlight: now(3) }) +
        D.Brick({ x: Br.x, y: Br.y, n: 4, label: 'float32', mat: 'purple', highlight: now(1), dim: !at(1) });
      over_ += name(Q, now(0) ? 'Search 10 years of tickets' : 'Product manager', now(0) ? 'sand' : 'plain') +
        P({ x: V.x + 90, y: V.y + 2, text: now(2) ? '+ HNSW links' : 'Index', tone: now(2) ? 'sand' : 'plain' }) +
        name(Gg, at(3) ? 'RAM: about 3.3 TB' : 'RAM', at(3) ? 'danger' : 'plain') +
        name(Br, 'float32: 4 bytes per number', now(1) ? 'violet' : 'plain');
      notes([['about one billion chunks, 768 numbers each', 'violet'], ['768 × 4 bytes: 3,072 bytes per vector', 'ink'],
        ['HNSW links at M = 32: 256 bytes', 'sand'], ['× 1 billion: about 3.3 TB of RAM', 'danger']]);
      if (now(0)) go('qv', 'p', 'req');
      if (now(3)) go('vg', 'p', 'poison');
      return out(L, ents, over_);
    }

    if (s === 1) {
      var F4 = G.brick(-168, 28, 4), T = G.table(-56, 84, 4, 3), I8 = G.brick(56, 28, 1), Pd = G.podium(168, 84);
      L.ft = D.Connect(F4, T, { id: 'ft', variant: 'solid' });
      L.ti = D.Connect(T, I8, { id: 'ti', variant: at(1) ? 'solid' : 'dashed' });
      L.ip = D.Connect(I8, Pd, { id: 'ip', variant: at(3) ? 'solid' : 'dashed' });
      ents += D.Brick({ x: F4.x, y: F4.y, n: 4, label: 'float32', mat: 'purple', dim: at(2) }) +
        D.Table({ x: T.x, y: T.y, rows: 4, cols: 3, header: false, hl: now(0) ? 2 : null, highlight: now(0) }) +
        D.Brick({ x: I8.x, y: I8.y, n: 1, mat: 'green', highlight: now(1) || now(2), dim: !at(1) }) +
        D.Podium({ x: Pd.x, y: Pd.y, highlight: now(3), dim: !at(3) });
      over_ += name(F4, 'float32: 4 bytes') + name(T, 'Calibration set', now(0) ? 'violet' : 'plain') +
        P({ x: I8.x, y: G.under(I8) + 10, text: now(1) ? 'step 160' : 'int8: 1 byte', tone: at(1) ? 'mint' : 'plain' })  // below the two links' V + name(Pd, at(3) ? 'Top 10: 0.915' : 'Top 10', at(3) ? 'sand' : 'plain');
      notes([['the range of each number on a sample of vectors', 'violet'], ['255 steps · 0.031 → 160 → 0.0306', 'ink'],
        ['61.4 MB → 15.4 MB', 'mint'], ['recall@10 0.915: 1 in 12 lost', 'sand']]);
      if (now(0)) go('ft', 'p', 'mine');
      if (now(1)) go('ti', 'p', 'mine');
      if (now(3)) go('ip', 'p', 'back');
      return out(L, ents, over_);
    }

    if (s === 2) {
      var Q2 = G.person(-224, 84), B = G.vdb(-112, 28), Fn = G.funnel(0, 84), Fv = G.table(112, 28, 4, 3), Tp = G.podium(224, 84);
      var res = at(2);
      L.qb = D.Connect(Q2, B, { id: 'qb', variant: 'solid' });
      L.bf = D.Connect(B, Fn, { id: 'bf', variant: 'solid' });
      L.ff = D.Connect(Fn, Fv, { id: 'ff', variant: res ? 'solid' : 'off' });
      L.fp = D.Connect(Fv, Tp, { id: 'fp', variant: at(3) ? 'solid' : res ? 'dashed' : 'off' });
      ents += D.Person({ x: Q2.x, y: Q2.y }) + D.VectorDB({ x: B.x, y: B.y, highlight: now(0) }) +
        D.Funnel({ x: Fn.x, y: Fn.y, in: 7, out: res ? 4 : 2, highlight: now(1) || now(2) }) +
        D.Table({ x: Fv.x, y: Fv.y, rows: 4, cols: 3, header: false, hl: now(2) ? [0, 2] : null, highlight: now(2), dim: !res }) +
        D.Podium({ x: Tp.x, y: Tp.y, highlight: now(3), dim: !at(1) });
      over_ += name(Q2, 'Question') + P({ x: B.x, y: B.y - 40, text: 'Bit codes in RAM', tone: now(0) ? 'violet' : 'plain' }) +
        name(Fn, res ? '3 × k candidates' : 'Top 10 by bits', now(1) ? 'danger' : now(2) ? 'sand' : 'plain') +
        P({ x: Fv.x, y: Fv.y - 42, text: 'Full vectors on disk', tone: res ? 'mint' : 'plain' }) +
        name(Tp, at(3) ? 'Top 10: 0.881' : now(1) ? 'Top 10: 0.422' : 'Top 10', at(3) ? 'mint' : now(1) ? 'danger' : 'plain');
      notes([['1 bit per number: 96 bytes · compare with XOR and a bit count', 'violet'], ['bits alone: recall@10 0.422', 'danger'],
        ['oversample: 3 × k candidates', 'ink'], ['rescore with full vectors: 0.881', 'mint']], true);
      if (now(0)) go('qb', 'q', 'req');
      if (now(1)) go('bf', 'p', 'mine', { duration: 900 });
      if (now(2)) go('ff', 'p', 'mine');
      if (now(3)) go('fp', 'p', 'back');
      return out(L, ents, over_);
    }

    if (s === 3) {
      var V6 = G.brick(-140, 28, 6), C = G.chunker(-28, 84), Cb = G.table(84, 28, 6, 3), Pq = G.brick(196, 84, 3);
      L.vc = D.Connect(V6, C, { id: 'vc', variant: 'solid' });
      L.cc = D.Connect(C, Cb, { id: 'cc', variant: at(1) ? 'solid' : 'dashed' });
      L.cp = D.Connect(Cb, Pq, { id: 'cp', variant: at(2) ? 'solid' : 'dashed' });
      ents += D.Brick({ x: V6.x, y: V6.y, n: 6, label: '768 numbers', mat: 'purple' }) + D.Chunker({ x: C.x, y: C.y, highlight: now(0) }) +
        D.Table({ x: Cb.x, y: Cb.y, rows: 6, cols: 3, header: true, hl: at(2) ? 3 : null, highlight: now(1), dim: !at(1) }) +
        D.Brick({ x: Pq.x, y: Pq.y, n: 3, label: '96 codes', mat: 'green', highlight: now(2) || now(3), dim: !at(2) });
      over_ += name(V6, 'One vector') + name(C, '96 pieces of 8', now(0) ? 'violet' : 'plain') +
        P({ x: Cb.x, y: Cb.y - 50, text: 'Codebook: 256 centers', tone: now(1) ? 'violet' : 'plain' }) +
        name(Pq, at(3) ? 'PQ code: 0.551 · 0.965' : 'PQ code: 96 bytes', at(3) ? 'mint' : 'plain');
      notes([['cut each vector into 96 pieces of 8 numbers', 'violet'], ['k-means: 256 centers per piece', 'ink'],
        ['a code is a foreign key into it', 'sand'], ['PQ 0.551 · rescored 0.965', 'mint']]);
      if (now(0)) go('vc', 'p', 'mine');
      if (now(1)) go('cc', 'p', 'mine');
      if (now(2)) go('cp', 'p', 'back');
      return out(L, ents, over_);
    }

    // s === 4: a Matryoshka cut, then the trap: more rows need a longer short list
    var M6 = G.brick(-182, 35, 6), M2 = G.brick(0, -56, 2), Rw = G.table(28, 98, 7, 3), Ov = G.funnel(140, 42), Tk = G.podium(252, 98);
    var grow = at(2);
    L.mm = D.Connect(M6, M2, { id: 'mm', variant: 'solid' });
    L.ro = D.Connect(Rw, Ov, { id: 'ro', variant: grow ? 'solid' : 'off' });
    L.ot = D.Connect(Ov, Tk, { id: 'ot', variant: grow ? 'solid' : 'off' });
    ents += D.Brick({ x: M6.x, y: M6.y, n: 6, label: '768 numbers', mat: 'purple', dim: grow }) +
      D.Brick({ x: M2.x, y: M2.y, n: 2, label: '256', mat: now(1) ? 'green' : 'purple', highlight: now(0) || now(1), dim: grow }) +
      D.Table({ x: Rw.x, y: Rw.y, rows: 7, cols: 3, header: false, highlight: now(2), dim: !grow }) +
      D.Funnel({ x: Ov.x, y: Ov.y, in: 7, out: now(3) ? 5 : 2, highlight: grow, dim: !grow }) +
      D.Podium({ x: Tk.x, y: Tk.y, highlight: now(3), dim: !grow });
    over_ += P({ x: M2.x + 70, y: G.under(M2), text: now(1) ? 'int8: 256 bytes' : 'First 256, normalized', tone: grow ? 'plain' : now(1) ? 'mint' : 'violet' })  // right of the cut link +
      name(Rw, 'Binary + rescore · 50,000 rows', grow ? 'sand' : 'plain') +
      P({ x: Ov.x, y: Ov.y - 30, text: now(3) ? 'Oversample 10' : 'Oversample 3', tone: now(3) ? 'mint' : now(2) ? 'danger' : 'plain' }) +
      name(Tk, now(3) ? 'Top 10: 0.994' : now(2) ? 'Top 10: 0.549' : 'Top 10', now(3) ? 'mint' : now(2) ? 'danger' : 'plain');
    notes([['first 256 numbers, normalized again: recall 0.770', 'violet'], ['in int8: 256 bytes, 12 × smaller', 'ink'],
      ['50,000 rows, oversample 3: 0.549', 'danger'], ['oversample 10: 0.994', 'mint']], true);
    if (now(0)) go('mm', 'p', 'mine');
    if (now(2)) go('ro', 'p', 'poison');
    if (now(3)) { go('ro', 'p', 'mine', { duration: 800 }); go('ot', 'q', 'back', { duration: 800, delay: 800 }); }
    return out(L, ents, over_);

    function out(Ls, e, o) {
      return { links: Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join(''), ents: e, packets: pk, over: o, anims: anims,
        label: 'Shrinking vectors on an isometric floor: a billion float32 vectors need terabytes of RAM; int8 stores one byte per number; binary codes find candidates and the full vectors rescore them; product quantization stores one byte per piece with a shared codebook; and a larger index needs a longer short list.' };
    }
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var bytes = ['3,072 + 256 links', '768', '96', '96 + a codebook', b >= 1 ? '256' : '256 floats'][s];
    var recall = s === 0 ? ['1.000 (exact)', 'good']
      : s === 1 ? (b === 3 ? ['0.915', 'warn'] : ['Not measured yet', 'warn'])
      : s === 2 ? (b === 3 ? ['0.881', 'good'] : b >= 1 ? ['0.422', 'bad'] : ['Not measured yet', 'warn'])
      : s === 3 ? (b === 3 ? ['0.551, 0.965 rescored', 'good'] : ['Not measured yet', 'warn'])
      : (b === 3 ? ['0.994', 'good'] : b === 2 ? ['0.549', 'bad'] : ['0.770', 'warn']);
    var ram = s === 0 ? (b === 3 ? ['About 3.3 TB', 'bad'] : ['Terabytes', 'warn'])
      : s === 1 ? ['4 times less', 'good'] : s === 2 || s === 3 ? ['32 times less', 'good'] : ['12 times less', 'good'];
    return [['Bytes per vector?', bytes, 'good'], ['Recall@10?', recall[0], recall[1]], ['RAM?', ram[0], ram[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d8', title: 'Shrinking vectors', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['small codes', '#b79ce6'], ['full-vector results', '#a9c5e8'], ['lost matches', '#f2a7a0']],
    viewBox: [-440, -181, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 31.123, "beats": [{"t": 0.5, "d": 7.766, "text": "A product manager asks: search ten years of tickets. That is about one billion chunks."}, {"t": 9.016, "d": 8.362, "text": "float32: 768 numbers × 4 bytes = 3,072 bytes per vector, about 3.07 TB in all."}, {"t": 18.127, "d": 5.369, "text": "HNSW links add M × 2 × 4 bytes: 256 bytes per vector at M = 32."}, {"t": 24.246, "d": 5.577, "text": "3,328 bytes per vector: about 3.3 TB of RAM."}], "rule": ["insight", "Key idea", "The links are part of the bill. Small codes do not shrink them."]}, {"dur": 29.411, "beats": [{"t": 0.5, "d": 6.058, "text": "Measure the range of each number on a sample: the calibration set."}, {"t": 7.308, "d": 8.368, "text": "Cut the range into 255 steps: 0.031 becomes step 160, which decodes to 0.0306."}, {"t": 16.426, "d": 4.878, "text": "The test index shrinks from 61.4 MB to 15.4 MB."}, {"t": 22.054, "d": 6.056, "text": "Recall@10 falls to 0.915: about 1 true neighbor in 12 drops out."}], "rule": ["tip", "Tip", "Calibrate the range on enough vectors. A narrow range clips the values outside it."]}, {"dur": 26.188, "beats": [{"t": 0.5, "d": 5.479, "text": "Keep the sign only: 768 numbers become 96 bytes, 32 times smaller."}, {"t": 6.729, "d": 6.345, "text": "Bits alone: recall@10 is 0.422. Close neighbors change places."}, {"t": 13.824, "d": 4.757, "text": "Take 3 times k candidates, and read their full float32 vectors."}, {"t": 19.331, "d": 5.557, "text": "Rank the candidates again: recall@10 rises to 0.881."}], "rule": ["next", "Rule", "Use small codes to find candidates, and full vectors to rank them."]}, {"dur": 27.411, "beats": [{"t": 0.5, "d": 4.452, "text": "PQ cuts each vector into 96 pieces of 8 numbers."}, {"t": 5.702, "d": 6.363, "text": "For each piece position, k-means learns 256 centers: the codebook."}, {"t": 12.815, "d": 5.965, "text": "Each piece becomes the number of its nearest center: 1 byte, 96 bytes in all."}, {"t": 19.529, "d": 6.581, "text": "PQ alone: 0.551. With a rescore: 0.965."}], "rule": ["insight", "Key idea", "The codebook is a lookup table, and each code is a foreign key into it."]}, {"dur": 32.87, "beats": [{"t": 0.5, "d": 8.602, "text": "Cut a Matryoshka vector to 256 numbers, and normalize it again: recall 0.770."}, {"t": 9.852, "d": 4.935, "text": "256 numbers in int8: 256 bytes, 12 times smaller."}, {"t": 15.537, "d": 8.208, "text": "50,000 rows, oversample 3: binary plus a rescore falls to 0.549."}, {"t": 24.495, "d": 7.074, "text": "Oversample 10: recall@10 rises to 0.994. Measure it on your data."}], "rule": ["next", "Rule", "Recall moves with your data. Measure it."]}]} };
  window.LESSON_STAGE = keep;
})();
