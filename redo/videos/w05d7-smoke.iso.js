/* House 3D frames for "Switching models, and reading the smoke test" (w05d7-smoke).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the librarian in the open-book exam: a quick check asks only whether the right book came, and never reads the essay. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Claude answers the late fee', split: 'Two separate settings', limit: 'The local context limit', books: 'The librarian, again', smoke: 'Eight questions', read: 'Reading a miss', keep: 'Keep the questions', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the customer -(V)-> the index embeddings -(U)-> the index -(V)-> the chat model, nine cells a hop
  var Sx = { cust: G.person(-280, 28), emb: G.embedder(-154, -35), idx: G.vdb(-28, 28), llm: G.model(98, -35) };
  // the top-k chunks -(V)-> the context tray -(V)-> the local model
  var Lm = { idx: G.vdb(-266, 119), tray: G.budget(-98, 35, 10), llm: G.model(70, -49) };
  // the librarian -(V)-> the quick check; the librarian -(U)-> the student -(V)-> the essay
  var Bk = { lib: G.person(-252, -14), chk: G.lens(-112, -84), stu: G.person(-112, 56), essay: G.form(28, -14) };
  // the questions -(U)-> retrieve -(V)-> the results
  var Sk = { qs: G.table(-252, -14, 8, 2), app: G.app(-112, 56), res: G.table(28, -14, 8, 2) };
  // retrieve -(U)-> the results -(V)-> a close read; the minimum score -(V)-> the results
  var Rr = { app: G.app(-252, -14), res: G.table(-112, 56, 8, 2), lens: G.lens(28, -14), g: G.gauge(-252, 126) };
  // the advice -(U)-> a test set; the eight questions -(V)-> a test set
  var Kp = { ant: G.docs(-252, -14), set: G.ledger(-112, 56), qs: G.form(-252, 126) };
  var EIGHT = ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'];

  // the split layout; o: names and highlights
  function split(lt, o) {
    var a = D.Connect(Sx.cust, Sx.emb, {}), b = D.Connect(Sx.emb, Sx.idx, {}), c = D.Connect(Sx.idx, Sx.llm, {});
    var ents = D.Person({ x: Sx.cust.x, y: Sx.cust.y, role: 'customer', face: 'right' }) + D.Embedder({ x: Sx.emb.x, y: Sx.emb.y, highlight: o.he }) +
      fade(D.VectorDB({ x: Sx.idx.x, y: Sx.idx.y, highlight: o.hi }), o.ia == null ? 1 : o.ia) + D.Model({ x: Sx.llm.x, y: Sx.llm.y, glow: true, highlight: o.hm });
    var over = name(Sx.cust, 'A customer', 'user') + name(Sx.emb, o.en || 'Embeddings: Ollama') + name(Sx.idx, 'The index', 'database') + name(Sx.llm, 'Chat: Claude');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.5, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg + c.svg, ents: ents, over: over, packets: pk };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = split(lt, { hm: lt < L[1], hi: lt >= L[1] });
      var over = r.over + say(-262, -100, 'Can you waive my late fee?', inA(lt, f(0, .6)));
      over += col(0, 'provider: Claude', 'violet', inA(lt, f(0, .5)));
      over += col(1, 'the answer reads differently', 'sand', inA(lt, f(1, .1)));
      over += col(3, 'and the sources?', 'violet', inA(lt, f(1, .6)));
      return { links: r.links, ents: r.ents, packets: r.packets, over: over };
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, oai = lt >= f(3, .35);
      var re = lt >= f(3, .35) && lt < f(3, .6);
      var r = split(lt, { he: (lt >= L[1] && lt < f(1, .5)) || (lt >= L[2] && lt < f(2, .5)) || oai, hi: lt >= L[1] && lt < f(1, .5), hm: (lt >= f(1, .5) && lt < L[2]) || (lt >= f(2, .5) && lt < L[3]),
        ia: re ? .2 : (oai ? .2 + .8 * inA(lt, f(3, .6)) : 1), en: oai ? 'Embeddings: OpenAI' : 'Embeddings: Ollama' });
      var over = r.over;
      over += col(0, 'sources and scores: the same', 'mint', inA(lt, f(0, .2)), 'check');
      over += col(1, 'chat, embeddings: 2 settings', 'violet', inA(lt, f(0, .6)));
      over += col(3, 'the index picks the embedder', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'provider picks the chat model', 'sand', inA(lt, f(1, .6)));
      over += col(5, 'only the words change', 'mint', inA(lt, f(2, .6)), 'check');
      over += col(7, 'to OpenAI: rebuild the index', 'danger', inA(lt, f(3, .2)));
      over += col(8, 'then tune MIN_SCORE again', 'danger', inA(lt, f(3, .7)));
      return { links: r.links, ents: r.ents, packets: r.packets, over: over };
    },

    limit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= L[2], raised = lt >= f(3, .2);
      var cap = raised ? 12 : 10, tray = G.budget(Lm.tray.x, Lm.tray.y, cap);
      var a = D.Connect(Lm.idx, tray, {}), b = D.Connect(tray, Lm.llm, {});
      var parts = lt < L[1] ? [] : [{ n: big ? 10 : 2, label: big ? '20 chunks' : '4 chunks', mat: 'blue' }, { n: 1, label: 'rules', mat: 'purple' }];
      var ents = D.VectorDB({ x: Lm.idx.x, y: Lm.idx.y, highlight: lt >= L[1] && lt < L[3] }) + D.Budget({ x: tray.x, y: tray.y, cap: cap, parts: parts, highlight: lt < L[1] || raised }) +
        D.Model({ x: Lm.llm.x, y: Lm.llm.y, glow: true, mat: big && !raised ? 'orange' : 'blue' });
      var over = name(Lm.idx, big ? 'Top 20 chunks' : 'Top 4 chunks', 'database') + name(tray, raised ? 'A raised limit' : 'The context: 4,000', 'clock') + name(Lm.llm, 'Ollama, local');
      over += col(0, 'about 4,000 tokens by default', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'under 24 GB of GPU memory', 'sand', inA(lt, f(0, .7)));
      over += col(3, '4 chunks: about 800 tokens', 'mint', inA(lt, f(1, .4)), 'check');
      over += col(4, 'plus the rules and question', 'plain', inA(lt, f(1, .75)));
      over += col(5, '20 chunks: about 4,000 tokens', 'danger', inA(lt, f(2, .25)));
      over += col(6, 'llamacpp runner: cut, no warning', 'danger', inA(lt, f(2, .7)));
      over += col(7, 'raise it: the context slider', 'mint', inA(lt, f(3, .2)), 'check');
      over += col(8, 'then ollama ps: context', 'plain', inA(lt, f(3, .65)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, big && !raised ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    books: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(2, .2), many = lt >= L[3];
      var a = D.Connect(Bk.lib, Bk.chk, {}), b = D.Connect(Bk.lib, Bk.stu, {}), c = D.Connect(Bk.stu, Bk.essay, {});
      var ents = D.Person({ x: Bk.lib.x, y: Bk.lib.y, role: 'librarian', face: 'right', hold: many ? 'books' : 'book', highlight: lt < L[1] || many }) +
        fade(D.Lens({ x: Bk.chk.x, y: Bk.chk.y, highlight: lt >= L[1] && lt < L[3] }), .3 + .7 * inA(lt, L[1])) +
        D.Person({ x: Bk.stu.x, y: Bk.stu.y, role: 'student', face: 'right', hold: 'book' }) +
        fade(D.Form({ x: Bk.essay.x, y: Bk.essay.y, title: 'Essay', rows: [{}, {}, {}], mat: 'orange' }), lt >= L[1] && lt < f(2, .5) ? .45 : 1);
      var over = name(Bk.lib, map ? 'Expected doc in the hits?' : 'The librarian', 'user', 'plain', -44) + fade(name(Bk.chk, map ? 'The smoke test' : 'A quick check', null, 'plain', 22), inA(lt, L[1])) +
        name(Bk.stu, 'The student', 'user') + name(Bk.essay, map ? 'The answer' : 'The essay');
      over += col(0, 'the open-book exam', 'plain', inA(lt, f(0, .4)));
      over += col(1, 'the right book?', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(2, 'the essay: not read', 'sand', inA(lt, f(1, .7)));
      over += col(4, 'right book: the expected doc', 'violet', inA(lt, f(2, .3)));
      over += col(5, 'essay: the answer', 'violet', inA(lt, f(2, .55)));
      over += col(6, 'quick check: the smoke test', 'violet', inA(lt, f(2, .8)));
      over += col(8, 'up to 4 chunks, 1 must match', 'danger', inA(lt, f(3, .5)));
      var pk = (lt >= L[1] ? loop(a.pts, lt, L[1] + .2, 99, 1.3, 'msg', false, 'rect') : '') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    smoke: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = Math.min(8, Math.floor(Math.max(0, lt - f(0, .3)) / .5));
      var a = D.Connect(Sk.qs, Sk.app, {}), b = D.Connect(Sk.app, Sk.res, {});
      var st = EIGHT.map(function (s, i) { return i < k ? s : ''; });
      var ents = D.Table({ x: Sk.qs.x, y: Sk.qs.y, rows: 8, cols: 2, hl: lt >= L[1] && lt < L[2] ? [7] : (k < 8 ? [k] : []), highlight: lt < L[1] }) + D.App({ x: Sk.app.x, y: Sk.app.y }) +
        D.Table({ x: Sk.res.x, y: Sk.res.y, rows: 8, cols: 2, status: st, hl: lt >= L[1] && lt < L[2] ? [7] : [], highlight: lt >= L[2] });
      var over = name(Sk.qs, '8 questions', 'file') + name(Sk.app, 'retrieve()') + name(Sk.res, 'Expected doc back?');
      over += col(0, '8 questions, each with a doc', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'did that doc come back?', 'violet', inA(lt, f(0, .6)));
      over += col(3, 'the last one: off-topic', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'it expects no sources', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'pass: expected doc in the hits', 'mint', inA(lt, f(2, .3)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1, 'req') + loop(b.pts, lt, .8, 99, 1, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, high = lt >= f(3, .35);
      var a = D.Connect(Rr.app, Rr.res, {}), b = D.Connect(Rr.res, Rr.lens, {}), c = D.Connect(Rr.g, Rr.res, {});
      var st = high ? ['bad', 'bad', 'bad', 'bad', 'bad', 'bad', 'bad', 'ok'] : ['ok', 'bad', 'ok', 'ok', 'ok', 'ok', 'ok', lt >= L[1] ? 'bad' : 'ok'];
      var hl = lt < L[1] ? [1] : (lt < L[2] ? [7] : []);
      var ents = D.App({ x: Rr.app.x, y: Rr.app.y, highlight: lt < L[1] }) + D.Table({ x: Rr.res.x, y: Rr.res.y, rows: 8, cols: 2, status: st, hl: hl }) +
        D.Lens({ x: Rr.lens.x, y: Rr.lens.y, highlight: lt >= L[2] && lt < L[3] }) + D.Gauge({ x: Rr.g.x, y: Rr.g.y, value: high ? .9 : (lt >= L[1] ? .2 : .5), highlight: (lt >= L[1] && lt < L[2]) || high });
      var over = name(Rr.app, 'retrieve()') + name(Rr.res, 'Smoke test results') + name(Rr.lens, 'Read each answer') + name(Rr.g, high ? 'MIN_SCORE: 0.9' : 'MIN_SCORE');
      over += col(0, 'real question missed?', 'danger', inA(lt, f(0, .15)));
      over += col(1, 'its chunk scored too low', 'sand', inA(lt, f(0, .45)));
      over += col(2, 'check it with retrieve', 'plain', inA(lt, f(0, .75)));
      over += col(4, 'off-topic missed?', 'danger', inA(lt, f(1, .2)));
      over += col(5, 'MIN_SCORE is too low', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'a pass: wrong or uncited?', 'danger', inA(lt, f(2, .3)));
      over += col(7, 'read every answer too', 'mint', inA(lt, f(2, .75)), 'check');
      over += col(8, 'too high: like a broken bot', 'danger', inA(lt, f(3, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.2, 'msg', false, 'rect') + loop(c.pts, lt, .6, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    keep: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Kp.ant, Kp.set, {}), b = D.Connect(Kp.qs, Kp.set, {});
      var ents = D.Docs({ x: Kp.ant.x, y: Kp.ant.y, highlight: lt < L[1] }) + D.Form({ x: Kp.qs.x, y: Kp.qs.y, title: '8 questions', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], mat: 'green', highlight: lt >= L[1] }) +
        fade(D.Ledger({ x: Kp.set.x, y: Kp.set.y, rows: 8, highlight: lt >= f(1, .5) }), .35 + .65 * inA(lt, f(1, .5)));
      var over = name(Kp.ant, 'Anthropic: RAG tests', 'file', 'plain', -44) + name(Kp.qs, 'Keep these', 'check') + fade(name(Kp.set, 'A test set, later'), inA(lt, f(1, .5)));
      over += col(0, 'Anthropic: always run evals', 'violet', inA(lt, f(0, .35)), 'file');
      over += col(1, 'on your own use case', 'violet', inA(lt, f(0, .7)));
      over += col(3, 'keep these 8 questions', 'mint', inA(lt, f(1, .15)), 'check');
      over += col(4, 'later: a proper test set', 'sand', inA(lt, f(1, .55)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .2, 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = split(lt, { he: lt >= L[1] && lt < f(1, .4), hi: lt >= L[1] && lt < f(1, .4), hm: lt >= f(1, .4) && lt < L[2] });
      var over = r.over + say(-262, -100, 'Can you waive my late fee?', inA(lt, f(0, .05)));
      over += col(0, 'the words: changed', 'sand', inA(lt, f(0, .45)));
      over += col(1, 'the sources: the same', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'the index pins the embeddings', 'violet', inA(lt, f(1, .1)));
      over += col(4, 'provider picks the chat model', 'violet', inA(lt, f(1, .35)));
      over += col(5, 'smoke test: retrieval only', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'so read the answers too', 'mint', inA(lt, f(1, .8)), 'check');
      over += col(8, 'next: shrinking vectors', 'plain', inA(lt, f(2, .4)));
      return { links: r.links, ents: r.ents, packets: r.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
