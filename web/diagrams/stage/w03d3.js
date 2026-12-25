/* w03d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d3 · Streaming: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w03d3.tour.json).
   The chat app is the hub with four arms: Daniel (up left), the model (up right), the saved chats (down right), and one place `aid` (down left):
   the wait in steps 1 and 2, the answer on a clipboard in steps 4 and 5. Step 3 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 360], app: [0, 0], dan: [-154, -77], llm: [154, -77], log: [140, 70], aid: [-140, 70],
      ask: [-90, -150, 190, 'bl'], bot: [0, -94, 190, 'none'], seq: { x: 0, y: -168, w: 472, row: 66 } },
    phone: { viewBox: [-180, -198, 360, 384], app: [0, 0], dan: [-126, -63], llm: [126, -63], log: [126, 63], aid: [-126, 63],
      ask: [-88, -154, 130, 'bl'], bot: [0, -92, 130, 'none'], seq: { x: 0, y: -184, w: 350, row: 64 } }
  };
  var STEPS = ['The empty screen', 'The first words at once', 'Events on one open line', 'The line drops', 'Check the end mark']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 4];
  // links: da = Daniel and the app, am = the app and the model, ax = the app and the changing place, as = the app and the saved chats
  var HOT = [[['da', 'am'], ['am'], [], []], [['am', 'da'], ['da'], ['am']], [], [['am'], [], [], ['as']], [['ax'], ['da'], ['am'], ['am', 'as']]];
  var HI = [[['dan'], ['llm'], ['app'], ['aid']], [['llm'], ['dan'], ['aid']], [], [['llm'], ['dan'], ['aid'], ['log']], [['aid'], ['dan'], ['llm'], ['log']]];

  // Step 3 is about the order of the events: a sequence (flat, no floor)
  function events(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, idp: 'eq', upto: [0, 2, 3, 4][b], hot: [0, 1, 3, 4][b], hiActors: [b === 1 ? 'dan' : 'app'],
      actors: [{ id: 'dan', name: 'Daniel', mat: 'orange' }, { id: 'app', name: 'Chat app', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      msgs: [{ from: 'llm', to: 'app', text: 'a message starts' }, { from: 'llm', to: 'app', text: 'text, 300 times' }, { from: 'app', to: 'dan', text: 'each piece at once' },
        { from: 'llm', to: 'app', text: 'why it stopped' }, { from: 'llm', to: 'app', text: 'the end mark', tone: 'mint' }] };
    var pk = '', anims = [], go = function (k, id, d) { pk += K({ id: id, kind: 'back' }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 1) for (var i = 0; i < 3; i++) { go(1, 'p' + i, i * 600); go(2, 'q' + i, 1000 + i * 600); }
    else go([0, 0, 3, 4][b], 'e');
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. The model sends events to the chat app on one open line. First, a message starts. Then about 300 events bring the text, and the app shows Daniel each piece at once. Then one event says why the model stopped, and the last event is the end mark.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 2) return events(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var paper = s > 2, done = s === 4 && at(3), again = s === 4 && b === 2;
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { dan: g('person', 'dan'), app: g('app', 'app'), llm: g('model', 'llm'), log: g('ledger', 'log'), aid: g(paper ? 'form' : 'hourglass', 'aid') };
    var N = { dan: 'Daniel', app: 'Chat app', llm: 'Model', log: 'Saved chats', aid: paper ? 'The answer' : s ? 'First word' : 'Wait' };
    var cut = s === 3 || s === 4 && b < 2;   // the line to the model is down
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('da', 'dan', 'app', 'both') + link('am', 'app', 'llm', 'both') + link('as', 'app', 'log', 'end') + link('ax', 'app', 'aid', 'end');
    var row = function (label, mark) { return { label: label, mark: mark }; }, X = O.aid;
    var rows = again ? [row(''), row(''), row('')] : [row('step 9', 'ok'), row('step 10', done ? 'ok' : s === 4 || at(2) ? 'bad' : ''), row('end', done ? 'ok' : s === 4 ? 'bad' : '')];
    var ents = D.Person({ x: O.dan.x, y: O.dan.y, role: 'customer', cut: 'curly', wears: 'shirt', hair: '#3B2A20', shirt: '#4F8088', legs: '#5A5346', face: 'right', highlight: hi.dan }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: cut ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (paper ? D.Form({ x: X.x, y: X.y, rows: rows, highlight: hi.aid }) : D.Hourglass({ x: X.x, y: X.y, fill: s ? .95 : [.95, .7, .4, .1][b], highlight: hi.aid })) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 3 && at(3) || done ? 6 : 4, fresh: s === 3 && at(3) || done, highlight: hi.log });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 174 : 192;
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and it ends before the edge of the frame. The clipboard is tall, so its note stands at its right side
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, o = O[k], side = paper && k === 'aid';
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: side ? o.x + 24 + w : Math.max(w - edge, Math.min(edge - w, o.x)), y: side ? o.y + 38 : G.under(o) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var trickle = function (id, n, d) { for (var i = 0; i < n; i++) go(id, id + i, 'back', { back: true, duration: 900, delay: (d || 0) + i * 450 }); };
    if (s === 0) {
      over += say(F.ask, "How do I paint the baby's room?", 'ask', 0);
      if (at(1)) over += note('llm', '50 tokens a second', 'sand', 1);
      if (at(2)) over += note('app', 'keeps the words', 'violet', 2);
      if (at(3)) over += note('aid', '6 s: empty screen', 'danger', 3);
      if (now(0)) { go('da', 'q', 'req'); go('am', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) trickle('am', 4);
    }
    if (s === 1) {
      over += note('llm', 'sends each piece', 'violet', 0);
      if (at(1)) over += say(F.bot, '1. Clear the space ...', 'bot', 1) + note('aid', 'less than 0.5 s', 'mint', 1);
      if (at(2)) over += note('app', 'still 6 s, same price', 'sand', 2);
      if (now(0)) { trickle('am', 4); trickle('da', 4, 700); }
      if (now(1)) trickle('da', 3);
      if (now(2)) trickle('am', 3);
    }
    if (s === 3) {
      over += b < 3 ? note('llm', 'the line drops', 'danger', 0) : note('llm', 'status 200', 'sand', 3);
      if (now(1)) over += note('aid', 'looks complete', 'sand', 1);
      if (at(2)) over += note('aid', 'no step 10', 'danger', 2);
      if (at(3)) over += note('log', 'half an answer', 'danger', 3);
      if (now(0)) { trickle('am', 2); go('am', 'x', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('as', 'w', 'poison');
    }
    if (s === 4) {
      if (b < 2) over += note('aid', 'no end mark', 'danger', 0);
      if (now(1)) over += say(F.bot, 'This answer is not complete.', 'bot', 1);
      if (now(2)) over += note('llm', 'starts again', 'violet', 2);
      if (done) over += note('aid', 'the end mark came', 'mint', 3) + note('log', 'the full answer', 'mint', 3);
      if (now(0)) go('ax', 'c', 'msg');
      if (now(1)) go('da', 'm', 'back', { back: true });
      if (now(2)) { go('am', 'q', 'req'); trickle('am', 3, 1000); }
      if (now(3)) { trickle('am', 2); go('as', 'w', 'back', { delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Daniel asks his chat app. The model writes, the app keeps the words, and an hourglass counts six seconds with an empty screen.', 'The model sends each piece, and Daniel reads the first step after less than half a second.', '',
        'The line to the model drops after step nine. The answer has no step ten, and the app saves half an answer.', 'The app looks for the end mark. It tells Daniel that the answer is not complete, asks again, and saves only the full answer.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d3', title: 'Streaming', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['piece of the answer', '#9fd28f'], ['a break', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.703, "beats": [{"t": 0.5, "d": 3.512, "text": "Daniel asks his chat app how to paint the baby's room."}, {"t": 4.762, "d": 5.08, "text": "The model writes about 50 tokens in one second, and this answer has 300."}, {"t": 10.592, "d": 3.261, "text": "But the app keeps every word back until the last one is ready."}, {"t": 14.602, "d": 2.801, "text": "So Daniel looks at an empty screen for six seconds."}], "rule": ["warn", "The trap", "A blocking call shows nothing until the last word is ready."]}, {"dur": 14.153, "beats": [{"t": 0.5, "d": 4.112, "text": "Now the app asks for a stream, and each word comes when the model writes it."}, {"t": 5.362, "d": 3.146, "text": "After less than half a second, Daniel reads the first step."}, {"t": 9.258, "d": 3.596, "text": "The last word still comes after six seconds, and the price is the same."}], "rule": ["insight", "Key idea", "A stream makes only the wait for the first word shorter."]}, {"dur": 17.907, "beats": [{"t": 0.5, "d": 4.295, "text": "The app gets small events on one open line, and the first one opens the message."}, {"t": 5.545, "d": 4.647, "text": "Then about three hundred events bring the text, and Daniel reads each piece at once."}, {"t": 10.942, "d": 2.718, "text": "Near the end, one event says why the model stopped."}, {"t": 14.409, "d": 2.198, "text": "The last event is the end mark."}], "rule": ["tip", "Tip", "Each program on the way must send each piece on at once. A buffer brings the empty screen back."]}, {"dur": 19.634, "beats": [{"t": 0.5, "d": 3.068, "text": "In a test, the line drops after step nine."}, {"t": 4.318, "d": 3.63, "text": "Step nine is the final cleanup, so for Daniel the answer looks complete."}, {"t": 8.698, "d": 4.686, "text": "But step ten never came: open the windows before the baby moves in."}, {"t": 14.134, "d": 4.2, "text": "The status was 200 from the start, so the app saves half an answer."}], "rule": ["warn", "The trap", "A stream can fail after its status said that all is well."]}, {"dur": 21.341, "beats": [{"t": 0.5, "d": 3.131, "text": "So the app looks for the end mark before it saves an answer."}, {"t": 4.381, "d": 5.182, "text": "The end mark is not there, so Daniel reads: this answer is not complete."}, {"t": 10.313, "d": 3.714, "text": "Then it removes the words and asks the model again, from the first word."}, {"t": 14.777, "d": 5.264, "text": "This time the end mark comes, and only now the app saves the answer."}], "rule": ["next", "Rule", "Save the reply only after the final event."]}]} };
  window.LESSON_STAGE = keep;
})();
