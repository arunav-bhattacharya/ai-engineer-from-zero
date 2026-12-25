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
