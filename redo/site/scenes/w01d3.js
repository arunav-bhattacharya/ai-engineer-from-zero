/* w01d3 · Calling a model from code: the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w01d3.tour.json). The script stands in the middle: Jack -(-V)-> Script -(U)-> Ollama. One place, up the -U line,
   holds the thing that the step is about: the long text, the checklist, the log, the paid model.
   Step 4 is about which call carries what, so it is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail].
  var FORM = {
    wide: { viewBox: [-246, -208, 492, 352],
      app: [0, -28], you: [140, -98], llm: [140, 42], slot: [-140, -98], form: [-119, -91],
      at: { ask: [74, -178, 210, 'br'], bot: [-4, -128, 122, 'none'], app: [0, 69], llm: [116, 121], llm2: [16, 96],
        chk: [[-119, 14], [-119, 40], [-119, 66], [-119, 92]] },
      seq: { x: 0, y: -198, w: 470, row: 34, gap: 27 } },
    phone: { viewBox: [-180, -206, 360, 400],
      app: [0, -42], you: [126, -105], llm: [126, 21], slot: [-126, 21], form: [-126, 21],
      at: { ask: [-24, -160, 210, 'br'], bot: [92, 140, 130, 'tr'], app: [0, 55], llm: [102, 102], llm2: [102, 128],
        chk: [[-92, 130], [-92, 156], [92, 130], [92, 156]] },
      seq: { x: 0, y: -198, w: 350, row: 42, gap: 32 } }
  };
  var STEPS = ['Right on the laptop, wrong on the server', 'One web request, and three checks', 'The call, line by line', 'The model forgets', 'A cut without an error', 'A larger window, and a check', 'When to use a local model', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 4, 3, 4, 3, 3, 3];
  // the thing in the changing place, for each step
  var SLOT = [['docs', 'Long text'], ['form', 'Three checks'], ['receipt', 'Log'], null, ['docs', 'Long text'], ['docs', 'Long text'], ['model', 'Paid model'], ['docs', 'Test text']];
  var HOT = [[['sa', 'al'], ['al', 'ya'], ['al', 'ya']], [['al'], ['al'], ['al'], ['al']], [['al'], ['al', 'ya'], ['sa'], ['al']], [[], [], []], [['sa'], ['al'], [], ['al', 'ya']], [[], ['sa', 'al'], ['al', 'ya']], [['ya', 'al'], ['al'], ['sa', 'al']], [['sa'], ['al'], ['al', 'ya']]];
  var HI = [[['app', 'slot'], ['llm'], ['llm']], [['llm'], ['slot'], ['slot'], ['slot']], [['app'], ['you'], ['slot'], ['llm']], [[], [], []], [['slot'], ['llm'], ['slot'], ['llm']], [['llm'], ['slot'], ['app']], [['llm'], ['you'], ['slot', 'llm']], [['slot'], ['llm'], ['app']]];

  // Step 4: which call carries what (flat, no floor)
  function calls(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'fq', upto: [1, 3, 5][b], hot: [1, 3, 5][b], hiActors: [b === 2 ? 'app' : 'llm'],
      actors: [{ id: 'app', name: 'Script of Jack', mat: 'blue' }, { id: 'llm', name: 'Ollama', mat: 'purple' }],
      phases: [{ at: 0, label: 'first call' }, { at: 2, label: 'next call, alone' }, { at: 4, label: 'next call, with the chat' }].slice(0, b + 1),
      msgs: [{ from: 'app', to: 'llm', text: 'What is a late fee?' }, { from: 'llm', to: 'app', text: 'the first answer', reply: true },
        { from: 'app', to: 'llm', text: 'Make it shorter.' }, { from: 'llm', to: 'app', text: 'Shorter than what?', reply: true, tone: 'danger' },
        { from: 'app', to: 'llm', text: 'all 3 messages of the chat' }, { from: 'llm', to: 'app', text: 'a shorter answer', reply: true }] };
    var k = b * 2, pk = K({ id: 'q', kind: b === 2 ? 'heavy' : 'req' }) + K({ id: 'a', kind: 'back' });
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: [['fq' + k, 'q', { duration: 1000 }], ['fq' + (k + 1), 'a', { duration: 1000, delay: 1100 }]],
      label: 'A sequence diagram with three calls to Ollama. The first question gets an answer. The next call sends only: make it shorter, and the model asks: shorter than what. The last call sends all 3 messages, and the short answer works.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at;
    if (s === 3) return calls(b, F);
    var kind = SLOT[s][0], sp = F[kind] || F.slot, O = { app: G.app(F.app[0], F.app[1]), you: G.person(F.you[0], F.you[1]), llm: G.model(F.llm[0], F.llm[1]), slot: G[kind](sp[0], sp[1]) };
    var NAMES = { app: 'Script', you: 'Jack', llm: s === 0 && b === 1 || s === 6 ? 'Laptop: Ollama' : s === 0 && b === 2 || s === 4 || s === 5 || s === 7 ? 'Server: Ollama' : 'Ollama', slot: SLOT[s][1] };
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = [D.Connect(O.you, O.app, { id: 'ya', heads: 'both', variant: v('ya') }), D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })];
    if (kind === 'docs') L.push(D.Connect(O.slot, O.app, { id: 'sa', variant: v('sa') }));
    if (kind === 'receipt' || kind === 'model') L.push(D.Connect(O.app, O.slot, { id: 'sa', heads: kind === 'model' ? 'both' : undefined, variant: v('sa') }));
    var sl = { x: O.slot.x, y: O.slot.y, highlight: hi.slot }, cut = s === 4 && at(2) || s === 0 && at(2);
    var ents = (kind === 'docs' ? D.Docs(sl) : kind === 'form' ? D.Form(Object.assign(sl, { rows: [0, 1, 2, 3].map(function (i) { return at(i) ? { mark: 'ok' } : {}; }) })) : kind === 'model' ? D.Model(Object.assign(sl, { mat: 'purple' })) : D.Receipt(sl)) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', wears: 'hoodie', skin: 'light', face: 'left', highlight: hi.you }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: cut ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(NAMES).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], under = [O.slot.x + (phone ? 14 : 0), G.under(O.slot) + 27];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kd, o) { pk += K({ id: id, kind: kd }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += note(under, 'page 1: $25', 'violet', 0);
      if (b === 1) over += say(T.bot, 'It costs $25.', 'good', 1) + note(T.llm, '32k window', 'mint', 1);
      if (at(2)) over += say(T.bot, 'The text does not give it.', 'bad', 2) + note(T.llm, '4k window', 'danger', 2);
      if (now(0)) { go('sa', 'd', 'write', { duration: 900 }); go('al', 'q', 'req', { duration: 900, delay: 900 }); }
      if (b > 0) { go('al', 'a', b > 1 ? 'poison' : 'back', { duration: 900, back: true }); go('ya', 'a2', b > 1 ? 'poison' : 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 1) {
      over += note(T.app, 'to localhost:11434', 'violet', 0);
      ['ollama ls', '/v1/models', 'ollama ps: 100% GPU'].forEach(function (t, i) { if (at(i + 1)) over += note(T.chk[i], (i + 1) + ' · ' + t, now(i + 1) ? 'violet' : 'mint', i + 1); });
      go('al', 'q', 'req', { duration: 900 }); go('al', 'a', 'back', { duration: 900, back: true, delay: 900 });
    }
    if (s === 2) {
      over += note(T.app, 'system + user', 'sand', 0);
      if (at(1)) over += say(T.bot, 'A late fee is a penalty charge.', 'bot', 1);
      if (at(2)) over += note(under, '44 in, 50 out', 'violet', 2);
      if (at(3)) over += note(T.llm, 'notes: off', 'mint', 3);
      if (now(0)) go('al', 'm', 'msg');
      if (now(1)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) go('sa', 'u', 'write');
      if (now(3)) { go('al', 'm', 'msg', { duration: 800 }); go('al', 'a', 'back', { duration: 700, back: true, delay: 800 }); }
    }
    if (s === 4) {
      over += note(under, at(2) ? 'page 1 is cut' : 'page 1: $25', at(2) ? 'danger' : 'violet', at(2) ? 2 : 0);
      if (at(1)) over += note(T.llm, 'window: 4,096 tokens', 'sand', 1);
      if (at(2)) over += note(T.app, 'no error', 'danger', 2);
      if (at(3)) over += say(T.bot, 'The text does not give it.', 'bad', 3);
      if (now(0)) go('sa', 'd', 'write');
      if (now(1)) go('al', 'd', 'write');
      if (now(3)) { go('al', 'a', 'poison', { duration: 900, back: true }); go('ya', 'a2', 'poison', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      over += note(T.llm, 'window: 32k tokens', 'mint', 0);
      if (at(1)) over += note(under, 'nothing is cut', 'mint', 1);
      if (at(2)) over += say(T.bot, 'It costs $25.', 'good', 2) + note(T.app, 'read: 8,782 tokens', 'violet', 2);
      if (now(1)) { go('sa', 'd', 'write', { duration: 900 }); go('al', 'd2', 'write', { duration: 1000, delay: 900 }); }
      if (now(2)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 6) {
      over += note(T.llm, b === 1 ? 'private text stays' : 'free for tests', 'mint', b < 2 ? b : 0);
      if (at(2)) over += note(under, 'for customers', 'violet', 2) + note(T.app, 'same questions', 'sand', 2);
      if (b < 2) { go('al', 'q', 'req', { duration: 900 }); go('al', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) { go('al', 'q', 'req'); go('sa', 'q2', 'req'); go('al', 'a', 'back', { back: true, delay: 1300 }); go('sa', 'a2', 'back', { back: true, delay: 1300 }); }
    }
    if (s === 7) {
      over += note(under, 'code: BLUE-7', 'violet', 0);
      if (at(1)) over += note(T.llm, 'what is the code?', 'sand', 1);
      if (at(2)) over += say(T.bot, 'BLUE-7', 'good', 2) + note(T.app, 'count is right', 'mint', 2);
      if (now(0)) go('sa', 'd', 'write');
      if (now(1)) go('al', 'q', 'req');
      if (now(2)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    return { links: L.map(function (c) { return c.svg; }).join(''), ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Jack starts the script, the script sends the call, and Ollama runs a model.' +
        [' On the laptop the answer is right. On the server it is wrong, with no error.', ' A checklist gets its ticks.', ' A reply and two token counts come back, and the counts go into a log.', '', ' The front of the long text is cut, and no error comes.', ' With a window of 32k tokens nothing is cut, and the script checks the count.', ' The laptop is for tests and private text. A paid model gets the same questions.', ' A known fact on the first page proves that the server reads the whole text.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d3', title: 'Calling a model from code', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['messages', '#efb041', 1], ['long text', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
