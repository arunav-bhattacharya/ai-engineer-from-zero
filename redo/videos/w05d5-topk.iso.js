/* House 3D frames for "Top-k and a threshold: two knobs" (w05d5-topk).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is two teachers who grade the same essays on different scales; one pass mark cannot fit both. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The weather in Paris', k: 'The first knob: top-k', defaults: 'Every default differs', paris: 'The second knob', grades: 'Two teachers', scales: 'Each model, its own range', pick: 'Pick it from your questions', moral: 'The moral' };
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


  // a customer -(U)-> the help center index -(V)-> the top four chunks
  var Ak = { cust: G.person(-252, -14), vdb: G.vdb(-112, 56), ch: { x: 56, y: -28 } };
  // the index -(U)-> top-k -(V)-> the model
  var Kk = { vdb: G.vdb(-252, -14), fun: G.funnel(-112, 56), llm: G.model(28, -14) };
  // three frameworks, three rows of chunks
  var DF = [{ x: -140, y: -70, n: 3, t: 'LangChain4j: 3' }, { x: -140, y: 14, n: 4, t: 'Spring AI: 4' }, { x: -140, y: 98, n: 5, t: 'Quarkus Easy RAG: 5' }];
  // the index -(V)-> top-k -(U)-> the threshold -(V)-> the model, nine cells a hop
  var Pz = { vdb: G.vdb(-280, 28), fun: G.funnel(-154, -35), gate: G.gate(-28, 28), llm: G.model(98, -35) };
  // teacher one -(U)-> the pass mark; teacher two -(V)-> the pass mark; the pass mark -(V)-> passed essays
  var Gr = { a: G.person(-252, -14), b: G.person(-252, 126), gate: G.gate(-112, 56), out: G.docs(28, -14) };
  // version three -(V)-> its gauge -(U)-> a cut at 0.8; ada -(V)-> its gauge -(V)-> the cut
  var Sc = { e1: G.embedder(-252, -14), g1: G.gauge(-112, -84), e2: G.embedder(-252, 126), g2: G.gauge(-112, 56), gate: G.gate(28, -14) };
  // answerable -(U)-> the cut; unanswerable -(V)-> the cut; the cut -(V)-> the threshold
  var Pk = { yes: G.table(-252, -14, 6, 2), no: G.table(-252, 126, 3, 2), gate: G.gate(-112, 56), out: G.form(28, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ch = G.chunks(Ak.ch.x, Ak.ch.y, 4);
      var a = D.Connect(Ak.cust, Ak.vdb, {}), b = D.Connect(Ak.vdb, ch, {});
      var ents = D.Person({ x: Ak.cust.x, y: Ak.cust.y, role: 'customer', face: 'right', highlight: lt < f(0, .5) }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt >= L[1] && lt < f(1, .5) }) +
        D.Chunks({ x: Ak.ch.x, y: Ak.ch.y, cards: [{ c: BLUE }, { c: GREEN }, { c: ORANGE }, { c: VIOLET }], highlight: lt >= f(1, .5) });
      var over = name(Ak.cust, 'A customer', 'user') + name(Ak.vdb, 'Bill payment docs', 'database') + P({ x: Ak.ch.x + 42, y: Ak.ch.y + 50, text: 'The top 4', tone: 'plain' });
      over += say(-170, -96, 'What is the weather in Paris?', inA(lt, f(0, .6)));
      over += col(1, 'the retriever keeps the top 4', 'plain', inA(lt, f(0, .3)));
      over += col(3, 'the docs: bill payments', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'see what comes back', 'violet', inA(lt, f(1, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    k: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, one = lt >= L[2] && lt < L[3], many = lt >= L[3];
      var a = D.Connect(Kk.vdb, Kk.fun, {}), b = D.Connect(Kk.fun, Kk.llm, { busy: many });
      var ents = D.VectorDB({ x: Kk.vdb.x, y: Kk.vdb.y }) + D.Funnel({ x: Kk.fun.x, y: Kk.fun.y, in: 9, out: one ? 1 : (many ? 7 : 3), highlight: lt < L[2] }) +
        D.Model({ x: Kk.llm.x, y: Kk.llm.y, glow: true, mat: many && lt >= f(3, .6) ? 'orange' : 'blue', highlight: lt >= L[2] });
      var over = name(Kk.vdb, 'The index', 'database') + name(Kk.fun, one ? 'k = 1' : (many ? 'k = 20' : 'Top-k')) + name(Kk.llm, 'The model');
      over += col(0, 'keep the k best chunks', 'violet', inA(lt, f(0, .5)));
      over += col(1, 'miss the answer, or drown it', 'sand', inA(lt, f(1, .5)));
      over += col(3, 'k = 1: one miss, no answer', 'danger', inA(lt, f(2, .3)));
      over += col(4, 'a fee and a cutoff: two docs', 'danger', inA(lt, f(2, .75)));
      over += col(6, 'k = 20: costs more, slower', 'danger', inA(lt, f(3, .3)));
      over += col(7, 'a wrong chunk, sounding right', 'danger', inA(lt, f(3, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, many ? 2 : 1.3, many && lt >= f(3, .6) ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    defaults: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ents = '', over = '';
      DF.forEach(function (r, i) {
        var a = inA(lt, f(0, .2 + .25 * i)), cs = [];
        for (var k = 0; k < r.n; k++) cs.push({ c: [BLUE, GREEN, ORANGE, VIOLET, BLUE][k] });
        ents += fade(D.Chunks({ x: r.x, y: r.y, cards: cs, highlight: lt >= L[3] && i < 2 }), .25 + .75 * a);
        over += fade(P({ x: -300, y: r.y + 44, text: r.t, tone: 'plain' }), a);
      });
      over += col(0, 'a default for each framework', 'plain', inA(lt, f(0, .3)));
      over += col(2, 'Anthropic: top 20 beat top 5', 'violet', inA(lt, f(1, .4)), 'file');
      over += col(3, 'after a rerank of 150', 'violet', inA(lt, f(1, .8)));
      over += col(5, 'bank reports: 1 chunk did well', 'sand', inA(lt, f(2, .5)), 'file');
      over += col(7, 'start at 3 to 5, short chunks', 'mint', inA(lt, f(3, .3)), 'check');
      over += col(8, 'then measure on your questions', 'mint', inA(lt, f(3, .7)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    paris: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, th = inA(lt, L[3]), shut = lt >= f(3, .45);
      var a = D.Connect(Pz.vdb, Pz.fun, {}), b = D.Connect(Pz.fun, Pz.gate, {}), c = D.Connect(Pz.gate, Pz.llm, { variant: shut ? 'off' : 'solid' });
      var ents = D.VectorDB({ x: Pz.vdb.x, y: Pz.vdb.y }) + D.Funnel({ x: Pz.fun.x, y: Pz.fun.y, in: 7, out: 4, highlight: lt < L[1] }) +
        fade(D.Gate({ x: Pz.gate.x, y: Pz.gate.y, state: shut ? 'closed' : 'open', highlight: lt >= L[3] }), .25 + .75 * th) +
        D.Model({ x: Pz.llm.x, y: Pz.llm.y, glow: true, mat: lt >= L[1] && !shut ? 'orange' : 'blue', highlight: lt >= L[1] && lt < L[2] });
      var over = name(Pz.vdb, 'The index', 'database') + name(Pz.fun, 'Top 4, always') + fade(name(Pz.gate, 'A threshold'), .25 + .75 * th) + name(Pz.llm, 'The model');
      over += col(0, 'k chunks, even all bad ones', 'danger', inA(lt, f(0, .5)));
      over += col(1, 'the model answers from them', 'danger', inA(lt, f(1, .5)));
      over += col(3, 'LangChain4j minScore: 0', 'plain', inA(lt, f(2, .3)), 'file');
      over += col(4, 'Spring AI threshold: 0.0', 'plain', inA(lt, f(2, .6)), 'file');
      over += col(5, 'both: accept everything', 'danger', inA(lt, f(2, .85)));
      over += col(7, 'drop each chunk scored too low', 'mint', inA(lt, f(3, .3)), 'check');
      over += say(56, -112, 'I do not know.', inA(lt, f(3, .75)), 'good', 'bl');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'poison', false, 'rect') + (shut ? '' : loop(c.pts, lt, 1.7, 99, 1.3, 'poison', false, 'rect'));
      return { links: a.svg + b.svg + fade(c.svg, 1), ents: ents, packets: pk, over: over };
    },

    grades: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, mark = lt >= L[2];
      var a = D.Connect(Gr.a, Gr.gate, {}), b = D.Connect(Gr.b, Gr.gate, {}), c = D.Connect(Gr.gate, Gr.out, {});
      var ents = D.Person({ x: Gr.a.x, y: Gr.a.y, role: 'teacher', face: 'right', highlight: lt >= L[1] && lt < f(1, .5) }) + D.Person({ x: Gr.b.x, y: Gr.b.y, role: 'teacher', face: 'right', highlight: lt >= f(1, .5) && lt < L[2] }) +
        D.Gate({ x: Gr.gate.x, y: Gr.gate.y, state: 'open', highlight: mark && lt < L[3] }) + D.Docs({ x: Gr.out.x, y: Gr.out.y, count: mark ? 10 : '' });
      var over = name(Gr.a, 'Mostly 80 or more', 'user') + name(Gr.b, 'Mostly about 45', 'user') + name(Gr.gate, 'Pass mark: 80') + name(Gr.out, 'Passed essays', 'file');
      over += col(0, 'two teachers, the same essays', 'plain', win(lt, f(0, .5), L[3]));
      over += col(1, 'the first teacher: fits', 'mint', win(lt, f(2, .3), L[3]), 'check');
      over += col(2, 'the second: almost all fail', 'danger', win(lt, f(2, .7), L[3]));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3]));
      over += col(0, 'the teacher = the model', 'violet', inA(lt, f(3, .3)));
      over += col(1, 'the grade = the score', 'violet', inA(lt, f(3, .6)));
      over += col(2, 'the pass mark = the threshold', 'violet', inA(lt, f(3, .85)));
      over += col(4, 'a score has no fixed meaning', 'danger', inA(lt, f(4, .4)));
      over += col(5, '0.45 is not 45% relevant', 'danger', inA(lt, f(4, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + loop(b.pts, lt, .7, 99, 1.3, mark ? 'poison' : 'msg', false, 'rect') + (mark ? loop(c.pts, lt, L[2] + .5, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    scales: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, un = lt >= L[1] && lt < f(1, .5), ada = inA(lt, f(1, .5)), cut = lt >= L[2];
      var a = D.Connect(Sc.e1, Sc.g1, {}), b = D.Connect(Sc.g1, Sc.gate, {}), c = D.Connect(Sc.e2, Sc.g2, {}), d = D.Connect(Sc.g2, Sc.gate, {});
      var ents = D.Embedder({ x: Sc.e1.x, y: Sc.e1.y, mat: 'blue' }) + D.Gauge({ x: Sc.g1.x, y: Sc.g1.y, value: un ? .2 : .45, highlight: lt < L[2] && !ada }) +
        fade(D.Embedder({ x: Sc.e2.x, y: Sc.e2.y, mat: 'orange' }) + D.Gauge({ x: Sc.g2.x, y: Sc.g2.y, value: .85, highlight: ada >= 1 && lt < L[2] }), .3 + .7 * ada) +
        fade(D.Gate({ x: Sc.gate.x, y: Sc.gate.y, state: 'open', highlight: cut }), .3 + .7 * inA(lt, L[2]));
      var over = name(Sc.e1, 'OpenAI v3 models', null, 'plain', -14) + name(Sc.g1, un ? 'Unrelated: 0.20' : 'Related: 0.45') + fade(name(Sc.e2, 'ada-002', null, 'plain', -14) + name(Sc.g2, 'About 0.85'), .3 + .7 * ada) +
        fade(name(Sc.gate, 'A cut at 0.8'), .3 + .7 * inA(lt, L[2]));
      over += col(0, 'each model: its own range', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'v3, related words: 0.45', 'violet', inA(lt, f(0, .75)));
      over += col(2, 'v3, unrelated words: 0.20', 'violet', inA(lt, f(1, .3)));
      over += col(3, 'ada-002, same words: 0.85', 'violet', inA(lt, f(1, .75)));
      over += col(5, 'a cut at 0.8 for ada-002', 'sand', inA(lt, f(2, .3)));
      over += col(6, 'on v3: drops almost all', 'danger', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + (cut ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'poison') + loop(d.pts, lt, L[2] + .6, 99, 1.3, 'mine') : '') + (ada >= 1 ? loop(c.pts, lt, f(1, .6), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg + d.svg, .3 + .7 * inA(lt, L[2])) + fade(c.svg, .3 + .7 * ada), ents: ents, packets: pk, over: over };
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rec = lt >= L[1], ov = lt >= L[4];
      var a = D.Connect(Pk.yes, Pk.gate, {}), b = D.Connect(Pk.no, Pk.gate, {}), c = D.Connect(Pk.gate, Pk.out, { variant: ov ? 'dashed' : 'solid' });
      var ents = D.Table({ x: Pk.yes.x, y: Pk.yes.y, rows: 6, cols: 2, status: rec ? ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'] : [], highlight: lt < f(0, .6) }) +
        D.Table({ x: Pk.no.x, y: Pk.no.y, rows: 3, cols: 2, status: rec ? ['bad', 'bad', 'bad'] : [], highlight: lt >= f(0, .6) && lt < L[1] }) +
        D.Gate({ x: Pk.gate.x, y: Pk.gate.y, state: 'open', highlight: lt >= L[2] && lt < L[4] }) +
        D.Form({ x: Pk.out.x, y: Pk.out.y, title: ov ? 'No clean cut' : 'Threshold', rows: ov ? [{ label: 'top-k', mark: 'ok' }, { label: 'prompt rule', mark: 'ok' }] : [{ label: '0.55', mark: lt >= f(2, .7) ? 'ok' : null }], mat: ov ? 'orange' : 'green' });
      var over = name(Pk.yes, 'Your docs answer', 'file', 'plain', -14) + name(Pk.no, 'They do not', 'file') + name(Pk.gate, 'Between the groups') + name(Pk.out, ov ? 'Groups overlap' : 'Your cut', 'file', ov ? 'danger' : 'mint');
      over += col(0, '20 to 50 answerable questions', 'plain', inA(lt, f(0, .4)));
      over += col(1, '10 that your docs cannot', 'plain', inA(lt, f(0, .8)));
      over += col(2, 'record each best score', 'violet', inA(lt, f(1, .4)));
      over += col(4, 'answerable: 0.62 to 0.81', 'mint', inA(lt, f(2, .2)));
      over += col(5, 'the others: 0.31 to 0.48', 'danger', inA(lt, f(2, .5)));
      over += col(6, 'a cut near 0.55', 'violet', inA(lt, f(2, .8)), 'check');
      over += col(7, 'new model: do it again', 'sand', inA(lt, f(3, .4)));
      over += col(9, 'top-k, plus a firm prompt rule', 'mint', inA(lt, f(4, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + loop(b.pts, lt, .7, 99, 1.3, 'poison') + loop(c.pts, lt, 1.2, 99, 1.3, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shut = lt >= L[1];
      var a = D.Connect(Pz.vdb, Pz.fun, {}), b = D.Connect(Pz.fun, Pz.gate, {}), c = D.Connect(Pz.gate, Pz.llm, { variant: shut ? 'off' : 'solid' });
      var ents = D.VectorDB({ x: Pz.vdb.x, y: Pz.vdb.y }) + D.Funnel({ x: Pz.fun.x, y: Pz.fun.y, in: 7, out: 4, highlight: lt >= f(1, .1) && lt < f(1, .4) }) +
        fade(D.Gate({ x: Pz.gate.x, y: Pz.gate.y, state: shut ? 'closed' : 'open', highlight: lt >= f(1, .4) && lt < L[2] }), shut ? 1 : .3) + D.Model({ x: Pz.llm.x, y: Pz.llm.y, glow: true, mat: shut ? 'blue' : 'orange' });
      var over = name(Pz.vdb, 'The index', 'database') + name(Pz.fun, 'k: how many') + fade(name(Pz.gate, 'Threshold: how weak'), shut ? 1 : .3) + name(Pz.llm, 'The model');
      over += col(0, 'no threshold: 4 chunks anyway', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'k decides how many', 'violet', inA(lt, f(1, .2)));
      over += col(3, 'the threshold: how weak', 'violet', inA(lt, f(1, .5)));
      over += col(4, 'set both from your questions', 'mint', inA(lt, f(1, .8)), 'check');
      over += rail('Next: trace one doc through ingest', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'poison', false, 'rect') + (shut ? '' : loop(c.pts, lt, 1.7, 99, 1.3, 'poison', false, 'rect'));
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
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
