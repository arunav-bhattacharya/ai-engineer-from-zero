/* w03d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d7 · Build: CLI chat app: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w03d7.tour.json). chat_cli.py is the hub: Sam, providers.py and behind it the model, and the history (a Budget tray along V,
   the oldest message at its free end). One more place holds the cost line in step 3 and the trace file in step 6. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]; hist and histNote: the name and the note of the tray
  var FORM = {
    wide: { viewBox: [-256, -204, 492, 360], cap: 6,
      O: { loop: G.app(62, 0), sam: G.person(174, -56), prov: G.app(-78, -70), model: G.model(-190, -126), hist: G.budget(-106, 84, 6), side: [174, 56] },
      at: { ask: [120, -174, 180, 'bl'], bot: [82, -118, 150, 'none'], hist: [-58, 114], histNote: [-58, 137] } },
    phone: { viewBox: [-180, -206, 360, 400], cap: 4,
      O: { loop: G.app(14, -7), sam: G.person(-112, -70), prov: G.app(126, -63), model: G.model(0, -126), hist: G.budget(-112, 56, 4), side: [112, 42] },
      at: { ask: [-114, -158, 104, 'bl'], bot: [76, 148, 170, 'none'], hist: [-92, 102], histNote: [-92, 125] } }
  };
  var STEPS = ['The network drops', 'Two files, two jobs', 'Six steps, each turn', 'Old turns go out', 'Save only full replies', 'Write each turn down']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3];
  var HOT = [[['sl'], ['sl', 'lp', 'pm'], ['pm']], [['sl', 'lh'], ['lp', 'pm'], ['pm']], [['sl', 'lh'], ['sl', 'lp', 'pm'], ['lh'], ['lh', 'lx']], [['lh'], ['lh'], ['sl', 'lp', 'pm']], [['lp', 'pm'], ['lh', 'sl'], ['lh', 'sl']], [['lx'], ['lx'], []]];
  var HI = [[['sam'], ['loop'], ['model']], [['loop'], ['prov'], ['loop']], [['hist'], ['prov'], ['hist'], ['side']], [['hist'], ['hist'], ['model']], [['prov'], ['hist'], ['hist']], [['side'], ['side'], ['side']]];
  // the messages of the history, the oldest first: q a question, a an answer, h a half reply with a mark, x a message that goes out
  var LIST = [['qaq', 'qaq', 'qaq'], ['qa', 'qa', 'qa'], ['qaq', 'qaq', 'qaqa', 'qaqa'], ['qaqaqa', 'xxqaqa', 'qaqaq'], ['qaq', 'qax', 'qaqh'], ['qaqa', 'qaqa', 'qaqa']];
  var MAT = { q: 'yellow', a: 'green', h: 'orange', x: 'yellow' };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var kind = s === 2 && at(3) ? 'receipt' : s === 5 ? 'ledger' : '', sx = O.side[0], sy = O.side[1];
    if (kind) O.side = G[kind](sx, sy); else delete O.side;
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('sl', 'sam', 'loop') + link('lp', 'loop', 'prov') + link('pm', 'prov', 'model') + link('lh', 'loop', 'hist') + link('lx', 'loop', 'side', 'end');
    var cut = s === 0 && b === 2 || s === 3 && b === 2 || s === 4 && b < 2, other = s === 1 && b === 2;
    var parts = LIST[s][b].split('').map(function (c) { return { n: s === 3 ? (F.cap - .4) / 6 : phone ? .9 : 1, mat: MAT[c], dim: c === 'x' }; });
    if (s === 3 && b === 1) parts[1].mat = MAT.a;
    var ents = D.Model({ x: O.model.x, y: O.model.y, mat: cut ? 'orange' : other ? 'purple' : 'blue', highlight: hi.model, glow: hi.model }) +
      D.App({ x: O.prov.x, y: O.prov.y, mat: 'green', highlight: hi.prov }) + D.App({ x: O.loop.x, y: O.loop.y, highlight: hi.loop }) +
      D.Budget({ x: O.hist.x, y: O.hist.y, cap: F.cap, parts: parts, highlight: hi.hist }) +
      (kind === 'receipt' ? D.Receipt({ x: sx, y: sy, lines: 2, total: '$0', highlight: hi.side, enter: true }) : kind ? D.Ledger({ x: sx, y: sy, rows: b ? 4 : 3, highlight: hi.side, enter: now(0) }) : '') +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', cut: 'short', beard: true, hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', hold: 'laptop', face: phone ? 'right' : 'left', highlight: hi.sam });
    var N = { loop: 'chat_cli.py', sam: 'Sam', prov: 'providers.py', model: other ? 'A new model' : 'The model', side: kind === 'receipt' ? 'Cost line' : 'Trace file' };
    var over = Object.keys(N).map(function (k) { return O[k] ? P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }) : ''; }).join('') +
      P({ x: T.hist[0], y: T.hist[1], text: 'History', tone: hi.hist ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var card = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var list = function (text, tone, k) { return card(T.histNote[0], T.histNote[1], text, tone, k); };
    var low = function (o, text, tone, k) { return card(O[o].x, G.under(O[o]) + 23, text, tone, k); }, top = function (o, text, tone, k) { return card(O[o].x, O[o].y - 38, text, tone, k); };
    var go = function (id, pid, k, o) { pk += K({ id: pid, kind: k }); anims.push([id, pid, Object.assign({ duration: 900 }, o || {})]); };
    // n pieces of a reply: from the model to Sam
    var pieces = function (n, d) { for (var i = 0; i < n; i++) { var t = (d || 0) + i * 450; go('pm', 'p' + i, 'back', { back: true, duration: 600, delay: t }); go('lp', 'q' + i, 'back', { back: true, duration: 600, delay: t + 600 }); go('sl', 'r' + i, 'back', { back: true, duration: 600, delay: t + 1200 }); } };
    if (s === 0) {
      over += say(T.ask, 'How does a card payment clear?', 'ask', 0);
      if (at(1)) over += say(T.bot, b === 1 ? 'First, the bank ...' : 'First, the bank', b === 1 ? 'bot' : 'bad', 1);
      if (at(2)) over += top('model', 'no more text', 'danger', 2) + list('what stays in here?', 'sand', 2);
      if (now(0)) go('sl', 'm', 'req');
      if (now(1)) pieces(3);
      if (now(2)) go('pm', 'x', 'poison', { back: true });
    }
    if (s === 1) {
      over += list('kept by chat_cli.py', 'sand', 0);
      if (at(1)) over += low('prov', 'pieces of text', 'violet', 1);
      if (at(2)) over += low('loop', 'no change', 'mint', 2);
      if (now(0)) { go('sl', 'm', 'req'); go('lh', 'm2', 'req', { delay: 900 }); }
      if (now(1)) for (var i = 0; i < 3; i++) { go('pm', 'p' + i, 'back', { back: true, duration: 600, delay: i * 450 }); go('lp', 'q' + i, 'back', { back: true, duration: 600, delay: i * 450 + 600 }); }
      if (now(2)) go('pm', 'a', 'back', { back: true });
    }
    if (s === 2) {
      over += b < 2 ? list('+ the question', 'sand', 0) : list('+ the full reply', 'mint', 2);
      if (at(1) && !(phone && at(3))) over += low('prov', 'piece by piece', 'violet', 1);
      if (at(3)) over += phone ? low('side', '41 in, 13 out', 'mint', 3) : card(92, 98, '41 in, 13 out', 'mint', 3);
      if (now(0)) { go('sl', 'm', 'req'); go('lh', 'm2', 'req', { delay: 900 }); }
      if (now(1)) pieces(3);
      if (now(2)) go('lh', 'a', 'back');
      if (now(3)) go('lx', 'c', 'msg');
    }
    if (s === 3) {
      over += [list('two more in each turn', 'sand', 0), list('the oldest pair goes out', 'danger', 1), list('the date is gone', 'danger', 2)][b];
      if (at(2)) over += say(T.ask, 'When is my bill due?', 'ask', 2) + say(T.bot, 'On the 5th of every month.', 'bad', 2);
      if (now(0)) { go('lh', 'q', 'req'); go('lh', 'a', 'back', { delay: 700 }); }
      if (now(1)) go('lh', 'x', 'poison', { back: true });
      if (now(2)) pieces(1);
    }
    if (s === 4) {
      if (b < 2) over += b < 1 ? low('prov', phone ? 'tries again' : 'no text yet: retry', 'mint', 0) : low('prov', phone ? 'no retry' : 'after text: no retry', 'sand', 1);
      if (b === 0) over += list('waits for a reply', 'sand', 0);
      if (b === 1) over += list('the question goes out', 'danger', 1) + say(T.bot, 'The reply was cut. Ask again.', 'bot', 1);
      if (b === 2) over += list('[stopped by user]', 'mint', 2) + say(T.ask, 'Stop.', 'ask', 2);
      if (now(0)) { go('pm', 'x', 'poison', { back: true }); go('pm', 'q', 'req', { delay: 900 }); }
      if (now(1)) { go('lh', 'x', 'poison', { back: true }); go('sl', 'a', 'back', { back: true, delay: 900 }); }
      if (now(2)) { go('sl', 'm', 'req'); go('lh', 'h', 'msg', { delay: 900 }); }
    }
    if (s === 5) {
      over += [low('side', 'a line per turn', 'violet', 0), low('side', 'text and cost', 'violet', 1), low('side', 'not in git', 'danger', 2)][b];
      if (b < 2) go('lx', 't', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. Sam writes to the file chat_cli.py. It keeps the history, and it calls the model through the file providers.py. ' +
      ['The reply stops after a few words.', 'Each file has one job, and the model can change.', 'The question and the full reply go into the history, and a cost line comes out.', 'The oldest question and answer leave the history, and the model invents a due date.', 'A broken stream gets one retry, or the question goes out. A stopped reply stays with a mark.', 'Each turn also goes into a trace file.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d7', title: 'Build: CLI chat app', level: 'Beginner',
    legend: [['question', '#f6cd82', 1], ['full reply', '#b3d79f', 1], ['stopped reply', '#f3b47f', 1], ['pieces of text', '#9fd28f'], ['failure', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.359, "beats": [{"t": 0.5, "d": 2.269, "text": "Sam types a question in your chat app."}, {"t": 3.519, "d": 3.769, "text": "The reply appears piece by piece, while the model writes it."}, {"t": 8.039, "d": 4.02, "text": "Then the network drops, and only half a reply is on the screen."}], "rule": ["warn", "The hard part", "A chat loop looks complete after ten lines. Then one turn goes wrong."]}, {"dur": 14.624, "beats": [{"t": 0.5, "d": 4.655, "text": "One file runs the chat: it reads, it prints, and it keeps the history."}, {"t": 5.905, "d": 3.772, "text": "The other file talks to the model, and hands over pieces of text."}, {"t": 10.427, "d": 2.897, "text": "If you change the model, the chat file stays the same."}], "rule": ["next", "Rule", "Keep the provider details in one file."]}, {"dur": 17.634, "beats": [{"t": 0.5, "d": 3.982, "text": "In each turn, the app adds the question of Sam to the history."}, {"t": 5.232, "d": 2.956, "text": "It streams the reply, and prints each piece."}, {"t": 8.938, "d": 2.908, "text": "When the stream ends, it adds the full reply."}, {"t": 12.596, "d": 3.737, "text": "Last, it drops old turns, and prints the tokens and the cost."}], "rule": ["tip", "Tip", "A loop with no surprises is easy to debug."]}, {"dur": 13.183, "beats": [{"t": 0.5, "d": 3.464, "text": "Each turn adds a question and its answer, so the history grows."}, {"t": 4.714, "d": 2.835, "text": "At the limit, the oldest pair goes out together."}, {"t": 8.299, "d": 3.585, "text": "Sam gave the due date in that pair, so now the model invents one."}], "rule": ["warn", "Watch out", "A limit on the history keeps the cost low, and it also forgets."]}, {"dur": 15.214, "beats": [{"t": 0.5, "d": 4.034, "text": "If the stream breaks before the first text, the app tries one more time."}, {"t": 5.284, "d": 4.452, "text": "If some text is on the screen, the app drops the question and tells Sam."}, {"t": 10.486, "d": 3.428, "text": "If Sam stops the reply, the text stays, with a mark."}], "rule": ["next", "Rule", "Do not save half a reply as if it is a full one."]}, {"dur": 14.026, "beats": [{"t": 0.5, "d": 3.023, "text": "The app can also write each turn to a trace file."}, {"t": 4.273, "d": 4.015, "text": "One line holds the question, the reply, the tokens and the cost."}, {"t": 9.038, "d": 3.688, "text": "The file has the words of Sam in it, so keep it out of git."}], "rule": ["tip", "Tip", "After a bad turn, read its line in the trace file first."]}]} };
  window.LESSON_STAGE = keep;
})();
