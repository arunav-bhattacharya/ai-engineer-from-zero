/* w06d2 · Reranking, draft of the new form: the stage is the map of the page. Five steps, with the names and the order of the
   five parts (content/drafts/w06d2.tour.json). It uses the objects and the places of scenes/w06d2.js; there is no new 3D object.
   Emma -(-V)-> App -(U)-> Chat model; App -(-U)-> Reranker -(-U)-> Fast search; in step 4 the three kinds hang off the reranker. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Two forms of the map. Wide: the chain runs from left to right. Phone: it goes down in a zigzag, so a label is about as large as
  // the text of the page. at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail].
  // The objects stand in the middle of the frame, with the same free space left and right, and a bubble does not go past the objects.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352],
      O: { app: G.app(34, 0), cust: G.person(146, -56), llm: G.model(146, 56), rr: G.funnel(-64, -49), vdb: G.vdb(-176, -105), api: G.globe(-176, 7), judge: G.model(-176, 7) },
      at: { ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'], find: [-146, -184], read: [22, 112], rr: [-92, 62], out: [-92, 62], side: [-60, 88] },
      seq: { x: -20, y: -190, w: 472, row: 56 } },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { app: G.app(0, -13), cust: G.person(-124, 49), llm: G.model(124, 49), rr: G.funnel(124, -75), vdb: G.vdb(0, -137), api: G.globe(0, -137), judge: G.model(0, -137) },
      at: { ask: [-106, -25, 104, 'bl'], bot: [84, 152, 150, 'tr'], find: [-96, -190], read: [-94, 152], rr: [106, -150], out: [106, -150], side: [0, -190] },
      seq: { x: 0, y: -196, w: 350, row: 64 } }
  };
  var NAMES = { app: 'Bill app', cust: 'Emma', llm: 'Chat model', rr: 'Reranker', vdb: 'Fast search', side: '' };
  var STEPS = ['Found, but not read', 'Search wide, then read again', 'Read both together', 'Choose the second step', 'Look at the pool first']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['av'], ['al']], [['rv'], [], ['ar', 'al']], [[], [], []], [['rs'], ['rs'], ['rs']], [['rv'], [], []]];
  var HI = [[['cust'], ['vdb'], ['llm']], [['vdb'], ['rr'], ['llm']], [[], [], []], [['side'], ['side'], ['side']], [['vdb'], ['rr'], ['vdb']]];
  var KIND = ['Your chat model', 'A cross-encoder', 'A rented one'];

  // Step 3 is about when each model reads: a sequence (flat, no floor)
  function readSeq(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: 28, idp: 'eq', upto: [1, 3, 4][b], hot: [0, 2, 3][b], hiActors: b === 0 ? ['bi'] : ['cross'],
      actors: [{ id: 'app', name: 'Bill app', mat: 'blue' }, { id: 'bi', name: 'Fast search', mat: 'purple' }, { id: 'cross', name: 'Reranker', mat: 'green' }],
      phases: [{ at: 0, label: 'before the question' }, { at: 1, label: 'after the question' }],
      msgs: [{ from: 'app', to: 'bi', text: 'each text alone: a vector' }, { from: 'app', to: 'bi', text: 'the question: a vector' },
        { from: 'app', to: 'cross', text: 'question + R11, together' }, { from: 'cross', to: 'app', text: 'R11: 9 of 10 points', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (b === 0) go(0, 'c', 'msg');
    if (b === 1) { go(1, 'q', 'req'); go(2, 'p', 'req', { delay: 1100 }); }
    if (b === 2) go(3, 's', 'back');
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. Before the question, the fast search turns each text into a vector. After the question, it turns the question into a vector. The reranker reads the question and text R11 together, and gives 9 of 10 points.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at;
    if (s === 2) return readSeq(b, F);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasRr = s >= 1, side = s === 3, find = !(phone && side),   // phone, step 4: the kind of reranker takes the place of the search
      v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }) };
    if (hasRr) { L.ar = D.Connect(O.app, O.rr, { id: 'ar', heads: 'both', variant: v('ar') }); if (find) L.rv = D.Connect(O.rr, O.vdb, { id: 'rv', heads: 'both', variant: v('rv') }); }
    else L.av = D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av'), prefer: phone ? 'V' : 'U' });   // phone: past the place that the reranker takes in step 2
    if (side) L.rs = D.Connect(O.rr, O[b === 2 ? 'api' : 'judge'], { id: 'rs', heads: 'both', variant: v('rs') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join(''), lost = s === 0 && b === 2 || s === 4 && b >= 1;
    var ents = (find ? D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: s === 0 && b >= 1 ? ['#f3b47f'] : null }) : '') +
      (hasRr ? D.Funnel({ x: O.rr.x, y: O.rr.y, in: s === 4 ? 5 : 7, out: s === 1 && b < 2 ? 0 : 4, highlight: hi.rr, enter: s === 1 && b === 0 }) : '') +
      (side && b < 2 ? D.Model({ x: O.judge.x, y: O.judge.y, mat: b ? 'green' : 'blue', highlight: true, enter: true }) : '') +
      (side && b === 2 ? D.Globe({ x: O.api.x, y: O.api.y, highlight: true, enter: true }) : '') +
      D.App({ x: O.app.x, y: O.app.y }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if (k === 'rr' && !hasRr || k === 'side' && !side || k === 'vdb' && !find) return '';
      var o = k === 'side' ? O[b === 2 ? 'api' : 'judge'] : O[k];
      return P({ x: o.x, y: G.under(o), text: k === 'side' ? KIND[b] : NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(T.ask, 'I agreed to 40 dollars, but you tried to take 60.', 'ask', 0);
      if (at(1)) over += note(T.find, 'right text R11: place 6', 'violet', 1);
      if (at(2)) over += note(T.read, 'reads only the first 4', 'danger', 2) + say(T.bot, 'This error does not match any help text.', 'bad', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('av', 'q', 'req', { duration: 1200 }); go('av', 'r', 'msg', { duration: 1200, back: true, delay: 1200 }); }
      if (now(2)) { go('al', 'p', 'msg'); go('ca', 'a', 'back', { back: true, delay: 1300 }); }
    }
    if (s === 1) {
      over += note(T.find, 'pool: the first 20 texts', 'violet', 0);
      if (at(1)) over += note(T.rr, 'reads all 20 again', 'sand', 1);
      if (at(2)) over += note(T.read, 'the best 4: R11 is first', 'mint', 2) + say(T.bot, 'The amount is not the one that you approved.', 'good', 2);
      if (now(0)) go('rv', 'pool', 'heavy', { back: true });
      if (now(2)) { go('ar', 'b4', 'msg', { duration: 1000, back: true }); go('al', 'p', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(T.side, ['nothing to install, slow', 'gives only scores, fast', 'a key, and your texts leave'][b], ['sand', 'mint', 'violet'][b], b);
      go('rs', 'p', 'msg', { duration: 1100 }); go('rs', 's', 'back', { duration: 1100, back: true, delay: 1100 });
    }
    if (s === 4) {
      over += note(T.find, 'a pool of only 5 texts', 'violet', 0);
      if (at(1)) over += note(T.out, 'R11 stays outside', 'danger', 1);
      if (at(2)) over += note(T.read, 'print the pool first', 'mint', 2);
      if (now(0)) go('rv', 'pool', 'msg', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. Emma asks the bill app, a fast search finds texts' + (hasRr ? ', a reranker reads them again' : '') + ', and a chat model answers.' };
  }
  window.LESSON_STAGE = { id: 'w06d2', title: 'Reranking', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['texts', '#efb041', 1], ['pool of texts', '#e8834d', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
