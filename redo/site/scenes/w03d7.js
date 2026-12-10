/* w03d7 · Build: CLI chat app: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The loop, chat_cli.py, is the hub at (0, 0). You stand 12 cells along -U (up-left), providers.py sits 12 cells along V (up-right),
   and the model sits 10 cells along U from providers.py. The history lies 12 cells along -V from the loop (lower left).
   Each step is a run of beats (content/w03d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { you: G.person(-168, -84), loop: G.app(0, 0), prov: G.app(168, -84), model: G.model(308, -14), hist: G.docs(-168, 84) };
  // free cells for notes (checked against every object's outline)
  var TOP2 = { x: 0, y: -118 }, RT = { x: 322, y: -152 }, RT2 = { x: 330, y: -120 }, R3 = { x: 304, y: 84 },
    LT = { x: -322, y: -30 }, LM = { x: -322, y: 34 }, BOT = { x: 70, y: 156 };
  var STEPS = [
    { t: 'One app for the section', short: 'Two files', sec: 0 },
    { t: 'Two files, one job each', short: 'One turn', sec: 1 },
    { t: 'One turn of the loop', short: 'Trim in pairs', sec: 2 },
    { t: 'Trim in pairs', short: 'A broken stream', sec: 2 },
    { t: 'A stream breaks halfway', short: 'Ctrl+C, bad key', sec: 3 },
    { t: 'Ctrl+C and a bad key', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var CLAUDE = [false, false, true, false, true, true];  // which provider LLM_PROVIDER names in each step
  var COUNT = [[16, 16, 16, 16], [16, 16, 16, 16], [16, 17, 18, 18], [20, 20, 20, 20], [17, 17, 16, 16], [18, 18, 18, 18]];
  // links that carry traffic in each beat (ya = you and the loop, lh = the loop and the history,
  // ap = the loop and providers.py, pm = providers.py and the model)
  var HOT = [[['ya'], ['ap', 'pm', 'ya'], ['ya'], []], [[], ['pm', 'ap'], [], []], [['ya'], ['lh', 'ap', 'pm', 'ya'], ['lh'], []],
    [['lh'], ['lh'], [], ['ya']], [['ya', 'ap', 'pm'], ['pm', 'ap'], ['lh'], ['ap', 'pm']], [['ap', 'pm', 'ya'], ['ap', 'pm'], [], ['ya']]];
  var HI = [[['you'], ['model'], ['loop'], ['loop']], [['loop', 'prov'], ['prov'], ['loop'], ['model']], [['you'], ['hist'], ['hist'], ['loop']],
    [['hist'], ['hist'], ['hist'], ['you']], [['model'], ['prov'], ['loop'], ['model']], [['you'], ['model'], ['hist'], ['you']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ya: D.Connect(O.you, O.loop, { id: 'ya', heads: 'both', variant: v('ya') }),
      lh: D.Connect(O.loop, O.hist, { id: 'lh', heads: 'both', variant: v('lh') }),
      ap: D.Connect(O.loop, O.prov, { id: 'ap', heads: 'both', variant: v('ap') }),
      pm: D.Connect(O.prov, O.model, { id: 'pm', heads: 'both', variant: v('pm') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var claude = CLAUDE[s];
    var ents =
      D.Docs({ x: O.hist.x, y: O.hist.y, count: COUNT[s][b], highlight: hi.hist }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'person', highlight: hi.you }) +
      D.App({ x: O.loop.x, y: O.loop.y, highlight: hi.loop }) +
      D.App({ x: O.prov.x, y: O.prov.y, highlight: hi.prov }) +
      D.Model({ x: O.model.x, y: O.model.y, mat: claude ? undefined : 'green', highlight: hi.model, glow: hi.model });
    var names = { you: 'You, in the terminal', loop: 'chat_cli.py', prov: 'providers.py', hist: 'History',
      model: s === 1 && b >= 3 ? 'Ollama, Claude or OpenAI' : claude ? 'Claude' : 'Ollama (your Mac)' };
    var over = Object.keys(names).map(function (k) {
      var o = O[k]; return P({ x: o.x, y: G.under(o), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    // a call out: the whole history to providers.py, then to the model
    var call = function (d0) { go('ap', 'h1', 'heavy', { duration: 800, delay: d0 || 0 }); go('pm', 'h2', 'heavy', { duration: 800, delay: (d0 || 0) + 800 }); };
    // reply pieces: model to providers.py to the loop to you, n of them
    var pieces = function (n, d0, toYou) {
      for (var i = 0; i < n; i++) {
        var t = (d0 || 0) + i * 450;
        go('pm', 'p' + i, 'back', { back: true, duration: 600, delay: t });
        go('ap', 'q' + i, 'back', { back: true, duration: 600, delay: t + 600 });
        if (toYou !== false) go('ya', 'r' + i, 'back', { back: true, duration: 600, delay: t + 1200 });
      }
    };
    var fail = function (d0) { go('pm', 'x1', 'poison', { back: true, duration: 700, delay: d0 || 0 }); go('ap', 'x2', 'poison', { back: true, duration: 700, delay: (d0 || 0) + 700 }); };
    if (s === 0) {
      over += note(TOP2, 'one small app for the whole section', 'violet', 0);
      if (at(1)) { over += note(LT, 'history (w03d2)', 'sand', 1); over += note(R3, 'streamed replies (w03d3)', 'mint', 1); }
      if (at(2)) over += note(BOT, '[47 in, 0 cached, 63 out, $0.00000]', 'ink', 2);
      if (at(3)) { over += note(RT, 'survives errors (w03d5)', 'sand', 3); over += note(RT2, '/reset  /cost  /quit', 'ink', 3); }
      if (now(0)) go('ya', 'm', 'msg', { duration: 900 });
      if (now(1)) { call(); pieces(3, 1600); }
    }
    if (s === 1) {
      over += note(TOP2, 'two files, one job each', 'violet', 0);
      if (at(1)) { over += note(RT, 'providers.py: stream_reply()', 'sand', 1); over += note(RT2, 'yields pieces, fills usage', 'sand', 1); }
      if (at(2)) over += note(LT, 'chat_cli.py: the loop', 'mint', 2);
      if (at(3)) over += note(R3, 'LLM_PROVIDER picks the model', 'violet', 3);
      if (now(1)) pieces(3, 0, false);
    }
    if (s === 2) {
      over += note(TOP2, 'read a line · commands first', 'violet', 0);
      if (at(1)) over += note(LM, 'append the question', 'sand', 1);
      if (at(2)) over += note(LT, 'append the whole reply', 'mint', 2);
      if (at(3)) over += note(BOT, '[38 in, 1412 cached, 64 out, $0.00005]', 'ink', 3);
      if (now(0)) go('ya', 'm', 'msg', { duration: 900 });
      if (now(1)) { go('lh', 'w', 'write', { duration: 800 }); call(800); pieces(3, 2400); }
      if (now(2)) go('lh', 'w', 'write', { duration: 900 });
    }
    if (s === 3) {
      over += note(TOP2, 'every turn: 2 more messages', 'violet', 0);
      if (at(1)) over += note(LM, 'past 20: drop the oldest pair', 'sand', 1);
      if (at(2)) over += note(LT, 'it starts with a user message', 'mint', 2);
      if (at(3)) over += note(BOT, 'turn 1 is gone by turn 15', 'danger', 3);
      if (now(0)) { go('lh', 'w1', 'write', { duration: 800 }); go('lh', 'w2', 'write', { duration: 800, delay: 900 }); }
      if (now(1)) { go('lh', 'd1', 'empty', { back: true, duration: 900 }); go('lh', 'd2', 'empty', { back: true, duration: 900, delay: 500 }); }
      if (now(3)) go('ya', 'm', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(TOP2, 'turn 9 on Claude', 'violet', 0);
      if (at(1)) { over += note(RT, 'error event after HTTP 200', 'danger', 1); over += note(RT2, 'raise StreamBroke', 'danger', 1); }
      if (at(2)) { over += note(LT, 'text shown: drop the turn', 'violet', 2); over += note(LM, 'history: back to 16', 'mint', 2); }
      if (at(3)) over += note(R3, 'no text yet: retry once', 'mint', 3);
      if (now(0)) { go('ya', 'm', 'msg', { duration: 800 }); call(800); pieces(2, 2400); }
      if (now(1)) fail();
      if (now(2)) go('lh', 'd', 'empty', { back: true, duration: 900 });
      if (now(3)) { call(); pieces(3, 1600, false); }
    }
    if (s === 5) {
      over += note(LT, 'Ctrl+C: [stopped by user]', 'sand', 0);
      if (at(1)) over += note(RT, 'bad key: AuthenticationError', 'danger', 1);
      if (at(2)) over += note(LM, 'no unanswered question', 'mint', 2);
      if (at(3)) over += note(BOT, 'you> the chat stays alive', 'mint', 3);
      if (now(0)) { call(); pieces(2, 1600); }
      if (now(1)) { call(); fail(1700); }
      if (now(3)) go('ya', 'm', 'msg', { back: true, duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. You stand at the upper left, and your loop, chat_cli.py, sits in the middle. To the upper right sits providers.py, and beyond it the model: Ollama on your Mac, or Claude. A stack of history messages lies to the lower left of the loop.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var sees = s === 2 && b === 0 ? ['Nothing yet: a command first', 'warn']
      : s === 3 ? (b < 3 ? ['The last 20 messages', 'good'] : ['Not turn 1 any more', 'bad'])
      : s === 4 ? [['The history and the question', 'good'], ['A broken stream', 'bad'], ['Nothing: the turn is gone', 'warn'], ['The same question again', 'good']][b]
      : s === 5 ? [['A partial reply, marked', 'warn'], ['An error: bad key', 'bad'], ['A valid history', 'good'], ['A valid history', 'good']][b]
      : ['The whole history', 'good'];
    var valid = s === 3 && b === 1 ? ['Yes: dropped in pairs', 'good']
      : s === 4 ? (b < 2 ? ['A question waits for its answer', 'warn'] : ['Yes: user, then assistant', 'good'])
      : s === 5 ? [['Yes: the reply is marked', 'good'], ['A question waits for its answer', 'warn'], ['Yes: the question is gone', 'good'], ['Yes: user, then assistant', 'good']][b]
      : ['Yes: user, then assistant', 'good'];
    var n = COUNT[s][b], size = s === 3 && b === 1 ? ['22, then 20 messages', 'warn'] : [n + ' messages', s === 4 && b < 2 ? 'warn' : 'good'];
    return [['What does the model get?', sees[0], sees[1]], ['Is the history valid?', valid[0], valid[1]], ['Messages in the history', size[0], size[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d7', title: 'Build: CLI chat app', level: 'Beginner',
    legend: [['question', '#efb041', 1], ['whole history', '#e8834d', 1], ['reply piece', '#9fd28f'], ['history write', '#5d5466', 1], ['error', '#e5534b', 1], ['dropped', '#fbf6ef']],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
