/* w05d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d1 · Why RAG: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w05d1.tour.json). The app (or the script of Leo) is the hub with four arms: the customer or Leo and the model above, the documents and the store below.
   In step 3 the bill has the place of the search. The training stands on the line of the model, over the app, in steps 2, 6 and 7. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask and bot: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object, or over the training.
  var FORM = {
    wide: { viewBox: [-266, -212, 492, 376], right: 214, left: -254, app: [-20, -34], cust: [-160, -104], llm: [120, -104], docs: [-160, 36], find: [120, 36], train: [-20, -174],
      ask: [-80, -188, 300, 'bl'], bot: [-16, -122, 176, 'bl'], tnote: [-2, -186, 'l'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 174, left: -174, app: [0, 5], cust: [-116, -53], llm: [116, -53], docs: [-116, 63], find: [116, 63], train: [0, -111],
      ask: [-80, -153, 160, 'bl'], bot: [14, -74, 122, 'bl'], tnote: [0, -140] }
  };
  var STEPS = ['The wrong holiday rule', 'Three ways to give facts', 'Small docs: all in the prompt', 'How RAG finds the page', 'The same question again', 'Train for style, not facts', 'Which way for you?', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 4, 3, 3, 3, 3];
  // links: c = Leo, m = the model, d = the documents, f = the search or the bill, t = the training
  var HOT = [[['c'], ['m', 'c'], []], [['d', 'm'], ['f', 'm'], ['t']], [['d', 'm'], ['f'], ['d']], [['d'], ['f'], ['c', 'f'], ['f', 'm']], [['c', 'f'], ['m', 'c'], ['d', 'f']], [['t'], ['t'], ['d', 'f']], [['d', 'm'], ['f', 'm'], ['t']], [['m', 'c'], ['f'], ['d', 'f']]];
  var HI = [[['cust'], ['llm'], ['docs']], [['docs'], ['find'], ['train']], [['docs'], ['find'], ['docs']], [['docs', 'app'], ['find', 'app'], ['cust', 'find'], ['llm']], [['cust', 'find'], ['llm'], ['docs', 'app']], [['train'], ['llm'], ['docs']], [['docs'], ['find'], ['train']], [['llm'], ['find'], ['docs', 'app']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, bill = s === 2, script = s === 3 && b < 2 || (s === 4 || s === 7) && at(2), leo = s === 0 && at(2) || s === 1 || s === 2 || s > 3;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), docs: g('docs', 'docs') };
    if (s === 1 || bill || s === 6 || s === 3 ? at(1) : s > 2) O.find = g(bill ? 'receipt' : 'vdb', 'find');
    if ((s === 1 || s === 6) && at(2) || s === 5) O.train = g('hourglass', 'train');
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('c', 'cust', 'app', 'both') + link('m', 'app', 'llm', 'both') + (s ? link('d', 'docs', 'app', 'end') : '') + link('f', 'app', 'find', bill ? 'end' : 'both') + link('t', 'train', 'llm', 'end');
    var wrong = s === 0 && at(1) || s === 7 && b < 2;
    var ents = (O.train ? D.Hourglass({ x: O.train.x, y: O.train.y, highlight: hi.train, enter: now(s === 5 ? 0 : 2) }) : '') +
      D.Person(leo ? { x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', glasses: true, hair: '#8C9099', shirt: '#36425C', skin: 'light', face: 'right', highlight: hi.cust } :
        { x: O.cust.x, y: O.cust.y, role: 'customer', hair: '#4A3A32', shirt: '#B98A5E', skin: 'light', face: 'right', highlight: hi.cust }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) + D.App({ x: O.app.x, y: O.app.y, mat: script ? 'green' : 'blue', highlight: hi.app }) +
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 2 ? (b < 2 ? 60 : '10,000') : null, highlight: hi.docs }) +
      (!O.find ? '' : bill ? D.Receipt({ x: O.find.x, y: O.find.y, highlight: hi.find, enter: now(1) }) : D.VectorDB({ x: O.find.x, y: O.find.y, highlight: hi.find, enter: (s === 1 || s === 3 || s === 6) && now(1), hit: s === 7 && b === 1 ? ['#e5534b'] : s === 3 && at(2) || s === 4 ? ['#f3b47f'] : null }));
    var N = { app: script ? 'Script' : 'Bill app', cust: leo ? 'Leo' : 'Customer', llm: 'The model', docs: s === 2 && at(2) ? 'Dispute rules' : 'Help pages', find: bill ? 'The bill' : s === 1 || s === 6 ? 'Search' : 'Store: Postgres', train: 'Training' };
    var under = function (k) { return G.under(O[k]); };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join(''), pk = '', anims = [];
    var pill = function (x, y, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    // a note stands under the name of its object, and it ends before the edge of the frame
    var note = function (k, text, tone, from) { var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; return pill(Math.max(F.left + w, Math.min(F.right - w, O[k].x)), under(k) + 23, text, tone, from); };
    // the note of the training: over it, or on its right side ('l': x is the left edge)
    var tn = function (text, tone, from) { return pill(F.tnote[0] + (F.tnote[2] ? (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2 : 0), F.tnote[1], text, tone, from); };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0 || s === 3 && at(2) || s === 4 && b < 2) over += say(F.ask, 'When does AutoPay run on a holiday?', 'ask', s === 3 ? 2 : 0);
    if (s === 0) {
      if (at(1)) over += say(F.bot, 'The next business day.', 'bad', 1);
      if (at(2)) over += note('docs', 'the day before', 'mint', 2) + note('cust', 'a new issue', 'danger', 2);
      if (now(0)) go('c', 'q', 'req');
      if (now(1)) { go('m', 'a', 'back', { back: true }); go('c', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('docs', 'long context', 'violet', 0);
      if (at(1)) over += note('find', 'RAG', 'violet', 1);
      if (at(2)) over += tn( 'fine-tuning', 'violet', 2);
      if (now(0)) { go('d', 'p', 'heavy'); go('m', 'p2', 'heavy', { delay: 1000 }); }
      if (now(1)) { go('f', 'p', 'msg', { back: true }); go('m', 'p2', 'msg', { delay: 1000 }); }
      if (now(2)) go('t', 'w', 'msg');
    }
    if (s === 2) {
      over += b < 2 ? note('docs', '48,000 tokens', 'mint', 0) : note('docs', '8 million tokens', 'danger', 2);
      if (at(1)) over += note('find', 'for each question', 'sand', 1);
      if (now(0)) { go('d', 'p', 'heavy'); go('m', 'p2', 'heavy', { delay: 1000 }); }
      if (now(1)) go('f', 'p', 'msg');
      if (now(2)) go('d', 'p', 'poison');
    }
    if (s === 3) {
      over += note('docs', 'cut into pieces', 'violet', 0);
      if (at(1)) over += b === 1 ? note('find', 'pieces + numbers', 'violet', 1) : note('find', 'closest pieces', 'violet', 2);
      if (at(3)) over += note('llm', 'reads only these', 'mint', 3);
      if (now(0)) go('d', 'p', 'heavy');
      if (now(1)) go('f', 'p2', 'heavy');
      if (now(2)) { go('c', 'q', 'req'); go('f', 'q2', 'req', { delay: 1000 }); }
      if (now(3)) { go('f', 'r', 'msg', { back: true }); go('m', 'r2', 'msg', { delay: 1000 }); }
    }
    if (s === 4) {
      over += b < 2 ? note('find', 'right piece first', 'mint', 0) : note('find', 'new numbers', 'violet', 2) + note('docs', '2 days → 3 days', 'sand', 2);
      if (b === 1) over += say(F.bot, 'The business day before.', 'good', 1) + note('llm', 'names the page', 'mint', 1);
      if (now(0)) { go('c', 'q', 'req'); go('f', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('m', 'a', 'back', { back: true }); go('c', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('d', 'p', 'msg'); go('f', 'p2', 'msg', { delay: 1000 }); }
    }
    if (s === 5) {
      over += tn('many examples', 'violet', 0);
      if (b === 1) over += note('llm', 'a friendly tone', 'mint', 1);
      if (at(2)) over += note('llm', 'an old fee', 'danger', 2) + note('docs', 'a new page', 'mint', 2);
      if (b < 2) go('t', 'w', 'msg');
      if (now(2)) { go('d', 'p', 'msg'); go('f', 'p2', 'msg', { delay: 1000 }); }
    }
    if (s === 6) {
      over += note('docs', 'small: all of it', 'mint', 0);
      if (at(1)) over += note('find', 'large or new: RAG', 'violet', 1);
      if (at(2)) over += tn('only for style', 'sand', 2);
      if (now(0)) { go('d', 'p', 'heavy'); go('m', 'p2', 'heavy', { delay: 1000 }); }
      if (now(1)) { go('f', 'p', 'msg', { back: true }); go('m', 'p2', 'msg', { delay: 1000 }); }
      if (now(2)) go('t', 'w', 'msg');
    }
    if (s === 7) {
      if (b < 2) over += say(F.bot, 'I do not know.', 'bad', 0);
      if (b === 1) over += note('find', 'the late fee page', 'danger', 1);
      if (at(2)) over += note('find', 'the right page', 'mint', 2);
      if (now(0)) { go('m', 'a', 'back', { back: true }); go('c', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('f', 'x', 'poison', { back: true });
      if (now(2)) { go('d', 'p', 'msg'); go('f', 'p2', 'msg', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks about AutoPay on a holiday. The model gives a wrong day, because the help pages do not reach it. Leo, the developer, gets an issue.', 'Three ways: the help pages go into the prompt, a search finds the right page, or a training run changes the model.', '60 help pages fit in the prompt, and each question adds to the bill. The dispute rules have 10,000 pages and do not fit.',
        'A script cuts the help pages into pieces and writes them to a Postgres store. For a question, the app finds the closest pieces, and the model reads only these.', 'Leo asks again and gets the right answer with its page. After a change of the page, he runs the script again.', 'A training run gives the model a friendly tone. A new fee needs only a new page in the documents.', 'Small text goes into the prompt, large text needs a search, and training is for style.', 'The model does not know, because the search found the page about late fees. Leo runs the script again, and the right page is in the store.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d1', title: 'Why RAG', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['pages or examples', '#efb041', 1], ['wrong page', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.746, "beats": [{"t": 0.5, "d": 4.421, "text": "A customer asks the chat when AutoPay runs, if that day is a holiday."}, {"t": 5.671, "d": 3.965, "text": "The model never saw the help page, and it says: the next business day."}, {"t": 10.386, "d": 4.06, "text": "But the page says the business day before, so Leo gets an issue."}], "rule": ["warn", "The trap", "A model that does not know the answer can still sound sure."]}, {"dur": 12.792, "beats": [{"t": 0.5, "d": 2.444, "text": "First, you can put all the documents into the prompt."}, {"t": 3.694, "d": 3.88, "text": "Second, your code can search for the right page, and add only that."}, {"t": 8.324, "d": 3.168, "text": "Third, you can train the model again with your own examples."}], "rule": ["insight", "Key idea", "Two ways change the prompt. Only training changes the model."]}, {"dur": 15.293, "beats": [{"t": 0.5, "d": 5.026, "text": "A help center of 60 pages has about 48,000 tokens, so all of it fits."}, {"t": 6.276, "d": 2.384, "text": "But you pay for each token, with each question."}, {"t": 9.41, "d": 4.582, "text": "The rules for disputes have 10,000 pages, and that is 40 times over the line."}], "rule": ["tip", "Tip", "Under about 200,000 tokens, try the prompt first."]}, {"dur": 18.073, "beats": [{"t": 0.5, "d": 3.725, "text": "A script cuts the help pages into pieces, and gives each piece numbers."}, {"t": 4.975, "d": 3.594, "text": "It writes the pieces and the numbers to a store, a Postgres database."}, {"t": 9.32, "d": 3.982, "text": "The question gets numbers too, so the app finds the closest pieces."}, {"t": 14.052, "d": 2.721, "text": "The model reads only these pieces and the question."}], "rule": ["insight", "Key idea", "RAG means: find the right text, add it to the prompt, then answer."]}, {"dur": 14.566, "beats": [{"t": 0.5, "d": 3.73, "text": "Leo asks again, and the right piece is at the top."}, {"t": 4.98, "d": 4.056, "text": "Now the model says: the business day before, and it names the page."}, {"t": 9.786, "d": 3.481, "text": "Next month the help page changes, so Leo runs the script again."}], "rule": ["tip", "Tip", "A changed fact needs a new page in the store. The model stays the same."]}, {"dur": 14.233, "beats": [{"t": 0.5, "d": 4.158, "text": "Training moves the model a little with each example, so it learns a habit."}, {"t": 5.408, "d": 2.575, "text": "A friendly tone in each answer is a good use of it."}, {"t": 8.733, "d": 4.201, "text": "But a new fee needs a new training run, and a search needs only a new page."}], "rule": ["next", "Rule", "Train for style. Put facts that change in the prompt."]}, {"dur": 14.921, "beats": [{"t": 0.5, "d": 3.542, "text": "All the text is under the line: put it in the prompt, and stop there."}, {"t": 4.792, "d": 4.058, "text": "The text is over the line, or it changes each week: use RAG."}, {"t": 9.6, "d": 4.021, "text": "You only want another style: try a better prompt first, then training."}], "rule": ["next", "Rule", "Ask first how much text you have."]}, {"dur": 15.75, "beats": [{"t": 0.5, "d": 4.201, "text": "Now the chat says that it does not know, so Leo looks at the pieces."}, {"t": 5.451, "d": 4.151, "text": "The search found the page about late fees, and no instruction can repair that."}, {"t": 10.351, "d": 4.098, "text": "Leo runs the script again, and the right page is in the store."}], "rule": ["next", "Rule", "When an answer is wrong, look first at what the search found."]}]} };
  window.LESSON_STAGE = keep;
})();
