/* w05d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d7 · Build: first RAG bot, part 2: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w05d7.tour.json). The help bot is the hub with four arms: Nina (up left), the index (up right), the chat model (down right),
   and one place `aid` (down left) whose object changes: the best chunks, the rules, the minimum score, the list of sent chunks, Claude, the test. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -188, 492, 364], app: [0, 0], nina: [-154, -77], idx: [140, -70], llm: [140, 70], aid: [-140, 70], form: [-154, 77], ask: [-96, -154, 190, 'bl'], bot: [8, -106, 176, 'none'] },
    phone: { viewBox: [-180, -206, 360, 384], app: [-7, 0], nina: [-126, -59.5], idx: [112, -59.5], llm: [119, 63], aid: [-119, 56], ask: [-92, -166, 130, 'bl'], bot: [-4, -96, 100, 'none'] }
  };
  var STEPS = ['The bot has no words', 'Rules and numbered chunks', 'Two ways to say no', 'Sources from your own list', 'Change the chat model', 'The smoke test']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3];
  // links: na = Nina and the bot, ai = the bot and the index, al = the bot and the chat model, ax = the bot and the changing place
  var HOT = [[['na'], ['ai', 'ax'], ['al']], [['ax', 'al'], ['al'], ['al', 'na']], [['na', 'ai'], ['ax', 'na'], ['ai', 'al'], ['al', 'na']], [['al'], ['ax'], ['ax', 'na']], [['ax'], ['ai'], ['al']], [['ax', 'ai'], ['ai'], []]];
  var HI = [[['nina'], ['aid'], ['llm']], [['aid'], ['llm'], ['nina']], [['idx'], ['aid'], ['llm'], ['llm']], [['llm'], ['aid'], ['nina']], [['aid'], ['idx'], ['llm']], [['aid'], ['idx'], ['llm']]];
  var AID = ['docs', 'form', 'gate', 'form', 'model', 'form'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, r, c) { return G[kind](F[k][0], F[k][1], r, c); };
    var O = { nina: g('person', 'nina'), app: g('app', 'app'), idx: g('table', 'idx', 5, 3), llm: g('model', 'llm') };
    if (s > 0 || at(1)) O.aid = g(AID[s], AID[s] === 'form' && F.form ? 'form' : 'aid');
    var N = { nina: 'Nina', app: 'Help bot', idx: 'Index', llm: s === 4 ? 'Local model' : 'Chat model', aid: ['Best chunks', 'Rules', 'Minimum score', 'Sent chunks', 'Claude', 'Smoke test'][s] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var back = s === 1 || s === 3 || s === 5;   // the bot reads the rules, the list and the test
    var links = link('na', 'nina', 'app', 'both') + link('ai', 'app', 'idx', 'both') + link('al', 'app', 'llm', 'both') + (back ? link('ax', 'aid', 'app', 'end') : link('ax', 'app', 'aid', s === 4 ? 'both' : 'end'));
    var row = function (t, m) { return { label: t, mark: m || '' }; }, X = O.aid;
    var rows = s === 1 ? [row(''), row(''), row('')] : s === 3 ? [row('1', 'ok'), row('2', 'ok')] : [row('1', 'ok'), row('2', at(1) ? 'bad' : 'ok'), row('3', 'ok'), row('...')];
    var aid = !X ? '' : s === 0 ? D.Docs({ x: X.x, y: X.y, count: 4, highlight: hi.aid, enter: now(1) }) :
      s === 2 ? D.Gate({ x: X.x, y: X.y, state: b < 2 ? 'closed' : 'open', arm: '-V', highlight: hi.aid }) :
      s === 4 ? D.Model({ x: X.x, y: X.y, mat: 'green', highlight: hi.aid, glow: hi.aid }) :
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
      if (at(1)) over += note('aid', 'not an answer', 'sand', 1);
      if (at(2)) over += note('llm', 'writes the answer', 'violet', 2);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) { go('ai', 'c', 'msg', { back: true }); go('ax', 'c2', 'msg', { delay: 1000 }); }
      if (now(2)) go('al', 'c', 'msg');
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
      if (now(1) || at(3)) over += say(F.bot, 'I do not know.', 'good', b);
      if (at(2)) over += note('idx', 'payment methods', 'violet', 2);
      if (at(3)) over += note('llm', 'finds no answer', 'sand', 3);
      if (now(0)) { go('na', 'q', 'req'); go('ai', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('ax', 'x', 'poison'); go('na', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('ai', 'c', 'msg', { back: true }); go('al', 'c2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('al', 'a', 'back', { back: true }); go('na', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += note('llm', 'names [3]', 'danger', 0);
      if (at(1)) over += note('aid', 'only [1] and [2]', 'mint', 1);
      if (at(2)) over += note('nina', 'checks the page', 'mint', 2);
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
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks the help bot if she can pay with a credit card. The search finds the best chunks, and a chat model must write the answer.', 'The chat model gets the rules, the numbered chunks and the question. Its answer names chunk one.',
        'No chunk passes the minimum score for a World Cup question, so the code refuses. A chunk passes for a Bitcoin question, but the model finds no answer in it and refuses.', 'The model names chunk three, but the list of the bot has only chunks one and two. The bot prints the sources from this list.',
        'The bot can use the local model or Claude. The index stays the same. The local model can cut a long prompt.', 'Eight questions of the smoke test go through the search. One misses, because its chunk has a low score.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d7', title: 'Build: first RAG bot, part 2', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['chunks', '#efb041', 1], ['rules', '#b79ce6'], ['answer', '#9fd28f'], ['a fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.239, "beats": [{"t": 0.5, "d": 3.603, "text": "Nina asks the help bot: can I pay with a credit card?"}, {"t": 4.853, "d": 3.579, "text": "The search finds the right chunk, but a chunk is not an answer."}, {"t": 9.181, "d": 2.758, "text": "So a chat model must read the chunk and write the answer."}], "rule": ["tip", "Tip", "Return the text and the list of chunks together. Later lessons need the two."]}, {"dur": 15.233, "beats": [{"t": 0.5, "d": 4.826, "text": "First, the model gets fixed rules: use only these chunks, and name them."}, {"t": 6.076, "d": 3.463, "text": "Then it gets the chunks with their numbers, and the question comes last."}, {"t": 10.289, "d": 3.644, "text": "Now Nina gets an answer, and it names chunk number one."}], "rule": ["insight", "Key idea", "One exact sentence for a refusal lets your code count refusals."]}, {"dur": 19.45, "beats": [{"t": 0.5, "d": 4.944, "text": "Nina asks who won the World Cup, and no chunk passes the minimum score."}, {"t": 6.194, "d": 2.741, "text": "So the code refuses, and the model gets no call."}, {"t": 9.685, "d": 4.156, "text": "Then she asks about Bitcoin, and a chunk about payment methods passes."}, {"t": 14.591, "d": 3.56, "text": "The model finds no answer in it, so it gives the same refusal."}], "rule": ["next", "Rule", "Refuse in code when no chunk passes the minimum score."]}, {"dur": 13.689, "beats": [{"t": 0.5, "d": 3.896, "text": "The model can also name chunk three, but the bot sent only two."}, {"t": 5.146, "d": 2.998, "text": "The bot has its own list of the chunks that it sent."}, {"t": 8.894, "d": 3.495, "text": "It prints the sources from this list, so Nina can check the right page."}], "rule": ["next", "Rule", "Print the sources from your own list, never from the text of the model."]}, {"dur": 16.911, "beats": [{"t": 0.5, "d": 4.627, "text": "One setting changes the chat model, for example from the local one to Claude."}, {"t": 5.877, "d": 4.741, "text": "The search stays the same, because the index names its own embedding model."}, {"t": 11.367, "d": 4.244, "text": "But on a small machine, a long prompt can lose a part, with no warning."}], "rule": ["warn", "Watch for", "Raise the context limit first. Then send more chunks."]}, {"dur": 15.508, "beats": [{"t": 0.5, "d": 4.652, "text": "Eight known questions go through the search, and each one has an expected result."}, {"t": 5.902, "d": 4.075, "text": "A miss on a real question means that its chunk scored too low."}, {"t": 10.727, "d": 3.481, "text": "A pass checks only the search, so read each answer too."}], "rule": ["insight", "Key idea", "If the off-topic question misses, the minimum score is too low."]}]} };
  window.LESSON_STAGE = keep;
})();
