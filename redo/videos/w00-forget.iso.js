/* House 3D frames for "Why the model forgets you" (w00-forget).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The call line runs You -U(7)-> Your code -V(13)-> the context window (a Budget tray, 16 cells) -V(16)-> the model.
   The token loop: six word bricks along V, and the model -V(12)-> the next-token odds.
   Training: the training text -U(8)-> training -V(12)-> the model <-U(12)- your chat.
   The analogy floor: You -U(10)-> the note -V(10)-> the new hire. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', call: 'A call you know', loop: 'One token at a time', weights: 'Fixed weights',
    zero: 'Each call starts from zero', hire: 'A new hire with no memory', cost: 'Memory has a price', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var during = function (lt, a, b) { return inA(lt, a) * (b == null ? 1 : outA(lt, b)); };
  var RX = 262, RY = [-14, 20, 54, 88], LOWX = 60, LOWY = [122, 154];

  // the call line (top-face centres on grid nodes)
  var C = { you: G.person(-308, 42), app: G.app(-210, 91), win: G.budget(-28, 0, 16), llm: G.model(196, -112) };
  var YOU_SAY = { x: -292, y: -30 }, BOT_SAY = { x: 296, y: -150 };
  // the token loop: the text so far as bricks along V, the model -V-> the odds
  var WORDS = ['Your', 'bill', 'is', 'due', 'on', 'the'];
  var brick = function (i) { return { x: -336 + 56 * i, y: 56 - 28 * i }; };
  var T = { llm: G.model(56, -28), odds: G.odds(252, 70, 3, 3, 'U') };                    // the model -U(14)-> the odds (a falling row, along U)
  var BARS = [{ label: '15th', p: .30 }, { label: '1st', p: .20 }, { label: 'last', p: .08 }];
  // training: the text -U-> training -V-> the model; your chat -U-> the model
  var W = { web: G.globe(-252, -14), train: G.hourglass(-140, 42), llm: G.model(28, -42), chat: G.app(196, 42) };
  // the analogy floor
  var B = { you: G.person(-252, -28), note: G.docs(-112, 42), hire: G.person(28, -28) };

  var part = function (n, label, mat) { return { n: n, label: label, mat: mat }; };
  var SYS = part(3, 'system', 'blue');

  // o: parts, tray (draw the context window), you (draw the person), hi {you, app, win, llm}, guess, side (packets)
  function callLine(lt, o) {
    var h = o.hi || {}, k = {};
    if (o.you) k.ya = D.Connect(C.you, C.app, { variant: 'solid' });
    if (o.tray) { k.aw = D.Connect(C.app, C.win, { variant: 'solid' }); k.wl = D.Connect(C.win, C.llm, { variant: 'solid', heads: 'both' }); }
    else k.al = D.Connect(C.app, C.llm, { variant: 'solid', heads: 'both' });
    var ents = (o.you ? D.Person({ x: C.you.x, y: C.you.y, role: 'engineer', face: 'right', highlight: h.you }) : '') +
      D.App({ x: C.app.x, y: C.app.y, highlight: h.app }) +
      (o.tray ? D.Budget({ x: C.win.x, y: C.win.y, cap: 16, parts: o.parts || [], highlight: h.win }) : '') +
      D.Model({ x: C.llm.x, y: C.llm.y, mat: o.guess ? 'orange' : 'blue', highlight: h.llm, glow: h.llm });
    var tone = function (key) { return h[key] ? 'mint' : 'plain'; };
    var over = (o.you ? name(C.you, 'You', 'user', tone('you')) : '') + name(C.app, 'Your code', null, tone('app')) + name(C.llm, 'The model', null, tone('llm')) +
      (o.tray ? pill(-170, -70, 'Context window', tone('win'), 1) : '');
    var links = Object.keys(k).map(function (x) { return k[x].svg; }).join('');
    return { k: k, links: links, ents: ents, over: over };
  }
  // one trip through the call: the request goes out to the model, the answer comes back to your code
  function trip(p, lt, t0, o) {
    o = o || {}; var s = '', d = .9;
    if (p.k.ya) s += ride(p.k.ya.pts, lt, t0, d, 'req');
    var t1 = t0 + (p.k.ya ? d : 0);
    if (p.k.al) s += ride(p.k.al.pts, lt, t1, 1.2, 'msg') + ride(p.k.al.pts, lt, t1 + 1.3, 1.2, 'back', true);
    else s += ride(p.k.aw.pts, lt, t1, d, 'msg') + ride(p.k.wl.pts, lt, t1 + d, d, 'msg') + ride(p.k.wl.pts, lt, t1 + 2 * d + .1, d, 'back', true);
    return s;
  }

  var S = {
    ask: function (lt, L) {
      var c2 = lt >= L[1], p = callLine(lt, { you: true, hi: { you: lt < L[2], llm: lt >= L[2] } }), over = p.over;
      over += chat(YOU_SAY.x, YOU_SAY.y, 'My name is Sam.', 'person', during(lt, L[0] + .2, L[1]));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'What is my name?', 'person', inA(lt, L[1] + .2));
      over += pill(-150, -112, 'call 1', 'violet', during(lt, L[0] + .2, L[1])) + pill(-150, -112, 'call 2', 'sand', inA(lt, L[1] + .2));
      over += chat(BOT_SAY.x, BOT_SAY.y, '?', 'bot', inA(lt, L[2] + .6));
      over += rail('Does the model know?', 'ink', inA(lt, L[2]), 2);
      var pk = (c2 ? '' : trip(p, lt, L[0] + .6)) + (c2 && lt < L[2] ? trip(p, lt, L[1] + .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    call: function (lt, L) {
      var p = callLine(lt, { hi: { app: lt < L[2], llm: lt >= L[2] && lt < L[3] } }), over = p.over, m = G.pathMid(p.k.al.pts);
      over += rail('a model call = an HTTP call', 'sand', inA(lt, L[0]), 0);
      over += pill(m[0] - 110, m[1] - 60, 'out: system prompt + messages, as JSON', 'violet', inA(lt, L[1]));
      over += pill(m[0] + 110, m[1] + 60, 'back: text · stop reason · token counts', 'mint', inA(lt, L[2]));
      over += rail('the same shape as any outside service', 'mint', inA(lt, L[3]), 2);
      var pk = loop(p.k.al.pts, lt, L[1] + .2, L[2], 1.3, 'msg') + loop(p.k.al.pts, lt, L[2] + .2, 99, 1.3, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var odds = lt >= L[1] + .3, pick = lt >= L[2] + .4;
      var link = D.Connect(T.llm, T.odds, { variant: 'solid' });
      var ents = WORDS.map(function (w, i) { var b = brick(i); return fade(D.Brick({ x: b.x, y: b.y, n: 2, label: w, mat: 'purple' }), inA(lt, L[1] - .6 + i * .12)); }).join('') +
        (pick ? fade(D.Brick({ x: brick(6).x, y: brick(6).y, n: 2, label: '15th', mat: 'green', highlight: lt < L[3] }), inA(lt, L[2] + .4)) : '') +
        D.Model({ x: T.llm.x, y: T.llm.y, mat: 'blue', highlight: lt < L[1] || (lt >= L[2] && lt < L[3]), glow: lt < L[1] }) +
        (odds ? fade(D.Odds({ x: T.odds.x, y: T.odds.y, axis: 'U', gap: 3, max: 150, pct: true, bars: BARS, pick: pick ? 0 : null, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1] + .3)) : '');
      var over = name(T.llm, 'The model', null, lt < L[1] ? 'mint' : 'plain') + pill(T.odds.x + 10, T.odds.y + 70, 'next-token odds', 'plain', inA(lt, L[1] + .3));
      over += pill(-250, -62, 'the text so far', 'violet', inA(lt, L[1] - .6));
      over += rail('a fixed math function: text in, odds out', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, -120, 'pick one, add it, go again', 'mint', inA(lt, L[2] + .4));
      over += rail('This loop: the reply appears word by word.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(link.pts, lt, L[1] + .1, L[2] + .3, 1.1, 'msg') + (lt >= L[3] ? loop(link.pts, lt, L[3] + .2, 99, 1.1, 'msg') : '');
      return { links: odds ? link.svg : '', ents: ents, packets: pk, over: over };
    },
    weights: function (lt, L) {
      var k = { wt: D.Connect(W.web, W.train, { variant: 'solid' }), tl: D.Connect(W.train, W.llm, { variant: 'solid' }),
        cl: D.Connect(W.chat, W.llm, { variant: lt >= L[2] ? 'solid' : 'dashed', heads: 'both' }) };
      var train = lt >= L[1], fixed = lt >= L[2];
      var ents = D.Globe({ x: W.web.x, y: W.web.y, highlight: train && !fixed }) +
        D.Hourglass({ x: W.train.x, y: W.train.y, fill: cl((lt - L[1]) / Math.max(1, L[2] - L[1])), highlight: train && !fixed }) +
        D.Model({ x: W.llm.x, y: W.llm.y, mat: 'blue', highlight: fixed && lt < L[3], glow: train && !fixed }) +
        D.App({ x: W.chat.x, y: W.chat.y, highlight: lt < L[1] || lt >= L[3] });
      var over = name(W.web, 'Huge amounts of text', null, train && !fixed ? 'mint' : 'plain') + name(W.train, 'Training', null, train && !fixed ? 'mint' : 'plain') +
        name(W.llm, 'Weights: billions of numbers', null, fixed && lt < L[3] ? 'mint' : 'plain') + name(W.chat, 'Your chat', 'user', lt < L[1] ? 'mint' : 'plain');
      over += rail('Where does your name go?', 'ink', inA(lt, L[0]), 0);
      over += pill(270, -34, 'into the model?', 'sand', during(lt, L[0] + .6, L[2]));
      over += pill(-150, -112, 'set in training', 'violet', inA(lt, L[1] + .4));
      over += pill(262, 140, 'a chat does not change them', 'danger', inA(lt, L[2] + .6));
      over += pill(28, -112, 'fixed after training', 'sand', inA(lt, L[2]));
      over += rail('Your name never goes into the model.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(k.wt.pts, lt, L[1] + .1, L[2], 1.1, 'write') + loop(k.tl.pts, lt, L[1] + .7, L[2], 1.1, 'write') +
        loop(k.cl.pts, lt, L[2] + .3, 99, 1.2, 'req') + loop(k.cl.pts, lt, L[2] + 1.5, 99, 1.2, 'back', true);
      return { links: k.wt.svg + k.tl.svg + k.cl.svg, ents: ents, packets: pk, over: over };
    },
    zero: function (lt, L) {
      var c1 = lt >= L[1] && lt < L[2], c2 = lt >= L[2] && lt < L[3], empty = lt >= L[3];
      var parts = c1 ? [SYS, part(6, 'my name is Sam', 'yellow')] : c2 ? [SYS, part(6, 'what is my name?', 'yellow')] : [];
      var p = callLine(lt, { you: true, tray: true, parts: parts, hi: { win: lt < L[1] || empty, llm: c2 } }), over = p.over;
      over += rail('the context window: all the model sees in one call', 'sand', inA(lt, L[0]), 0);
      over += pill(-150, -112, 'call 1', 'violet', during(lt, L[1], L[2])) + pill(-150, -112, 'call 2', 'sand', during(lt, L[2], L[3]));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'My name is Sam.', 'person', during(lt, L[1] + .1, L[2]));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Nice to meet you, Sam.', 'bot', during(lt, L[1] + 2.6, L[2]));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'What is my name?', 'person', during(lt, L[2] + .1, L[3]));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'I cannot know that.', 'bot', during(lt, L[2] + 2.6, L[3]));
      over += pill(LOWX, LOWY[0], 'call 2: your name is not in the window', 'danger', during(lt, L[2] + 2.6, L[3]));
      over += pill(LOWX, LOWY[0], 'a new call: an empty window', 'sand', inA(lt, L[3] + .2));
      over += rail('Each call starts from zero.', 'ink', inA(lt, L[3]), 1);
      var pk = (c1 ? trip(p, lt, L[1] + .3) : '') + (c2 ? trip(p, lt, L[2] + .3) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    hire: function (lt, L) {
      var k = { yn: D.Connect(B.you, B.note, { variant: 'solid' }), nh: D.Connect(B.note, B.hire, { variant: 'solid' }) };
      var hand = lt >= L[1], map = lt >= L[2];
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: hand && !map }) +
        fade(D.Docs({ x: B.note.x, y: B.note.y, count: 2, highlight: (hand && !map) || lt >= L[3] }), inA(lt, L[1])) +
        D.Person({ x: B.hire.x, y: B.hire.y, role: 'student', face: 'left', highlight: lt < L[1] || (map && lt < L[3]) });
      var over = name(B.you, 'You', 'user', hand && !map ? 'mint' : 'plain') +
        fade(name(B.note, map ? 'The context window' : 'A note: everything so far', 'file', map ? 'violet' : 'mint'), inA(lt, L[1])) +
        name(B.hire, map ? 'The model' : 'A new hire', 'user', map ? 'violet' : 'plain');
      over += rail('a brilliant new hire with no memory', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'every morning: the day before is gone', 'danger', during(lt, L[0] + .8, L[2]));
      over += pill(RX, RY[0], 'new hire = the model', 'violet', inA(lt, L[2]));
      over += pill(RX, RY[1], 'the note = the context window', 'violet', inA(lt, L[2] + .9));
      over += pill(RX, RY[2], 'its only memory', 'sand', inA(lt, L[2] + 1.8));
      over += rail('A chat app sends the whole conversation again, on every call.', 'mint', inA(lt, L[3]), 2);
      var pk = hand ? loop(k.yn.pts, lt, L[1] + .2, L[2], 1.1, 'mine') + loop(k.nh.pts, lt, L[1] + 1.4, L[2], 1.1, 'mine') : '';
      pk += lt >= L[3] ? loop(k.yn.pts, lt, L[3] + .2, 99, 1.1, 'heavy') + loop(k.nh.pts, lt, L[3] + 1.4, 99, 1.1, 'heavy') : '';
      return { links: hand ? k.yn.svg + k.nh.svg : '', ents: ents, packets: pk, over: over };
    },
    cost: function (lt, L) {
      // turns 1 to 3 while lines 1 and 2 are spoken: each turn sends every old message again
      var step = Math.max(1, (L[2] - L[1]) / 2), turn = lt < L[1] ? 1 : Math.min(3, 1 + Math.floor((lt - L[1]) / step) + (lt >= L[2] ? 1 : 0));
      var hist = [SYS, part(2, 'q1', 'yellow'), part(2, 'a1', 'green'), part(2, 'q2', 'yellow'), part(2, 'a2', 'green'), part(2, 'q3', 'yellow')];
      var parts = lt >= L[4] ? [SYS, part(4, 'what helps', 'green')] : hist.slice(0, 2 * turn);
      var big = lt >= L[3] && lt < L[4];
      var p = callLine(lt, { tray: true, parts: parts, guess: big, hi: { win: lt >= L[1] && lt < L[3] || lt >= L[4], llm: big } }), over = p.over;
      var coins = D.Coins({ x: 266, y: 84, stacks: [1, 2, 4].slice(0, turn), highlight: lt >= L[2] && lt < L[3] });
      over += rail('memory has a price', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'turn ' + turn + ': old messages billed again', 'violet', during(lt, L[1], L[3]));
      over += pill(LOWX, LOWY[0], 'a long chat costs more with each message', 'sand', during(lt, L[2], L[3]));
      over += pill(RX, RY[0], 'a bigger input: lower accuracy', 'danger', during(lt, L[3], L[4]));
      over += pill(LOWX, LOWY[0], 'a budget: send only what helps', 'mint', inA(lt, L[4]));
      over += pill(266, 156, 'input cost per turn', 'plain', inA(lt, L[1]));
      var pk = lt >= L[1] && lt < L[3] ? loop(p.k.aw.pts, lt, L[1] + .2, L[3], 1, 'msg') + loop(p.k.wl.pts, lt, L[1] + 1.2, L[3], 1, 'msg') : '';
      return { links: p.links, ents: p.ents + coins, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var parts = [SYS, part(5, 'my name is Sam', 'yellow'), part(4, 'nice to meet you', 'green'), part(4, 'what is my name?', 'yellow')];
      var p = callLine(lt, { you: true, tray: true, parts: parts, hi: { app: lt >= L[2] && lt < L[3], llm: lt >= L[1] && lt < L[2], win: lt < L[1] } }), over = p.over;
      over += rail('call 2 knows only what your code sends', 'ink', during(lt, L[0], L[4]), 0);
      over += rail('next: RAG, look it up first', 'sand', inA(lt, L[4]), 0);
      over += chat(YOU_SAY.x, YOU_SAY.y, 'What is my name?', 'person', inA(lt, L[0] + .2));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Your name is Sam.', 'bot', inA(lt, L[0] + 3), { verdict: 'right' });
      over += pill(RX, RY[0], 'the model: fixed, forgets every call', 'sand', inA(lt, L[1]));
      over += pill(LOWX, LOWY[0], 'your app: holds the memory, pays in tokens', 'violet', inA(lt, L[2]));
      over += rail('The model writes. Your code remembers.', 'mint', inA(lt, L[3]), 2);
      var pk = trip(p, lt, L[0] + .3);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
