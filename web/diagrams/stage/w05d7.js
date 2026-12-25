/* w05d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d7 · Build: first RAG bot, part 2: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w05d7.tour.json). The help bot is the hub with four arms: the customer (up left), the index (up right), the chat model (down right),
   and one place `aid` (down left) whose object changes: the best chunks, the rules, the minimum score, the sources, the list of sent chunks, the test, Claude, the database.
   Inside, `c` is the case of a step: 0 no words, 1 rules, 2 two refusals, 3 own list, 4 another model, 5 the test, 6 the answer with sources, 7 when to build it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -188, 492, 364], app: [0, 0], nina: [-154, -77], idx: [140, -70], llm: [140, 70], aid: [-140, 70], form: [-154, 77], ask: [-96, -154, 190, 'bl'], bot: [8, -106, 176, 'none'] },
    phone: { viewBox: [-180, -206, 360, 384], app: [-7, 0], nina: [-126, -59.5], idx: [112, -59.5], llm: [119, 63], aid: [-119, 56], ask: [-92, -166, 130, 'bl'], bot: [-4, -96, 100, 'none'] }
  };
  var STEPS = ['The model never sees the page', 'One function and its prompt', 'The answer with its sources', 'Two places that refuse', 'Sources from your own list', 'Eight known questions', 'More chunks, another model', 'When to build it, dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var CASE = [0, 1, 6, 2, 3, 5, 4, 7], NBC = [3, 3, 4, 3, 3, 3, 3, 3], NB = CASE.map(function (c) { return NBC[c]; });
  // links: na = Nina and the bot, ai = the bot and the index, al = the bot and the chat model, ax = the bot and the changing place
  var HOT = [[['na'], ['ai', 'ax'], ['al']], [['ax', 'al'], ['al'], ['al', 'na']], [['na', 'ai'], ['ax', 'na'], ['ai', 'al'], ['al', 'na']], [['al'], ['ax'], ['ax', 'na']], [['ax'], ['ai'], ['al']], [['ax', 'ai'], ['ai'], []], [['na'], ['ax', 'na'], ['na']], [['na', 'ai'], ['na', 'ax'], ['na', 'al']]];
  var HI = [[['nina'], ['aid'], ['llm']], [['aid'], ['llm'], ['nina']], [['idx'], ['aid'], ['llm'], ['llm']], [['llm'], ['aid'], ['nina']], [['aid'], ['idx'], ['llm']], [['aid'], ['idx'], ['llm']], [['app'], ['aid'], ['nina']], [['idx'], ['aid'], ['llm']]];
  var AID = ['docs', 'form', 'gate', 'form', 'model', 'form', 'form', 'table'];

  function scene(step, b, phone) {
    var s = CASE[step];
    if (b == null || b >= NBC[s]) b = NBC[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, r, c) { return G[kind](F[k][0], F[k][1], r, c); };
    var O = { nina: g('person', 'nina'), app: g('app', 'app'), idx: g('table', 'idx', 5, 3), llm: g('model', 'llm') };
    if (s === 6 ? at(1) : s === 7 ? at(1) : s > 0 || at(1)) O.aid = AID[s] === 'table' ? G.table(F.aid[0], F.aid[1], 4, 3) : g(AID[s], AID[s] === 'form' && F.form ? 'form' : 'aid');
    var N = { nina: 'Customer', app: 'Help bot', idx: 'Index', llm: s === 4 ? 'Local model' : 'Chat model', aid: ['Best chunks', 'Rules', 'Minimum score', 'Sent chunks', 'Claude', 'Smoke test', 'Sources', 'Database'][s] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var back = s === 1 || s === 3 || s === 5 || s === 6;   // the bot reads the rules, the list and the test
    var links = link('na', 'nina', 'app', 'both') + link('ai', 'app', 'idx', 'both') + link('al', 'app', 'llm', 'both') + (back ? link('ax', 'aid', 'app', 'end') : link('ax', 'app', 'aid', s === 4 ? 'both' : 'end'));
    var row = function (t, m) { return { label: t, mark: m || '' }; }, X = O.aid;
    var rows = s === 1 ? [row(''), row(''), row('')] : s === 3 || s === 6 ? [row('1', 'ok'), row('2', 'ok'), row('3', 'ok'), row('4', 'ok')] : [row('1', 'ok'), row('2', at(1) ? 'bad' : 'ok'), row('3', 'ok'), row('...')];
    var aid = !X ? '' : s === 0 ? D.Docs({ x: X.x, y: X.y, count: 4, highlight: hi.aid, enter: now(1) }) :
      s === 2 ? D.Gate({ x: X.x, y: X.y, state: b < 2 ? 'closed' : 'open', arm: '-V', highlight: hi.aid }) :
      s === 4 ? D.Model({ x: X.x, y: X.y, mat: 'green', highlight: hi.aid, glow: hi.aid }) :
      s === 7 ? D.Table({ x: X.x, y: X.y, rows: 4, cols: 3, header: false, hl: [2], highlight: hi.aid }) :
      D.Form({ x: X.x, y: X.y, mat: s === 1 ? 'purple' : null, rows: rows, highlight: hi.aid });
    var ents = D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'right', highlight: hi.nina }) +
      D.Table({ x: O.idx.x, y: O.idx.y, rows: 5, cols: 3, header: false, hl: s === 0 && at(1) || s === 1 ? [1] : s === 2 && at(2) ? [3] : null, highlight: hi.idx }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + aid +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 3 && now(0) || s === 4 && now(2) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 170 : 194;
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and it ends before the edge of the frame. The clipboard is tall, so its note stands at its right side
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, o = O[k], side = k === 'aid' && AID[s] === 'form';
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: side ? o.x + 24 + w : Math.max(w - edge, Math.min(edge - w, o.x)), y: side ? o.y + 38 : G.under(o) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Can I pay with a credit card?', 'ask', 0);
      if (at(1)) over += note('aid', 'the way ends', 'sand', 1);
      if (at(2)) over += note('llm', 'from memory: yes', 'danger', 2);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) { go('ai', 'c', 'msg', { back: true }); go('ax', 'c2', 'msg', { delay: 1000 }); }
      if (now(2)) go('al', 'c', 'poison', { back: true });
    }
    if (s === 1) {
      over += note('aid', 'only these chunks', 'violet', 0);
      if (at(1)) over += note('llm', 'chunks [1], [2]', 'sand', 1);
      if (at(2)) over += say(F.bot, 'Not by credit card. [1]', 'good', 2);
      if (now(0)) { go('ax', 'r', 'mine'); go('al', 'r2', 'mine', { delay: 1000 }); }
      if (now(1)) { go('al', 'c1', 'msg'); go('al', 'c2', 'msg', { delay: 400 }); go('al', 'q', 'req', { delay: 900 }); }
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('na', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += b < 2 ? say(F.ask, 'Who won the 1998 World Cup?', 'ask', 0) : say(F.ask, 'Do you accept Bitcoin?', 'ask', 2);
      if (b < 2) over += note('idx', 'no good chunk', 'danger', 0);
      if (now(1)) over += note('llm', 'gets no call', 'sand', 1);
      if (now(1)) over += say(F.bot, 'I do not know.', 'good', b);
      if (at(2)) over += note('idx', 'payment methods', 'violet', 2);
      if (at(3)) over += note('llm', 'can fail', 'danger', 3);
      if (now(0)) { go('na', 'q', 'req'); go('ai', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('ax', 'x', 'poison'); go('na', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('ai', 'c', 'msg', { back: true }); go('al', 'c2', 'msg', { delay: 1000 }); }
      if (now(3)) go('al', 'a', 'poison', { back: true });
    }
    if (s === 3) {
      over += note('llm', 'names [7]', 'danger', 0);
      if (at(1)) over += note('aid', 'ends at [4]', 'mint', 1);
      if (at(2)) over += note('nina', 'real sources only', 'mint', 2);
      if (now(0)) go('al', 'x', 'poison', { back: true });
      if (now(1)) go('ax', 'l', 'msg');
      if (now(2)) { go('ax', 'l', 'msg'); go('na', 'l2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note('aid', 'other words', 'violet', 0);
      if (at(1)) over += note('idx', 'same sources', 'mint', 1);
      if (at(2)) over += note('llm', 'cuts a long prompt', 'danger', 2);
      if (now(0)) { go('ax', 'p', 'msg'); go('ax', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('ai', 'q', 'req'); go('ai', 'c', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) for (var i = 0; i < 4; i++) go('al', 'p' + i, 'msg', { delay: i * 300 });
    }
    if (s === 5) {
      over += note('aid', '8 questions', 'violet', 0);
      if (at(1)) over += note('idx', 'a low score', 'danger', 1);
      if (at(2)) over += note('llm', 'read each answer', 'sand', 2);
      if (now(0)) for (var j = 0; j < 4; j++) { go('ax', 't' + j, 'req', { delay: j * 350 }); go('ai', 'u' + j, 'req', { delay: 1000 + j * 350 }); }
      if (now(1)) go('ai', 'x', 'poison', { back: true });
    }
    if (s === 6) {
      over += say(F.bot, 'No, not by credit card. [1]', 'good', 0);
      if (at(1)) over += note('aid', '4 chunks', 'mint', 1);
      if (at(2)) over += note('nina', 'opens source 1', 'mint', 2);
      if (now(0)) go('na', 'a', 'back', { back: true });
      if (now(1)) { go('ax', 'l', 'msg'); go('na', 'l2', 'msg', { back: true, delay: 1000 }); }
    }
    if (s === 7) {
      over += note('idx', 'help pages', 'mint', 0);
      if (at(1)) over += note('aid', 'the bill of one customer', 'violet', 1);
      if (at(2)) over += note('llm', 'a few short pages', 'sand', 2);
      if (now(0)) { go('na', 'q', 'req'); go('ai', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('na', 'q', 'req'); go('ax', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('na', 'q', 'req'); for (var m = 0; m < 3; m++) go('al', 'p' + m, 'msg', { delay: 1000 + m * 300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['A customer asks the help bot about a credit card. The search finds the best chunks, but the chat model does not get them, so it writes from memory.', 'The chat model gets the rules, the numbered chunks and the question. Its answer names chunk one.',
        'No chunk passes the minimum score for a World Cup question, so the code refuses. A chunk passes for a Bitcoin question, and then only the model can refuse.', 'The model names chunk seven, but the list of the bot ends at four. The bot prints the sources from this list.',
        'The bot can use the local model or Claude. The index stays the same. The local model can cut a long prompt.', 'Eight questions of the smoke test go through the search. One misses, because its chunk has a low score.', 'The bot sends the answer and its list of sources, and the customer opens source one.', 'A question about help pages goes to the index, a question about one bill goes to a database, and a few short pages go to the model at once.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d7', title: 'Build: first RAG bot, part 2', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['chunks', '#efb041', 1], ['rules', '#b79ce6'], ['answer', '#9fd28f'], ['a fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.805, "beats": [{"t": 0.5, "d": 2.814, "text": "A customer sends a question to the help bot of Nina."}, {"t": 4.064, "d": 3.537, "text": "The index gives back the best chunks, and there the way ends."}, {"t": 8.351, "d": 3.154, "text": "The chat model stands alone, so it writes from memory."}], "rule": ["tip", "Tip", "Ask your model once with no chunks. Then you know what it says from memory."]}, {"dur": 12.051, "beats": [{"t": 0.5, "d": 2.293, "text": "The rules of Nina go to the model first."}, {"t": 3.543, "d": 3.111, "text": "The numbered chunks follow, and the question is the last part."}, {"t": 7.404, "d": 3.347, "text": "The model sends back one answer, and it names chunk one."}], "rule": ["insight", "Key idea", "Rules that never change stay in the system prompt."]}, {"dur": 12.134, "beats": [{"t": 0.5, "d": 2.374, "text": "The bot sends the answer to the customer."}, {"t": 3.624, "d": 3.011, "text": "It adds its list of sources from its own memory of the call."}, {"t": 7.385, "d": 3.449, "text": "The customer opens source one, and reads the page."}], "rule": ["next", "Rule", "Make each source a link."]}, {"dur": 18.594, "beats": [{"t": 0.5, "d": 4.061, "text": "A football question reaches the index, and all scores stay under the minimum."}, {"t": 5.311, "d": 3.002, "text": "The gate stays closed, so the model gets no call."}, {"t": 9.063, "d": 4.202, "text": "For Bitcoin, the gate opens, because the payment page is close to it."}, {"t": 14.015, "d": 3.278, "text": "Now everything depends on the model, and a small one can fail."}], "rule": ["warn", "Watch out", "The second refusal is a request to the model, not a guarantee."]}, {"dur": 12.299, "beats": [{"t": 0.5, "d": 2.591, "text": "The model writes chunk seven into its answer."}, {"t": 3.841, "d": 3.578, "text": "The bot compares it with its own list, and the list ends at four."}, {"t": 8.169, "d": 2.83, "text": "So the customer gets only sources that were really sent."}], "rule": ["next", "Rule", "Log each made-up number, and count them."]}, {"dur": 14.161, "beats": [{"t": 0.5, "d": 3.332, "text": "The test sends eight questions, one after the other."}, {"t": 4.582, "d": 3.626, "text": "For each one, the index must give back the right page."}, {"t": 8.959, "d": 3.902, "text": "A person reads the answers of the model, because the test does not."}], "rule": ["tip", "Tip", "Run it after each change of the docs or the settings."]}, {"dur": 13.567, "beats": [{"t": 0.5, "d": 2.98, "text": "The bot can send the same chunks to another model."}, {"t": 4.23, "d": 3.896, "text": "The index stays as it is, so the sources do not change."}, {"t": 8.876, "d": 3.391, "text": "A long prompt is a risk for the local model on a small machine."}], "rule": ["warn", "Watch out", "The command ollama ps shows the limit of the local model."]}, {"dur": 11.756, "beats": [{"t": 0.5, "d": 2.561, "text": "A question about help pages goes to the index."}, {"t": 3.811, "d": 3.285, "text": "A question about the bill of one customer goes to the database."}, {"t": 7.846, "d": 2.61, "text": "And a few short pages need no index at all."}], "rule": ["insight", "Key idea", "Send each question to the place that holds its answer."]}]} };
  window.LESSON_STAGE = keep;
})();
