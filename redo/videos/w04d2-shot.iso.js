/* House 3D frames for "Few-shot examples, and two ways to send them" (w04d2-shot).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'Rules only', loud: 'The obvious fix', agent: 'A new support agent', build: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function col(i, text, tone, a) { return note(-268, -150 + i * 28, text, tone, a); }  // what the request holds, a column on the left

  // layouts (top-face centres on grid nodes)
  var Q = { rules: G.docs(-224, -42), shot: G.docs(224, -42), llm: G.model(0, 70) };
  var B = { stmt: G.docs(-224, -42), bot: G.model(0, 70) };
  var Ag = { policy: G.docs(-224, -14), hire: G.person(0, 98), senior: G.person(224, -14) };
  var E = { pool: G.docs(-112, -42), stmt: G.docs(-112, 70), app: G.app(0, 14), llm: G.model(140, 84) };

  var S = {
    ask: function (lt, L) {
      var a = D.Connect(Q.rules, Q.llm, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(Q.shot, Q.llm, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: Q.rules.x, y: Q.rules.y, count: 10, highlight: lt < L[1] }) +
        fade(D.Docs({ x: Q.shot.x, y: Q.shot.y, count: 1, highlight: lt < L[1] }), inA(lt, L[0] + 2.2)) +
        D.Model({ x: Q.llm.x, y: Q.llm.y, glow: lt >= L[1], highlight: lt >= L[1] });
      var over = name(Q.rules, 'A rule, ten times', 'file') + fade(name(Q.shot, 'One solved case', 'check'), inA(lt, L[0] + 2.2)) + name(Q.llm, 'The model', 'zap');
      over += rail('Which one does the model follow better?', 'ink', inA(lt, L[1]));
      var pk = loop(a.pts, lt, L[1], 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .7, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var l = D.Connect(B.stmt, B.bot, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var guess = lt >= L[3] && lt < L[4];
      var ents = D.Docs({ x: B.stmt.x, y: B.stmt.y, count: null, highlight: lt < L[2] }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: guess ? 'orange' : 'blue', glow: guess, highlight: guess });
      var over = name(B.stmt, 'Bank lines', 'file') + name(B.bot, 'The model', 'zap');
      over += note(B.stmt.x, G.under(B.stmt) + 30, 'ACH PMT OAKRDG GAS UTIL 0918', 'sand', inA(lt, L[0] + 1));
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'rules: Biller name | type', tone: 'violet', icon: 'file' }), inA(lt, L[1]));
      over += chat('Run 1: Oakridge Gas | gas', 'good', inA(lt, L[2]));
      over += chat('Run 2: gas (Oakridge Utility)', 'bad', inA(lt, L[3]), 1);
      over += railL('the wish: the same shape, on every run', 'violet', inA(lt, L[4]));
      var pk = ride(l.pts, lt, L[2] - .2, 1.2, 'req') + ride(l.pts, lt, L[2] + 1, 1.1, 'back', true) + ride(l.pts, lt, L[3], 1.1, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    loud: function (lt, L) {
      var l = D.Connect(B.stmt, B.bot, { heads: 'both' });
      var guess = lt >= L[2] && lt < L[3];
      var ents = D.Docs({ x: B.stmt.x, y: B.stmt.y, count: null }) + D.Model({ x: B.bot.x, y: B.bot.y, mat: guess ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[2], highlight: guess });
      var over = name(B.stmt, 'Bank lines', 'file') + name(B.bot, 'The model', 'zap');
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'RULE: EXACTLY Biller name | type', tone: 'sand', icon: 'file' }), inA(lt, L[0]));
      over += chat('Run 1: Oakridge Gas | gas', 'good', inA(lt, L[2]));
      over += chat('Run 2: OAKRIDGE GAS (gas)', 'bad', inA(lt, L[2] + 1), 1);
      over += note(210, -92, 'still drifts, a little less', 'danger', inA(lt, L[2] + 1.8));
      over += railL('A louder rule is still a rule in words.', 'ink', inA(lt, L[3]));
      var pk = ride(l.pts, lt, L[1], 1.2, 'req') + ride(l.pts, lt, L[2], 1.1, 'back', true) + ride(l.pts, lt, L[2] + 1, 1.1, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    agent: function (lt, L) {
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(Ag.policy, Ag.hire, { variant: during(1) ? 'dashed' : 'off' }), b = D.Connect(Ag.senior, Ag.hire, { variant: during(1) ? 'solid' : 'off' });
      var ents = fade(D.Docs({ x: Ag.policy.x, y: Ag.policy.y, count: 10, highlight: during(4, 5) }), inA(lt, L[1])) +
        D.Person({ x: Ag.hire.x, y: Ag.hire.y, role: 'agent', face: 'right', highlight: during(0, 1) || during(4, 5) }) +
        fade(D.Person({ x: Ag.senior.x, y: Ag.senior.y, role: 'agent', face: 'left', highlight: during(2, 3) || during(5) }), inA(lt, L[1] + 1.4));
      var over = name(Ag.hire, 'New agent', 'user') + fade(name(Ag.policy, 'Ten-page policy', 'file'), inA(lt, L[1])) +
        fade(name(Ag.senior, 'Senior agent', 'user'), inA(lt, L[1] + 1.4));
      over += note(Ag.senior.x, G.under(Ag.senior) + 30, '5 watched tickets win', 'mint', inA(lt, L[2]));
      over += note(0, -180, 'Map it, part by part', 'ink', inA(lt, L[3]));
      var maps = [['the new agent = the model', 4], ['the policy = your rules', 4.9], ['5 watched tickets = the examples', 5], ['each one: an input + its ideal output', 5.9]];
      maps.forEach(function (m, i) { var t = L[Math.floor(m[1])] + (m[1] % 1) * 2.2; over += note(0, -150 + i * 28, m[0], 'violet', inA(lt, t)); });
      var pk = loop(b.pts, lt, L[1] + 1.4, 99, 1.3, 'msg', false, 'rect') + loop(a.pts, lt, L[1], L[2], 2.4, 'msg', false, 'rect');
      return { links: (during(1) ? a.svg + b.svg : ''), ents: ents, packets: pk, over: over };
    },
    build: function (lt, L) { return sys(lt, L, 'build'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: examples -U-> your code, bank lines -V-> your code, your code -U-> the model; what the request holds on the left
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var prefill = k === 'limits' && during(4, 5);
    var pa = D.Connect(E.pool, E.app, { variant: k === 'build' && !on(1) ? 'dashed' : 'solid' }), sa = D.Connect(E.stmt, E.app, {}),
      al = D.Connect(E.app, E.llm, { heads: 'both', variant: prefill ? 'cut' : 'solid', busy: k === 'build' && during(3, 4) });
    var ents = D.Docs({ x: E.pool.x, y: E.pool.y, count: 4, highlight: (k === 'build' && during(1, 3)) || (k === 'limits' && during(1, 3)) }) +
      D.Docs({ x: E.stmt.x, y: E.stmt.y, count: 3 }) +
      D.App({ x: E.app.x, y: E.app.y, highlight: k === 'build' && during(3, 4) }) +
      D.Model({ x: E.llm.x, y: E.llm.y, highlight: (k === 'build' && on(4)) || (k === 'limits' && during(1, 2)), glow: k === 'build' && during(3, 4) });
    var over = name(E.pool, 'Examples', 'check') + name(E.stmt, 'Bank lines', 'file') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap');
    var pk = '';
    if (k === 'build') {
      if (during(1, 2)) {
        over += col(0, 'system: rules + types', 'violet', 1) + col(1, '<examples> 4 cases </examples>', 'mint', inA(lt, L[1] + .5)) + col(2, 'user: the real line', 'sand', inA(lt, L[1] + 1));
      } else if (on(2)) {
        var pr = [['system: rules + types', 'violet'], ['user: POS DEBIT AQMR*WTR', 'plain'], ['assistant: Aquamere Water | water', 'mint'], ['… 3 more pairs', 'plain'], ['user: the real line', 'sand']];
        pr.forEach(function (p, i) { over += col(i, p[0], p[1], i === 0 ? 1 : inA(lt, L[2] + i * .5)); });
      }
      over += rail('add four solved lines', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += note(E.llm.x, E.llm.y - 56, '?', 'ink', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += chat('Run 1: Oakridge Gas | gas', 'good', inA(lt, L[4]));
      over += chat('Run 2: Oakridge Gas | gas', 'good', inA(lt, L[4] + 1.2), 1);
      pk = loop(pa.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(sa.pts, lt, L[3], L[4], 1.2, 'req') + loop(al.pts, lt, L[3] + .6, L[4], 1.3, 'req') +
        ride(al.pts, lt, L[4], 1.1, 'back', true) + ride(al.pts, lt, L[4] + 1.2, 1.1, 'back', true);
    }
    if (k === 'name') {
      var rows = [['few-shot: a handful of examples', 0], ['zero-shot: instructions only', 1], ['one-shot: one example', 1.5]];
      rows.forEach(function (r, i) { var t = L[Math.floor(r[1])] + (r[1] % 1) * 2.4; over += col(i, r[0], i === 0 ? 'mint' : 'violet', inA(lt, t)); });
      over += note(150, -180, 'Anthropic: one of the most reliable ways to steer', 'sand', inA(lt, L[2]));
      pk = loop(pa.pts, lt, L[0], 99, 1.3, 'msg', false, 'rect');
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += note(E.llm.x, G.under(E.llm) + 30, 'forgets the examples after the call', 'danger', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += note(E.llm.x, G.under(E.llm) + 30, '+ example tokens on every call', 'sand', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      if (on(3)) {
        var lr = [['user: POS DEBIT AQMR*WTR', 'plain'], ['assistant: Aquamere Water | water', 'violet'], ['user: the real line', 'mint']];
        lr.forEach(function (r, i) { over += col(i, r[0], r[1], inA(lt, L[3] + i * .4)); });
      }
      if (during(4, 5)) { over += col(3, 'assistant: "Oakridge', 'danger', inA(lt, L[4])); over += note(210, -184, 'API: 400 error, prefill rejected', 'danger', inA(lt, L[4] + .8)); }
      if (on(5)) over += note(150, -184, 'the same format in every example', 'ink', inA(lt, L[5]));
      pk = loop(pa.pts, lt, L[2], L[3], 1.2, 'msg', false, 'rect') + loop(al.pts, lt, L[2] + .6, L[3], 1.3, 'msg', false, 'rect') +
        (during(4, 5) ? ride(al.pts, lt, L[4] + .2, 1.2, 'poison') : '');
    }
    if (k === 'moral') {
      over += railL('A rule ten times, or one solved case?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += chat('Run 1: Oakridge Gas | gas', 'good', inA(lt, L[1]));
      over += chat('Run 2: Oakridge Gas | gas', 'good', inA(lt, L[1] + .8), 1);
      over += railL('one style · the real input last · one shape', 'violet', inA(lt, L[2]));
      over += note(210, -92, 'next: what examples really teach', 'sand', inA(lt, L[3]));
      pk = loop(al.pts, lt, L[1], 99, 1.4, 'back', true);
    }
    return { links: pa.svg + sa.svg + al.svg, ents: ents, packets: pk, over: over };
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
