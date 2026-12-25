/* w05d2 · Loading and chunking docs: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w05d2.tour.json). A diamond with the same five objects in all steps: the runbooks -(U)-> the cut script -(V)-> the chunks
   -(-U)-> the runbook bot, and Helen -(U)-> the runbook bot. The colours of the lines on a chunk are its topics: check, restart, who to call. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask and bot: a free place for a bubble, [x, y, wrap width, tail]. cut: the note of the script, 'r' = x is the right edge.
  var FORM = {
    wide: { viewBox: [-263, -212, 492, 372], right: 217, left: -251, bot: [-28, -50], cust: [-162, -117], docs: [-162, 17], script: [-28, 84], chunks: [106, 17],
      ask: [-82, -187, 300, 'bl'], say: [84, -108, 170, 'bl'], cut: [-80, 124, 'r'] },
    phone: { viewBox: [-174, -206, 360, 400], right: 180, left: -168, bot: [-4, -30], cust: [-116, -86], docs: [-116, 18], script: [-4, 74], chunks: [100, 22],
      ask: [-80, -172, 160, 'bl'], say: [84, -102, 120, 'bl'], cut: [-4, 162] }
  };
  var STEPS = ['One wrong yes at night', 'Why do we cut a page?', 'Cut by count', 'Cut at the headings', 'A header on each chunk', 'Right size, clean pages', 'The full job', 'When to cut, and the rules']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  // links: h = Helen, d = the pages, k = the script to the chunks, r = the bot reads the chunks
  var HOT = [[['h'], ['r'], ['h']], [['r'], ['d', 'k'], ['d', 'k']], [['d', 'k'], ['k'], ['k']], [['d'], ['d', 'k'], ['k']], [['k'], ['k'], ['r']], [['k'], ['d'], ['d']], [['d', 'k'], ['h', 'r'], ['r', 'h']], [['d'], ['d', 'k'], ['k']]];
  var HI = [[['cust'], ['chunks'], ['chunks']], [['bot'], ['chunks'], ['script', 'chunks']], [['script'], ['chunks'], ['chunks']], [['docs'], ['script', 'chunks'], ['script']], [['chunks'], ['chunks'], ['bot']], [['chunks'], ['docs'], ['docs']], [['script'], ['chunks'], ['bot']], [['docs'], ['script'], ['chunks']]];
  var A = '#9B82C9', B = '#6FA862', C = '#5E8FC4';   // the three topics of the runbook: check, restart, who to call

  // the chunks: a cut by count gives five that lie on each other, a cut at the headings gives three. Before the cut, the page is one piece
  function cardsOf(s, b) {
    var five = [{ c: A }, { c: [A, B] }, { c: B }, { c: [B, C] }, { c: C }], head = function (h, m, k) { return [A, B, C].map(function (c, i) { return { c: c, head: h, mark: k == null || k === i ? m : null }; }); };
    if (s === 0) { if (b === 2) five[2].mark = 'bad'; return five; }
    if (s === 1) return b < 2 ? [{ c: [A, B, C], mark: b === 1 ? 'bad' : null }] : head(false);
    if (s === 2) { if (b === 2) five[1].mark = five[3].mark = 'bad'; return five; }
    if (s === 3) return b === 0 ? five : head(false);
    if (s === 4) return head(b >= 1, b === 2 ? 'ok' : null, 1);
    if (s === 6) return head(true, b === 2 ? 'ok' : null, 1);
    return head(true, s === 7 && b === 2 ? 'ok' : null, 1);
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, cards = cardsOf(s, b), over3 = cards.length === 5 ? .33 : 0;
    var O = { bot: g('app', 'bot'), cust: g('person', 'cust'), docs: g('docs', 'docs'), script: g('chunker', 'script'), chunks: G.chunks(F.chunks[0], F.chunks[1], cards.length, over3) };
    // the row is long and thin: with its own outline the arrow to the bot starts at its side, and its name stands close to it
    O.chunks = Object.assign({}, O.chunks, { a: 62, parts: [{ z: 0, hu: 14, hv: (O.chunks.a - 12) / 2, t: 3 }] });
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('h', 'cust', 'bot', 'both') + link('d', 'docs', 'script', 'end') + link('k', 'script', 'chunks', 'end') + link('r', 'chunks', 'bot', 'end');
    var ents = D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', glasses: true, hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', face: 'right', highlight: hi.cust }) +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) + D.Docs({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.Chunks({ x: O.chunks.x, y: O.chunks.y, cards: cards, over: over3, highlight: hi.chunks }) + D.Chunker({ x: O.script.x, y: O.script.y, highlight: hi.script });
    var N = { bot: phone ? 'Bot' : 'Runbook bot', cust: 'Helen', docs: 'Runbooks', script: 'Cut script', chunks: 'Chunks' };
    var under = function (k) { return G.under(O[k]); };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join(''), pk = '', anims = [];
    var half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var pill = function (x, y, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    // a note stands under the name of its object, and it ends before the edge of the frame; the note of the script stands beside it
    var note = function (k, text, tone, from) { var w = half(text); return k === 'script' ? pill(F.cut[0] + (F.cut[2] ? -w : 0), F.cut[1], text, tone, from) : pill(Math.max(F.left + w, Math.min(F.right - w, O[k].x)), under(k) + 23, text, tone, from); };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var cutRun = function () { go('d', 'p', 'heavy'); go('k', 'p2', 'msg', { delay: 1000 }); };
    if (s === 0 || s === 6 && at(1)) over += say(F.ask, 'Can I restart the worker now?', 'ask', s === 0 ? 0 : 1);
    if (s === 0) {
      if (at(1)) over += b < 2 ? note('chunks', 'one small piece', 'sand', 1) : note('chunks', 'the start is lost', 'danger', 2) + say(F.say, 'Yes, you can restart it.', 'bad', 2);
      if (now(0)) go('h', 'q', 'req');
      if (now(1)) go('r', 'c', 'msg');
      if (now(2)) go('h', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += b < 1 ? note('chunks', 'one list of numbers', 'violet', 0) : b < 2 ? note('chunks', 'a little of all', 'danger', 1) : note('chunks', 'one topic each', 'mint', 2);
      if (now(0)) go('r', 'c', 'msg'); else cutRun();
    }
    if (s === 2) {
      over += note('script', 'every 30 words', 'violet', 0);
      if (at(1)) over += b < 2 ? note('chunks', '10 words, two times', 'sand', 1) : note('chunks', 'two topics in one', 'danger', 2);
      if (now(0)) cutRun(); else go('k', 'p', 'msg');
    }
    if (s === 3) {
      over += note('docs', '3 headings', 'violet', 0);
      if (at(1)) over += note('chunks', 'one topic each', 'mint', 1);
      if (at(2)) over += note('script', 'too long? cut again', 'sand', 2);
      if (now(0)) go('d', 'p', 'heavy');
      if (now(1)) cutRun();
      if (now(2)) go('k', 'p', 'msg');
    }
    if (s === 4) {
      over += b < 1 ? note('chunks', 'which worker?', 'danger', 0) : note('chunks', 'page + heading', 'mint', 1);
      if (at(2)) over += say(F.say, 'The worker for payments', 'good', 2);
      go(b < 2 ? 'k' : 'r', 'p', 'msg');
    }
    if (s === 5) {
      over += note('chunks', 'about 200 tokens', 'mint', 0);
      if (at(1)) over += b < 2 ? note('docs', 'no old copies', 'violet', 1) : note('docs', 'one line, one row', 'violet', 2);
      if (now(0)) go('k', 'p', 'msg'); else go('d', 'p', 'heavy');
    }
    if (s === 6) {
      over += note('script', 'run it again', 'violet', 0);
      if (at(1)) over += note('chunks', 'restart, with header', 'mint', 1);
      if (at(2)) over += say(F.say, 'No, stop the import job first.', 'good', 2);
      if (now(0)) cutRun();
      if (now(1)) { go('h', 'q', 'req'); go('r', 'c', 'msg', { delay: 1000 }); }
      if (now(2)) { go('r', 'c', 'msg'); go('h', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 7) {
      over += note('docs', 'all fit? no cut', 'sand', 0);
      if (at(1)) over += note('script', 'headings, or count', 'violet', 1);
      if (at(2)) over += note('chunks', 'read 20 alone', 'mint', 2);
      if (now(0)) go('d', 'p', 'heavy');
      if (now(1)) cutRun();
      if (now(2)) go('k', 'p', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Helen asks the runbook bot. The bot reads one chunk that lost the start of a warning, and it says yes.', 'A long page with many topics gets one weak list of numbers. A script cuts it into chunks with one topic each.', 'The script cuts every 30 words with 10 words of overlap, and two chunks have parts of two topics.', 'The script cuts at the three headings of the runbook, and each chunk has one topic.',
        'Each chunk gets the page name and the heading on top, and the bot knows which worker it is about.', 'Chunks of about 200 tokens come from clean pages, without old copies.', 'Helen runs the script again and asks again. The bot reads the chunk with the header and says no: stop the import job first.', 'You send all pages if they fit, or you cut them, and you read each chunk alone.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d2', title: 'Loading and chunking docs', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['runbook', '#e8834d', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
