/* House 3D frames for "From hits to a cited answer" (w05d7-answer).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', binder: 'The binder', prompt: 'The prompt', trace: 'Trace one question', guess: 'Make a guess', bug: 'The made-up block', name: 'Name it', moral: 'The moral' };
  var SEC = ['#b79ce6', '#a9c5e8', '#9fd28f', '#f3b47f'];
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (lt < t1 ? 1 : 0); };
  function chat(x, y, text, tone, a, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function cards(n, o) { var c = []; for (var i = 0; i < n; i++) c.push(Object.assign({ c: SEC[i % 4] }, o ? o(i) : {})); return c; }


  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, 42), t: G.table(-126, -21, 4, 3), h: G.docs(0, 42), r: G.receipt(126, -21) };          // you -(V)-> index -(U)-> hits -(V)-> answer
  var B = { s: G.person(-266, -7), d: G.docs(-140, 56), a: G.person(-14, -7), f: G.form(-140, -70), r: G.receipt(112, -70) };  // colleague -(U)-> binder -(V)-> agent; rules -(U)-> agent -(V)-> reply
  var Pm = { m: G.model(-28, 0), sys: G.form(-154, -63), c: G.chunks(-154, 63, 2), q: G.person(-280, 126), r: G.receipt(98, -63) };
  var R = { you: G.person(-322, 35), t: G.table(-196, -28, 4, 3), g: G.gate(-70, 35), m: G.model(56, -28), r: G.receipt(182, 35) };  // a zigzag, 9 cells a hop
  var X = { h: G.docs(-238, -21), m: G.model(-112, 42), r: G.receipt(14, -21), s: G.form(140, 42) };                 // hits -(U)-> model -(V)-> reply -(U)-> sources
  var N = { h: G.docs(-224, 42), s: G.form(-98, -21), m: G.model(-98, 105), r: G.receipt(28, 42) };                   // hits -(V)-> sources; hits -(U)-> model -(V)-> reply

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.t, { variant: 'solid' }), b = D.Connect(A.t, A.h, { variant: on(1) ? 'solid' : 'dashed' }), c = D.Connect(A.h, A.r, { variant: on(3) ? 'dashed' : 'off' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, highlight: !on(1) }) + D.Table({ x: A.t.x, y: A.t.y, rows: 4, cols: 3, header: false, hl: on(1) ? 0 : null, highlight: on(1) && !on(2) }) +
        D.Docs({ x: A.h.x, y: A.h.y, count: on(1) ? 4 : null, highlight: on(2) && !on(3) }) + (on(2) ? fade(D.Receipt({ x: A.r.x, y: A.r.y, lines: 2, total: '?', dim: !on(3) }), inA(lt, L[2])) : '');
      var over = name(A.you, 'Customer', 'user') + P({ x: A.t.x, y: A.t.y - 34, text: 'Index', icon: 'database', tone: 'plain' }) + name(A.h, on(1) ? '4 hits' : 'Chunks', 'file', on(1) ? 'mint' : 'plain');
      if (on(2)) over += fade(name(A.r, 'An answer?', null, 'sand'), inA(lt, L[2]));
      over += chat(-300, -70, 'Can I pay with a credit card?', 'ask', win(lt, L[0], L[2]));
      over += rail('the search finds the right chunk (w05d6)', 'mint', win(lt, L[1], L[2]));
      over += rail('a chunk is not an answer: words, and a source to check', 'sand', win(lt, L[2], L[3]));
      over += rail('four chunks into one honest answer?', 'ink', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.2, 'req') + loop(b.pts, lt, L[1], 99, 1.2, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    binder: function (lt, L) { return binder(lt, L, false); },
    prompt: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Pm.sys, Pm.m, { variant: 'solid' }), b = D.Connect(Pm.q, Pm.c, { variant: on(2) ? 'solid' : 'dashed' }), c = D.Connect(Pm.c, Pm.m, { variant: on(1) ? 'solid' : 'dashed' });
      var d = D.Connect(Pm.m, Pm.r, { variant: on(4) ? 'dashed' : 'off' });
      var ents = D.Form({ x: Pm.sys.x, y: Pm.sys.y, rows: [{ label: 'only blocks', mark: on(3) ? 'ok' : '' }, { label: 'cite [n]', mark: on(3) ? 'ok' : '' }, { label: '< 80 words', mark: on(3) ? 'ok' : '' }, { label: 'refusal', mark: on(4) ? 'ok' : '' }], highlight: !on(1) || on(3) }) +
        D.Chunks({ x: Pm.c.x, y: Pm.c.y, cards: [{ c: SEC[0], head: true, n: 1 }, { c: SEC[1], head: true, n: 2 }], highlight: on(1) && !on(3) }) + D.Person({ x: Pm.q.x, y: Pm.q.y, highlight: on(2) && !on(3) }) +
        D.Model({ x: Pm.m.x, y: Pm.m.y }) + (on(4) ? fade(D.Receipt({ x: Pm.r.x, y: Pm.r.y, lines: 1, total: 'refusal' }), inA(lt, L[4])) : '');
      var over = P({ x: Pm.sys.x - 84, y: Pm.sys.y + 24, text: 'System prompt', tone: 'violet' }) + P({ x: Pm.c.x - 112, y: Pm.c.y + 4, text: 'User message', tone: on(1) ? 'violet' : 'plain' }) +
        name(Pm.q, 'Question', 'user') + name(Pm.m, 'Chat model');
      over += note(250, -60, '[1] (payment-methods.md > Not accepted)', 'ink', inA(lt, L[1]));
      over += note(250, -26, 'Payment methods > Not accepted ...', 'plain', inA(lt, L[2]));
      over += note(250, 8, 'Question: Can I pay with a credit card?', 'sand', inA(lt, L[2] + .4));
      over += rail('the rules stay the same · the blocks change', 'ink', win(lt, L[0], L[3]));
      over += rail('only the blocks · cite [n] · under 80 words', 'violet', win(lt, L[3], L[4]));
      over += rail('one exact refusal sentence', 'mint', inA(lt, L[4]));
      if (on(4)) over += fade(name(Pm.r, 'Refusal', null, 'mint'), inA(lt, L[4]));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg') + loop(c.pts, lt, L[1], 99, 1.3, 'mine') + loop(b.pts, lt, L[2], 99, 1.3, 'req');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    trace: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(R.you, R.t, { variant: 'solid' }), b = D.Connect(R.t, R.g, { variant: on(1) ? 'solid' : 'dashed' });
      var c = D.Connect(R.g, R.m, { variant: on(3) ? 'solid' : 'dashed' }), d = D.Connect(R.m, R.r, { variant: on(4) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: R.you.x, y: R.you.y, highlight: !on(1) }) + D.Table({ x: R.t.x, y: R.t.y, rows: 4, cols: 3, header: false, hl: on(2) ? 0 : null, highlight: on(1) && !on(3) }) +
        D.Gate({ x: R.g.x, y: R.g.y, state: 'open', highlight: on(1) && !on(3) }) + D.Model({ x: R.m.x, y: R.m.y, highlight: on(3) && !on(4) }) +
        D.Receipt({ x: R.r.x, y: R.r.y, lines: 2, total: '[1]', highlight: on(4), dim: !on(4) });
      var over = name(R.you, 'Question', 'user') + P({ x: R.t.x, y: R.t.y - 34, text: 'retrieve()', icon: 'database', tone: 'plain' }) + P({ x: R.g.x, y: R.g.y - 44, text: 'up to 4 above MIN_SCORE', tone: on(1) ? 'mint' : 'plain' }) +
        name(R.m, 'Chat model') + name(R.r, 'Answer');
      over += chat(-300, -70, 'Can I pay with a credit card?', 'ask', win(lt, L[0], L[1]));
      over += rail('best hit: payment-methods.md > Not accepted', 'sand', win(lt, L[2], L[3]));
      over += rail('build_prompt(): block [1]', 'violet', win(lt, L[3], L[4]));
      if (on(4)) over += chat(170, -104, 'You cannot pay with another credit card. [1]', 'bot', inA(lt, L[4]), 'bl');
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'req') + loop(b.pts, lt, L[1], 99, 1.2, 'mine') + loop(c.pts, lt, L[3], 99, 1.2, 'mine') + loop(d.pts, lt, L[4], 99, 1.2, 'back');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L, dur) { return parse(lt, L, dur, false); },
    bug: function (lt, L, dur) { return parse(lt, L, dur, true); },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(N.h, N.s, { variant: 'solid' }), b = D.Connect(N.h, N.m, { variant: 'solid' }), c = D.Connect(N.m, N.r, { variant: 'solid' });
      var ents = D.Docs({ x: N.h.x, y: N.h.y, count: 2, highlight: on(1) && !on(2) }) +
        D.Form({ x: N.s.x, y: N.s.y, title: 'sources', rows: [{ label: '[1]', mark: 'ok' }, { label: '[2]', mark: 'ok' }], highlight: on(0) && !on(1) || on(2) && !on(3) }) +
        D.Model({ x: N.m.x, y: N.m.y }) + D.Receipt({ x: N.r.x, y: N.r.y, lines: 2, total: '[1] [3]', highlight: on(3) && !on(4) });
      var over = name(N.h, 'Your hit list', 'file', 'mint') + P({ x: N.s.x + 80, y: N.s.y + 10, text: 'Sources', tone: 'mint' }) + name(N.m, 'Chat model') + name(N.r, on(3) ? 'cites [3]: a warning sign' : 'Reply', null, on(3) ? 'sand' : 'plain');
      over += rail('Print the sources from your own hit list, never from the text of the model.', 'mint', inA(lt, L[0]));
      over += note(225, -40, 'exactly what went into the prompt', 'ink', inA(lt, L[1]));
      over += note(225, -6, '[1] payment-methods.md > Not accepted (score 0.74)', 'plain', inA(lt, L[2]));
      over += rail('the refusal sentence: an error code that code can match', 'violet', inA(lt, L[4]), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'back') + loop(b.pts, lt, .6, 99, 1.2, 'mine') + loop(c.pts, lt, 1.2, 99, 1.2, 'back');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) { return binder(lt, L, true); }
  };

  // the new agent with a binder: the analogy, and the moral that maps it back
  function binder(lt, L, moral) {
    var on = function (i) { return lt >= L[i]; };
    var map = moral || on(3), agent = moral || on(4);
    var a = D.Connect(B.s, B.d, { variant: moral || on(1) ? 'solid' : 'dashed' }), b = D.Connect(B.d, B.a, { variant: moral || on(1) ? 'solid' : 'dashed' });
    var c = D.Connect(B.f, B.a, { variant: moral || on(2) ? 'solid' : 'dashed' }), d = D.Connect(B.a, B.r, { variant: moral || on(2) ? 'solid' : 'off' });
    var ents = D.Person({ x: B.s.x, y: B.s.y, highlight: !moral && on(1) && !on(2) }) + D.Docs({ x: B.d.x, y: B.d.y, count: 2, highlight: moral && on(1) && !on(2) }) +
      D.Person({ x: B.a.x, y: B.a.y, highlight: !moral && !on(1) || !moral && on(4) }) +
      D.Form({ x: B.f.x, y: B.f.y, title: 'rules', rows: [{ label: 'these pages', mark: moral || on(2) ? 'ok' : '' }, { label: 'name page', mark: moral || on(2) ? 'ok' : '' }, { label: 'or say so', mark: moral || on(2) ? 'ok' : '' }], highlight: moral && on(1) && !on(2) || !moral && on(2) && !on(3) }) +
      D.Receipt({ x: B.r.x, y: B.r.y, lines: 2, total: moral ? '[1]' : 'p. 12', highlight: moral && on(2) });
    var over = name(B.s, map ? 'Colleague = search' : 'Colleague', 'user', map ? 'mint' : 'plain') + name(B.d, map ? 'Open pages = blocks' : 'Binder, open', 'file', map ? 'mint' : 'plain') +
      name(B.a, agent ? 'New agent = model' : 'New agent', 'user', agent ? 'mint' : 'plain') + P({ x: B.f.x - 96, y: B.f.y + 24, text: map ? 'Rules = system prompt' : 'Three rules', tone: map ? 'mint' : 'plain' }) +
      name(B.r, moral && on(2) ? 'Sources: the pages you gave' : 'Reply, with the page', 'file', moral && on(2) ? 'mint' : 'plain');
    if (!moral) {
      over += rail('a new support agent, on the first day', 'ink', win(lt, L[0], L[1]));
      over += rail('a colleague opens the binder at the right tabs', 'sand', win(lt, L[1], L[2]));
      over += rail('only these pages · name the page · or say so', 'violet', win(lt, L[2], L[3]));
    } else {
      over += rail('rules in the system prompt · numbered pages in the user message', 'violet', win(lt, L[1], L[3]));
      over += rail('four chunks, one honest answer', 'mint', inA(lt, L[3]));
    }
    var pk = loop(a.pts, lt, moral ? 0 : L[1], 99, 1.3, 'mine') + loop(b.pts, lt, moral ? .6 : L[1] + .6, 99, 1.3, 'mine') + loop(c.pts, lt, moral ? 1 : L[2], 99, 1.3, 'msg') + (moral || on(2) ? loop(d.pts, lt, moral ? 1.6 : L[2] + .8, 99, 1.3, 'back') : '');
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  // guess and bug: the sources come from the block numbers in the reply
  function parse(lt, L, dur, bug) {
    var on = function (i) { return lt >= L[i]; };
    var a = D.Connect(X.h, X.m, { variant: 'solid' }), b = D.Connect(X.m, X.r, { variant: 'solid' }), c = D.Connect(X.r, X.s, { variant: bug || on(1) ? 'solid' : 'dashed' });
    var made = bug || on(2);
    var ents = D.Docs({ x: X.h.x, y: X.h.y, count: 2 }) + D.Model({ x: X.m.x, y: X.m.y, mat: made ? 'orange' : 'blue' }) +
      D.Receipt({ x: X.r.x, y: X.r.y, lines: 2, total: made ? '[1] [3]' : '[1]', highlight: !bug && on(2) }) +
      D.Form({ x: X.s.x, y: X.s.y, title: 'sources', rows: bug ? [{ label: '[1]', mark: 'ok' }, { label: '[3]', mark: 'bad' }] : [{}, {}], highlight: bug && !on(1) || bug && on(3) });
    var over = name(X.h, 'Sent: 2 blocks', 'file', on(2) || bug ? 'sand' : 'plain') + name(X.m, 'Chat model') + name(X.r, made ? 'Reply cites [1] and [3]' : 'Reply', null, made ? 'sand' : 'plain') +
      P({ x: X.s.x + 76, y: X.s.y + 10, text: 'Sources', tone: bug ? 'danger' : 'plain' });
    var pk = loop(a.pts, lt, .3, 99, 1.2, 'mine') + loop(b.pts, lt, .9, 99, 1.2, 'back');
    if (!bug) {
      over += rail('the command line prints the sources', 'ink', win(lt, L[0], L[1]));
      over += rail('one way: read the [n] in the reply', 'sand', win(lt, L[1], L[2]));
      over += rail('What does the list of sources show?', 'ink', inA(lt, L[3]));
      if (lt >= L[4] - .2) { var left = Math.max(0, Math.ceil(dur - 1.2 - lt)); over += P({ x: X.s.x, y: X.s.y - 66, text: '?', tone: 'sand' }); if (left > 0) over += P({ x: 300, y: -118, text: 'pause and guess · ' + left, tone: 'sand' }); }
      pk += loop(c.pts, lt, L[1], 99, 1.2, 'msg');
    } else {
      over += rail('block [3]: a block you never sent', 'danger', win(lt, L[0], L[1]));
      over += rail('the model writes [n] like any other words', 'sand', win(lt, L[1], L[2]));
      over += rail('it invents one · the reply still looks fine', 'sand', win(lt, L[2], L[3]));
      over += rail('a source that points to no page', 'danger', inA(lt, L[3]));
      pk += loop(c.pts, lt, 0, 99, 1.2, 'poison');
    }
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, s.end - s.start);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">sources from your hit list</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
