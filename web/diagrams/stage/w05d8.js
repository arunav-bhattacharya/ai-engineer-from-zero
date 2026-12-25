/* w05d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d8 · Shrinking vectors: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w05d8.tour.json). One V line: Sam -(V)-> the RAM of the index (a Budget tray) -(V)-> the top 10. The full vectors stand
   on a disk, on the U line of the tray. The place behind the tray (how) holds the method of the step: a number, the short list, the codebook.
   One cell of the tray is 320 bytes of one vector on the wide form and 384 bytes on the phone, so the parts have the right lengths:
   float32 3,072, int8 768, bits and PQ 96 (drawn a little longer, or nobody sees them), 256 numbers 1,024, links 256. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  function tray(x, y, cap) { return Object.assign(G.budget(x, y, cap), { hu: 19, hv: 7 * cap + 3 }); }   // so that links reach its long side too
  // at: a free place next to the object that the note explains; ram and ramNote are left of the line from the tray to the disk
  var FORM = {
    wide: { viewBox: [-268, -196, 492, 352], cap: 8, cell: 320, vector: [6, 2],
      O: { sam: G.person(-202, 51), ram: tray(-20, -40, 8), top: G.podium(148, -124), disk: G.vdb(120, 30), how: [-146, -103] },
      at: { ask: [-150, -84, 170, 'bl'], ram: [-52, 24], note: [-52, 47] } },
    phone: { viewBox: [-180, -184, 360, 370], cap: 6, cell: 384, vector: [3, 1],
      O: { sam: G.person(-128, 52), ram: tray(-16, -4, 6), top: G.podium(110, -67), disk: G.vdb(110, 59), how: [-100, -46] },
      at: { ask: [-104, -52, 108, 'bl'], ram: [-38, 48], note: [-38, 71] } }
  };
  var STEPS = ['An index that does not fit', 'One byte for each number', 'One bit, then a second look', 'Change it in Postgres', 'Measure again when it grows', 'Two more ways', 'When to shrink an index']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3, 3];
  var HOT = [[['sr'], [], []], [['hr'], [], ['rt']], [[], ['rt'], ['hr', 'rd'], ['rd', 'rt']], [[], ['hr'], ['rd', 'rt']], [['rt'], ['hr', 'rd'], ['rt']], [['hr'], ['hr'], ['hr']], [[], [], ['rd']]];
  var HI = [[['sam'], ['ram'], ['ram']], [['how'], ['ram'], ['top']], [['ram'], ['top'], ['disk'], ['top']], [['sam'], ['how'], ['disk']], [['top'], ['how'], ['sam']], [['how'], ['top'], ['how']], [['ram'], ['ram'], ['disk']]];
  // what one vector needs in RAM, in bytes: [the numbers, their material]; the links come after them
  var BYTES = [[null, [3072, 'purple'], [3072, 'purple']], [[3072, 'purple'], [768, 'green'], [768, 'green']], [[96, 'green'], [96, 'green'], [96, 'green'], [96, 'green']],
    [[96, 'green'], [96, 'green'], [96, 'green']], [[96, 'green'], [96, 'green'], [96, 'green']], [[96, 'green'], [96, 'green'], [1024, 'purple']], [[1536, 'purple'], [768, 'green'], [96, 'green']]];
  var HOW = [null, 'One number', 'Short list', 'Inner query', 'Short list', 'Codebook', null];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var hx = O.how[0], hy = O.how[1], brick = s === 1 || s === 5 && at(2), book = s === 5 && !at(2), studs = s === 1 ? (at(1) ? 1 : 4) : F.vector[1];
    var how = book ? G.table(hx, hy, 4, 3) : brick ? G.brick(hx, hy, studs) : G.funnel(hx, hy), showHow = s > 0 && s < 6 && !(s === 2 && !at(2)) && !(s === 3 && !at(1));
    var tip = hy - (book ? 48 : brick ? 27 + 4 * Math.min(studs, 4) : 34);   // the name of the method stands above it, and its note above the name
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { sr: D.Connect(O.sam, O.ram, { id: 'sr', variant: v('sr') }), rt: D.Connect(O.ram, O.top, { id: 'rt', variant: v('rt') }),
      rd: D.Connect(O.ram, O.disk, { id: 'rd', heads: 'both', variant: v('rd') }) };
    if (showHow) L.hr = D.Connect(how, O.ram, { id: 'hr', variant: v('hr') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var B = BYTES[s][b], parts = B ? [{ n: Math.max(.5, B[0] / F.cell), mat: B[1] }] : [];
    if (B && !(s === 0 && b < 2)) parts.push({ n: 256 / F.cell, mat: 'yellow' });
    var ents = (showHow ? (book ? D.Table({ x: hx, y: hy, rows: 4, cols: 3, header: false, hl: at(1) ? 2 : null, highlight: hi.how, enter: now(0) })
        : brick ? D.Brick({ x: hx, y: hy, n: studs, mat: s === 1 && at(1) ? 'green' : 'purple', label: s === 5 ? '256' : '', highlight: hi.how, enter: now(0) })
        : D.Funnel({ x: hx, y: hy, in: 7, out: s === 4 && at(1) ? 5 : 2, highlight: hi.how, enter: s === 2 && now(2) || s === 3 && now(1) })) : '') +
      D.Podium({ x: O.top.x, y: O.top.y, highlight: hi.top }) + D.Budget({ x: O.ram.x, y: O.ram.y, cap: F.cap, parts: parts, highlight: hi.ram }) +
      D.VectorDB({ x: O.disk.x, y: O.disk.y, highlight: hi.disk }) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true, face: 'right', highlight: hi.sam });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.sam, 'Sam', 'sam') + nm(O.top, 'Top 10', 'top') + nm(O.disk, 'Full vectors on disk', 'disk') + (showHow ? P({ x: hx, y: tip, text: s === 5 && at(2) ? 'Matryoshka' : HOW[s], tone: hi.how ? 'mint' : 'plain' }) : '') +
      P({ x: T.ram[0], y: T.ram[1], text: 'RAM', tone: hi.ram ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var under = function (o) { return [o.x, G.under(o) + 23]; }, ram = T.note, top = under(O.top), hw = [hx, tip - 23];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += S({ x: T.ask[0], y: T.ask[1], text: 'Search all old tickets.', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(0) });
      if (b === 1) over += note(ram, '10 million vectors', 'violet', 1);
      if (at(2)) over += note(ram, '39 GB, but 16 GB fit', 'danger', 2);
      if (now(0)) go('sr', 'q', 'req');
    }
    if (s === 1) {
      over += note(hw, at(1) ? '1 byte' : '4 bytes', at(1) ? 'mint' : 'violet', at(1) ? 1 : 0);
      if (at(1)) over += note(ram, 'the links stay', 'sand', 1);
      if (at(2)) over += note(top, '1 of 12 is lost', 'danger', 2);
      if (now(0)) go('hr', 'n', 'msg');
      if (now(2)) go('rt', 'a', 'back');
    }
    if (s === 2) {
      over += note(ram, 'only the sign', 'mint', 0);
      if (b === 1 || b === 2) over += note(top, 'finds 4 of 10', 'danger', 1);
      if (at(2)) over += note(hw, '30 candidates', 'violet', 2);
      if (at(3)) over += note(top, 'finds 9 of 10', 'mint', 3);
      if (now(1)) go('rt', 'a', 'poison');
      if (now(2)) { go('hr', 'c', 'msg', { duration: 1000 }); go('rd', 'c2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(3)) { go('rd', 'f', 'heavy', { back: true, duration: 1000 }); go('rt', 'a', 'back', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(ram, 'the new index', 'mint', 0);
      if (at(1)) over += note(hw, 'limit 30', 'violet', 1);
      if (at(2)) over += note(top, 'limit 10', 'mint', 2) + note(under(O.disk), 'the table', 'sand', 2);
      if (now(1)) go('hr', 'c', 'msg');
      if (now(2)) { go('rd', 'f', 'heavy', { back: true, duration: 1000 }); go('rt', 'a', 'back', { duration: 1000, delay: 1000 }); }
    }
    if (s === 4) {
      over += note(ram, '50,000 rows', 'violet', 0) + note(hw, at(1) ? '100 candidates' : '30 candidates', at(1) ? 'mint' : 'sand', at(1) ? 1 : 0) +
        note(top, at(1) ? 'finds all 10' : 'half is lost', at(1) ? 'mint' : 'danger', at(1) ? 1 : 0);
      if (now(0)) go('rt', 'a', 'poison');
      if (now(1)) { go('hr', 'c', 'heavy', { duration: 1000 }); go('rd', 'c2', 'heavy', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('sr', 'q', 'req');
    }
    if (s === 5) {
      if (!at(2)) over += note(hw, 'typical pieces', 'violet', 0); else over += note(hw, 'the first numbers', 'mint', 2);
      over += note(ram, at(2) ? 'fewer numbers' : '1 byte for a piece', 'mint', at(2) ? 2 : 0);
      if (b === 1) over += note(top, 'finds more', 'mint', 1);
      if (now(0) || now(2)) go('hr', 'c', 'msg');
      if (now(1)) go('rt', 'a', 'back');
    }
    if (s === 6) {
      over += note(ram, ['it fits: no change', 'less detail', 'small codes'][b], ['mint', 'violet', 'mint'][b], b);
      if (at(2)) over += note(under(O.disk), 'the rest', 'sand', 2);
      if (now(2)) go('rd', 'c2', 'heavy');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Sam asks a question. The search compares small codes in RAM, and it gives the top 10. The full vectors stand on a disk. ' +
        ['The vectors of ten million pieces and their links are too long for the RAM.', 'With one byte for each number, the vectors take a quarter of the place.', 'With one bit for each number, the search takes 30 candidates and reads their full vectors.',
          'The inner query finds candidates in the new index, and the outer query reads the full vectors in the table.', 'With 50,000 rows, the short list must be longer.', 'A codebook gives each piece of a vector one byte, and a Matryoshka vector keeps its first 256 numbers.', 'A small index stays as it is, a larger one gets less detail, and a very large one keeps only small codes in RAM.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d8', title: 'Shrinking vectors', level: 'Intermediate',
    legend: [['float32 numbers', '#cbbae6', 1], ['small codes', '#b3d79f', 1], ['links to neighbors', '#f6cd82', 1], ['does not fit', '#f8d5cf', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.779, "beats": [{"t": 0.5, "d": 3.182, "text": "Sam wants his help bot to search all old tickets."}, {"t": 4.432, "d": 3.204, "text": "The index holds 10 million vectors and the links between them."}, {"t": 8.386, "d": 4.093, "text": "It needs 39 GB of RAM, and the server of Sam has 16."}], "rule": ["insight", "Key idea", "The links are part of the bill. Small codes do not shrink them."]}, {"dur": 13.719, "beats": [{"t": 0.5, "d": 3.766, "text": "Sam first stores each number in 1 byte instead of 4."}, {"t": 5.016, "d": 3.204, "text": "The numbers now take a quarter of the place, and the links stay."}, {"t": 8.97, "d": 3.449, "text": "But 1 true neighbor in 12 drops out of the top 10."}], "rule": ["tip", "Tip", "Measure the range of each number on enough vectors. A narrow range clips the values outside it."]}, {"dur": 19.739, "beats": [{"t": 0.5, "d": 4.643, "text": "One bit keeps only the sign, so the numbers need almost no RAM."}, {"t": 5.893, "d": 3.787, "text": "With the bits alone, more than half of the true top 10 is gone."}, {"t": 10.43, "d": 4.452, "text": "So the search takes 30 candidates, and reads their full vectors from the disk."}, {"t": 15.632, "d": 2.807, "text": "It ranks them again, and most of the lost neighbors come back."}], "rule": ["next", "Rule", "Use small codes to find candidates, and full vectors to rank them."]}, {"dur": 15.016, "beats": [{"t": 0.5, "d": 3.011, "text": "Sam adds a second index to the same table."}, {"t": 4.261, "d": 4.384, "text": "The inner query reads this small index in RAM, and it finds the candidates."}, {"t": 9.395, "d": 4.321, "text": "The outer query reads the full vectors from the table, and it returns the top 10."}], "rule": ["tip", "Tip", "Keep the old index until the new search has worked for some days."]}, {"dur": 15.373, "beats": [{"t": 0.5, "d": 4.863, "text": "The index grows to 50,000 rows, and the short list misses almost half."}, {"t": 6.113, "d": 3.394, "text": "A list of 100 candidates brings the lost neighbors back."}, {"t": 10.257, "d": 3.816, "text": "So Sam runs his saved questions again after each large load."}], "rule": ["next", "Rule", "Recall moves with your data. Measure it against exact search."]}, {"dur": 16.046, "beats": [{"t": 0.5, "d": 3.148, "text": "A codebook stores one byte for each piece of a vector."}, {"t": 4.398, "d": 4.625, "text": "So a vector takes the same place as its bits, but the search finds more."}, {"t": 9.772, "d": 4.973, "text": "A Matryoshka model gives a shorter vector, with only the first 256 numbers."}], "rule": ["insight", "Key idea", "The codebook is a lookup table, and each code is a foreign key into it."]}, {"dur": 15.468, "beats": [{"t": 0.5, "d": 3.961, "text": "A small index fits into the RAM, so Sam changes nothing."}, {"t": 5.211, "d": 3.994, "text": "A larger one does not fit, so he stores the numbers with less detail."}, {"t": 9.955, "d": 4.213, "text": "A very large one keeps only small codes in RAM, and the disk holds the rest."}], "rule": ["next", "Rule", "Take the first way that fits, and measure its recall."]}]} };
  window.LESSON_STAGE = keep;
})();
