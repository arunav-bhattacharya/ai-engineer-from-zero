/* w06d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d3 · Query rewriting: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w06d3.tour.json). Customer -(-V)-> App -(U)-> Chat model. The way to the search is a ring on the grid:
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
  var STEPS = ['Four words in the log', 'Write the full question', 'Log both, count ten', 'Other words, more tries', 'Search with a made-up answer', 'Filters in the question', 'Keep what helps']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['ca', 'av'], ['av', 'al', 'ca']], [['ar', 'ro'], ['ro'], ['ov', 'va', 'al', 'ca']], [['ar', 'ro'], ['ro'], ['ar', 'ro', 'ov', 'va']], [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']],
    [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']], [['ca', 'ar', 'ro'], ['ro'], ['ov', 'va']], [['ar', 'ro', 'ov', 'va'], [], []]];
  var HI = [[['cust'], ['cust'], ['vdb']], [['rw'], ['out'], ['vdb']], [['rw'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['cust'], ['out'], ['vdb']], [['out'], ['vdb'], ['out']]];
  var OUT = ['', 'Full question', '4 versions', 'Made-up answer', 'Search plan', ''];

  function scene(s0, b, phone) {
    if (b == null || b >= NB[s0]) b = NB[s0] - 1;
    // step 3 (index 2) uses the map of step 2 with other notes; the later steps keep their old numbers in the code below
    var two = s0 === 2, s = s0 > 2 ? s0 - 1 : two ? 1 : s0;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s0][b].forEach(function (k) { hi[k] = true; });
    var hasRw = s > 0, chat = s === 0 || s < 5 && !b, form = s === 4 && !chat || s === 5 && b === 2 || two && b === 1;
    if (chat) O.out = G.ledger(O.out.x, O.out.y);
    var N = { app: 'Bill app', cust: 'Customer', llm: 'Chat model', rw: 'Rewriter', vdb: 'Search', out: chat ? 'The chat' : two ? ['', 'The log', 'Full question'][b] : s < 5 ? OUT[s] : ['Full question', 'Other steps', 'Your count'][b] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s0][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ca', 'cust', 'app', 'both') + link('al', 'app', 'llm', 'both') +
      (hasRw ? link('ar', 'app', 'rw') + link('va', 'vdb', 'app') + (chat ? link('ro', 'out', 'rw') : link('ro', 'rw', 'out') + link('ov', 'out', 'vdb')) : link('av', 'app', 'vdb', 'both'));
    var wrong = s === 0 && at(2);
    var ents = (hasRw ? D.Model({ x: O.rw.x, y: O.rw.y, mat: 'purple', highlight: hi.rw, glow: hi.rw, enter: s0 === 1 && now(0) }) : '') +
      (chat ? D.Ledger({ x: O.out.x, y: O.out.y, rows: 9, mat: 'blue', highlight: hi.out }) : form ? D.Form({ x: O.out.x, y: O.out.y - 30, title: two ? 'Log' : s === 4 ? 'Plan' : 'Count', rows: two ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }] : s === 4 ? [0, 1, 2].map(function () { return { mark: at(2) ? 'ok' : null }; }) : [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }], highlight: hi.out, enter: now(s === 4 || two ? 1 : 2) })
        : D.Docs({ x: O.out.x, y: O.out.y, count: s === 2 ? 4 : two && b === 2 ? 10 : null, highlight: hi.out, enter: now(1) })) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb && !phone, hit: s < 5 && at(2) ? [s ? '#A6D097' : '#EDB689'] : null }) +
      D.App({ x: O.app.x, y: O.app.y }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', hair: '#2E2A2B', shirt: '#6F86AF', skin: 'medium', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return k === 'rw' && !hasRw ? '' : P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object (phone: above the search, because the customer is under it), and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: phone && k === 'vdb' ? O.vdb.y - 44 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 900 }, o || {})]); };
    var ask = function (text) { over += say(F.ask, text, 'ask', 0); if (now(0)) { go('ca', 'q', 'req'); go('ar', 'q2', 'req', { delay: 900 }); go('ro', 'h', 'msg', { delay: 900 }); } if (now(1)) go('ro', 'w', 'back'); };
    if (s === 0) {
      over += say(F.ask, b ? 'How much is it?' : 'Is a debit card fine?', 'ask', b ? 1 : 0);
      if (!b) over += say(F.bot, 'Yes.', 'good', 0);
      if (at(1)) over += note('vdb', 'gets only 4 words', 'danger', 1) + note('out', 'nobody reads it', 'sand', 1);
      if (at(2)) over += say(F.bot, 'The late fee is $30.', 'bad', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('ca', 'a', 'back', { back: true, delay: 900 }); }
      if (now(1)) { go('ca', 'q', 'req'); go('av', 'q2', 'req', { delay: 900 }); }
      if (now(2)) { go('av', 'r', 'msg', { back: true }); go('al', 'p', 'msg', { delay: 900 }); go('ca', 'a', 'back', { back: true, delay: 1800 }); }
    }
    if (two) {
      over += say(F.ask, 'And on weekends?', 'ask', b ? -1 : 0) + (now(0) ? note('rw', 'picks one subject', 'danger', 0) : '');
      if (now(1)) over += note('out', 'typed, and full', 'violet', 1);
      if (now(2)) over += note('vdb', '10 of 10 found', 'mint', 2);
      if (now(0)) { go('ar', 'q', 'req'); go('ro', 'h', 'msg'); }
      if (now(1)) go('ro', 'w', 'back');
      if (now(2)) { go('ar', 'q', 'req'); go('ro', 'w', 'back', { delay: 900 }); go('ov', 'q2', 'back', { delay: 1800 }); go('va', 'r', 'msg', { delay: 2700 }); }
    }
    if (s === 1 && !two) {
      over += say(F.ask, 'How much is it?', 'ask', -1) + note('rw', 'reads the chat', 'sand', 0);
      if (at(2)) over += say(F.bot, '$3 per payment.', 'good', 2);
      if (at(1)) over += note('out', 'with its subject', 'mint', 1);
      if (at(2)) over += note('vdb', 'the right text', 'mint', 2);
      if (now(0)) { go('ar', 'q', 'req'); go('ro', 'h', 'msg'); }
      if (now(1)) go('ro', 'w', 'back');
      if (now(2)) { go('ov', 'q', 'back'); go('va', 'r', 'msg', { delay: 900 }); go('al', 'p', 'msg', { delay: 1800 }); go('ca', 'a', 'back', { back: true, delay: 2700 }); }
    }
    if (s === 2) {
      ask('My payment bounced.');
      if (at(1)) over += note('out', 'other words', 'violet', 1);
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
      over += say(F.ask, 'How much is it?', 'ask', -1) + note('out', ['always', 'measure first', 'with and without'][b], ['mint', 'violet', 'sand'][b], b);
      if (at(1)) over += note('vdb', 'can hurt if strong', 'danger', 1);
      if (now(0)) { go('ar', 'q', 'req'); go('ro', 'w', 'back', { delay: 900 }); go('ov', 'q2', 'back', { delay: 1800 }); go('va', 'r', 'msg', { delay: 2700 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s0].t + '. ' +
      ['A customer asks a follow-up of four words. The app sends only these words to the search, and the answer is wrong.', 'A rewriter reads the chat and writes a full question. The search gets this question and finds the right text.', 'The log keeps both questions, and ten follow-ups find their text.', 'The rewriter writes four versions of the question. The search tries all of them.', 'The rewriter writes a made-up answer to a question of one word. The search uses it to find the real text.', 'The rewriter turns the question into a plan with a word, two dates and an amount. Code checks it, and the search uses it.', 'The full question stays always. The other steps can help a weak search and hurt a strong one, so count first.'][s0] };
  }
  window.LESSON_STAGE = { id: 'w06d3', title: 'Query rewriting', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['rewrite or answer', '#9fd28f'], ['texts', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.488, "beats": [{"t": 0.5, "d": 3.584, "text": "A customer asks if a debit card is fine, and the bot says yes."}, {"t": 4.834, "d": 4.373, "text": "Then the customer types four words, and the app sends only these to the search."}, {"t": 9.957, "d": 4.231, "text": "The search brings prices of other things, so the answer names the wrong one."}], "rule": ["insight", "Key idea", "A search can only match the text that it receives."]}, {"dur": 13.629, "beats": [{"t": 0.5, "d": 3.828, "text": "Now a rewriter stands before the search, and it reads the chat."}, {"t": 5.078, "d": 2.951, "text": "It writes: how much does it cost to use a debit card?"}, {"t": 8.78, "d": 3.549, "text": "The search finds the right text, and the customer gets the right price."}], "rule": ["tip", "Tip", "No history, no rewrite: the first question goes straight to the search."]}, {"dur": 15.253, "beats": [{"t": 0.5, "d": 3.61, "text": "A chat with two subjects is hard: the rewriter picks one of them."}, {"t": 4.86, "d": 3.552, "text": "Helen writes both questions into the log and sees the wrong picks."}, {"t": 9.161, "d": 4.792, "text": "Then she sends ten follow-ups through the map, and 10 of 10 find their text."}], "rule": ["next", "Rule", "Log the question as typed and the full question."]}, {"dur": 11.909, "beats": [{"t": 0.5, "d": 2.305, "text": "Another customer writes that a payment bounced."}, {"t": 3.555, "d": 3.244, "text": "The rewriter hands four versions of this question to the search."}, {"t": 7.549, "d": 3.06, "text": "The search tries all four and merges what it finds."}], "rule": ["tip", "Tip", "The question of the user always stays in the set."]}, {"dur": 14.539, "beats": [{"t": 0.5, "d": 2.993, "text": "The next question is one word: fees?"}, {"t": 4.243, "d": 4.328, "text": "The rewriter invents a help text, and only the search by meaning gets it."}, {"t": 9.322, "d": 3.918, "text": "The search comes back with the real text, and the invented one is thrown away."}], "rule": ["warn", "Watch out", "Never show the made-up answer, and never use it as a source."]}, {"dur": 13.874, "beats": [{"t": 0.5, "d": 3.396, "text": "This customer wants the bills from last March over $200."}, {"t": 4.646, "d": 3.366, "text": "The rewriter fills in a plan with two dates and an amount."}, {"t": 8.762, "d": 3.812, "text": "Code checks the plan, and the search looks only at the bills that match."}], "rule": ["warn", "Watch out", "Treat every filter from the model as untrusted input."]}, {"dur": 14.505, "beats": [{"t": 0.5, "d": 4.162, "text": "The full question goes through the map each time, because it repairs a real gap."}, {"t": 5.412, "d": 3.514, "text": "The other steps are optional, and a strong search can get worse with them."}, {"t": 9.676, "d": 3.529, "text": "So Helen counts with them and without them, and keeps the better way."}], "rule": ["next", "Rule", "The full question is the default. Measure the rest."]}]} };
  window.LESSON_STAGE = keep;
})();
