/* House 3D frames for "Text goes in as tokens" (w01d2-tokens).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The tokenizer is drawn as the library's Chunker: a step that splits text into pieces. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The puzzle', why: 'Letters or numbers?', split: 'The obvious fix', menu: 'A numbered menu', predict: 'Make a guess', name: 'Name it', limits: 'Why it matters', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function chat(text, tone, a, row) { return fade(Say({ x: 230, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  // a row of pills centred on x0, one pill every dx; k pills shown, each fading in after the one before
  function strip(words, x0, y, dx, tone, lt, t0, step, toneOf) {
    var s = '', n = words.length;
    words.forEach(function (w, i) { s += fade(P({ x: x0 + (i - (n - 1) / 2) * dx, y: y, text: w, tone: toneOf ? toneOf(i) : tone }), cl((lt - t0 - i * (step || 0)) / .3)); });
    return s;
  }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-224, -28), bot: G.model(0, 84) };
  var B = { bot: G.model(0, 70) };
  var C = { list: G.docs(-168, 56), bot: G.model(56, -56) };
  var E = { cust: G.person(-252, -42), taker: G.person(-84, 42), menu: G.docs(-112, -126), cook: G.person(56, -28) };
  var F = { tok: G.chunker(-112, 14), bot: G.model(84, 112), code: G.app(224, 42) };
  var TOKS = ['"Your"', '" late"', '" fee"', '" is"', '" $"', '"25"'], IDS = ['7120', '3389', '11307', '374', '400', '914'];
  var LETTERS = 's t r a w b e r r y'.split(' ');

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(A.you, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var wrong = lt >= L[3];
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < L[3] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: wrong ? 'orange' : 'blue', glow: lt >= L[1], highlight: wrong });
      var over = name(A.you, 'You', 'user') + name(A.bot, 'The support assistant', 'zap');
      if (lt < L[2]) {
        over += chat('What is a late fee?', 'ask', inA(lt, L[1]));
        over += chat('A fee for a payment after its due date.', 'good', inA(lt, L[1] + 1.6), 1);
      } else {
        over += chat('How many r’s are in strawberry?', 'ask', inA(lt, L[2]));
        over += chat('Strawberry has 2 r’s.', 'bad', inA(lt, L[3]), 1);
      }
      over += fade(P({ x: -240, y: 150, text: 'clear English, and a wrong count', tone: 'sand' }), inA(lt, L[3] + .8));
      over += fade(P({ x: -200, y: -150, text: 'How can it miss a simple count?', tone: 'ink' }), inA(lt, L[4]));
      var pk = ride(l.pts, lt, L[1], 1.2, 'req') + ride(l.pts, lt, L[1] + 1.2, 1.1, 'back', true) + ride(l.pts, lt, L[2], 1.2, 'req') + ride(l.pts, lt, L[3] - .3, 1.1, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var ents = D.Model({ x: B.bot.x, y: B.bot.y, glow: lt >= L[1] && lt < L[2], highlight: lt >= L[1] && lt < L[2] });
      var over = name(B.bot, 'The model: a math function', 'zap');
      over += fade(P({ x: -250, y: -150, text: 'what you see', tone: 'ink' }), inA(lt, L[0]));
      over += strip(LETTERS, 0, -150, 34, 'plain', lt, L[0] + .2, .12);
      over += fade(P({ x: 0, y: -40, text: 'math works on numbers', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: 0, y: -100, text: 'text → numbers, before it reads anything', tone: 'sand' }), inA(lt, L[2]));
      over += fade(P({ x: -190, y: 30, text: 'one number per word?', tone: 'plain' }), inA(lt, L[3]));
      over += fade(P({ x: 190, y: 30, text: 'one number per letter?', tone: 'plain' }), inA(lt, L[3] + 1.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    split: function (lt, L) {
      var l = D.Connect(C.list, C.bot, { variant: lt >= L[2] && lt < L[3] ? 'cut' : 'solid' });
      var ents = D.Docs({ x: C.list.x, y: C.list.y, count: lt < L[3] ? '50k' : '', highlight: lt < L[2] }) + D.Model({ x: C.bot.x, y: C.bot.y, highlight: lt >= L[4] && lt < L[5] });
      var over = name(C.list, lt < L[3] ? 'Word list' : 'Letter list', 'file') + name(C.bot, 'The model', 'zap');
      if (lt < L[3]) {
        over += strip(['payment = 1', 'fee = 2', 'late = 3'], -168, -60, 110, 'mint', lt, L[0] + .3, .3);
        over += fade(P({ x: 170, y: 80, text: 'PayRiverPlus = ?', tone: 'danger' }), inA(lt, L[1]));
        over += fade(P({ x: 170, y: 112, text: 'a typo, a new name: no number', tone: 'danger' }), inA(lt, L[2]));
        over += rail('Give every word its own number', 'sand', inA(lt, L[0]), 0);
      } else {
        over += rail('One number for each letter', 'sand', inA(lt, L[3]), 0);
        over += strip(LETTERS.map(function (c, i) { return c + ' = ' + (i + 1); }), 40, -100, 66, 'plain', lt, L[3] + .2, .1);
        over += fade(P({ x: 170, y: 96, text: 'about 4 times more pieces', tone: 'danger' }), inA(lt, L[4]));
        over += fade(P({ x: -160, y: 140, text: 'Well. Neither one is the fix.', tone: 'ink' }), inA(lt, L[5]));
      }
      var pk = loop(l.pts, lt, L[0] + .4, L[2], 1.1, 'msg', false) + loop(l.pts, lt, L[3] + .4, L[5], .5, 'msg', false);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    menu: function (lt, L) {
      var a = D.Connect(E.cust, E.taker, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var b = D.Connect(E.taker, E.cook, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ents = D.Person({ x: E.cust.x, y: E.cust.y, role: 'customer', face: 'right', highlight: during(2, 3) }) +
        D.Docs({ x: E.menu.x, y: E.menu.y, count: 1, highlight: during(1, 2) || during(5, 6) }) +
        D.Person({ x: E.taker.x, y: E.taker.y, role: 'agent', face: 'right', highlight: during(7, 8) }) +
        D.Person({ x: E.cook.x, y: E.cook.y, role: 'person', shirt: 'yellow', face: 'left', highlight: during(3, 4) || during(8) });
      var over = name(E.cust, 'Customer', 'user') + name(E.menu, 'Menu', 'file') + name(E.taker, 'Ticket writer', 'user') + name(E.cook, 'Cook', 'user');
      over += fade(P({ x: E.menu.x + 120, y: E.menu.y - 6, text: '7 = pasta', tone: 'sand' }), inA(lt, L[1]));
      over += fade(Say({ x: E.cust.x + 60, y: E.cust.y - 96, text: 'The special, please.', tone: 'ask', tail: 'bl' }), inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += fade(P({ x: -30, y: -22, text: 'ticket: 12 + 3', tone: 'violet' }), inA(lt, L[2] + .8));
      over += fade(P({ x: E.cook.x + 150, y: E.cook.y + 20, text: 'reads only numbers', tone: 'ink' }), inA(lt, L[3]));
      over += fade(P({ x: 250, y: -170, text: 'menu = vocabulary', tone: 'violet' }), inA(lt, L[5]));
      over += fade(P({ x: 250, y: -140, text: 'dish number = token ID', tone: 'violet' }), inA(lt, L[6]));
      over += fade(P({ x: 250, y: -110, text: 'ticket writer = tokenizer', tone: 'violet' }), inA(lt, L[7]));
      over += fade(P({ x: 250, y: -80, text: 'cook = the model', tone: 'violet' }), inA(lt, L[8]));
      var pk = ride(a.pts, lt, L[2], 1.1, 'req') + ride(b.pts, lt, L[2] + 1.3, 1.2, 'msg') + loop(b.pts, lt, L[3], L[4], 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) { return sys(lt, L, 'predict'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real path, reused by the last four scenes: text -> tokenizer -U-> model (-V-> code, in two scenes)
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var withCode = (k === 'limits' && on(4)) || (k === 'moral' && on(3));
    var t = D.Connect(F.tok, F.bot, { variant: 'solid', busy: k === 'predict' && on(4) }), c = withCode ? D.Connect(F.bot, F.code, {}) : null;
    var ents = D.Chunker({ x: F.tok.x, y: F.tok.y, highlight: (k === 'predict' && during(2, 4)) || (k === 'limits' && during(3, 4)) }) +
      D.Model({ x: F.bot.x, y: F.bot.y, highlight: k === 'predict' && on(4), glow: k === 'predict' && on(4) }) +
      (withCode ? D.App({ x: F.code.x, y: F.code.y, highlight: true }) : '');
    var over = name(F.tok, 'Tokenizer') + name(F.bot, 'The model', 'zap') + (withCode ? name(F.code, 'Code that counts') : '');
    var pk = '';
    if (k === 'predict') {
      over += fade(P({ x: 0, y: -170, text: 'Your late fee is $25', tone: 'plain' }), inA(lt, L[0]));
      over += fade(P({ x: 0, y: -134, text: 'How many pieces?', tone: 'ink' }), inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += strip(TOKS, 0, -134, 74, 'sand', lt, L[2], .45, function (i) { return on(3) && i > 0 && i < 5 ? 'mint' : 'sand'; });
      over += fade(P({ x: 250, y: 0, text: 'the space rides with the next word', tone: 'mint' }), inA(lt, L[3]));
      over += strip(IDS, 0, -100, 74, 'violet', lt, L[4], .15);
      pk = loop(t.pts, lt, L[4] + .4, 99, 1.2, 'msg', false);
    }
    if (k === 'name') {
      over += fade(P({ x: 250, y: -40, text: '"payment" → 1 token', tone: 'mint' }), inA(lt, L[1]));
      over += fade(P({ x: 250, y: -8, text: '"strawberry" → "str" "aw" "berry"', tone: 'sand' }), inA(lt, L[1] + 1.6));
      over += fade(P({ x: -210, y: 110, text: '1 token ≈ 4 characters ≈ 3/4 of a word', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: -210, y: 142, text: '100 tokens ≈ 75 words', tone: 'violet' }), inA(lt, L[3]));
      pk = loop(t.pts, lt, L[1], 99, 1.3, 'msg', false);
    }
    if (k === 'limits') {
      over += rail('Why do tokens matter?', 'ink', inA(lt, L[0]), 0);
      over += fade(P({ x: 250, y: -60, text: 'your bill: counted in tokens', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: 250, y: -28, text: 'your limits: counted in tokens', tone: 'sand' }), inA(lt, L[1] + .8));
      over += fade(P({ x: -230, y: -96, text: 'another language: more tokens, more cost', tone: 'danger' }), inA(lt, L[2]));
      over += fade(P({ x: -230, y: 112, text: 'newer Claude: about 30% more tokens', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: 330, y: 24, text: 'count of "r": 3', tone: 'mint' }), inA(lt, L[4] + 1));
      pk = loop(t.pts, lt, L[1], L[4], 1.3, 'msg', false) + (c ? loop(c.pts, lt, L[4], 99, 1.2, 'mine', false) : '');
    }
    if (k === 'moral') {
      over += rail('Why did the model miss the r’s?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0), 0);
      over += fade(P({ x: -230, y: -96, text: 'it saw chunks, as numbers', tone: 'sand' }), inA(lt, L[1]));
      over += rail('Text → tokens → numbers', 'violet', inA(lt, L[2]), 0);
      over += fade(P({ x: 250, y: -40, text: 'measure text: tokens', tone: 'mint' }), inA(lt, L[3]));
      over += fade(P({ x: 250, y: -8, text: 'count letters: code', tone: 'mint' }), inA(lt, L[3] + 1.6));
      over += fade(P({ x: -230, y: 140, text: 'next: one question, two answers', tone: 'sand' }), inA(lt, L[4] + .4));
      pk = loop(t.pts, lt, L[2], 99, 1.3, 'msg', false) + (c ? loop(c.pts, lt, L[3] + .4, 99, 1.2, 'mine', false) : '');
    }
    return { links: t.svg + (c ? c.svg : ''), ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:34px;opacity:' + cl((lt - L[0]) / .4).toFixed(2) + '">Tokens</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
