/* House 3D frames for "The parts of an eval" (w01d6-parts).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The grader is the library's Gate: the arm goes up for a pass and stays down for a fail.
   The eval line runs Test set -U(10)-> Your bot -U(10)-> Grader, and the grader's V line holds the transcript or the database. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A test you know', again: 'Run it again?', essay: 'A stack of essays', predict: 'Make a guess', name: 'Name it', limits: 'Where it goes wrong', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-168, -42), bot: G.app(0, 42) };                                  // you -U(12)-> bot
  var E = { teacher: G.person(-196, -14), essays: G.docs(-56, 56), rubric: G.gate(84, -14) }; // teacher -U(10)-> essays -V(10)-> rubric
  var F = { cases: G.docs(-224, -56), bot: G.app(-84, 14), gate: G.gate(56, 84), side: { x: 196, y: 14, a: 34, t: 30 }, rec: G.docs(196, 14) };
  // F: test set -U(10)-> bot -U(10)-> grader, and grader -V(10)-> the transcript or the database

  function evalLine(lt, on, o) {  // the test set, the bot and the grader, shared by four scenes
    var a = D.Connect(F.cases, F.bot, {}), b = D.Connect(F.bot, F.gate, { busy: o.busy });
    var ents = D.Docs({ x: F.cases.x, y: F.cases.y, count: o.count || 20, highlight: o.hiCases }) + D.App({ x: F.bot.x, y: F.bot.y, highlight: o.hiBot }) +
      D.Gate({ x: F.gate.x, y: F.gate.y, state: o.open ? 'open' : 'closed', highlight: o.hiGate });
    var over = name(F.cases, o.casesName || 'Test set', 'file', o.hiCases ? 'mint' : 'plain') + name(F.bot, o.botName || 'Your assistant', null, o.hiBot ? 'mint' : 'plain') +
      name(F.gate, o.gateName || 'Grader', null, o.hiGate ? 'mint' : 'plain');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(A.you, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < L[2] }) + D.App({ x: A.bot.x, y: A.bot.y, highlight: lt >= L[1] });
      var over = name(A.you, 'You', 'user') + name(A.bot, 'The support assistant');
      over += pill(-200, 90, 'one line changed in the prompt', 'sand', inA(lt, L[1]));
      over += chat(140, -112, 'Two questions: both answers look fine.', 'good', inA(lt, L[1] + 1.8));
      over += rail('Better now, or only different?', 'ink', inA(lt, L[2]), 0);
      over += pill(220, 120, 'How do you know?', 'violet', inA(lt, L[3]));
      var pk = ride(l.pts, lt, L[1] + .3, 1.1, 'req') + ride(l.pts, lt, L[1] + 1.4, 1.0, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) { return runs(lt, L, 'why'); },
    again: function (lt, L) { return runs(lt, L, 'again'); },
    essay: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(E.teacher, E.essays, { heads: 'none', variant: 'dashed' }), b = on(1) ? D.Connect(E.essays, E.rubric, {}) : null;
      var ents = D.Person({ x: E.teacher.x, y: E.teacher.y, role: 'teacher', face: 'right', highlight: during(0, 1) }) +
        D.Docs({ x: E.essays.x, y: E.essays.y, count: 3, highlight: during(3, 5) || during(6) }) +
        (on(1) ? D.Gate({ x: E.rubric.x, y: E.rubric.y, state: 'open', highlight: during(1, 2) || during(5, 6) }) : '');
      var over = name(E.teacher, 'Teacher', 'user') + name(E.essays, 'Essays', 'file') + (on(1) ? name(E.rubric, 'Rubric') : '');
      over += pill(-210, -150, 'one exact essay? impossible', 'danger', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(-210, -120, 'a rubric: the key points', 'mint', inA(lt, L[1] + 1.6) * (on(2) ? 0 : 1));
      over += pill(-210, -150, 'map it, part by part', 'ink', inA(lt, L[2]));
      over += pill(250, 60, 'essay question = task', 'violet', inA(lt, L[3]));
      over += pill(250, 92, 'one essay = one trial', 'violet', inA(lt, L[4]));
      over += pill(250, 124, 'rubric = grader', 'violet', inA(lt, L[5]));
      over += pill(-200, 150, 'a new essay every time: grade several', 'danger', inA(lt, L[6] + 1));
      var pk = b ? loop(b.pts, lt, L[1] + .5, 99, 1.2, 'msg') : '';
      return { links: a.svg + (b ? b.svg : ''), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = [L[1] + .4, L[1] + 1.6, L[1] + 2.8];   // the three trials, during the setup line
      var e = evalLine(lt, on, { busy: on(1) && !on(2), open: on(3) ? false : lt > r[0] + 1.2, hiGate: on(3) && !on(4), hiCases: on(4), count: on(4) ? 20 : 1 });
      var over = e.over;
      over += pill(-224, -116, 'task: What is the late fee?', 'sand', inA(lt, L[0]));
      over += pill(250, -60, 'check: the reply has "25"', 'mint', inA(lt, L[1] + 1));
      over += rail('Do all three runs pass? Make a guess.', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      over += pill(250, -28, 'trial 1: pass', 'mint', inA(lt, L[3]));
      over += pill(250, 4, 'trial 2: pass', 'mint', inA(lt, L[3] + .5));
      over += pill(250, 36, 'trial 3: "35 dollars" → fail', 'danger', inA(lt, L[3] + 1));
      over += rail('18 of 20 cases pass, up from 15', 'mint', inA(lt, L[4]), 0);
      var pk = r.map(function (t0) { return ride(e.b.pts, lt, t0, 1.0, 'msg'); }).join('') + ride(e.a.pts, lt, L[0] + .3, 1.1, 'write') + loop(e.b.pts, lt, L[4] + .4, 99, .8, 'msg');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var e = evalLine(lt, on, { busy: during(2, 3), open: on(3), hiCases: during(1, 2), hiGate: during(3, 4), casesName: on(1) ? 'Tasks' : 'Test set', gateName: 'Grader' });
      var t = on(4) ? D.Connect(F.gate, F.rec, {}) : null;
      var ents = e.ents + (on(4) ? D.Docs({ x: F.rec.x, y: F.rec.y, count: 3, highlight: during(4, 5) }) : '');
      var over = e.over + (on(4) ? name(F.rec, 'Transcript', 'file', during(4, 5) ? 'mint' : 'plain') : '');
      over += rail('Five words', 'ink', inA(lt, L[0]), 0);
      over += pill(-224, -116, 'task: one input, a clear idea of success', 'sand', inA(lt, L[1]));
      over += pill(-210, 150, 'trial: one attempt', 'violet', inA(lt, L[2]));
      over += pill(250, -60, 'grader: scores an output', 'mint', inA(lt, L[3]));
      over += pill(250, -28, 'transcript: the full record', 'sand', inA(lt, L[4]));
      over += pill(250, 150, 'outcome: the real end state', 'violet', inA(lt, L[5]));
      var pk = loop(e.b.pts, lt, L[2], L[4], .9, 'msg') + (t ? loop(t.pts, lt, L[4] + .2, 99, 1.1, 'write') : '');
      return { links: e.links + (t ? t.svg : ''), ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var agent = !on(3), set = on(4);
      var e = evalLine(lt, on, { open: during(2, 3) && lt > L[2] + 1.6, hiGate: during(2, 3), hiBot: during(1, 2), hiCases: set, botName: agent ? 'Payment agent' : 'Your assistant', casesName: 'Test set' });
      var d = agent && on(2) ? D.Connect(F.gate, F.side, {}) : null;
      var ents = e.ents + (agent && on(2) ? D.Cylinder({ x: F.side.x, y: F.side.y, rx: 34, h: 30, highlight: during(2, 3) }) : '');
      var over = e.over + (agent && on(2) ? name(F.side, 'Payments DB', 'file') : '');
      over += rail('Where does an eval go wrong?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      if (agent) {
        over += chat(10, -130, 'Your payment is scheduled.', 'bot', inA(lt, L[1]));
        over += pill(250, -60, 'a claim: it passes nothing', 'sand', inA(lt, L[1] + 2));
        over += pill(250, -28, 'grade the outcome: check the DB', 'mint', inA(lt, L[2]));
      } else {
        over += rail('A RAG assistant: grade the two halves', 'ink', inA(lt, L[3]), 0);
        over += pill(250, -60, 'grade the retrieval', 'violet', inA(lt, L[3] + .8));
        over += pill(250, -28, 'grade the answer', 'violet', inA(lt, L[3] + 1.6));
        over += pill(-210, 110, '20 to 50 tasks from real failures', 'sand', inA(lt, L[4]));
        over += pill(-210, 142, 'a few odd ones: typos, no answer', 'sand', inA(lt, L[4] + 2));
        over += pill(-210, 174, 'in git · the same set every run', 'mint', inA(lt, L[5]));
      }
      var pk = ride(e.b.pts, lt, L[1] + .3, 1.0, 'msg') + (d ? ride(d.pts, lt, L[2] + .3, 1.2, 'req') : '') + (set ? loop(e.a.pts, lt, L[4], 99, 1.1, 'write') : '');
      return { links: e.links + (d ? d.svg : ''), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var e = evalLine(lt, on, { busy: on(1), open: on(1), hiGate: on(1) && !on(2) });
      var over = e.over;
      over += rail('Is the assistant better?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(250, -60, 'before the change: 15 of 20', 'sand', inA(lt, L[1] + .6));
      over += pill(250, -28, 'after the change: 18 of 20', 'mint', inA(lt, L[1] + 1.8));
      over += rail('task · trial · grader · transcript · outcome', 'violet', inA(lt, L[2]), 0);
      over += pill(-200, 150, 'next: the cheapest grader, and how to count', 'sand', inA(lt, L[4]));
      var pk = loop(e.a.pts, lt, L[1], 99, 1.2, 'write') + loop(e.b.pts, lt, L[1] + .6, 99, 1.2, 'msg');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    }
  };
  // two scenes on one picture: you ask the bot twice, and an exact assert checks each reply
  function runs(lt, L, k) {
    var on = function (i) { return lt >= L[i]; };
    var l = D.Connect(A.you, A.bot, { heads: 'both', busy: k === 'again' && on(2) });
    var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right' }) + D.App({ x: A.bot.x, y: A.bot.y, highlight: k === 'why' ? on(1) && !on(3) : on(2) && !on(3) });
    var over = name(A.you, 'You', 'user') + name(A.bot, 'The support assistant');
    var pk = '';
    if (k === 'why') {
      over += pill(-200, -150, 'assertEquals(expected, reply)', 'ink', inA(lt, L[0]));
      over += chat(140, -170, 'The late fee is $25.', 'good', inA(lt, L[2]), 'run 1');
      over += chat(140, -118, 'You will pay $25 if you are late.', 'good', inA(lt, L[2] + 2.4), 'run 2');
      over += pill(250, 110, 'run 1: pass', 'mint', inA(lt, L[3]));
      over += pill(250, 142, 'run 2: fail', 'danger', inA(lt, L[3] + .8));
      over += pill(-170, 160, 'the wish: accept every right answer', 'mint', inA(lt, L[4] + .6));
      pk = ride(l.pts, lt, L[1] + .2, 1.0, 'req') + ride(l.pts, lt, L[2], 1.0, 'back', true) + ride(l.pts, lt, L[2] + 1.4, 1.0, 'back', true);
    } else {
      over += pill(-200, -150, 'run it once more?', 'ink', inA(lt, L[0]));
      over += pill(250, -40, 'temperature 0: replies still vary', 'violet', inA(lt, L[2]));
      over += pill(250, 110, 'one pass proves little', 'sand', inA(lt, L[3]));
      over += pill(250, 142, 'one failure: maybe bad luck', 'sand', inA(lt, L[3] + 1.4));
      over += pill(-170, 160, 'Well. One run is no test.', 'ink', inA(lt, L[4]));
      pk = loop(l.pts, lt, L[1], L[4], 1.0, 'req');
    }
    return { links: l.svg, ents: ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
