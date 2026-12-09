/* House 3D frames for "Coding formats, a method, and the assistant" (w14d5-method).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: the interviewer -U-> you -V-> the assistant -U-> your code. A pull request: the new engineer -V-> the
   pull request -U-> you, the reviewer. Trust and paste: the assistant -U-> your code -V-> the first run. A driving test:
   the old map -(-V)-> the navigator -U-> the driver -V-> the closed road, and the driver -U-> the road sign.
   One drill: the task -U-> you -V-> one test -U-> your code, and the clock -V-> you. The method: the method card -U-> you,
   and the assistant -(-U)-> your review -(-V)-> you. Facts: version 2 of the MCP Python SDK renamed FastMCP to MCPServer;
   the retry drill has five rules, five tests and a time box of 8 minutes. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Trust and paste', analogy: 'A driving test', predict: 'Make a guess', name: 'Name it', guard: 'Help and harm', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function rows(labels, marks) { return labels.map(function (l, i) { return { label: l, mark: marks[i] || null }; }); }

  // layouts (top-face centres on grid nodes)
  var A = { who: G.person(-252, -28), you: G.person(-140, 28), ai: G.model(-28, -28), code: G.app(84, 28) };
  var F = { eng: G.person(-280, 56), pr: G.form(-168, 0), you: G.person(-56, 56) };
  var B = { ai: G.model(-252, -28), code: G.app(-140, 28), run: G.server(-28, -28), clock: G.stopwatch(112, 28) };
  var C = { map: G.docs(-168, -84), nav: G.model(-280, -28), drv: G.person(-168, 28), road: G.gate(-56, -28), sign: G.signpost(-56, 84), exam: G.person(112, 28) };
  var Pd = { spec: G.docs(-280, -28), clock: G.stopwatch(-280, 84), you: G.person(-168, 28), tests: G.form(-56, -28), code: G.app(56, 28) };
  var N = { card: G.form(-252, -28), you: G.person(-140, 28), gate: G.gate(-28, -28), ai: G.model(84, 28) };
  var E = { ai: G.model(-252, -28), code: G.app(-140, 28), lens: G.lens(-28, -28) };
  var M = { who: G.person(-252, -28), you: G.person(-140, 28), code: G.app(-28, -28) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(A.who, A.you, { variant: 'solid' }), ya: D.Connect(A.you, A.ai, { variant: 'solid' }), ac: D.Connect(A.ai, A.code, { variant: 'solid' }) };
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right', highlight: !on(1) || on(2) && !on(3) }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Model({ x: A.ai.x, y: A.ai.y, label: 'AI', mat: 'orange', highlight: on(1) && !on(2) }) +
        D.App({ x: A.code.x, y: A.code.y, highlight: on(2) });
      var over = name(A.who, 'interviewer') + name(A.you, 'you') + name(A.ai, 'the assistant') + name(A.code, 'your code');
      over += chat(-250, -150, 'The assistant is on. Use it.', 'person', span(lt, .3, L[1]), { tail: 'bl', max: 200 });
      over += fade(P({ x: A.code.x + 100, y: A.code.y - 34, text: '40 lines in 10 seconds', tone: 'sand' }), inA(lt, L[1] + 1.2));
      over += chat(-250, -150, 'Why is this line here?', 'person', inA(lt, L[2] + .2), { tail: 'bl', max: 200 });
      over += fade(P({ x: A.code.x + 100, y: A.code.y, text: 'line 12: ?', tone: 'danger' }), inA(lt, L[2] + .6));
      over += rail('Why does one question decide the round?', 'violet', inA(lt, L[3] + .2), 1);
      var pk = loop(Lk.wy.pts, lt, .4, L[1], 1.1, 'req', false, .8) + loop(Lk.ya.pts, lt, L[1] + .2, L[2], 1, 'req', false, .3) +
        loop(Lk.ac.pts, lt, L[1] + .7, L[2], .8, 'mine', false, .2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ep: D.Connect(F.eng, F.pr, { variant: 'solid' }), py: D.Connect(F.pr, F.you, { variant: 'solid' }) };
      var mk = ['read', 'run', 'ask'].map(function (l, i) { return on(2) && lt > L[2] + .9 * i + .4 ? 'ok' : null; });
      var ents = D.Person({ x: F.eng.x, y: F.eng.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Form({ x: F.pr.x, y: F.pr.y, rows: rows(['read', 'run', 'ask', '40 lines'], mk), highlight: on(2) && !on(3) }) +
        D.Person({ x: F.you.x, y: F.you.y, role: 'person', face: 'left', highlight: on(2) });
      var over = name(F.eng, 'a new engineer') + above(F.pr, 'pull request', 'plain', 60) + name(F.you, 'you, the reviewer');
      over += rail('What you know: a code review', 'ink', inA(lt, .3));
      over += col([['you read it', 'violet'], ['you run it', 'violet'], ['you ask about the odd line', 'violet']], 230, -64, lt, L[2] + .3, .9);
      over += col([['nobody merges on trust', 'sand']], 230, 60, lt, L[3] + .4);
      var pk = loop(Lk.ep.pts, lt, L[1] + .3, 99, 1.1, 'mine', false, .6) + loop(Lk.py.pts, lt, L[2] + .2, 99, 1.1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ac: D.Connect(B.ai, B.code, { variant: 'solid' }), cr: D.Connect(B.code, B.run, { variant: on(2) ? 'cut' : 'solid' }) };
      var used = on(3) ? .3 + .6 * cl((lt - L[3]) / 3) : .2;
      var ents = D.Model({ x: B.ai.x, y: B.ai.y, label: 'AI', mat: 'orange', highlight: !on(2) }) +
        D.App({ x: B.code.x, y: B.code.y, highlight: on(1) && !on(2) }) +
        D.Server({ x: B.run.x, y: B.run.y, highlight: on(2) && !on(3) }) +
        D.Stopwatch({ x: B.clock.x, y: B.clock.y, value: used, highlight: on(3) });
      var over = name(B.ai, 'the assistant') + name(B.code, 'your code') + name(B.run, 'the first run') + name(B.clock, 'the clock', on(3) ? 'danger' : 'plain');
      over += rail('The obvious plan: trust it and paste', 'sand', inA(lt, .3));
      over += chat(-200, -130, 'from mcp.server.fastmcp import FastMCP', 'bot', span(lt, L[1], L[3]), { tail: 'bl', max: 240 });
      over += fade(P({ x: B.run.x + 124, y: B.run.y - 40, text: 'ModuleNotFoundError', tone: 'danger' }), inA(lt, L[2] + .5));
      over += fade(P({ x: B.run.x + 124, y: B.run.y - 6, text: 'mcp 2.x: now MCPServer', tone: 'sand' }), inA(lt, L[2] + 1.2));
      over += chat(-200, -130, 'Are you sure about this import?', 'person', inA(lt, L[3] + .4), { tail: 'bl', max: 230 });
      over += chat(B.ai.x, 68, 'Yes, I am sure.', 'bot', inA(lt, L[3] + 1.6), { tail: 'tl', max: 200 });  // under the assistant's name, clear of 'your code'
      var pk = loop(Lk.ac.pts, lt, .5, L[2], 1, 'mine', false, .3) + ride(Lk.cr.pts, lt, L[2] - 1.1, 1, 'mine');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mn: D.Connect(C.map, C.nav, { variant: on(2) ? 'solid' : 'dashed' }), nd: D.Connect(C.nav, C.drv, { variant: 'solid' }),
        dr: D.Connect(C.drv, C.road, { variant: on(2) ? 'cut' : 'solid' }), ds: D.Connect(C.drv, C.sign, { variant: on(3) ? 'solid' : 'dashed' }) };
      var ents = D.Docs({ x: C.map.x, y: C.map.y, highlight: on(2) && !on(3) }) +
        D.Model({ x: C.nav.x, y: C.nav.y, label: 'nav', mat: 'orange', highlight: on(1) && !on(2) }) +
        D.Person({ x: C.drv.x, y: C.drv.y, role: 'student', face: 'right', highlight: !on(1) || on(4) }) +
        D.Gate({ x: C.road.x, y: C.road.y, state: 'closed', highlight: on(2) && !on(3) }) +
        D.Signpost({ x: C.sign.x, y: C.sign.y, highlight: on(3) && !on(4) }) +
        D.Person({ x: C.exam.x, y: C.exam.y, role: 'teacher', face: 'left', highlight: on(4) });
      var over = above(C.map, 'an old map', on(2) ? 'danger' : 'plain', 40) + name(C.nav, 'the navigator') + name(C.drv, 'the driver') +
        P({ x: C.road.x + 86, y: C.road.y, text: on(2) ? 'road closed' : 'a road', tone: on(2) ? 'danger' : 'plain' }) +
        name(C.sign, 'road signs') + name(C.exam, on(4) ? 'the examiner grades the driver' : 'the examiner', on(4) ? 'mint' : 'plain');
      over += rail('A driving test, with a navigator', 'ink', inA(lt, .3));
      over += chat(-380, -150, 'Turn left in 200 metres.', 'bot', span(lt, L[1] + .2, L[3]), { tail: 'bl', max: 200 });
      over += col([['navigator = the assistant', 'violet'], ['old map = its training data', 'violet'], ['road signs = the version and the docs', 'violet']], 250, -110, lt, L[3] + .2, 1.2);
      over += rail('Where it breaks: the assistant forgets your fix', 'danger', inA(lt, L[4] + 3.2), 1);
      var pk = loop(Lk.nd.pts, lt, L[1] + .2, 99, 1.1, 'req', false, .5) + loop(Lk.mn.pts, lt, L[2] + .2, L[3], 1, 'req', false, .3) +
        loop(Lk.ds.pts, lt, L[3] + .5, 99, 1, 'back', true, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { sy: D.Connect(Pd.spec, Pd.you, { variant: 'solid' }), cy: D.Connect(Pd.clock, Pd.you, { variant: 'solid' }),
        yt: D.Connect(Pd.you, Pd.tests, { variant: 'solid' }), tc: D.Connect(Pd.tests, Pd.code, { variant: 'solid' }) };
      var used = .05 + .25 * cl(lt / (L[4] + 2));
      var mk = on(4) ? (lt > L[4] + 2.2 ? ['ok', 'bad'] : lt > L[4] + 1.2 ? ['bad'] : []) : [];
      var ents = D.Docs({ x: Pd.spec.x, y: Pd.spec.y, count: 5, highlight: on(3) && !on(4) }) +
        D.Stopwatch({ x: Pd.clock.x, y: Pd.clock.y, value: used, highlight: !on(1) }) +
        D.Person({ x: Pd.you.x, y: Pd.you.y, role: 'engineer', face: 'right', highlight: on(2) && !on(3) }) +
        D.Form({ x: Pd.tests.x, y: Pd.tests.y, rows: rows(['test 1', 'test 2', 'test 3', 'test 4'], mk), highlight: on(4) }) +
        D.App({ x: Pd.code.x, y: Pd.code.y, highlight: on(4) });
      var over = above(Pd.spec, 'the task: 5 rules', 'plain', 40) + P({ x: Pd.clock.x - 70, y: Pd.clock.y + 18, text: '8 minutes', tone: 'plain' }) +
        name(Pd.you, 'you') + above(Pd.tests, 'tests', 'plain', 60) + name(Pd.code, 'your code');
      over += rail('One drill: a retry wrapper', 'ink', inA(lt, .3));
      over += rail('Pause and guess: where does the time go?', 'violet', span(lt, L[1] + .2, L[3]), 1);
      over += fade(P({ x: Pd.you.x, y: Pd.you.y - 52, text: 'types first, reads later', tone: 'danger' }), span(lt, L[2] + .3, L[3]));
      over += col([['read 5 rules and 5 tests: 1 minute', 'mint']], 220, -110, lt, L[3] + .3);
      over += col([['one test passes, the next fails', 'mint'], ['small steps, out loud', 'mint']], 220, -76, lt, L[4] + 2.4, .8);
      var pk = loop(Lk.sy.pts, lt, L[3] + .2, L[4], 1, 'req', false, .3) + loop(Lk.yt.pts, lt, L[4] + .1, 99, 1, 'mine', false, 1.4) +
        loop(Lk.tc.pts, lt, L[4] + 1.1, 99, 1, 'back', true, 1.4);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cy: D.Connect(N.card, N.you, { variant: 'solid' }), ag: D.Connect(N.ai, N.gate, { variant: on(1) ? 'solid' : 'dashed' }),
        gy: D.Connect(N.gate, N.you, { variant: on(1) ? 'solid' : 'dashed' }) };
      var mk = ['read', 'test', 'build', 'verify'].map(function (l, i) { return lt > .6 + .7 * i ? 'ok' : null; });
      var ents = D.Form({ x: N.card.x, y: N.card.y, rows: rows(['read', 'test', 'build', 'verify'], mk), highlight: !on(1) }) +
        D.Person({ x: N.you.x, y: N.you.y, role: 'engineer', face: 'right', highlight: on(2) }) +
        D.Gate({ x: N.gate.x, y: N.gate.y, state: on(1) && lt > L[1] + 1.4 ? 'open' : 'closed', highlight: on(1) && !on(2) }) +
        fade(D.Model({ x: N.ai.x, y: N.ai.y, label: 'AI', mat: 'orange' }), inA(lt, L[1]));
      var over = above(N.card, 'the method', on(1) ? 'plain' : 'mint', 60) + name(N.you, 'you') +
        fade(P({ x: N.gate.x - 4, y: N.gate.y - 50, text: 'read every line', tone: 'mint' }), inA(lt, L[1] + .4)) +
        fade(name(N.ai, 'the assistant'), inA(lt, L[1]));
      over += rail('Read first · test first · build small · verify out loud', 'ink', inA(lt, .3));
      over += col([['you: the design and the review', 'violet'], ['the assistant: it types', 'sand']], 240, 60, lt, L[2] + .3, .9);
      var pk = loop(Lk.ag.pts, lt, L[1] + .2, 99, 1, 'mine', false, .8) + loop(Lk.gy.pts, lt, L[1] + 1.4, 99, 1, 'mine', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ac: D.Connect(E.ai, E.code, { variant: 'solid' }), cl: D.Connect(E.code, E.lens, { variant: 'solid' }) };
      var ents = D.Model({ x: E.ai.x, y: E.ai.y, label: 'AI', mat: 'orange', highlight: on(1) && !on(2) }) +
        D.App({ x: E.code.x, y: E.code.y, highlight: !on(1) }) +
        D.Lens({ x: E.lens.x, y: E.lens.y, highlight: on(2) });
      var over = name(E.ai, 'the assistant') + name(E.code, 'your code') + name(E.lens, 'your review');
      over += rail('Where does it help? Where does it hurt?', 'violet', inA(lt, .3));
      over += col([['helps: boilerplate', 'mint'], ['helps: test data', 'mint'], ['helps: syntax you know', 'mint']], 220, -110, lt, L[1] + .2, .7);
      over += col([['hurts: code you cannot explain', 'danger'], ['hurts: an unchecked version', 'danger']], 220, 0, lt, L[2] + .3, 1.2);
      over += rail('One sentence per line, or rewrite it', 'ink', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.ac.pts, lt, .5, 99, 1.1, 'mine', false, .7) + loop(Lk.cl.pts, lt, L[2] + .2, 99, 1, 'mine', false, .7);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(M.who, M.you, { variant: 'solid' }), yc: D.Connect(M.you, M.code, { variant: 'solid' }) };
      var ents = D.Person({ x: M.who.x, y: M.who.y, role: 'teacher', face: 'right', highlight: !on(1) }) +
        D.Person({ x: M.you.x, y: M.you.y, role: 'engineer', face: 'right', highlight: on(1) }) +
        D.App({ x: M.code.x, y: M.code.y, highlight: on(2) });
      var over = name(M.who, 'interviewer') + name(M.you, 'you, the driver') + name(M.code, 'your code');
      over += rail('The round grades the driver, never the navigator', 'violet', inA(lt, .3));
      over += col([['read the task', 'mint'], ['write a test', 'mint'], ['build small', 'mint'], ['verify out loud', 'mint']], 230, -110, lt, L[1] + .2, .5);
      over += rail('Check every version · explain every line', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: an agent that loops forever', 'sand']], 230, 72, lt, L[3] + .3);
      var pk = loop(Lk.wy.pts, lt, .5, 99, 1.1, 'req', false, 1) + loop(Lk.yc.pts, lt, L[1] + .3, 99, 1, 'mine', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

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
