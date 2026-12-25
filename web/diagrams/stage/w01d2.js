/* w01d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d2 · How an LLM writes text: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w01d2.tour.json). Tom -(U)-> Chat app -(V)-> Model, and a fourth place at the model: its memory, or in steps
   3 and 4 the chances of the next token. The file paydates.py stands at Tom. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-240, -160, 492, 352], axis: 'U', max: 62,
      O: { tom: G.person(-177, -30), app: G.app(-59, 29), llm: G.model(59, -30), mem: [163, 22], rule: G.docs(-177, 88) },
      at: { a1: [36, -134, 200, 'none'], a2: [36, -95, 200, 'none'], llm: [59, 52], mem: [170, 149], rule: [-133, 165], odds: [150, 124] },
      tok: { x: 9, y: -126, dx: 60, id: -96 } },
    phone: { viewBox: [-180, -196, 360, 400], axis: 'V', max: 44,
      O: { tom: G.person(-114, -97), app: G.app(0, -40), llm: G.model(114, 17), mem: [-10, 79], rule: G.docs(-114, 17) },
      at: { a1: [30, -172, 200, 'none'], a2: [30, -139, 200, 'none'], llm: [100, 98], mem: [-6, 190], rule: [-104, 98], odds: [-6, 182] },
      tok: { x: 0, y: -176, dx: 57, id: -150 } }
  };
  var STEPS = ['One line of code, one error', 'The pieces are tokens', 'One token at a time', 'Some luck in each pick', 'Why the wrong name sounds right', 'Give it the file', 'When memory is enough', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 3, 4, 3, 4];
  var HOT = [[['ta'], ['ta', 'al'], [], ['ml']], [['al'], ['al'], []], [['al'], ['lo'], ['al'], ['al', 'lo']], [['ta', 'al'], ['lo'], ['lo'], ['lo']], [['ml'], [], ['al', 'ta']], [['ra'], ['al'], ['al', 'ta'], []], [['ta', 'al', 'ml'], ['ra', 'al'], ['ta', 'al']], [['ra', 'al'], [], ['ta'], []]];
  var HI = [[['tom'], ['llm'], ['rule'], ['mem']], [['llm'], ['llm'], ['llm']], [['llm'], ['mem'], ['mem'], ['llm']], [['tom'], ['mem'], ['mem'], ['llm']], [['mem'], ['rule'], ['llm']], [['rule'], ['llm'], ['llm'], ['tom']], [['tom', 'mem'], ['rule'], ['tom']], [['rule'], ['tom'], ['app'], ['tom']]];
  var TOKS = ['new', '_due', '=', 'pay', 'dates', '.add'], IDS = ['902', '73140', '283', '2216', '6193', '1316'], BASE = ['new_due', '=', 'pay', 'dates'];
  var BAD = 'paydates.add_working_day', BAD2 = 'get_next_working_day', GOOD = 'paydates.roll_forward';

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, R = F.tok, far = s === 2 || s === 3 || phone ? 0 : 20, mx = O.mem[0] + far, my = O.mem[1] + far / 2;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var odds = s === 2 || s === 3, rule = true, sends = s >= 5, low = s === 3 && b >= 2, mem = odds ? G.odds(mx, my + 30, 3, 2, F.axis) : G.shelf(mx, my), guess = s === 0 && b >= 1 || s === 4 && b === 2;
    var L = { ta: D.Connect(O.tom, O.app, { id: 'ta', heads: 'both', variant: v('ta') }), al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }) };
    if (odds) L.lo = D.Connect(O.llm, G.odds(mx, my, 3, 2, F.axis), { id: 'lo', variant: v('lo') }); else L.ml = D.Connect(mem, O.llm, { id: 'ml', variant: v('ml') });
    if (sends) L.ra = D.Connect(O.rule, O.app, { id: 'ra', variant: v('ra') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var bars = low ? [.98, .02, .01] : [.51, .19, .06];
    var ents = D.Person({ x: O.tom.x, y: O.tom.y, role: 'person', hold: 'phone', hair: '#6B4A35', shirt: '#5E9698', legs: '#3F4B66', skin: 'light', face: 'right', highlight: hi.tom }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + (rule ? D.Docs({ x: O.rule.x, y: O.rule.y, highlight: hi.rule, enter: s === 0 && b === 0 }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (odds ? D.Odds({ x: mx, y: my, axis: F.axis, gap: 2, max: F.max, mat: 'purple', bars: bars.map(function (p) { return { label: '', p: p, t: '' }; }), pick: s === 2 && b >= 2 ? 2 : low ? 0 : null, highlight: hi.mem }) : D.Shelf({ x: mx, y: my, highlight: hi.mem }));
    var names = [['tom', O.tom, 'Tom'], ['app', O.app, 'Chat app'], ['llm', O.llm, 'Model'], ['mem', mem, odds ? 'Next token' : 'Its memory']].concat(rule ? [['rule', O.rule, 'paydates.py']] : []);
    var over = names.map(function (n) { return P({ x: n[1].x, y: odds && n[0] === 'mem' ? my + 74 : G.under(n[1]), text: n[2], tone: hi[n[0]] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    // a row of tokens in the middle of the frame; the tokens after the first `old` ones are new
    var row = function (words, y, tone, k, old) { return words.map(function (w, i) { return note([R.x + (i - (words.length - 1) / 2) * R.dx, y], w, i >= old ? 'mint' : tone, i >= old || old == null ? k : -1); }).join(''); };
    if (s === 0) {
      if (at(1)) over += say(T.a1, BAD, at(2) ? 'bad' : 'bot', 1);
      if (at(2)) over += note(T.rule, 'no such function', 'danger', 2);
      if (at(3)) over += note(T.mem, 'never saw the file', 'danger', 3);
      if (now(0)) go('ta', 'q', 'req');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ta', 'a2', 'back', { back: true, delay: 1100 }); }
      if (now(3)) go('ml', 'm', 'msg');
    }
    if (s === 1) {
      over += row(TOKS, R.y, 'sand', 0);
      if (at(1)) over += row(IDS, R.id, 'violet', 1);
      if (at(2)) over += note(T.llm, 'sees no letters', 'danger', 2);
      if (now(0) || now(1)) go('al', 'n', 'msg');
    }
    if (s === 2) {
      over += row(BASE.concat(at(2) ? ['.add'] : [], at(3) ? ['_working'] : []), R.y, 'sand', b >= 2 ? b : 0, b >= 2 ? b + 2 : null);
      if (at(1)) over += note(T.odds, 'next: 51%, move: 19%, add: 6%', 'violet', 1);
      if (at(3)) over += note(T.llm, 'stops at an end token', 'sand', 3);
      if (now(0)) go('al', 't', 'msg');
      if (now(1)) go('lo', 'c', 'msg');
      if (now(2)) go('al', 'o', 'back', { back: true });
      if (now(3)) { go('al', 't', 'msg'); go('lo', 'c', 'msg', { delay: 1100 }); }
    }
    if (s === 3) {
      over += say(T.a1, BAD, 'bad', 0) + say(T.a2, 'paydates.' + BAD2, 'bad', 0);
      if (at(1)) over += note(T.odds, at(2) ? 'at 0: always next' : 'temperature: how much luck', 'violet', at(2) ? 2 : 1);
      if (at(3)) over += note(T.llm, 'server: 80 answers', 'danger', 3);
      if (now(0)) { go('ta', 'q', 'req'); go('al', 'q2', 'req', { delay: 1100 }); }
      if (now(1) || now(2)) go('lo', 'c', 'msg');
    }
    if (s === 4) {
      over += note(T.mem, 'public code, frozen', 'violet', 0);
      if (at(1)) over += note(T.rule, 'private: never read', 'danger', 1);
      if (at(2)) over += note(T.llm, 'looks nothing up', 'sand', 2) + say(T.a1, BAD, 'bad', 2);
      if (now(0)) go('ml', 'm', 'msg');
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ta', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 5) {
      over += note(T.rule, 'has the real name', 'mint', 0);
      if (at(1)) over += note(T.llm, 'reads file + question', 'sand', 1);
      if (at(2)) over += say(T.a1, GOOD, 'good', 2);
      if (at(3)) over += say(T.a2, 'It runs, and my test passes.', 'ask', 3);
      if (now(0)) go('ra', 'r', 'write');
      if (now(1)) { go('al', 'r2', 'write'); go('al', 'q', 'req', { delay: 500 }); }
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ta', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 6) {
      over += note(T.mem, 'a loop in Python', 'mint', 0);
      if (at(1)) over += note(T.rule, 'private, new, exact', 'mint', 1);
      if (at(2)) over += say(T.a1, 'Write code for the count.', 'ask', 2);
      if (now(0)) { go('ta', 'q', 'req'); go('al', 'q2', 'req', { delay: 1100 }); }
      if (now(1)) { go('ra', 'r', 'write'); go('al', 'r2', 'write', { delay: 1100 }); }
      if (now(2)) { go('ta', 'q', 'req'); go('al', 'q2', 'req', { delay: 1100 }); }
    }
    if (s === 7) {
      over += note(T.rule, 'the file goes first', 'mint', 0);
      if (at(1)) over += say(T.a1, at(3) ? 'I run it, and I test what it does.' : 'I run each new line.', 'ask', at(3) ? 3 : 1);
      if (at(2)) over += note(T.llm, 'sounds sure: no proof', 'danger', 2);
      if (now(0)) { go('ra', 'r', 'write'); go('al', 'r2', 'write', { delay: 1100 }); }
      if (now(2)) go('ta', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Tom asks a chat app, and the app sends his question to a model. ' + (odds ? 'Next to the model, bars show the chance of each next token.' : 'Next to the model, a shelf shows its memory from training.') + (sends ? ' The file paydates.py goes into the app, in front of the question.' : rule ? ' The file paydates.py stays on his laptop.' : '') };
  }
  window.LESSON_STAGE = { id: 'w01d2', title: 'How an LLM writes text', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tokens', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.207, "beats": [{"t": 0.5, "d": 4.615, "text": "Tom needs one line of code for the file paydates.py, so he asks a chat app."}, {"t": 5.865, "d": 3.013, "text": "The app sends his question to a model, and the answer looks right."}, {"t": 9.628, "d": 3.846, "text": "But Python stops, because the file has no function with that name."}, {"t": 14.223, "d": 3.684, "text": "The file stays on his laptop, so the model wrote the name from memory."}], "rule": ["warn", "The trap", "A name can look right and still not exist. The model never saw the file."]}, {"dur": 14.678, "beats": [{"t": 0.5, "d": 4.393, "text": "A model reads and writes text in small pieces, called tokens."}, {"t": 5.643, "d": 3.456, "text": "Each token has a number, and the model sees only the numbers."}, {"t": 9.849, "d": 3.528, "text": "So it is bad at counting letters, because it never sees them."}], "rule": ["tip", "For your plan", "Your bill and your limits count tokens. In English, 100 tokens is about 75 words."]}, {"dur": 17.413, "beats": [{"t": 0.5, "d": 3.854, "text": "The model reads the text so far, just before the name of the function."}, {"t": 5.104, "d": 2.754, "text": "It gives a chance to every token that it knows."}, {"t": 8.607, "d": 2.788, "text": "One token is picked, and it goes to the end of the text."}, {"t": 12.145, "d": 3.968, "text": "Then the loop starts again, until the model picks an end token."}], "rule": ["tip", "Shorter is faster", "Each token is one more pass through the model. So a short reply is a fast reply."]}, {"dur": 21.015, "beats": [{"t": 0.5, "d": 3.519, "text": "Tom asks the same question two times, and he gets two names."}, {"t": 4.769, "d": 3.79, "text": "The pick has some luck in it, and the temperature says how much."}, {"t": 9.309, "d": 4.844, "text": "At temperature 0, the token with the best chance wins, but this name is wrong too."}, {"t": 14.903, "d": 4.812, "text": "On a busy server, a test with 1,000 runs at 0 gave 80 different answers."}], "rule": ["warn", "The trap", "Temperature 0 is not a promise. Never test a model for one exact answer."]}, {"dur": 15.245, "beats": [{"t": 0.5, "d": 4.531, "text": "The model learned from very much public code, and then its memory froze."}, {"t": 5.781, "d": 3.615, "text": "The file of the team is private, so it is not in this memory."}, {"t": 10.146, "d": 3.798, "text": "The model looks nothing up, and it writes a name that is common in code."}], "rule": ["insight", "The name for it", "A hallucination is an answer that sounds sure and is false. The model has no check for it."]}, {"dur": 18.141, "beats": [{"t": 0.5, "d": 4.032, "text": "Tom puts the text of the file into the chat, before his question."}, {"t": 5.282, "d": 2.729, "text": "The model reads the file and the question together."}, {"t": 8.761, "d": 3.242, "text": "Now the answer has the right name, roll_forward."}, {"t": 12.753, "d": 4.088, "text": "Tom runs the code and tests it, because an import line can still be wrong."}], "rule": ["next", "Rule", "Give the model the file first. Then run the code that it writes."]}, {"dur": 15.918, "beats": [{"t": 0.5, "d": 4.676, "text": "Many public texts show a loop in Python, so Tom asks for that directly."}, {"t": 5.926, "d": 4.325, "text": "His own file, a new price or an exact rule goes into the prompt."}, {"t": 11.0, "d": 3.618, "text": "For a count or a sum, he asks for code, and he runs it."}], "rule": ["tip", "Ask yourself", "Is the answer private, new or exact? Then put that text into the prompt."]}, {"dur": 18.109, "beats": [{"t": 0.5, "d": 3.615, "text": "Tom puts the file before his question, so the model can read the fact."}, {"t": 4.865, "d": 4.072, "text": "He runs each new line, because Python finds a made-up name at once."}, {"t": 9.687, "d": 3.029, "text": "He does not trust an answer because it sounds sure."}, {"t": 13.467, "d": 3.342, "text": "He tests what the code does, and not one exact text."}], "rule": ["next", "Your next step", "Find one name in your last chat that you did not check, and give the model its file."]}]} };
  window.LESSON_STAGE = keep;
})();
