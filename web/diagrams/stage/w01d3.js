/* w01d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d3 · Calling a model from code: the map of the page. Six steps, with the names and the order of the six parts
   (content/w01d3.tour.json). The script stands in the middle: You -(-V)-> Your script -(U)-> Ollama. One place, up the -U line,
   holds the thing that the step is about: the long text, the checklist, the token counts.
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
  var STEPS = ['A model on your Mac', 'Four checks first', 'One call, line by line', 'The model forgets', 'A cut without an error', 'Raise the limit, then check']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 4, 3, 4, 3];
  // the thing in the changing place, for each step
  var SLOT = [['docs', 'Long text'], ['form', 'Checklist'], ['receipt', 'Token counts'], null, ['docs', 'Long text'], ['docs', 'Long text']];
  var HOT = [[['sa', 'ya', 'al'], [], ['al']], [['al'], ['al'], ['al'], []], [['al'], ['al', 'ya'], ['sa'], ['al']], [[], [], []], [['sa'], ['al'], [], ['al', 'ya']], [[], ['sa', 'al'], ['al', 'ya']]];
  var HI = [[['llm'], ['app'], ['llm']], [['slot'], ['slot'], ['llm'], ['llm']], [['app'], ['app'], ['slot'], ['llm']], [[], [], []], [['slot'], ['llm'], ['slot'], ['llm']], [['llm'], ['slot'], ['app']]];

  // Step 4: which call carries what (flat, no floor)
  function calls(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'fq', upto: [1, 3, 5][b], hot: [1, 3, 5][b], hiActors: [b === 2 ? 'app' : 'llm'],
      actors: [{ id: 'app', name: 'Your script', mat: 'blue' }, { id: 'llm', name: 'Ollama', mat: 'purple' }],
      phases: [{ at: 0, label: 'first call' }, { at: 2, label: 'next call, alone' }, { at: 4, label: 'next call, with the chat' }].slice(0, b + 1),
      msgs: [{ from: 'app', to: 'llm', text: 'What is a late fee?' }, { from: 'llm', to: 'app', text: 'the first answer', reply: true },
        { from: 'app', to: 'llm', text: 'Make it shorter.' }, { from: 'llm', to: 'app', text: 'Shorter than what?', reply: true, tone: 'danger' },
        { from: 'app', to: 'llm', text: 'all 4 messages of the chat' }, { from: 'llm', to: 'app', text: 'a shorter answer', reply: true }] };
    var k = b * 2, pk = K({ id: 'q', kind: b === 2 ? 'heavy' : 'req' }) + K({ id: 'a', kind: 'back' });
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: [['fq' + k, 'q', { duration: 1000 }], ['fq' + (k + 1), 'a', { duration: 1000, delay: 1100 }]],
      label: 'A sequence diagram with three calls to Ollama. The first question gets an answer. The next call sends only: make it shorter, and the model asks: shorter than what. The last call sends all 4 messages, and the short answer works.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at;
    if (s === 3) return calls(b, F);
    var kind = SLOT[s][0], sp = F[kind] || F.slot, O = { app: G.app(F.app[0], F.app[1]), you: G.person(F.you[0], F.you[1]), llm: G.model(F.llm[0], F.llm[1]), slot: G[kind](sp[0], sp[1]) };
    var NAMES = { app: 'Your script', you: 'You', llm: 'Ollama', slot: SLOT[s][1] };
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = [D.Connect(O.you, O.app, { id: 'ya', heads: 'both', variant: v('ya') }), D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })];
    if (kind === 'docs') L.push(D.Connect(O.slot, O.app, { id: 'sa', variant: v('sa') }));
    if (kind === 'receipt') L.push(D.Connect(O.app, O.slot, { id: 'sa', variant: v('sa') }));
    var sl = { x: O.slot.x, y: O.slot.y, highlight: hi.slot }, cut = s === 4 && at(2) || s === 0;
    var ents = (kind === 'docs' ? D.Docs(sl) : kind === 'form' ? D.Form(Object.assign(sl, { rows: [0, 1, 2, 3].map(function (i) { return at(i) ? { mark: 'ok' } : {}; }) })) : D.Receipt(sl)) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: cut ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(NAMES).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], under = [O.slot.x + (phone ? 14 : 0), G.under(O.slot) + 27];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kd, o) { pk += K({ id: id, kind: kd }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(T.ask, 'What is the rule on page 1?', 'ask', 0) + note(T.llm, 'sounds sure, but wrong', 'danger', 0);
      if (at(1)) over += note(T.app, 'the openai client', 'sand', 1);
      if (at(2)) over += note(T.llm2, 'localhost:11434/v1', 'violet', 2);
      if (now(0)) { go('sa', 'd', 'write', { duration: 900 }); go('al', 'q', 'req', { duration: 900, delay: 900 }); go('al', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(2)) go('al', 'q', 'req');
    }
    if (s === 1) {
      ['ollama --version', 'ollama ls', '/v1/models', 'ollama ps: 100% GPU'].forEach(function (t, i) { if (at(i)) over += note(T.chk[i], (i + 1) + ' · ' + t, now(i) ? 'violet' : 'mint', i); });
      if (b < 3) { go('al', 'q', 'req', { duration: 900 }); go('al', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 2) {
      over += note(T.app, 'system + user', 'sand', 0);
      if (at(1)) over += say(T.bot, 'A late fee is a charge for a late payment.', 'bot', 1);
      if (at(2)) over += note(under, '31 in, 58 out', 'violet', 2);
      if (at(3)) over += note(T.llm, 'thinking: off', 'mint', 3);
      if (now(0)) go('al', 'm', 'msg');
      if (now(1)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) go('sa', 'u', 'write');
      if (now(3)) { go('al', 'm', 'msg', { duration: 800 }); go('al', 'a', 'back', { duration: 700, back: true, delay: 800 }); }
    }
    if (s === 4) {
      over += note(under, at(2) ? 'BLUE-7 is cut' : 'top line: BLUE-7', at(2) ? 'danger' : 'violet', at(2) ? 2 : 0);
      if (at(1)) over += note(T.llm, 'window: 4,096 tokens', 'sand', 1);
      if (at(2)) over += note(T.app, 'no error', 'danger', 2);
      if (at(3)) over += note(T.llm2, 'sounds just as sure', 'danger', 3);
      if (now(0)) go('sa', 'd', 'write');
      if (now(1)) go('al', 'd', 'write');
      if (now(3)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      over += note(T.llm, 'window: 32k tokens', 'mint', 0);
      if (at(1)) over += note(under, 'nothing is cut', 'mint', 1);
      if (at(2)) over += say(T.bot, 'BLUE-7', 'good', 2) + note(T.app, 'read: 7,531 tokens', 'violet', 2);
      if (now(1)) { go('sa', 'd', 'write', { duration: 900 }); go('al', 'd2', 'write', { duration: 1000, delay: 900 }); }
      if (now(2)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    return { links: L.map(function (c) { return c.svg; }).join(''), ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. You ask, your script sends the call, and Ollama runs a model on your Mac.' +
        [' The answer about page 1 of the long text is wrong.', ' A checklist gets four ticks.', ' A reply and two token counts come back.', '', ' The top line of the long text is cut, and no error comes.', ' With a window of 32k tokens, nothing is cut, and the answer is right.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d3', title: 'Calling a model from code', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['messages', '#efb041', 1], ['long text', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.561, "beats": [{"t": 0.5, "d": 4.577, "text": "Your script asks about page 1 of a long text, and the sure answer is wrong."}, {"t": 5.827, "d": 3.962, "text": "The script uses the openai client, the same one that talks to OpenAI."}, {"t": 10.539, "d": 3.722, "text": "Its base URL points at Ollama, a free app on your own Mac."}], "rule": ["tip", "Analogy", "Postgres in a local container: the same driver, a different connection string."]}, {"dur": 19.262, "beats": [{"t": 0.5, "d": 3.103, "text": "Before the first call, ask Ollama for its version."}, {"t": 4.353, "d": 4.369, "text": "Then list the models, because the name in your code must match exactly."}, {"t": 9.472, "d": 3.465, "text": "Then ask the server for the same list, to see that it answers."}, {"t": 13.687, "d": 4.274, "text": "After a call, the GPU must run 100% of the model."}], "rule": ["warn", "The trap", "The model name in your code must match ollama ls exactly."]}, {"dur": 18.939, "beats": [{"t": 0.5, "d": 3.278, "text": "Your script sends two messages: the rule and your question."}, {"t": 4.528, "d": 3.59, "text": "The reply comes back, and your script reads the text from it."}, {"t": 8.868, "d": 4.366, "text": "The reply also brings two counts: input tokens and output tokens."}, {"t": 13.984, "d": 3.654, "text": "This model thinks first, so your script asks for a direct answer."}], "rule": ["insight", "Key idea", "Watch the token counts on every call. They are your bill and your latency."]}, {"dur": 15.321, "beats": [{"t": 0.5, "d": 3.272, "text": "You ask what a late fee is, and the model answers."}, {"t": 4.522, "d": 4.708, "text": "Then you send only: make it shorter, and the model has nothing to shorten."}, {"t": 9.98, "d": 4.041, "text": "Now your script sends the whole chat again, and the short answer works."}], "rule": ["next", "Rule", "The model remembers nothing. Your code keeps the history and sends it every time."]}, {"dur": 21.738, "beats": [{"t": 0.5, "d": 4.361, "text": "Back to the long text: one fact, BLUE-7, stands at the top."}, {"t": 5.611, "d": 6.487, "text": "On the llamacpp runner, this window holds only 4,096 tokens."}, {"t": 12.849, "d": 3.597, "text": "Ollama drops the start of the text, and no error tells you."}, {"t": 17.196, "d": 3.242, "text": "The model answers from the rest, and it sounds just as sure."}], "rule": ["warn", "The trap", "A cut prompt gives an answer that sounds just as sure."]}, {"dur": 17.056, "beats": [{"t": 0.5, "d": 5.155, "text": "Open the settings of the Ollama app, and move the slider to 32k."}, {"t": 6.405, "d": 4.431, "text": "Send the same text again, and now the model reads the whole prompt."}, {"t": 11.586, "d": 4.169, "text": "The answer is right, BLUE-7, and the count of input tokens proves it."}], "rule": ["next", "Rule", "Check the tokens that the model read before you trust an answer about long text."]}]} };
  window.LESSON_STAGE = keep;
})();
