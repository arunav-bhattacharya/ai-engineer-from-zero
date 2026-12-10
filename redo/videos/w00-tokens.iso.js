/* House 3D frames for "How a model writes, one token at a time" (w00-tokens).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The chat line: You -U(7)-> the chat app -V(29)-> the model.
   Tokens: a word brick -V(8)-> the splitter -V(10)-> token bricks, 5 cells apart.
   The loop: the text so far as bricks along V, and the model -V(12)-> the next-token odds.
   The raffle and the temperature: odds -V-> a die (the draw); the temperature dial -V(14)-> the odds -V(14)-> the die.
   The batch: your request -U(12)-> the server <-V(12)- other people; the server -V(12)-> the table of completions. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', tokens: 'Tokens, not words', letters: 'A small test', loop: 'One token per turn',
    draw: 'A raffle for each token', temp: 'Temperature', batch: 'Temperature 0, still not the same', moral: 'The moral' };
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
  function typed(words, lt, t0, per) { var k = Math.min(words.length, 1 + Math.floor((lt - t0) / per)); return words.slice(0, Math.max(1, k)).join(' '); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var during = function (lt, a, b) { return inA(lt, a) * (b == null ? 1 : outA(lt, b)); };
  var RX = 262, RY = [-14, 20, 54, 88], LOWX = 60, LOWY = [122, 154];
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };  // a point inside line k (f of the way to line k + 1)

  // the chat line
  var C = { you: G.person(-308, 42), app: G.app(-210, 91), llm: G.model(196, -112) };
  var YOU_SAY = { x: -292, y: -30 }, BOT_SAY = { x: 296, y: -150 };
  // tokens: a word -V-> the splitter -V-> the tokens
  var K2 = { word: G.brick(-140, 70, 3), chop: G.chunker(-28, 14), t1: G.brick(112, -56, 2), t2: G.brick(182, -91, 2) };
  // the loop: the text so far as bricks along V, the model -V-> the odds
  var WORDS = ['Your', 'bill', 'is', 'due', 'on', 'the'];
  var brick = function (i) { return { x: -336 + 56 * i, y: 56 - 28 * i }; };
  var T = { llm: G.model(56, -28), odds: G.odds(252, 70, 3, 3, 'U') };                    // the model -U(14)-> the odds (a falling row, along U)
  var BARS = [{ label: '15th', p: .30 }, { label: '1st', p: .20 }, { label: 'last', p: .08 }];
  // the raffle: the box of tickets -U-> the draw
  var R = { box: G.odds(-98, -7, 3, 4, 'U'), dice: G.dice(98, 91) };                     // the tickets -U(14)-> the draw
  var TICKETS = [{ label: '15th', p: .30, t: '30 tickets' }, { label: '1st', p: .20, t: '20 tickets' }, { label: 'last', p: .08, t: '8 tickets' }];
  var DRAWS = [0, 0, 1, 0, 2, 0, 1, 0, 0, 1], FACE = [5, 3, 1];
  // temperature: the dial -U-> the odds -U-> the draw
  var M = { dial: G.gauge(-210, -49), odds: G.odds(-14, 49, 3, 3, 'U'), dice: G.dice(182, 147) };     // the dial -U(14)-> the odds -U(14)-> the draw
  // the batch: your request and other requests -> the server -> the completions
  var B = { you: G.person(-210, -63), others: G.person(-210, 105), gpu: G.gpu(-42, 21), table: G.table(126, -63, 4, 3) };

  // the chat line: o.hi {you, app, llm}
  function chatLine(lt, hi) {
    hi = hi || {}; var k = { ya: D.Connect(C.you, C.app, { variant: 'solid' }), al: D.Connect(C.app, C.llm, { variant: 'solid', heads: 'both' }) };
    var ents = D.Person({ x: C.you.x, y: C.you.y, role: 'engineer', face: 'right', highlight: hi.you }) +
      D.App({ x: C.app.x, y: C.app.y, highlight: hi.app }) + D.Model({ x: C.llm.x, y: C.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm });
    var tone = function (key) { return hi[key] ? 'mint' : 'plain'; };
    var over = name(C.you, 'You', 'user', tone('you')) + name(C.app, 'A chat app', null, tone('app')) + name(C.llm, 'The model', null, tone('llm'));
    return { k: k, links: k.ya.svg + k.al.svg, ents: ents, over: over };
  }
  function trip(p, lt, t0) {  // the question goes out to the model, the reply comes back
    return ride(p.k.ya.pts, lt, t0, .9, 'req') + ride(p.k.al.pts, lt, t0 + .9, 1.2, 'msg') + ride(p.k.al.pts, lt, t0 + 2.2, 1.2, 'back', true);
  }

  var S = {
    ask: function (lt, L) {
      var mid = at(L, 1, .45), two = lt >= mid;
      var p = chatLine(lt, { you: lt < L[1], app: lt >= L[1] && lt < mid, llm: lt >= L[2] }), over = p.over;
      over += chat(YOU_SAY.x, YOU_SAY.y, 'Your bill is due on the', 'person', inA(lt, L[0] + .2));
      over += pill(-150, -112, 'ask 1', 'violet', during(lt, L[0] + .2, mid)) + pill(-150, -112, 'ask 2', 'sand', inA(lt, mid));
      if (!two && lt >= L[0] + 3.4) over += chat(BOT_SAY.x, BOT_SAY.y, typed(['15th', 'of', 'each', 'month.'], lt, L[0] + 3.4, .45), 'bot', 1);
      if (two && lt >= mid + 2.4) over += chat(BOT_SAY.x, BOT_SAY.y, typed(['1st', 'of', 'the', 'month.'], lt, mid + 2.4, .45), 'bot', 1);
      over += pill(RX, RY[1], 'the reply: word by word', 'violet', during(lt, L[1], mid));
      over += pill(RX, RY[1], 'the same question, a different reply', 'danger', inA(lt, mid + 3.6));
      over += rail('Why word by word? Why a different reply?', 'ink', inA(lt, L[2]), 2);
      var pk = (two ? trip(p, lt, mid) : trip(p, lt, L[0] + 1));
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    tokens: function (lt, L) {
      var auto = lt >= at(L, 1, .5), out = lt >= L[1];
      var k = { wc: D.Connect(K2.word, K2.chop, { variant: 'solid' }), ct: D.Connect(K2.chop, K2.t1, { variant: 'solid' }) };
      var ents = D.Brick({ x: K2.word.x, y: K2.word.y, n: 3, label: auto ? 'autopayment' : 'payment', mat: 'yellow', highlight: lt < L[1] }) +
        D.Chunker({ x: K2.chop.x, y: K2.chop.y, highlight: lt >= L[0] + 1 && lt < L[2] }) +
        (out ? fade(D.Brick({ x: K2.t1.x, y: K2.t1.y, n: 2, label: auto ? 'auto' : 'payment', mat: 'purple', highlight: lt < L[2] }), inA(lt, auto ? at(L, 1, .5) + .8 : L[1] + .8)) : '') +
        (auto ? fade(D.Brick({ x: K2.t2.x, y: K2.t2.y, n: 2, label: 'payment', mat: 'purple', highlight: lt < L[2] }), inA(lt, at(L, 1, .5) + 1.1)) : '');
      var over = name(K2.word, 'A word: you read it', null, lt < L[1] ? 'mint' : 'plain') + name(K2.chop, 'Text into tokens', null, 'plain') +
        pill(K2.t2.x - 14, K2.t2.y - 46, 'Tokens: the model reads them', out && lt < L[2] ? 'violet' : 'plain', inA(lt, L[1] + .8));
      over += rail('you read words; the model reads tokens', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[1], 'payment: 1 token', 'violet', during(lt, L[1] + .8, at(L, 1, .5)));
      over += pill(RX, RY[1], 'autopayment: 2 tokens', 'violet', during(lt, at(L, 1, .5) + 1.1, L[2]));
      over += pill(RX, RY[1], '1 token ≈ 4 characters', 'sand', inA(lt, L[2]));
      over += pill(RX, RY[2], '≈ ¾ of a word', 'sand', inA(lt, L[2] + 1.2));
      over += pill(RX, RY[3], '100 tokens ≈ 75 words', 'mint', inA(lt, L[2] + 2.4));
      var pk = loop(k.wc.pts, lt, L[0] + .6, L[1] + .6, 1, 'msg') + loop(k.ct.pts, lt, L[1] + .2, L[2], 1, 'msg');
      return { links: k.wc.svg + (out ? k.ct.svg : ''), ents: ents, packets: pk, over: over };
    },
    letters: function (lt, L) {
      var p = chatLine(lt, { you: lt < L[1] || (lt >= L[3] && lt < L[3] + 1.5), llm: (lt >= L[1] && lt < L[3]), app: lt >= L[3] + 3 }), over = p.over;
      over += rail('a small test', 'sand', inA(lt, L[0]), 0);
      over += chat(YOU_SAY.x, YOU_SAY.y, 'How many r\'s are in strawberry?', 'person', during(lt, L[0] + .2, L[3]));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Two.', 'bot', during(lt, L[1] + .2, L[3]), { verdict: 'wrong' });
      over += pill(RX, RY[1], 'looks easy; often wrong', 'danger', during(lt, L[1] + .6, L[3]));
      over += pill(LOWX, LOWY[0], 'the model sees tokens, not letters', 'violet', inA(lt, L[2]));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'Write code that counts them.', 'person', inA(lt, L[3] + .1));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'word.count("r")', 'bot', inA(lt, L[3] + 1.4));
      over += pill(RX, RY[1], 'run the code: 3, every time', 'mint', inA(lt, L[3] + 2.4));
      var pk = (lt < L[3] ? trip(p, lt, L[0] + .5) : trip(p, lt, L[3] + .2));
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var odds = lt >= at(L, 1, .45), pick = lt >= L[3] + .3, stop = lt >= L[4] + .3;
      var link = D.Connect(T.llm, T.odds, { variant: 'solid' });
      var ents = WORDS.map(function (w, i) { var b = brick(i); return fade(D.Brick({ x: b.x, y: b.y, n: 2, label: w, mat: 'purple', highlight: lt >= L[1] && lt < at(L, 1, .45) }), inA(lt, L[1] - .4 + i * .12)); }).join('') +
        (pick ? fade(D.Brick({ x: brick(6).x, y: brick(6).y, n: 2, label: '15th', mat: 'green', highlight: lt < L[4] }), inA(lt, L[3] + .3)) : '') +
        (stop ? fade(D.Brick({ x: brick(7).x, y: brick(7).y, n: 2, label: 'stop', mat: 'red', highlight: lt < at(L, 4, .55) }), inA(lt, L[4] + .3)) : '') +
        D.Model({ x: T.llm.x, y: T.llm.y, mat: 'blue', highlight: lt < L[1], glow: lt < L[1] }) +
        (odds ? fade(D.Odds({ x: T.odds.x, y: T.odds.y, axis: 'U', gap: 3, max: 150, pct: lt >= L[2], bars: BARS, pick: pick ? 0 : null, highlight: lt >= L[2] && lt < L[3] }), inA(lt, at(L, 1, .45))) : '');
      var over = name(T.llm, 'The model', null, lt < L[1] ? 'mint' : 'plain') + pill(T.odds.x + 10, T.odds.y + 70, 'next-token odds', 'plain', inA(lt, at(L, 1, .45)));
      over += rail('a fixed math function, run in a loop', 'sand', inA(lt, L[0]), 0);
      var steps = [[L[1], '1 · read the tokens so far'], [at(L, 1, .45), '2 · score every next token'], [L[3], '3 · pick one, add it, go again'], [L[4], '4 · stop at the stop token']];
      steps.forEach(function (s, i) { var t1 = i + 1 < steps.length ? steps[i + 1][0] : 1e9; over += pill(RX, -120, s[1], i === 3 ? 'danger' : 'mint', during(lt, s[0], t1)); });
      over += rail('This loop: next-token prediction.', 'mint', inA(lt, at(L, 4, .55)), 2);
      var pk = loop(link.pts, lt, at(L, 1, .45), L[3] + .3, 1.1, 'msg') + (lt >= L[3] + .4 && lt < L[4] ? loop(link.pts, lt, L[3] + .4, L[4], 1.1, 'msg') : '');
      return { links: odds ? link.svg : '', ents: ents, packets: pk, over: over };
    },
    draw: function (lt, L) {
      var n = lt < L[2] + .3 ? -1 : Math.min(DRAWS.length - 1, Math.floor((lt - L[2] - .3) / .9)), pick = n < 0 ? null : DRAWS[n];
      var link = D.Connect(R.box, R.dice, { variant: 'solid' });
      var ents = D.Odds({ x: R.box.x, y: R.box.y, axis: 'U', gap: 4, max: 150, pct: lt >= L[1], bars: TICKETS, pick: pick, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Dice({ x: R.dice.x, y: R.dice.y, value: pick == null ? 5 : FACE[pick], highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = pill(R.box.x - 22, R.box.y + 77, 'a box of tickets', 'plain', 1) + fade(name(R.dice, 'the draw', null, lt >= L[2] && lt < L[3] ? 'mint' : 'plain'), inA(lt, L[2]));
      over += rail('the pick hides a choice: a raffle', 'sand', inA(lt, L[0]), 0);
      if (pick != null) over += pill(RX, -112, 'draw ' + (n + 1) + ': ' + BARS[pick].label, pick ? 'sand' : 'mint', during(lt, L[2] + .3, L[3]));
      over += pill(RX, RY[1], 'likely tokens win more often, not always', 'violet', during(lt, at(L, 2, .5), L[3]));
      over += pill(RX, RY[0], 'tickets = the probabilities', 'violet', inA(lt, L[3] + .4));
      over += pill(RX, RY[1], 'the draw = the pick', 'violet', inA(lt, L[3] + 1.6));
      over += rail('The draw has a name: sampling.', 'mint', inA(lt, at(L, 3, .62)), 2);
      var pk = lt >= L[2] + .3 && lt < L[3] ? loop(link.pts, lt, L[2] + .3, L[3], .5, 'msg') : '';
      return { links: lt >= L[2] ? link.svg : '', ents: ents, packets: pk, over: over };
    },
    temp: function (lt, L) {
      var lo = lt >= L[1] && lt < at(L, 1, .5), hi = lt >= at(L, 1, .5) && lt < L[2], zero = lt >= L[2];
      var bars = lo ? [.62, .12, .03] : hi ? [.22, .19, .16] : [.30, .20, .08];
      var k = { dm: D.Connect(M.dial, M.odds, { variant: 'solid' }), md: D.Connect(M.odds, M.dice, { variant: 'solid' }) };
      var ents = D.Gauge({ x: M.dial.x, y: M.dial.y, value: zero ? 0 : lo ? .12 : hi ? .88 : .45, highlight: lt < L[3] }) +
        D.Odds({ x: M.odds.x, y: M.odds.y, axis: 'U', gap: 3, max: 150, bars: BARS.map(function (b, i) { return { label: b.label, p: bars[i] }; }), kept: zero ? 1 : 3, pick: zero ? 0 : null }) +
        D.Dice({ x: M.dice.x, y: M.dice.y, value: zero ? 5 : 3, highlight: lt >= L[3] });
      var over = name(M.dial, 'Temperature', null, lt < L[3] ? 'mint' : 'plain') + pill(M.odds.x - 56, M.odds.y + 66, 'next-token odds', 'plain', 1) + name(M.dice, 'the draw', null, 'plain');
      over += rail('temperature: how adventurous the draw is', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[2], 'low: sticks to the likely tokens', 'violet', during(lt, L[1], at(L, 1, .5)));
      over += pill(RX, RY[2], 'high: more variety', 'sand', during(lt, at(L, 1, .5), L[2]));
      over += pill(RX, RY[2], 'temperature 0: always the top token', 'mint', inA(lt, L[2]));
      over += pill(-100, 152, 'bar heights: an illustration', 'plain', during(lt, L[1], L[2]));
      over += rail('So: the same answer every time?', 'ink', inA(lt, L[3]), 2);
      var pk = loop(k.dm.pts, lt, L[1] + .2, L[3], 1, 'msg') + loop(k.md.pts, lt, L[1] + 1, 99, 1, 'msg');
      return { links: k.dm.svg + k.md.svg, ents: ents, packets: pk, over: over };
    },
    batch: function (lt, L) {
      var srv = lt >= L[2] && lt < L[4];
      var k = { yg: D.Connect(B.you, B.gpu, { variant: 'solid' }), og: D.Connect(B.others, B.gpu, { variant: 'solid' }), gt: D.Connect(B.gpu, B.table, { variant: 'solid' }) };
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: srv }) +
        D.Person({ x: B.others.x, y: B.others.y, role: 'person', face: 'right', highlight: srv }) +
        D.Gpu({ x: B.gpu.x, y: B.gpu.y, memory: [{ f: .7, mat: 'orange' }], highlight: srv || (lt >= L[3] && lt < L[4]) }) +
        D.Table({ x: B.table.x, y: B.table.y, rows: 4, cols: 3, hl: lt >= at(L, 1, .5) ? 2 : null, highlight: lt < L[2] });
      var over = name(B.you, 'Your request', 'user', srv ? 'mint' : 'plain') + name(B.others, 'Other people', 'user', srv ? 'mint' : 'plain') +
        pill(B.gpu.x + 120, B.gpu.y + 14, 'The server: one batch', srv ? 'mint' : 'plain', 1) + name(B.table, 'The completions', null, lt < L[2] ? 'mint' : 'plain');
      over += rail('one prompt, 1,000 runs, temperature 0', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[2], '80 different completions', 'danger', during(lt, L[1], L[3]));
      over += pill(RX, RY[3], 'the first 102 tokens match, then a split', 'violet', during(lt, at(L, 1, .5), L[3]));
      over += pill(RX, RY[2], 'a new group size: a new order of math', 'sand', inA(lt, L[3]));
      over += pill(RX, RY[3], 'one token flips; the rest follows', 'danger', inA(lt, at(L, 3, .55)));
      over += rail('Write tests that allow for variation.', 'mint', inA(lt, L[4]), 2);
      var pk = loop(k.yg.pts, lt, L[0] + .3, L[2], 1, 'req') + loop(k.gt.pts, lt, L[0] + 1.3, L[2], 1, 'msg') +
        (srv ? loop(k.yg.pts, lt, L[2] + .2, L[4], 1.1, 'req') + loop(k.og.pts, lt, L[2] + .2, L[4], 1.1, 'mine') + loop(k.gt.pts, lt, L[2] + 1.4, L[4], 1.1, 'msg') : '');
      return { links: k.yg.svg + k.og.svg + k.gt.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var p = chatLine(lt, { llm: lt >= L[1] && lt < L[2], app: lt >= L[2] && lt < L[3] }), over = p.over;
      over += rail('back to our two questions', 'ink', during(lt, L[0], L[4]), 0);
      over += rail('next: why the model forgets you', 'sand', inA(lt, L[4]), 0);
      over += chat(YOU_SAY.x, YOU_SAY.y, 'Your bill is due on the', 'person', inA(lt, L[0] + .2));
      if (lt >= L[1] + .2) over += chat(BOT_SAY.x, BOT_SAY.y, typed(['15th', 'of', 'each', 'month.'], lt, L[1] + .2, .45), 'bot', 1);
      over += pill(LOWX, LOWY[0], 'word by word: one token per turn', 'sand', inA(lt, L[1]));
      over += pill(RX, RY[1], 'a new reply: each token is drawn', 'violet', inA(lt, L[2]));
      over += pill(RX, RY[2], 'temperature 0: still not fully repeatable', 'danger', inA(lt, at(L, 2, .5)));
      over += rail('One token per turn. One draw per token.', 'mint', inA(lt, L[3]), 2);
      var pk = trip(p, lt, L[0] + .4);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);  // so at(L, last, f) works inside the last line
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
