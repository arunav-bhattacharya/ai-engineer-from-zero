/* House 3D frames for "Thinking happens in tokens" (w04d3-tokens).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'The number alone', careful: 'The obvious fix', pad: 'A cashier and a scratch pad', steps: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // the rail, left of the chat column
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, run 1 over run 2
  function chat(text, tone, a, row) { return fade(Say({ x: 210, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function col(i, text, tone, a) { return note(-268, -150 + i * 28, text, tone, a); }  // a column on the left

  // layouts (top-face centres on grid nodes)
  var Q = { app: G.app(-140, 0), llm: G.model(140, 70) };
  var B = { cust: G.person(-224, -42), bot: G.model(0, 70) };
  var Pd = { cash: G.person(-84, 28), pad: G.docs(56, 98) };
  var E = { stmt: G.docs(-112, 70), app: G.app(0, 14), llm: G.model(140, 84), gate: G.gate(140, -56), glass: G.hourglass(280, 56) };

  var S = {
    ask: function (lt, L) {
      var ents = D.App({ x: Q.app.x, y: Q.app.y, highlight: lt < L[1] }) + fade(D.Model({ x: Q.llm.x, y: Q.llm.y, mat: lt >= L[1] ? 'orange' : 'blue', highlight: lt >= L[1] }), inA(lt, L[0] + 1));
      var over = name(Q.app, 'A calculator, in code', 'server') + fade(name(Q.llm, 'The model', 'zap'), inA(lt, L[0] + 1));
      over += note(Q.app.x, G.under(Q.app) + 30, '1240 − 30 − 450 + 30 = 790.00', 'mint', inA(lt, L[0] + .4));
      over += fade(Say({ x: Q.llm.x + 60, y: Q.llm.y - 70, text: 'ANSWER: 760.00', from: 'bot', verdict: 'wrong', tail: 'bl' }), inA(lt, L[1] + .5));
      over += rail('Why does the model miss?', 'ink', inA(lt, L[1] + 1.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    why: function (lt, L) {
      var l = D.Connect(B.cust, B.bot, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'dashed' });
      var guess = lt >= L[3] && lt < L[4];
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right', highlight: lt < L[3] }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: guess ? 'orange' : 'blue', glow: guess, highlight: guess });
      var over = name(B.cust, 'Customer', 'user') + name(B.bot, 'The model', 'zap');
      var F = [['balance $1,240 · minimum $40', 0], ['paid $30 on the 5th, $450 on the 22nd', 1], ['due the 20th → a $30 late fee', 2]];
      F.forEach(function (f, i) { over += note(-110, -186 + i * 28, f[0], i === 2 ? 'danger' : 'sand', inA(lt, L[f[1]] + .3)); });
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'prompt: Reply with the number only.', tone: 'sand', icon: 'file' }), inA(lt, L[3]));
      over += chat('Run 1: ANSWER: 760.00', 'bad', inA(lt, L[3] + .4));
      over += chat('Run 2: ANSWER: 790.00', 'good', inA(lt, L[3] + 2), 1);
      over += note(210, -92, 'the wish: the right number, every run', 'violet', inA(lt, L[4]));
      var pk = ride(l.pts, lt, L[3] - .3, 1.1, 'req') + ride(l.pts, lt, L[3] + .4, 1.0, 'back', true) + ride(l.pts, lt, L[3] + 2, 1.0, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    careful: function (lt, L) {
      var l = D.Connect(B.cust, B.bot, { heads: 'both' });
      var guess = lt >= L[2] && lt < L[3];
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right' }) + D.Model({ x: B.bot.x, y: B.bot.y, mat: guess ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[2], highlight: guess });
      var over = name(B.cust, 'Customer', 'user') + name(B.bot, 'The model', 'zap');
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'prompt: … Be very careful with the math.', tone: 'sand', icon: 'file' }), inA(lt, L[0]));
      over += chat('ANSWER: 760.00', 'bad', inA(lt, L[2]));
      over += note(210, -132, 'the first token holds the answer', 'danger', inA(lt, L[2] + 1.2));
      over += railL('Care gives the model no more room.', 'ink', inA(lt, L[3]));
      var pk = ride(l.pts, lt, L[1], 1.2, 'req') + ride(l.pts, lt, L[2], 1.1, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    pad: function (lt, L) {
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(Pd.cash, Pd.pad, { variant: during(1) ? 'solid' : 'off' });
      var ents = D.Person({ x: Pd.cash.x, y: Pd.cash.y, role: 'agent', face: 'right', highlight: during(0, 1) || during(3, 4) }) +
        fade(D.Docs({ x: Pd.pad.x, y: Pd.pad.y, count: 2, highlight: during(4, 5) }), inA(lt, L[1]));
      var over = name(Pd.cash, 'Cashier', 'user') + fade(name(Pd.pad, 'Scratch pad', 'file'), inA(lt, L[1]));
      over += note(Pd.cash.x - 120, Pd.cash.y - 10, 'one breath: 40 + 25 + 60 = ?', 'sand', inA(lt, L[0] + .6) * (lt < L[1] ? 1 : 0));
      over += note(Pd.pad.x + 150, Pd.pad.y - 6, '40 + 25 + 60 = 125', 'mint', inA(lt, L[1] + .8));
      over += note(Pd.pad.x + 150, Pd.pad.y + 22, '150 − 125 = 25', 'mint', inA(lt, L[1] + 1.6));
      over += note(0, -180, 'Map it, part by part', 'ink', inA(lt, L[2]));
      var maps = [['one breath = one pass, for one token', 3], ['the scratch pad = the written steps', 4], ['each line = context for the next step', 4.9], ['the pad costs time = output tokens', 5]];
      maps.forEach(function (m, i) { var t = L[Math.floor(m[1])] + (m[1] % 1) * 2.6; over += note(0, -150 + i * 28, m[0], 'violet', inA(lt, t)); });
      var pk = loop(l.pts, lt, L[1] + .3, 99, 1.3, 'write');
      return { links: (during(1) ? l.svg : ''), ents: ents, packets: pk, over: over };
    },
    steps: function (lt, L) { return sys(lt, L, 'steps'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: the ticket -V-> your code -U-> the model; a code check -V- from your code in the last scenes
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var gate = k === 'limits' && on(4);
    var sa = D.Connect(E.stmt, E.app, {}), al = D.Connect(E.app, E.llm, { heads: 'both', busy: k === 'limits' && during(2, 3) });
    var ag = gate ? D.Connect(E.app, E.gate, {}) : null;
    var ents = D.Docs({ x: E.stmt.x, y: E.stmt.y, count: null, highlight: k === 'steps' && (during(0, 1) || during(3, 4)) }) +
      (gate ? D.Gate({ x: E.gate.x, y: E.gate.y, state: 'open' }) : '') +
      D.App({ x: E.app.x, y: E.app.y }) +
      D.Model({ x: E.llm.x, y: E.llm.y, highlight: (k === 'steps' && (during(2, 3) || on(4))) || (k === 'limits' && during(3, 4)), glow: k === 'steps' && during(1, 2) }) +
      (k === 'limits' && on(3) ? fade(D.Hourglass({ x: E.glass.x, y: E.glass.y, fill: 0.5 }), inA(lt, L[3])) : '');
    var over = name(E.stmt, 'The ticket', 'file') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap') + (gate ? name(E.gate, 'Code check', 'check') : '');
    var pk = '';
    if (k === 'steps') {
      if (!on(3)) {
        over += col(0, 'bill $150 · paid 40, 25 and 60', 'sand', inA(lt, L[0] + .3));
        over += col(1, '40 + 25 + 60 = 125', 'mint', inA(lt, L[2] + .2)) + col(2, '150 − 125 = 25', 'mint', inA(lt, L[2] + 2.4));
      } else {
        over += col(0, 'only $30 by the 20th', 'sand', inA(lt, L[3])) + col(1, '$30 < $40 → a $30 fee', 'mint', inA(lt, L[3] + 1.6)) +
          col(2, '1240 − 30 − 450 + 30 = 790', 'mint', inA(lt, L[4]));
      }
      over += note(E.llm.x, E.llm.y - 56, '?', 'ink', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += chat('ANSWER: 25', 'good', inA(lt, L[2] + 2.4) * (lt < L[3] ? 1 : 0));
      over += chat('ANSWER: 790.00', 'good', inA(lt, L[4] + 2), 1);
      pk = ride(sa.pts, lt, L[0] + .3, 1.1, 'req') + ride(sa.pts, lt, L[3], 1.1, 'req') + loop(al.pts, lt, L[2], L[2] + 2.4, 1.1, 'write') +
        loop(al.pts, lt, L[3] + 1, L[4] + 2, 1.1, 'write') + ride(al.pts, lt, L[4] + 2, 1.0, 'back', true);
    }
    if (k === 'name') {
      over += note(150, -180, 'chain of thought: steps before the answer', 'mint', inA(lt, L[0]));
      over += col(0, 'Wei et al., 2022: worked steps', 'violet', inA(lt, L[1]));
      over += col(1, 'Kojima et al., 2022: think step by step', 'violet', inA(lt, L[2]));
      over += col(2, 'one math test: 17.7% → 78.7%', 'mint', inA(lt, L[2] + 3));
      pk = loop(al.pts, lt, L[0], 99, 1.2, 'write');
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += col(0, 'steps add no new knowledge', 'violet', inA(lt, L[1]));
      over += col(1, 'every step: output tokens, time, money', 'sand', inA(lt, L[2]));
      over += col(2, 'reasoning models think on their own', 'mint', inA(lt, L[3]));
      if (gate) { over += note(210, -184, 'code: 790.00 · the steps prove nothing', 'mint', inA(lt, L[4] + .6)); }
      pk = loop(al.pts, lt, L[2], L[3], 1.0, 'write') + (gate ? ride(ag.pts, lt, L[4] + .2, 1.1, 'msg', false, 'rect') : '');
    }
    if (k === 'moral') {
      over += railL('Why does a model miss a simple sum?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += col(1, 'one breath: one pass per token', 'sand', inA(lt, L[1]));
      over += chat('ANSWER: 790.00', 'good', inA(lt, L[2]));
      over += railL('Give it room to think. The room is tokens.', 'violet', inA(lt, L[2] + .6));
      over += note(210, -92, 'next: models that think on their own', 'sand', inA(lt, L[3]));
      pk = loop(al.pts, lt, L[2], 99, 1.3, 'write');
    }
    return { links: sa.svg + al.svg + (ag ? ag.svg : ''), ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
