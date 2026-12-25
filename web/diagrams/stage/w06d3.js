/* w06d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d3 · Query rewriting: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w06d3.tour.json). Helen -(-V)-> App -(U)-> Chat model. The way to the search is a ring on the grid:
   App -(-U)-> Rewriter -(-V)-> its text -(U)-> Search -(V)-> App. The object between the rewriter and the search is what the
   search gets, and it changes from step to step. Before the rewriter writes, the chat lies there. In step 1 there is no rewriter: the app
   asks the search itself, and nobody reads the chat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object.
  var FORM = {
    wide: { viewBox: [-270, -210, 492, 366], edge: [-264, 216],
      O: { app: G.app(42, -35), cust: G.person(168, -98), llm: G.model(168, 28), rw: G.model(-84, -98), vdb: G.vdb(-84, 28), out: G.docs(-210, -35) },
      ask: [104, -178, 190, 'bl'], bot: [26, -126, 190, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], edge: [-174, 174],
      O: { app: G.app(0, -21), cust: G.person(-124, 41), llm: G.model(124, 41), rw: G.model(124, -83), vdb: G.vdb(-124, -83), out: G.docs(0, -145) },
      ask: [-92, 154, 130, 'tl'], bot: [92, 154, 130, 'tr'] }
  };
  var STEPS = ['Three words for a search', 'Write the full question', 'Other words, more tries', 'Search with a fake answer', 'Filters in the question', 'Keep what helps']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['ca', 'av'], ['av', 'al', 'ca']], [['ar', 'ro'], ['ro'], ['ov', 'va', 'al', 'ca']], [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']],
    [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']], [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']], [['ar', 'ro', 'ov', 'va'], [], []]];
  var HI = [[['cust'], ['cust'], ['vdb']], [['rw'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['out'], ['vdb'], ['out']]];
  var OUT = ['', 'Full question', '4 versions', 'Fake answer', 'Search plan', ''];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasRw = s > 0, chat = s === 0 || s < 5 && !b, form = s === 4 && !chat || s === 5 && b === 2;
    if (chat) O.out = G.ledger(O.out.x, O.out.y);
    var N = { app: 'Bill app', cust: 'Helen', llm: 'Chat model', rw: 'Rewriter', vdb: 'Search', out: chat ? 'The chat' : s < 5 ? OUT[s] : ['Full question', 'Other steps', 'Your count'][b] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ca', 'cust', 'app', 'both') + link('al', 'app', 'llm', 'both') +
      (hasRw ? link('ar', 'app', 'rw') + link('va', 'vdb', 'app') + (chat ? link('ro', 'out', 'rw') : link('ro', 'rw', 'out') + link('ov', 'out', 'vdb')) : link('av', 'app', 'vdb', 'both'));
    var wrong = s === 0 && at(2);
    var ents = (hasRw ? D.Model({ x: O.rw.x, y: O.rw.y, mat: 'purple', highlight: hi.rw, glow: hi.rw, enter: s === 1 && now(0) }) : '') +
      (chat ? D.Ledger({ x: O.out.x, y: O.out.y, rows: 9, mat: 'blue', highlight: hi.out }) : form ? D.Form({ x: O.out.x, y: O.out.y - 30, title: s === 4 ? 'Plan' : 'Count', rows: s === 4 ? [0, 1, 2].map(function () { return { mark: at(2) ? 'ok' : null }; }) : [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }], highlight: hi.out, enter: now(s === 4 ? 1 : 2) })
        : D.Docs({ x: O.out.x, y: O.out.y, count: s === 2 ? 4 : null, highlight: hi.out, enter: now(1) })) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb && !phone, hit: s < 5 && at(2) ? [s ? '#A6D097' : '#EDB689'] : null }) +
      D.App({ x: O.app.x, y: O.app.y }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', glasses: true, wears: 'cardigan', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return k === 'rw' && !hasRw ? '' : P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object (phone: above the search, because Helen is under it), and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: phone && k === 'vdb' ? O.vdb.y - 44 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 900 }, o || {})]); };
    var ask = function (text) { over += say(F.ask, text, 'ask', 0); if (now(0)) { go('ca', 'q', 'req'); go('ar', 'q2', 'req', { delay: 900 }); go('ro', 'h', 'msg', { delay: 900 }); } if (now(1)) go('ro', 'w', 'back'); };
    if (s === 0) {
      over += say(F.ask, b ? 'And on weekends?' : 'How late can I pay today?', 'ask', b ? 1 : 0);
      if (!b) over += say(F.bot, 'Before 8 pm Eastern.', 'good', 0);
      if (at(1)) over += note('vdb', 'gets only 3 words', 'danger', 1) + note('out', 'nobody reads it', 'sand', 1);
      if (at(2)) over += say(F.bot, 'Yes, at any time.', 'bad', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('ca', 'a', 'back', { back: true, delay: 900 }); }
      if (now(1)) { go('ca', 'q', 'req'); go('av', 'q2', 'req', { delay: 900 }); }
      if (now(2)) { go('av', 'r', 'msg', { back: true }); go('al', 'p', 'msg', { delay: 900 }); go('ca', 'a', 'back', { back: true, delay: 1800 }); }
    }
    if (s === 1) {
      over += say(F.ask, 'And on weekends?', 'ask', -1) + note('rw', 'reads the chat', 'sand', 0);
      if (at(2)) over += say(F.bot, 'Next business day.', 'good', 2);
      if (at(1)) over += note('out', 'with its subject', 'mint', 1);
      if (at(2)) over += note('vdb', 'the right text', 'mint', 2);
      if (now(0)) { go('ar', 'q', 'req'); go('ro', 'h', 'msg'); }
      if (now(1)) go('ro', 'w', 'back');
      if (now(2)) { go('ov', 'q', 'back'); go('va', 'r', 'msg', { delay: 900 }); go('al', 'p', 'msg', { delay: 1800 }); go('ca', 'a', 'back', { back: true, delay: 2700 }); }
    }
    if (s === 2) {
      ask('My payment bounced.');
      if (at(1)) over += note('out', 'one says "returned"', 'violet', 1);
      if (at(2)) over += note('vdb', 'on many lists: top', 'mint', 2);
    }
    if (s === 3) {
      ask('Fees?');
      if (at(1)) over += note('out', 'guessed numbers', 'danger', 1);
      if (at(2)) over += note('vdb', 'finds the real text', 'mint', 2);
    }
    if (s === 4) {
      ask('Bills from last March over $200');
      if (at(1)) over += note('out', 'bills, March, $200', 'violet', 1);
      if (at(2)) over += note('vdb', 'only bills that match', 'mint', 2);
    }
    if (s > 1 && s < 5 && now(2)) { go('ov', 'q', 'back'); go('va', 'r', 'msg', { delay: 900 }); }
    if (s === 5) {
      over += say(F.ask, 'And on weekends?', 'ask', -1) + note('out', ['always', 'measure first', 'with and without'][b], ['mint', 'violet', 'sand'][b], b);
      if (at(1)) over += note('vdb', 'can hurt if strong', 'danger', 1);
      if (now(0)) { go('ar', 'q', 'req'); go('ro', 'w', 'back', { delay: 900 }); go('ov', 'q2', 'back', { delay: 1800 }); go('va', 'r', 'msg', { delay: 2700 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Helen asks a follow-up of three words. The app sends only these words to the search, and the answer is wrong.', 'A rewriter reads the chat and writes a full question. The search gets this question and finds the right text.', 'The rewriter writes four versions of the question. The search tries all of them.', 'The rewriter writes a fake answer to a question of one word. The search uses it to find the real text.', 'The rewriter turns the question into a plan with a word, two dates and an amount. Code checks it, and the search uses it.', 'The full question stays always. The other steps can help a weak search and hurt a strong one, so count first.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d3', title: 'Query rewriting', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['rewrite or answer', '#9fd28f'], ['texts', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.913, "beats": [{"t": 0.5, "d": 3.93, "text": "Helen asks how late she can pay today, and the bot answers well."}, {"t": 5.18, "d": 3.478, "text": "Then she types only three words: and on weekends?"}, {"t": 9.408, "d": 3.205, "text": "The search gets no subject, so the next answer is wrong."}], "rule": ["warn", "The trap", "A search can only match the text that it receives."]}, {"dur": 15.417, "beats": [{"t": 0.5, "d": 4.162, "text": "Now a new step, the rewriter, reads the chat before the search."}, {"t": 5.412, "d": 4.662, "text": "It writes a full question: do payments on weekends post the same day?"}, {"t": 10.824, "d": 3.293, "text": "The search finds the right text, and Helen gets her answer."}], "rule": ["next", "Rule", "Rewrite every follow-up into a full question. Log both versions."]}, {"dur": 14.658, "beats": [{"t": 0.5, "d": 4.304, "text": "Later Helen writes that her payment bounced, but the help texts say returned."}, {"t": 5.554, "d": 3.119, "text": "So the rewriter adds three other versions of her question."}, {"t": 9.423, "d": 3.935, "text": "The search tries all four, and a text on many lists goes to the top."}], "rule": ["insight", "Key idea", "Users and docs use different words. More versions bring them together."]}, {"dur": 14.599, "beats": [{"t": 0.5, "d": 2.927, "text": "Next, Helen types one word: fees?"}, {"t": 4.177, "d": 4.114, "text": "The rewriter makes up a short help text, and its numbers can be wrong."}, {"t": 9.042, "d": 4.257, "text": "But its words are close to the real text, so the search finds that one."}], "rule": ["warn", "The trap", "Never show the fake answer, and never use it as a source."]}, {"dur": 14.394, "beats": [{"t": 0.5, "d": 3.467, "text": "Now Helen wants her bills from last March over $200."}, {"t": 4.717, "d": 3.967, "text": "The rewriter writes a plan: the word bills, two dates and an amount."}, {"t": 9.434, "d": 3.66, "text": "Code checks the plan, and the search looks only at the bills that match."}], "rule": ["warn", "Rule", "Treat every filter from the model as untrusted input."]}, {"dur": 13.902, "beats": [{"t": 0.5, "d": 3.939, "text": "Keep the full question for each follow-up, because it repairs a real gap."}, {"t": 5.189, "d": 3.203, "text": "The other steps help a weak search, but they can hurt a strong one."}, {"t": 9.142, "d": 3.46, "text": "So count the right texts with and without them, before you keep them."}], "rule": ["next", "Rule", "The full question is the default. Measure the other steps first."]}]} };
  window.LESSON_STAGE = keep;
})();
