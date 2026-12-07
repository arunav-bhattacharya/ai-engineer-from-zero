/* House 3D frames for "Why models make things up, and what it costs" (w04d6-why).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A fee nobody wrote', fix: 'The obvious fix', exam: 'An exam with no blanks', cost: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  var E = { cust: G.person(-112, -42), app: G.app(28, 28), llm: G.model(168, 98) };
  var X = { stu: G.person(-140, -14), sheet: G.docs(0, 56) };

  var S = {
    ask: function (lt, L) { return sys(lt, L, 'ask'); },
    why: function (lt, L) { return sys(lt, L, 'why'); },
    fix: function (lt, L) { return sys(lt, L, 'fix'); },
    exam: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.stu, X.sheet, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: X.stu.x, y: X.stu.y, role: 'student', face: 'right', highlight: on(1) && !on(2) }) + D.Docs({ x: X.sheet.x, y: X.sheet.y, count: null, highlight: !on(1) });
      var over = name(X.stu, 'Student', 'user') + name(X.sheet, 'Exam sheet', 'file');
      over += note(X.sheet.x + 150, X.sheet.y - 20, 'a blank scores 0', 'sand', inA(lt, L[0] + .8));
      over += note(X.sheet.x + 150, X.sheet.y + 8, 'a guess scores more on average', 'violet', inA(lt, L[1] + .6));
      var maps = [['the exam = training, and the evals that score a model', 2], ['the blank = an honest "I do not know"', 3], ['the guess = the confident late fee', 4]];
      maps.forEach(function (m, i) { over += note(0, -150 + i * 28, m[0], 'violet', inA(lt, L[m[1]])); });
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, L[1], L[2], 1.2, 'msg', false, 'rect'), over: over };
    },
    cost: function (lt, L) { return sys(lt, L, 'cost'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: the customer -U-> your code -U-> the model
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var ca = D.Connect(E.cust, E.app, { heads: 'both' }), al = D.Connect(E.app, E.llm, { heads: 'both' });
    var guess = (k === 'why' && on(2)) || k === 'fix' || k === 'name' || (k === 'cost' && on(1));
    var ents = D.Person({ x: E.cust.x, y: E.cust.y, role: 'customer', face: 'right', highlight: (k === 'why' && during(0, 1)) || (k === 'cost' && during(1, 3)) }) +
      D.App({ x: E.app.x, y: E.app.y, highlight: k === 'why' && during(1, 2) }) +
      D.Model({ x: E.llm.x, y: E.llm.y, mat: guess ? 'orange' : 'blue', highlight: guess && k !== 'cost', glow: guess && k !== 'cost' });
    var over = name(E.cust, 'Customer', 'user') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap');
    var pk = '';
    if (k === 'ask') {
      over += chat('What is your late fee?', 'ask', inA(lt, L[0] + .3));
      over += note(E.llm.x, E.llm.y - 56, 'late fee: ?', 'sand', inA(lt, L[0] + 1.6));
      over += railL('So why does it not just say so?', 'ink', inA(lt, L[1] + .3));
      pk = ride(ca.pts, lt, L[0] + .6, 1.1, 'req');
    }
    if (k === 'why') {
      over += chat('What is your late fee?', 'ask', inA(lt, L[0] + .3));
      over += col(1, 'prompt: no fee policy', 'sand', inA(lt, L[1]));
      over += chat('The late fee is $29.', on(3) ? 'bad' : 'bot', inA(lt, L[2] + 1.4), 1);
      over += note(210, -84, '$29: in no source', 'danger', inA(lt, L[3] + .4));
      over += note(210, -56, 'the wish: a bot that says "I do not know"', 'violet', inA(lt, L[4]));
      pk = ride(ca.pts, lt, L[0] + .6, 1.1, 'req') + ride(al.pts, lt, L[1] + .2, 1.1, 'req') + ride(al.pts, lt, L[2], 1.0, 'back', true) + ride(ca.pts, lt, L[2] + .9, 1.0, 'back', true);
    }
    if (k === 'fix') {
      over += col(1, 'prompt: "do not make things up"', 'sand', inA(lt, L[0] + .6));
      over += col(2, 'temperature: 0', 'sand', inA(lt, L[1]));
      over += chat('The late fee is $29.', 'bad', inA(lt, L[2] + .6)) + chat('The late fee is $29.', 'bad', inA(lt, L[2] + 2.2), 1);
      over += note(210, -84, 'the same wrong answer, again', 'danger', inA(lt, L[2] + 3.4));
      over += railL('The guess is still there, only more steady.', 'ink', inA(lt, L[3]));
      pk = ride(al.pts, lt, L[2], 1.0, 'back', true) + ride(al.pts, lt, L[2] + 1.6, 1.0, 'back', true);
    }
    if (k === 'cost') {
      over += railL('What can one guess cost?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += col(1, 'Air Canada, 2024', 'danger', inA(lt, L[1]));
      over += chat('Book now, and claim the discount later.', 'bad', inA(lt, L[1] + 1.4));
      over += col(2, 'about 650 CAD + interest, fees', 'ink', inA(lt, L[2] + .6));
      over += note(210, -122, '"a separate entity": rejected', 'danger', inA(lt, L[3] + .4));
      over += col(3, 'Deloitte Australia, 2025', 'danger', inA(lt, L[4])) + col(4, 'repaid almost 98,000', 'danger', inA(lt, L[4] + 1.6));
      pk = ride(ca.pts, lt, L[1] + .4, 1.1, 'back', true);
    }
    if (k === 'name') {
      over += rail('hallucination: a fluent answer that no source supports', 'ink', inA(lt, L[0]));
      over += col(2, 'rare facts', 'violet', inA(lt, L[1] + .4)) + col(3, 'exact values: IDs, amounts', 'violet', inA(lt, L[1] + 1.8));
      over += col(4, 'long answers: more claims', 'violet', inA(lt, L[2]));
      pk = loop(al.pts, lt, L[0], 99, 1.3, 'back', true);
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += col(0, 'a student knows when they guess', 'mint', inA(lt, L[1])) + col(1, 'a model often does not', 'danger', inA(lt, L[1] + 1.8));
      over += note(210, -150, 'reduced, never removed', 'sand', inA(lt, L[2] + .6));
      over += col(2, 'sources', 'violet', inA(lt, L[3] + .8)) + col(3, 'a way out', 'violet', inA(lt, L[3] + 1.5)) + col(4, 'checks in code', 'violet', inA(lt, L[3] + 2.2));
    }
    if (k === 'moral') {
      over += railL('Why does the bot not just say so?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += col(1, 'training rewards the guess', 'sand', inA(lt, L[1])) + col(2, 'the prompt gave no way out', 'sand', inA(lt, L[1] + 1.4));
      over += railL('Give it sources and a way out. Check it in code.', 'violet', inA(lt, L[2] + .2));
      over += note(210, -92, 'next: sources and a safe way out', 'sand', inA(lt, L[3]));
      pk = loop(ca.pts, lt, L[2], 99, 1.3, 'req');
    }
    return { links: ca.svg + al.svg, ents: ents, packets: pk, over: over };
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
