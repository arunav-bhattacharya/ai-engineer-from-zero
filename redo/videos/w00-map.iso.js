/* House 3D frames for "The map, one box at a time" (w00-map).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso
   (the build-up order is a Stack, which counts as iso).
   The map is the lesson stage, 2 cells to the left: the one call runs up the V axis, Customer -V(10)-> Your app -V(10)-> the model
   -V(10)-> Traces; across it, along U: Your docs -U(10)-> Your app -U(10)-> Tools, and Your examples -U(10)-> the model -U(10)-> Evals.
   The analogy floor: the library -U(8)-> the new hire -V(10)-> your company (a cut link). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', call: 'One call in the middle', alone: 'The model alone', hire: 'A brilliant new hire',
    build: 'One box at a time', 'break': 'Where the picture breaks', order: 'Build up in order', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 170 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var during = function (lt, a, b) { return inA(lt, a) * (b == null ? 1 : outA(lt, b)); };
  var RX = 286, RY = [-112, -78, -44, -10];

  // the map (top-face centres on grid nodes)
  var M = { cust: G.person(-280, 112), app: G.app(-140, 42), llm: G.model(0, -28), trace: G.ledger(140, -98),
    vdb: G.vdb(-280, -28), tool: G.tool(0, 112), ex: G.docs(-140, -98), evals: G.gate(140, 42) };
  var NAMES = { cust: 'Customer', app: 'Your app', llm: 'The model', trace: 'Traces', vdb: 'RAG: your docs', tool: 'Tools', ex: 'Your examples', evals: 'Evals' };
  // the team of the first scene, along U
  var A = { boss: G.person(-224, 28), t1: G.person(28, -28), t2: G.person(112, 14), t3: G.person(196, 56) };
  // the analogy floor
  var H = { shelf: G.shelf(-196, -14), hire: G.person(-84, 42), co: G.docs(56, -28) };

  // o: show {key: true}, hi {key: true}, names {key: text}, solid {link: true}
  function map(lt, o) {
    var s = o.show, h = o.hi || {}, nm = Object.assign({}, NAMES, o.names || {}), k = {};
    if (s.cust) k.ca = D.Connect(M.cust, M.app, { heads: 'both' });
    k.al = D.Connect(M.app, M.llm, { heads: 'both' });
    if (s.vdb) k.va = D.Connect(M.app, M.vdb, { heads: 'both' });
    if (s.tool) k.at = D.Connect(M.app, M.tool, { heads: 'both' });
    if (s.evals) k.le = D.Connect(M.llm, M.evals, {});
    if (s.trace) k.lt = D.Connect(M.llm, M.trace, { variant: 'dashed' });
    if (s.ex) k.el = D.Connect(M.ex, M.llm, { variant: 'dashed' });
    var ents = (s.ex ? D.Docs({ x: M.ex.x, y: M.ex.y, count: 6, highlight: h.ex }) : '') +
      (s.trace ? D.Ledger({ x: M.trace.x, y: M.trace.y, rows: 5, highlight: h.trace }) : '') +
      (s.vdb ? D.VectorDB({ x: M.vdb.x, y: M.vdb.y, highlight: h.vdb }) : '') +
      D.Model({ x: M.llm.x, y: M.llm.y, mat: 'purple', highlight: h.llm, glow: h.llm }) +
      D.App({ x: M.app.x, y: M.app.y, highlight: h.app }) +
      (s.evals ? D.Gate({ x: M.evals.x, y: M.evals.y, state: 'open', highlight: h.evals }) : '') +
      (s.tool ? D.Tool({ x: M.tool.x, y: M.tool.y, mat: 'green', highlight: h.tool }) : '') +
      (s.cust ? D.Person({ x: M.cust.x, y: M.cust.y, role: 'customer', face: 'right', highlight: h.cust }) : '');
    var over = ['cust', 'app', 'llm', 'trace', 'vdb', 'tool', 'ex', 'evals'].map(function (key) {
      return s[key] || key === 'app' || key === 'llm' ? name(M[key], nm[key], null, h[key] ? 'mint' : 'plain') : '';
    }).join('');
    var links = Object.keys(k).map(function (x) { return k[x].svg; }).join('');
    return { k: k, links: links, ents: ents, over: over };
  }
  var CALL = { cust: true };
  var ALL = { cust: true, vdb: true, tool: true, evals: true, trace: true, ex: true };

  var S = {
    ask: function (lt, L) {
      var team = function (i) { return inA(lt, L[1] - .4 + i * .35); };
      var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        fade(D.Person({ x: A.t1.x, y: A.t1.y, role: 'engineer', face: 'left' }), team(0)) +
        fade(D.Person({ x: A.t2.x, y: A.t2.y, role: 'student', face: 'left' }), team(1)) +
        fade(D.Person({ x: A.t3.x, y: A.t3.y, role: 'person', face: 'left' }), team(2));
      var over = name(A.boss, 'Your manager', 'user', lt < L[1] ? 'mint' : 'plain');
      over += chat(-196, -48, 'We want an AI feature by the end of the quarter.', 'person', inA(lt, L[0] + .3));
      over += chat(A.t1.x + 10, A.t1.y - 50, 'a chat assistant?', 'none', inA(lt, L[1] + .3), { tail: 'bl', max: 120 });
      over += chat(A.t2.x + 10, A.t2.y - 50, 'a classifier?', 'none', inA(lt, L[1] + .7), { tail: 'bl', max: 120 });
      over += chat(A.t3.x + 10, A.t3.y - 50, 'an agent?', 'none', inA(lt, L[1] + 1.1), { tail: 'bl', max: 120 });
      over += pill(80, 150, 'nobody draws the same picture', 'sand', inA(lt, L[1] + 1.6));
      over += rail('If the model is the clever part, why is most of the job everything around it?', 'ink', inA(lt, L[2]), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    call: function (lt, L) {
      var p = map(lt, { show: CALL, hi: { app: lt >= L[1] && lt < L[2], llm: lt < L[1] } }), over = p.over;
      over += rail('the middle of the map: one model call', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], '1 · build a prompt', 'violet', inA(lt, L[1]));
      over += pill(RX, RY[1], '2 · send it through an API', 'violet', inA(lt, L[1] + 1));
      over += pill(RX, RY[2], '3 · get an answer back', 'violet', inA(lt, L[1] + 2));
      over += rail('a call your backend knows: retries, rate limits', 'mint', inA(lt, L[2]), 2);
      var c = 4.2, pk = loop(p.k.ca.pts, lt, L[1], 99, c, 'req') + loop(p.k.al.pts, lt, L[1] + 1, 99, c, 'msg') +
        loop(p.k.al.pts, lt, L[1] + 2.1, 99, c, 'back', true) + loop(p.k.ca.pts, lt, L[1] + 3.2, 99, c, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    alone: function (lt, L) {
      var p = map(lt, { show: CALL, hi: { llm: lt < L[3] } }), over = p.over;
      over += rail('one part is new: the model', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'forgets you after every call', 'danger', inA(lt, L[1]));
      over += pill(RX, RY[1], 'never saw your documents', 'danger', inA(lt, L[1] + 1.6));
      over += pill(RX, RY[2], 'sounds sure, still wrong', 'danger', inA(lt, L[2]));
      over += pill(RX, RY[3], 'cannot act: no payment check', 'danger', inA(lt, L[2] + 2));
      over += rail('a demo: one day · real users: much more', 'mint', inA(lt, L[3]), 2);
      return { links: p.links, ents: p.ents, packets: '', over: over };
    },
    hire: function (lt, L) {
      var read = lt >= L[1], gap = lt >= L[2];
      var k = { sh: D.Connect(H.shelf, H.hire, { variant: 'solid' }), hc: D.Connect(H.hire, H.co, { variant: gap ? 'cut' : 'dashed' }) };
      var ents = fade(D.Shelf({ x: H.shelf.x, y: H.shelf.y, highlight: read && !gap }), inA(lt, L[1] - .3)) +
        D.Person({ x: H.hire.x, y: H.hire.y, role: 'student', face: 'right', highlight: lt < L[1] || lt >= L[3] }) +
        D.Docs({ x: H.co.x, y: H.co.y, count: 4, highlight: gap && lt < L[3], dim: !gap });
      var over = fade(name(H.shelf, 'A huge library', null, read && !gap ? 'mint' : 'plain'), inA(lt, L[1] - .3)) +
        name(H.hire, 'A new hire: the model', 'user', lt < L[1] || lt >= L[3] ? 'mint' : 'plain') + name(H.co, 'Your company', 'file', gap && lt < L[3] ? 'mint' : 'plain');
      over += rail('the model: a brilliant new hire with no memory', 'sand', inA(lt, L[0]), 0);
      over += pill(250, RY[0], 'reads a lot, writes well', 'mint', inA(lt, L[1] + .4));
      over += pill(250, RY[1], 'knows nothing about your company', 'danger', inA(lt, L[2]));
      over += pill(250, RY[2], 'every morning: forgets the day before', 'danger', inA(lt, L[2] + 2.2));
      over += rail('What do you give a new hire like that?', 'ink', inA(lt, L[3]), 2);
      var pk = read ? loop(k.sh.pts, lt, L[1] + .2, L[2], 1.2, 'write') : '';
      return { links: (read ? k.sh.svg : '') + k.hc.svg, ents: ents, packets: pk, over: over };
    },
    build: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, now = function (i) { return on(i) && (i === 5 || !on(i + 1)); };
      var show = { cust: true, vdb: on(1), evals: on(2), tool: on(3), trace: on(4), ex: on(5) };
      var p = map(lt, { show: show, hi: { app: now(0), vdb: now(1), evals: now(2), tool: now(3), trace: now(4), ex: now(5), llm: now(5) },
        names: { vdb: 'RAG: your docs', evals: 'Evals', tool: 'Tools', trace: 'Production: traces', ex: 'Fine-tuning: examples' } });
      var over = p.over + pill(-100, -12, 'Prompt', now(0) ? 'mint' : 'violet', inA(lt, L[0]));
      var MAPS = ['the prompt = the task note', 'RAG = the right binder', 'evals = a review of the work', 'tools = requests that your systems run',
        'production = badges and audit logs', 'fine-tuning = a training course'];
      MAPS.forEach(function (m, i) { over += rail(m, 'violet', during(lt, L[i], i < 5 ? L[i + 1] : null), 0); });
      var pk = now(0) ? loop(p.k.al.pts, lt, L[0] + .2, L[1], 1.2, 'msg') : '';
      if (now(1)) pk += loop(p.k.va.pts, lt, L[1] + .3, L[2], 1.1, 'req') + loop(p.k.va.pts, lt, L[1] + 1.5, L[2], 1.1, 'back', true);
      if (now(2)) pk += loop(p.k.le.pts, lt, L[2] + .3, L[3], 1.1, 'msg');
      if (now(3)) pk += loop(p.k.at.pts, lt, L[3] + .3, L[4], 1.1, 'req') + loop(p.k.at.pts, lt, L[3] + 1.5, L[4], 1.1, 'back', true);
      if (now(4)) pk += loop(p.k.lt.pts, lt, L[4] + .3, L[5], 1.1, 'write');
      if (now(5)) pk += loop(p.k.el.pts, lt, L[5] + .3, 99, 1.1, 'write');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    'break': function (lt, L) {
      var ask = lt >= L[2], care = lt >= L[3];
      var p = map(lt, { show: { cust: true, tool: true }, hi: { llm: lt >= L[1] && lt < L[2], app: care, tool: ask && !care } }), over = p.over;
      over += rail('where the picture breaks', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'a new hire learns each day', 'plain', inA(lt, L[1]));
      over += pill(RX, RY[1], 'your chats change nothing', 'danger', inA(lt, L[1] + 1.6));
      over += pill(RX, RY[2], 'the model asks, your code acts', 'violet', inA(lt, L[2] + .8));
      over += pill(RX, RY[3], 'permissions · input checks · logs', 'mint', inA(lt, L[3] + 1));
      var c = 4.4, pk = ask ? loop(p.k.al.pts, lt, L[2] + .2, 99, c, 'req', true) + loop(p.k.at.pts, lt, L[2] + 1.3, 99, c, 'req') +
        loop(p.k.at.pts, lt, L[2] + 2.4, 99, c, 'back', true) + loop(p.k.al.pts, lt, L[2] + 3.5, 99, c, 'msg') : '';
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    order: function (lt, L) {
      var mid = (L[3] + L[4]) / 2;
      var hot = lt < L[2] ? 0 : lt < L[3] ? 3 : lt < mid ? 2 : lt < L[4] ? 1 : 0;
      var wrong = lt < L[2];
      var ents = D.Stack({ x: -150, y: -110, layers: [
        { name: '4 · Fine-tuning: when nothing else works', mat: 'orange', tone: wrong ? 'danger' : 'plain' },
        { name: '3 · Tools: when it must act', mat: 'green' },
        { name: '2 · RAG: when it lacks facts', mat: 'purple' },
        { name: '1 · One clear prompt + 20 test cases', mat: 'blue', tone: lt >= L[2] ? 'mint' : 'plain' }], hot: hot });
      var over = pill(60, 120, 'fanciest first: an agent, a framework, fine-tuning', 'danger', during(lt, L[0], L[2]));
      over += pill(60, 152, 'weeks lost, and no eval set to tell', 'danger', during(lt, L[1], L[2]));
      over += rail('build up in order, from the bottom', 'mint', inA(lt, L[2]), 2);
      over += pill(60, 152, 'measure each step with evals', 'sand', inA(lt, L[3]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var p = map(lt, { show: ALL, hi: { llm: lt >= L[1] && lt < L[2], app: lt >= L[3] } }), over = p.over;
      over += rail('Why is most of the job everything around the model?', 'ink', during(lt, L[0], L[3]), 0);
      over += pill(RX, RY[0] + 50, 'forgets · can be wrong', 'danger', inA(lt, L[1]));
      over += pill(RX, RY[1] + 50, 'cannot act alone', 'danger', inA(lt, L[1] + 1.2));
      over += rail('feed it · let it act · check it · run it', 'violet', during(lt, L[2], L[4]), 2);
      over += rail('next: how a model writes, one token at a time', 'sand', inA(lt, L[4]), 2);
      over += rail('The model is one part. The product is everything around it.', 'mint', inA(lt, L[3]), 0);
      var c = 4.6, ph = function (i) { return L[2] + i * .5; };
      var pk = loop(p.k.ca.pts, lt, ph(0), 99, c, 'req') + loop(p.k.va.pts, lt, ph(1), 99, c, 'req') + loop(p.k.al.pts, lt, ph(2), 99, c, 'msg') +
        loop(p.k.at.pts, lt, ph(3), 99, c, 'req') + loop(p.k.le.pts, lt, ph(4), 99, c, 'msg') + loop(p.k.lt.pts, lt, ph(4), 99, c, 'write') +
        loop(p.k.el.pts, lt, ph(5), 99, c, 'write');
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
