/* w11d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d4 · LoRA (intuition): the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d4.tour.json). The model of Nina is the hub. Nina, the memory of her computer (a tray of 27 GB) and the place `slot` (messages,
   examples, the test task) stand on three sides; from step 2 the adapter is on the fourth: the thin grids B (a column) and A (a row). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, BIG = 1.2;   // BIG: the size of the model
  // ask, bot: bubbles, [x, y, wrap width, tail]. mem: the name of the memory, memNote: its note. A note stands under the name of its object; on the phone the note of the adapter stands above it.
  var FORM = {
    wide: { viewBox: [-234, -172, 492, 352], cap: 8, model: [34, 0], nina: [160, -63], slot: [160, 63], size: .8, ada: [-120, -77], tray: [-120, 77], mem: [-52, 122], memNote: [-52, 145], bot: [122, -134, 210, 'br'] },
    phone: { viewBox: [-172, -206, 360, 400], cap: 4, model: [0, 3], nina: [-112, 59], slot: [126, 66], size: .7, ada: [-101, -47.5], tray: [105, -49.5], mem: [122, -2], memNote: [100, -112], bot: [-74, 166, 140, 'tl'] }
  };
  var STEPS = ['What a full training moves', 'A small add-on', 'Train it and test it', 'How large must it be?', 'Now it fits', 'One small file in your app']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var SLOT = ['Messages', 'Messages', 'Examples', 'Test task', 'Examples', 'Messages'];
  var HOT = [[['nm', 'sm'], ['mt'], ['mt']], [['nm'], ['am'], ['am']], [['sm'], ['am'], ['nm']], [['am'], ['sm', 'am'], ['am']], [['mt', 'am'], ['mt'], ['mt', 'sm']], [['am'], ['am', 'nm'], ['am']]];
  var HI = [[['model'], ['model'], ['tray']], [['model'], ['ada'], ['ada']], [['slot'], ['ada'], ['model']], [['ada'], ['ada'], ['ada']], [['tray'], ['tray'], ['tray']], [['ada'], ['ada'], ['model']]];
  // what stands in the memory, in gigabytes
  var MEM = [[[], [], [[32, 'blue']]], [[], [], []], [[], [], []], [[], [], []], [[[4, 'blue'], [.9, 'orange']], [[1.2, 'green'], [.9, 'orange']], [[1.2, 'green'], [.9, 'orange'], [12, 'yellow']]], [[], [], []]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, has = s > 0 && !(s === 1 && b === 0), merged = s === 5 && at(2), rank = s === 3 && at(2) ? 2 : 1, table = s > 1 && s < 5;
    var O = { model: { x: F.model[0], y: F.model[1], a: 60, t: 14 }, nina: g('person', 'nina'), slot: table ? G.table(F.slot[0], F.slot[1], 3, 2) : g('docs', 'slot'), tray: G.budget(F.tray[0], F.tray[1], F.cap) };
    if (has) O.ada = { x: F.ada[0], y: F.ada[1], a: 74 * F.size, t: 5, hu: 24 * F.size, hv: 50 * F.size };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('nm', 'nina', 'model', 'both') + link('sm', 'slot', 'model', 'end') + link('mt', 'model', 'tray', 'both') + link('am', 'ada', 'model', merged ? 'end' : 'both');
    var parts = MEM[s][b].map(function (p) { return { n: p[0] * F.cap / 27, mat: p[1] }; });
    // the thin grids B (rank columns) and A (rank rows) side by side; v: the way of a grid from the middle of the adapter, along V
    var thin = function (v, rows, cols) { return D.Table({ x: v, y: -v / 2, rows: rows, cols: cols, header: false, highlight: hi.ada }); };
    var ents = (has ? '<g transform="translate(' + F.ada[0] + ' ' + F.ada[1] + ') scale(' + F.size + ')" opacity="' + (merged ? .45 : 1) + '">' + thin(16, rank, 4) + thin(rank > 1 ? -44 : -40, 4, rank) + '</g>' : '') +
      D.Budget({ x: O.tray.x, y: O.tray.y, cap: F.cap, parts: parts, highlight: hi.tray }) +
      (hi.model ? (D.Slab({ x: O.model.x, y: O.model.y, a: 45, t: 16, highlight: true }).match(/<g class="iso-mark">.*?<\/g>/) || [''])[0] : '') +   // the ring of a slab, without the slab: a mark in the scaled group would cover the arrow heads
      '<g transform="translate(' + O.model.x + ' ' + O.model.y + ') scale(' + BIG + ')">' + D.Model({ x: 0, y: 0, mat: merged ? 'orange' : s === 4 && at(1) ? 'green' : 'blue', glow: hi.model }) + '</g>' +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'engineer', cut: 'long', glasses: s > 0, hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.nina }) +
      (table ? D.Table({ x: O.slot.x, y: O.slot.y, rows: 3, cols: 2, highlight: hi.slot }) : D.Docs({ x: O.slot.x, y: O.slot.y, count: 48, highlight: hi.slot }));
    var N = { model: 'Label model', nina: 'Nina', slot: SLOT[s], ada: 'Adapter' };
    var over = Object.keys(N).map(function (k) { return O[k] ? P({ x: O[k].x, y: k === 'ada' ? O[k].y + (phone ? 50 : 58) : G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }) : ''; }).join('') +
      P({ x: F.mem[0], y: F.mem[1], text: 'Memory', tone: hi.tray ? 'mint' : 'plain' });
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, tone, k) { return S({ x: F.bot[0], y: F.bot[1], text: text, tone: tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = k === 'ada' ? (phone ? o.y - 44 : o.y + 81) : G.under(o) + 23;
      if (k === 'tray') { x = F.memNote[0]; y = F.memNote[1]; }
      if (phone) x = Math.max(-160 + wide(text) / 2, Math.min(176 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note('model', '0 of 48 right', 'danger', 0) + say(phone ? 'A few ways to label this message: ...' : 'A few ways to label this message. Option 1: ...', 'bad', 0);
      if (at(1)) over += b < 2 ? note('tray', 'notes for each weight', 'sand', 1) : note('tray', 'too large: 32 GB', 'danger', 2);
      if (now(0)) { go('sm', 'q', 'req'); go('nm', 'a', 'poison', { back: true, delay: 1000 }); }
      if (now(1) || now(2)) go('mt', 'w', 'heavy');
    }
    if (s === 1) {
      over += note('model', 'frozen', 'violet', 0) + note('nina', b ? 'two thin grids' : 'no weight moves', 'sand', b < 2 ? b : 1);
      if (at(2)) over += note('ada', 'B times A', 'mint', 2);
      if (now(2)) go('am', 'c', 'back');
    }
    if (s === 2) {
      over += note('slot', '192 with labels', 'violet', 0);
      if (at(1)) over += note('ada', 'only this moves', 'mint', 1);
      if (at(2)) over += note('model', '40 of 48 right', 'mint', 2) + say('late fee', 'good', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('sm', 'e' + i, 'mine', { duration: 800, delay: 300 * i }); });
      if (now(1)) go('am', 'c', 'mine', { back: true });
      if (now(2)) go('nm', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += b === 0 ? note('ada', 'one pair: rank 1', 'sand', 0) : b === 1 ? note('ada', 'rank 1: only half', 'danger', 1) : note('ada', 'rank 2: all of it', 'mint', 2);
      if (at(1)) over += note('slot', '2 kinds of change', 'violet', 1);
      if (now(1)) go('sm', 'e', 'mine');
      if (now(2)) go('am', 'c', 'back');
    }
    if (s === 4) {
      over += [note('tray', 'LoRA: about 4 GB', 'mint', 0), note('tray', 'QLoRA: about 1.5 GB', 'mint', 1), note('tray', 'real run: 15 of 27 GB', 'sand', 2)][b];
      if (at(1)) over += b === 1 ? note('model', '4 bits', 'violet', 1) : '';
      if (now(0) || now(1)) go('mt', 'w', 'msg');
      if (now(2)) { go('sm', 'e', 'mine'); go('mt', 'w', 'heavy', { delay: 1000 }); }
    }
    if (s === 5) {
      over += b < 1 ? note('ada', 'one file: 67 MB', 'sand', 0) : note('ada', b < 2 ? 'one for each job' : 'the file is gone', b < 2 ? 'mint' : 'violet', b);
      if (at(2)) over += note('model', 'merged', 'violet', 2);
      if (now(1)) { go('am', 'c', 'back'); go('nm', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('am', 'c', 'heavy');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The model of Nina gets 48 messages and gives no right label. A full training needs 32 gigabytes, more than the 27 in the memory.', 'The model is frozen. Beside it stands an adapter, made of a thin column and a thin row.',
        'The model sees 192 examples, and only the adapter moves. Then 40 of 48 labels are right.', 'With one column and one row, the adapter learns half of the test task. With two pairs, it learns all of it.',
        'The training with LoRA takes about 4 gigabytes, with QLoRA about 1.5, and a real run used almost 15 of 27.', 'The adapter is a file of 67 megabytes. Nina keeps it beside the model, or she merges it into the weights.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d4', title: 'LoRA (intuition)', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['right label', '#9fd28f'], ['training example', '#b79ce6'], ['wrong reply', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.054, "beats": [{"t": 0.5, "d": 3.503, "text": "The label model gets a message, and it sends back a long text."}, {"t": 4.753, "d": 5.064, "text": "To change this habit, a full training moves every weight and keeps notes for each one."}, {"t": 10.567, "d": 4.186, "text": "These notes need 32 gigabytes, and the memory has 27."}], "rule": ["insight", "Key idea", "Training needs about 16 bytes for each weight. Running needs 2 or less."]}, {"dur": 15.287, "beats": [{"t": 0.5, "d": 2.749, "text": "Nina freezes the model, so no weight moves."}, {"t": 3.999, "d": 5.123, "text": "A small adapter stands beside it, with a thin column B and a thin row A."}, {"t": 9.872, "d": 4.115, "text": "B times A is a small correction, and each layer adds it to its result."}], "rule": ["tip", "Tip", "B starts with zeros, so the adapter changes nothing at the start."]}, {"dur": 12.842, "beats": [{"t": 0.5, "d": 4.006, "text": "The model sees 192 messages, each with the right label."}, {"t": 5.256, "d": 2.199, "text": "Only the numbers of the adapter move."}, {"t": 8.206, "d": 3.336, "text": "Then 40 of 48 new messages get the right label."}], "rule": ["next", "Rule", "Score the adapter with messages that it never saw."]}, {"dur": 14.899, "beats": [{"t": 0.5, "d": 4.084, "text": "The rank is the number of pairs in the adapter, and here it is one."}, {"t": 5.334, "d": 4.858, "text": "This test task needs two kinds of change, so rank 1 learns half of it."}, {"t": 10.942, "d": 2.657, "text": "With a second pair, the adapter learns all of it."}], "rule": ["insight", "Key idea", "The rank is a limit. More than the task needs does not help."]}, {"dur": 13.618, "beats": [{"t": 0.5, "d": 3.913, "text": "The frozen weights have no notes, so they fill only a small part of the memory."}, {"t": 5.163, "d": 3.138, "text": "With a base in 4 bits, the weights get even smaller."}, {"t": 9.05, "d": 3.268, "text": "The results between the layers need the largest part, and it still fits."}], "rule": ["tip", "Tip", "QLoRA saves memory, but the training takes longer."]}, {"dur": 15.106, "beats": [{"t": 0.5, "d": 3.072, "text": "The adapter leaves the training as one small file."}, {"t": 4.322, "d": 4.864, "text": "The app loads the model with this file, and another job can bring another file."}, {"t": 9.936, "d": 3.87, "text": "A merge writes the correction into the weights, and the file is gone."}], "rule": ["warn", "Watch out", "Use an adapter only with the exact model that it was trained with."]}]} };
  window.LESSON_STAGE = keep;
})();
