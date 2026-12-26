/* w01d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d2 · How an LLM writes text: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w01d2.tour.json). Tom -(U)-> Claude Code -(V)-> Model, and a fourth place at the model: its memory, or in steps
   3 and 4 the chances of the next token. The rule stands at Tom: a page of the wiki, and from step 6 the file late-fees.md. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Claude Code: the laptop at 52% of its size, with a terminal on its screen. pad: its outline
  var pad = function (x, y) { return { x: x, y: y, a: 44, t: 8 }; };
  var bar = function (x, y, w, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="3" rx="1.5" fill="' + c + '"/>'; };
  var TERM = '<g transform="matrix(1 -0.5 0 1 -54.9 -48.05)"><rect x="3.2" y="3.2" width="52.4" height="39.6" rx="2.2" fill="#232A3A"/>' +
    '<circle cx="9.4" cy="10.4" r="2.7" fill="#D98A6A"/>' + bar(15, 8.9, 22, '#F1E4DC') +
    '<path d="M7.6,17.4 l3.2,2.9 l-3.2,2.9" fill="none" stroke="#D98A6A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' + bar(15, 18.8, 34, '#C9D3E6') +
    bar(15, 26.2, 26, '#9FD28F') + bar(15, 33.4, 18, '#9FD28F') + '</g>';
  var laptop = function (o) { return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(.52)">' + D.Device({ x: 0, y: 0, highlight: o.highlight }) + TERM + '</g>'; };
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-240, -160, 492, 352], axis: 'U', max: 62,
      O: { tom: G.person(-177, -30), app: pad(-59, 29), llm: G.model(59, -30), mem: [163, 22], rule: G.docs(-177, 88) },
      at: { a1: [36, -134, 200, 'none'], a2: [36, -95, 200, 'none'], llm: [59, 52], mem: [170, 149], rule: [-133, 165], odds: [150, 124] },
      tok: { x: 9, y: -126, dx: 60, id: -96 } },
    phone: { viewBox: [-180, -196, 360, 400], axis: 'V', max: 44,
      O: { tom: G.person(-114, -97), app: pad(0, -40), llm: G.model(114, 17), mem: [-10, 79], rule: G.docs(-114, 17) },
      at: { a1: [30, -172, 200, 'none'], a2: [30, -139, 200, 'none'], llm: [100, 98], mem: [-6, 190], rule: [-104, 98], odds: [-6, 182] },
      tok: { x: 0, y: -176, dx: 57, id: -150 } }
  };
  var STEPS = ['The number that nobody gave', 'The pieces are tokens', 'One token at a time', 'Some luck in each pick', 'Why the wrong number looks right', 'Give it the rule', 'When memory is enough', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 3, 4, 3, 4];
  var HOT = [[['ta'], ['ta', 'al'], [], ['ml']], [['al'], ['al'], []], [['al'], ['lo'], ['al'], ['al', 'lo']], [['ta', 'al'], ['lo'], ['lo'], ['lo']], [['ml'], [], ['al', 'ta']], [['ra'], ['al'], ['al', 'ta'], []], [['ta', 'al', 'ml'], ['ra', 'al'], ['ta', 'al']], [['ra', 'al'], [], ['ta'], []]];
  var HI = [[['tom'], ['llm'], ['rule'], ['mem']], [['llm'], ['llm'], ['llm']], [['llm'], ['mem'], ['mem'], ['llm']], [['tom'], ['mem'], ['mem'], ['llm']], [['mem'], ['rule'], ['llm']], [['rule'], ['llm'], ['llm'], ['tom']], [['tom', 'mem'], ['rule'], ['tom']], [['rule'], ['tom'], ['app'], ['tom']]];
  var TOKS = ['GR', 'ACE', '_DAYS', '=', 'space', '3'], IDS = ['8362', '5401', '86184', '283', '220', '18'], BASE = ['GRACE_DAYS', '=', 'space'];
  var BAD = 'GRACE_DAYS = 3', BAD2 = 'GRACE_DAYS = 5', GOOD = 'GRACE_DAYS = 7';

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
    var bars = low ? [.98, .02, .01] : [.74, .21, .03];
    var ents = D.Person({ x: O.tom.x, y: O.tom.y, role: 'person', hold: 'none', hair: '#6B4A35', shirt: '#5E9698', legs: '#3F4B66', skin: 'light', face: 'right', highlight: hi.tom }) +
      laptop({ x: O.app.x, y: O.app.y, highlight: hi.app }) + (rule ? D.Docs({ x: O.rule.x, y: O.rule.y, highlight: hi.rule, enter: s === 0 && b === 0 }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (odds ? D.Odds({ x: mx, y: my, axis: F.axis, gap: 2, max: F.max, mat: 'purple', bars: bars.map(function (p) { return { label: '', p: p, t: '' }; }), pick: s === 2 && b >= 2 || low ? 0 : null, highlight: hi.mem }) : D.Shelf({ x: mx, y: my, highlight: hi.mem }));
    var names = [['tom', O.tom, 'Tom'], ['app', O.app, 'Claude Code'], ['llm', O.llm, 'Model'], ['mem', mem, odds ? 'Next token' : 'Its memory']].concat(rule ? [['rule', O.rule, sends ? 'late-fees.md' : 'Wiki: late-fees']] : []);
    var over = names.map(function (n) { return P({ x: n[1].x, y: odds && n[0] === 'mem' ? my + 74 : G.under(n[1]), text: n[2], tone: hi[n[0]] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    // a row of tokens in the middle of the frame; the tokens after the first `old` ones are new. A long token stands a little to the left, clear of the next one
    var row = function (words, y, tone, k, old) { return words.map(function (w, i) { return note([R.x + (i - (words.length - 1) / 2) * R.dx - (w.length > 8 ? 10 : 0), y], w, i >= old ? 'mint' : tone, i >= old || old == null ? k : -1); }).join(''); };
    if (s === 0) {
      if (at(1)) over += say(T.a1, BAD, at(2) ? 'bad' : 'bot', 1);
      if (at(2)) over += note(T.rule, 'rule: 7 days', 'mint', 2);
      if (at(3)) over += note(T.mem, 'never saw the rule', 'danger', 3);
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
      over += row(BASE.concat(at(2) ? ['3'] : [], at(3) ? ['new line'] : []), R.y, 'sand', b >= 2 ? b : 0, b >= 2 ? b + 1 : null);
      if (at(1)) over += note(T.odds, '3: 74%, 5: 21%, 7: 3%', 'violet', 1);
      if (at(3)) over += note(T.llm, 'stops at an end token', 'sand', 3);
      if (now(0)) go('al', 't', 'msg');
      if (now(1)) go('lo', 'c', 'msg');
      if (now(2)) go('al', 'o', 'back', { back: true });
      if (now(3)) { go('al', 't', 'msg'); go('lo', 'c', 'msg', { delay: 1100 }); }
    }
    if (s === 3) {
      over += say(T.a1, BAD, 'bad', 0) + say(T.a2, BAD2, 'bad', 0);
      if (at(1)) over += note(T.odds, at(2) ? 'at 0: always 3' : 'temperature: how much luck', 'violet', at(2) ? 2 : 1);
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
      over += note(T.rule, 'says 7 free days', 'mint', 0);
      if (at(1)) over += note(T.llm, 'reads rule + request', 'sand', 1);
      if (at(2)) over += say(T.a1, GOOD, 'good', 2);
      if (at(3)) over += say(T.a2, 'My own test passes.', 'ask', 3);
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
      over += note(T.rule, 'the rule goes first', 'mint', 0);
      if (at(1)) over += say(T.a1, at(3) ? 'I run my own test.' : 'No number? Ask me.', 'ask', at(3) ? 3 : 1);
      if (at(2)) over += note(T.llm, 'sounds sure: no proof', 'danger', 2);
      if (now(0)) { go('ra', 'r', 'write'); go('al', 'r2', 'write', { delay: 1100 }); }
      if (now(2)) go('ta', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Tom asks Claude Code on his laptop, and Claude Code sends his request to a model. ' + (odds ? 'Next to the model, bars show the chance of each next token.' : 'Next to the model, a shelf shows its memory from training.') + (sends ? ' The file late-fees.md goes into Claude Code, in front of the request.' : rule ? ' The page late-fees with the rule stays in the company wiki.' : '') };
  }
  window.LESSON_STAGE = { id: 'w01d2', title: 'How an LLM writes text', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['tokens', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.461, "beats": [{"t": 0.5, "d": 5.254, "text": "Tom needs a $25 late fee after a few free days, so he asks Claude Code."}, {"t": 6.504, "d": 4.085, "text": "Claude Code sends his request to a model, and the model writes GRACE_DAYS = 3."}, {"t": 11.339, "d": 4.412, "text": "The tests pass, but a page in the company wiki says 7 free days."}, {"t": 16.501, "d": 3.659, "text": "The model never saw this page, so it wrote a number from memory."}], "rule": ["warn", "The trap", "A wrong number can run and pass the tests. The model never saw the rule."]}, {"dur": 14.678, "beats": [{"t": 0.5, "d": 4.393, "text": "A model reads and writes text in small pieces, called tokens."}, {"t": 5.643, "d": 3.456, "text": "Each token has a number, and the model sees only the numbers."}, {"t": 9.849, "d": 3.528, "text": "So it is bad at counting letters, because it never sees them."}], "rule": ["tip", "For your plan", "Your bill and your limits count tokens. In English, 100 tokens is about 75 words."]}, {"dur": 17.407, "beats": [{"t": 0.5, "d": 4.447, "text": "The text so far stops before the number of free days, and the model reads all of it."}, {"t": 5.697, "d": 2.25, "text": "It gives a chance to every token that it knows."}, {"t": 8.697, "d": 3.102, "text": "One token is picked, and it goes to the end of the text."}, {"t": 12.549, "d": 3.558, "text": "Then the loop starts again, until the model picks an end token."}], "rule": ["tip", "Shorter is faster", "Each token is one more pass through the model. So a short reply is a fast reply."]}, {"dur": 20.309, "beats": [{"t": 0.5, "d": 3.745, "text": "Tom sends the same request in a new chat, and now the model writes 5."}, {"t": 4.995, "d": 3.125, "text": "The pick has some luck in it, and the temperature says how much."}, {"t": 8.87, "d": 4.455, "text": "At temperature 0, the token with the best chance wins, but 3 is wrong too."}, {"t": 14.076, "d": 4.933, "text": "On a busy server, a test with 1,000 runs at 0 gave 80 different answers."}], "rule": ["warn", "The trap", "Temperature 0 is not a promise. Never test a model for one exact answer."]}, {"dur": 15.799, "beats": [{"t": 0.5, "d": 4.341, "text": "The model learned from very much public code, and then its memory froze."}, {"t": 5.591, "d": 3.993, "text": "The rule of the company is private, so it is not in this memory."}, {"t": 10.334, "d": 4.166, "text": "The model looks nothing up, and it writes a number that is common in code."}], "rule": ["insight", "The name for it", "A hallucination is an answer that sounds sure and is false. The model has no check for it."]}, {"dur": 22.595, "beats": [{"t": 0.5, "d": 5.411, "text": "Tom copies the rule into the project, and he types @late-fees.md in his request."}, {"t": 6.661, "d": 3.982, "text": "Now the rule and the request go to the model as one text."}, {"t": 11.394, "d": 5.125, "text": "So 7 gets a chance of 99.9%, and the model writes GRACE_DAYS = 7."}, {"t": 17.268, "d": 4.026, "text": "Tom also runs his own test, because other lines can still be wrong."}], "rule": ["next", "Rule", "Give the model the rule first. Then run your own test on the code."]}, {"dur": 15.629, "beats": [{"t": 0.5, "d": 4.459, "text": "Many public texts show a loop in Python, so Tom asks for that directly."}, {"t": 5.709, "d": 4.08, "text": "A company rule, a new price or his own file goes into the prompt."}, {"t": 10.539, "d": 3.79, "text": "For a count or a sum, he asks for code, and he runs it."}], "rule": ["tip", "Ask yourself", "Is the answer private, new or exact? Then put that text into the prompt."]}, {"dur": 18.787, "beats": [{"t": 0.5, "d": 3.886, "text": "Tom puts the rule before his request, so the model can read the fact."}, {"t": 5.136, "d": 3.52, "text": "His request tells the model to ask for each number that is not there."}, {"t": 9.405, "d": 2.731, "text": "He does not trust an answer because it sounds sure."}, {"t": 12.887, "d": 4.6, "text": "He checks the code with his own test, because the tests of the model can be wrong too."}], "rule": ["next", "Your next step", "Find one number in your last chat that you did not give, and give the model its rule."]}]} };
  window.LESSON_STAGE = keep;
})();
