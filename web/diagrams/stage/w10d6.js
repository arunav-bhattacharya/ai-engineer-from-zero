/* w10d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d6 · Serving behind an API: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w10d6.tour.json).
   The app is the hub with four arms of 10 cells (9 on a phone): Mia, the model, the access log and one place that changes: the billing
   service (steps 1 and 3), Temporal (step 4) and the error mapper of Quarkus (step 5). Step 2 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the right (wide) or left (phone) end of the bubble of Mia, and its middle line. bot: the middle of the bubble of the app. half: half of the frame.
  var FORM = {
    wide: { viewBox: [-266, -176, 492, 346], mid: -20, half: 240, app: [-20, 0], mia: [120, -70], llm: [120, 70], src: [-160, -70], log: [-160, 70], ask: [130, -130, 190, 'br'], bot: [-14, -72, 178, 'bl'], seq: { x: -20, y: -158, w: 460, row: 36, gap: 26 } },
    phone: { viewBox: [-180, -178, 360, 356], mid: 0, half: 174, app: [0, 4], mia: [-126, -59], llm: [126, 67], src: [126, -59], log: [-126, 67], ask: [-140, -132, 170, 'bl'], bot: [2, -74, 130, 'bl'], seq: { x: 0, y: -160, w: 340, row: 38, gap: 28 } }
  };
  var STEPS = ['Two endpoints, one bot', 'One answer, many events', 'Failed after the 200', 'One layer retries', 'The same rule on Quarkus']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var HOT = [[['ma'], ['ma', 'al'], ['as', 'al']], [[], [], []], [['al', 'ma'], ['ag'], ['ma']], [['al'], ['as', 'al'], ['as', 'al']], [['ma', 'al'], ['al'], ['ma']]];
  var HI = [[['mia'], ['mia'], ['src']], [[], [], []], [['llm'], ['log'], ['app']], [['app'], ['src', 'llm'], ['app']], [['app'], ['src'], ['app']]];
  var LABEL = ['Mia asks the help chat. The app streams the first word to her after 57 milliseconds, and a billing service gets the full answer after 2.1 seconds.', '',
    'The connection to the model breaks after 8 pieces. The access log says 200, and the app sends Mia an error event with the request id.',
    'Temporal starts the call 5 times and the SDK in the app tries 3 times, so the model gets 15 calls. With no retries in the SDK, it gets 5.',
    'On Quarkus the model fails, and the error mapper does not run. The stream sends Mia one last item with the error.'];

  // Step 2 is about the order of the events: a sequence (flat, no floor)
  function events(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: [1, 4, 5][b], hot: [1, 4, 5][b], hiActors: ['app'],
      actors: [{ id: 'mia', name: 'Mia', mat: 'orange' }, { id: 'app', name: 'Bill app', mat: 'blue' }],
      phases: [{ at: 0, label: 'the question' }, { at: 1, label: 'one response, status 200' }],
      msgs: [{ from: 'mia', to: 'app', text: 'When does AutoPay run?' }, { from: 'app', to: 'mia', text: 'start: the request id', reply: true }, { from: 'app', to: 'mia', text: 'token: "Auto"', reply: true },
        { from: 'app', to: 'mia', text: 'token: "Pay"', reply: true }, { from: 'app', to: 'mia', text: '21 more tokens', reply: true }, { from: 'app', to: 'mia', text: 'done', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 900, delay: d || 0 }]); };
    if (b === 0) { go(0, 'q', 'req'); go(1, 's', 'mine', 900); }
    if (b === 1) { go(2, 't', 'back'); go(3, 'u', 'back', 700); go(4, 'v', 'back', 1400); }
    if (b === 2) go(5, 'd', 'back');
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. Mia asks when AutoPay runs. The app answers with one response: a start event with the request id, 23 token events with one small piece of the answer in each, and a done event.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 1) return events(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, map = s === 4;
    var O = { app: g('app', 'app'), mia: g('person', 'mia'), llm: g('model', 'llm'), src: map ? g('tool', 'src') : G.server(F.src[0], F.src[1], 34, 2), log: g('ledger', 'log') };
    var N = { app: map ? 'Quarkus app' : 'Bill app', mia: 'Mia', llm: 'Model', src: map ? 'Error mapper' : s === 3 ? 'Temporal' : 'Billing service', log: 'Access log' };
    var broken = s === 2 || s === 3 && b < 2 || map && at(1);
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: id === 'al' && (s === 2 || map && at(1)) ? 'cut' : HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ma', 'mia', 'app', 'both') + link('al', 'app', 'llm', 'both') + (map ? link('as', 'app', 'src', 'end') : link('as', 'src', 'app', 'both')) + link('ag', 'app', 'log', 'end');
    var ents = (map ? D.Tool({ x: O.src.x, y: O.src.y, highlight: hi.src }) : D.Server({ x: O.src.x, y: O.src.y, a: 34, units: 2, mat: s === 3 ? 'purple' : 'green', highlight: hi.src, enter: s === 3 && now(0) })) +
      D.Person({ x: O.mia.x, y: O.mia.y, role: 'customer', cut: 'bob', hair: '#3A2F2B', shirt: '#9A6B8F', skin: 'mid', face: phone ? 'right' : 'left', highlight: hi.mia }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: [2, 0, now(0) ? 3 : 4, 5, 6][s], highlight: hi.log }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: broken ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm && !broken });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var wide = function (t, fs) { return D.measure(t) * fs * .9 / 10.5; };
    // the bubble of Mia keeps the end with the tail at his head
    var ask = function (text, k) { var w = Math.min(F.ask[2], wide(text, 11)) + 26; return S({ x: F.ask[0] + (phone ? w / 2 : -w / 2), y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var bot = function (text, tone, k) { return S({ x: F.bot[0], y: F.bot[1], text: text, tone: tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and over the object at the place that changes. It ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (wide(text, 11.5) + 16) / 2, x = Math.max(F.mid - F.half + w, Math.min(F.mid + F.half - w, O[k].x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: k === 'src' ? O.src.y - (map ? 38 : 48) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, delay, back) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, { duration: 1000, delay: delay || 0, back: !!back }]); };
    if (s === 0) {
      over += ask('When does AutoPay run?', 0);
      if (at(1)) over += note('mia', 'first word: 57 ms', 'mint', 1);
      if (at(2)) over += note('src', 'full answer: 2.1 s', 'sand', 2);
      if (now(0)) go('ma', 'q', 'req');
      if (now(1)) { go('al', 't', 'back', 0, true); go('ma', 'u', 'back', 700, true); go('al', 't2', 'back', 500, true); go('ma', 'u2', 'back', 1200, true); }
      if (now(2)) { go('as', 'q', 'req'); go('as', 'j', 'msg', 1200, true); }
    }
    if (s === 2) {
      over += ask('When does AutoPay run?', 9) + note('llm', 'cut after 8 pieces', 'danger', 0) + bot('AutoPay runs automatically at the end of', 'bad', 0);
      if (at(1)) over += note('log', 'status: 200', 'sand', 1);
      if (at(2)) over += note('mia', 'error event + id', 'mint', 2);
      if (now(0)) go('ma', 't', 'back', 0, true);
      if (now(1)) go('ag', 'l', 'mine');
      if (now(2)) go('ma', 'e', 'poison', 0, true);
    }
    if (s === 3) {
      over += now(2) ? note('app', 'max_retries=0', 'mint', 2) : note('app', 'SDK: 3 tries', 'sand', 0);
      if (at(1)) over += note('src', '5 attempts', 'violet', 1);
      if (now(1)) over += note('llm', '15 calls', 'danger', 1);
      if (at(2)) over += note('llm', '5 calls', 'mint', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('al', 'c' + i, 'msg', i * 600); });
      if (now(1)) { go('as', 'a', 'mine'); [0, 1, 2].forEach(function (i) { go('al', 'c' + i, 'poison', 900 + i * 400); }); }
      if (now(2)) { go('as', 'a', 'mine'); go('al', 'c', 'msg', 1000); }
    }
    if (map) {
      over += note('app', 'a stream of items', 'violet', 0);
      if (at(1)) over += note('src', 'does not run', 'danger', 1) + note('llm', 'fails halfway', 'danger', 1);
      if (at(2)) over += note('mia', 'last item: error', 'mint', 2);
      if (now(0)) { go('al', 't', 'back', 0, true); go('ma', 'u', 'back', 900, true); }
      if (now(2)) go('ma', 'e', 'poison', 0, true);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] };
  }
  window.LESSON_STAGE = { id: 'w10d6', title: 'Serving behind an API (FastAPI, Quarkus)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['call or JSON', '#efb041', 1], ['log line or attempt', '#b79ce6'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.211, "beats": [{"t": 0.5, "d": 4.063, "text": "Mia asks the help chat of her bill app: when does AutoPay run?"}, {"t": 5.313, "d": 3.838, "text": "The streaming endpoint shows her the first word after 57 ms."}, {"t": 9.901, "d": 4.01, "text": "A billing service needs one full answer, so it waits 2.1 seconds."}], "rule": ["insight", "Key idea", "Stream for people. Send one JSON object to services."]}, {"dur": 13.949, "beats": [{"t": 0.5, "d": 4.482, "text": "Her answer is one response, and its first event carries a request id."}, {"t": 5.732, "d": 3.781, "text": "Then 23 events carry the words, one small piece in each."}, {"t": 10.263, "d": 2.386, "text": "A done event says that the answer is complete."}], "rule": ["tip", "Rule", "If the reader leaves, stop the model."]}, {"dur": 14.784, "beats": [{"t": 0.5, "d": 3.235, "text": "This time the connection to the model breaks after 8 pieces."}, {"t": 4.485, "d": 4.094, "text": "The access log still says 200, because the status went out first."}, {"t": 9.329, "d": 4.154, "text": "So the app sends Mia an error event with the request id."}], "rule": ["warn", "The trap", "A 200 on a stream says only that the stream started."]}, {"dur": 14.527, "beats": [{"t": 0.5, "d": 4.147, "text": "Now the model is busy, so the SDK in the app tries 3 times."}, {"t": 5.397, "d": 4.198, "text": "Temporal starts the call 5 times, so the model gets 15 calls."}, {"t": 10.345, "d": 2.881, "text": "Turn off the retries in the app, and 5 calls are left."}], "rule": ["warn", "Rule", "Two layers that retry multiply their calls. Give retries to one."]}, {"dur": 14.595, "beats": [{"t": 0.5, "d": 3.993, "text": "On Quarkus, the endpoint also returns a stream of items."}, {"t": 5.243, "d": 4.123, "text": "The model fails, but the error mapper does not run on a stream."}, {"t": 10.116, "d": 3.18, "text": "So the stream itself sends Mia one last item with the error."}], "rule": ["next", "Rule", "Report the error inside the stream. This step comes from the docs, not from a run."]}]} };
  window.LESSON_STAGE = keep;
})();
