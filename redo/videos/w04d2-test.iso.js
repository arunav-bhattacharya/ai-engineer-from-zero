/* House 3D frames for "How many examples? Run a small test" (w04d2-test).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The sources point different ways at a signpost; a small test on a refund-reason tagger settles it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'How many examples?', sources: 'Five sources', why: 'Why they disagree', split: 'Split first', zero: 'Zero-shot, and the misses',
    aim: 'Examples aimed at the misses', few: 'Few-shot, same test', noise: 'Watch the noise', dynamic: 'Dynamic few-shot', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // you -(U)-> the signpost; a stopwatch stands apart
  var Sg = { you: G.person(-252, -14), post: G.signpost(-112, 56), watch: G.stopwatch(56, -28) };
  function post(lt, on, o) {
    var l = D.Connect(Sg.you, Sg.post, {});
    var ents = D.Person({ x: Sg.you.x, y: Sg.you.y, role: 'engineer', face: 'right', highlight: o.hiYou }) +
      D.Signpost({ x: Sg.post.x, y: Sg.post.y, highlight: true, arms: [{ dir: 'V', label: 'none', on: on === 0 }, { dir: '-U', label: '3 to 5', on: on === 1 }, { dir: 'U', label: '12+', on: on === 2 }] });
    var over = name(Sg.you, 'You', 'user') + name(Sg.post, 'How many examples?');
    return { l: l, links: l.svg, ents: ents, over: over };
  }
  // 24 labeled messages -(V)-> the example pool, -(U)-> the test set
  var Sp = { all: G.docs(-252, 56), pool: G.docs(-112, -14), test: G.table(-112, 126, 4, 4) };
  // the examples -(U)-> the model <-(V)- the test messages; the model -(V)-> the results
  var R = { ex: G.form(-252, -14), test: G.docs(-252, 126), llm: G.model(-112, 56), res: G.table(28, -14, 8, 2) };
  function run(o) {
    var t = D.Connect(R.test, R.llm, {}), r = D.Connect(R.llm, R.res, {}), e = o.ex ? D.Connect(R.ex, R.llm, {}) : null;
    var ents = (o.ex ? D.Form({ x: R.ex.x, y: R.ex.y, title: '<examples>', rows: o.ex, mat: 'purple', highlight: o.hiEx }) : '') +
      D.Docs({ x: R.test.x, y: R.test.y, count: 16, highlight: o.hiTest }) + D.Model({ x: R.llm.x, y: R.llm.y, glow: true }) +
      D.Table({ x: R.res.x, y: R.res.y, rows: 8, cols: 2, status: o.status, hl: o.hl, highlight: o.hiRes });
    var over = (o.ex ? name(R.ex, 'Three examples', 'file') : '') + name(R.test, 'Test set: 16 messages', 'file') + name(R.llm, 'The model') + name(R.res, o.resName || 'Results', 'file');
    return { t: t, r: r, e: e, links: t.svg + r.svg + (e ? e.svg : ''), ents: ents, over: over };
  }
  function marks(nBad, upto) { var s = []; for (var i = 0; i < 8; i++) s.push(i < upto ? (i >= 8 - nBad ? 'bad' : 'ok') : null); return s; }
  var EX3 = [{ label: 'cancelled $' }, { label: 'wrong amt' }, { label: 'other' }];
  // the pool -(U)-> the examples block -(V)-> the model
  var Am = { pool: G.docs(-252, -14), ex: G.form(-112, 56), llm: G.model(28, -14) };
  // a new input -(U)-> the embedder -(V)-> the vector store of pool examples
  var Dy = { input: G.docs(-252, -14), emb: G.embedder(-112, 56), db: G.vdb(28, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var on = lt >= L[1] && lt < f(1, .45) ? 1 : lt >= f(1, .45) && lt < L[2] ? 0 : -1;
      var c = post(lt, on, { hiYou: lt < L[1] });
      var over = c.over + rail('Good sources give different answers', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'Anthropic: 3 to 5', 'violet', inA(lt, L[1] + .2), 'file');
      over += pill(COL(2).x, COL(2).y, 'DeepSeek-R1: examples hurt', 'danger', inA(lt, f(1, .5)), 'file');
      over += rail('Who is right? Pause, and make a guess.', 'violet', inA(lt, L[2] + .2));
      var pk = loop(c.l.pts, lt, .4, 99, 1.4, 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    sources: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var on = lt >= L[4] ? 2 : lt >= L[3] ? 0 : lt >= L[2] ? -1 : lt >= L[1] ? 0 : lt >= L[0] ? 1 : -1;
      var c = post(lt, on, {});
      var over = c.over;
      over += pill(COL(0).x, COL(0).y, 'Anthropic: 3 to 5', 'violet', inA(lt, f(0, .5)), 'file');
      over += pill(COL(1).x, COL(1).y, 'OpenAI: zero-shot first', 'violet', inA(lt, L[1] + .3), 'file');
      over += pill(COL(2).x, COL(2).y, 'GPT-6: only for a real need', 'violet', inA(lt, L[2] + .4), 'file');
      over += pill(COL(3).x, COL(3).y, 'DeepSeek-R1: examples hurt', 'danger', inA(lt, L[3] + .4), 'file');
      over += pill(COL(4).x, COL(4).y, 'describe the format instead', 'plain', inA(lt, f(3, .7)));
      over += pill(COL(5).x, COL(5).y, 'Eugene Yan: at least a dozen', 'violet', inA(lt, L[4] + .3), 'file');
      over += pill(COL(6).x, COL(6).y, '3 to 5 can overfit', 'sand', inA(lt, f(4, .5)));
      over += pill(COL(7).x, COL(7).y, 'label mix = production', 'sand', inA(lt, f(4, .8)));
      return { links: c.links, ents: c.ents, packets: '', over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, test = lt >= L[2];
      var c = post(lt, -1, {});
      var ents = c.ents + fade(D.Stopwatch({ x: Sg.watch.x, y: Sg.watch.y, value: cl((lt - L[2]) / 6) * .33, highlight: test }), inA(lt, f(2, .5)));
      var over = c.over + fade(name(Sg.watch, 'About 20 minutes'), inA(lt, f(2, .5)));
      over += rail('Why do they disagree?', 'ink', inA(lt, L[0] + .2) * (test ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'different models and tasks', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'warnings: reasoning models', 'sand', inA(lt, L[1] + .3));
      over += rail('A small test decides', 'mint', inA(lt, f(2, .6)));
      return { links: c.links, ents: ents, packets: '', over: over };
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cut = lt >= L[1];
      var p = D.Connect(Sp.all, Sp.pool, {}), t = D.Connect(Sp.all, Sp.test, {});
      var ents = D.Docs({ x: Sp.all.x, y: Sp.all.y, count: 24, highlight: !cut }) +
        fade(D.Docs({ x: Sp.pool.x, y: Sp.pool.y, count: 8, highlight: cut && lt < L[2] }), inA(lt, f(1, .3))) +
        fade(D.Table({ x: Sp.test.x, y: Sp.test.y, rows: 4, cols: 4, highlight: cut && lt < L[2] }), inA(lt, f(1, .6)));
      var over = name(Sp.all, '24 labeled messages', 'file') + fade(name(Sp.pool, 'Example pool: 8', 'file'), inA(lt, f(1, .3))) +
        fade(name(Sp.test, 'Test set: 16', 'file'), inA(lt, f(1, .6)));
      over += rail('A refund-reason tagger', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(1).x, COL(1).y, 'wrong_amount', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(2).x, COL(2).y, 'cancelled_service', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, '… four labels in all', 'plain', inA(lt, f(0, .9)));
      over += pill(COL(5).x, COL(5).y, 'split first', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(6).x, COL(6).y, 'no test answer leaks', 'mint', inA(lt, f(2, .5)), 'check');
      var pk = (cut ? ride(p.pts, lt, f(1, .25), 1.2, 'mine') + ride(t.pts, lt, f(1, .55), 1.2, 'req') : '');
      return { links: fade(p.svg, inA(lt, f(1, .3))) + fade(t.svg, inA(lt, f(1, .6))), ents: ents, packets: pk, over: over };
    },

    zero: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, read = lt >= L[1];
      var c = run({ status: marks(2, Math.floor(cl((lt - .6) / 4) * 8)), hl: read && lt < L[3] ? 6 : null, hiRes: read, hiTest: lt < .8, resName: 'Zero-shot results' });
      var over = c.over + pill(COL(0).x, COL(0).y, 'zero-shot: 12 of 16', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'read the four misses', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, '3 × charged after I cancelled', 'sand', inA(lt, f(1, .6)));
      over += rail('Pause, and make a guess', 'violet', inA(lt, f(2, .6)) * (lt < L[3] ? 1 : 0), 1);
      over += pill(COL(5).x, COL(5).y, 'they mention an amount', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(6).x, COL(6).y, 'tagged: wrong_amount', 'danger', inA(lt, f(3, .5)));
      var pk = loop(c.t.pts, lt, .3, 99, 1.2, 'req') + loop(c.r.pts, lt, .9, 99, 1.2, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    aim: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Am.pool, Am.ex, {}), b = D.Connect(Am.ex, Am.llm, {});
      var n = lt >= f(1, .7) ? 3 : lt >= f(1, .4) ? 2 : lt >= L[1] ? 1 : 0;
      var ents = D.Docs({ x: Am.pool.x, y: Am.pool.y, count: 8, highlight: lt < L[1] }) +
        D.Form({ x: Am.ex.x, y: Am.ex.y, title: '<examples>', rows: EX3.slice(0, Math.max(1, n)).map(function (r, i) { return n ? { label: r.label, mark: 'ok' } : { label: '' }; }), mat: 'purple', highlight: lt >= L[1] }) +
        D.Model({ x: Am.llm.x, y: Am.llm.y, glow: true });
      var over = name(Am.pool, 'Example pool: 8', 'file') + name(Am.ex, 'Three examples', 'file') + name(Am.llm, 'The model');
      over += rail('Aim the examples at the confusion', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(1).x, COL(1).y, 'cancelled, with an amount', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'a real wrong amount', 'sand', inA(lt, f(1, .4)));
      over += pill(COL(3).x, COL(3).y, 'other', 'sand', inA(lt, f(1, .7)));
      over += pill(COL(5).x, COL(5).y, 'one per confusing label', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(6).x, COL(6).y, 'no label dominates', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = (lt >= L[1] ? loop(a.pts, lt, L[1] - .2, 99, 1.3, 'mine') : '') + loop(b.pts, lt, f(2, 0), 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    few: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ex = EX3.map(function (r) { return { label: r.label, mark: 'ok' }; });
      var c = run({ ex: ex, status: marks(1, Math.floor(cl((lt - .6) / 4) * 8)), hiRes: lt >= L[1] && lt < L[2], hiEx: lt < .8 || lt >= L[2], resName: 'Few-shot results' });
      var over = c.over + pill(COL(0).x, COL(0).y, 'few-shot: 15 of 16', 'mint', inA(lt, f(0, .7)));
      over += pill(COL(2).x, COL(2).y, 'the 3 misses: fixed', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(3).x, COL(3).y, 'nothing broke', 'mint', inA(lt, f(1, .35)), 'check');
      over += pill(COL(4).x, COL(4).y, 'you can name the fixes', 'plain', inA(lt, f(1, .7)));
      over += pill(COL(6).x, COL(6).y, '+ about 120 tokens per call', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(7).x, COL(7).y, 'keep, and save a version', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(c.e.pts, lt, .2, 99, 1.2, 'mine') + loop(c.t.pts, lt, .5, 99, 1.2, 'req') + loop(c.r.pts, lt, 1.1, 99, 1.2, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    noise: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, twice = lt >= f(1, .5), flip = !twice && Math.floor(lt / 1.2) % 2 === 1;
      var st = marks(1, 8); if (flip) st[6] = 'bad';
      var c = run({ ex: EX3.map(function (r) { return { label: r.label, mark: 'ok' }; }), status: st, hl: twice ? null : 6, hiRes: !twice, resName: twice ? 'Run twice' : 'Results' });
      var over = c.over + rail('Watch the noise', 'ink', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, '1 case of 20 = 5 points', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'a gap of 1 or 2: noise?', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'run each prompt twice', 'mint', inA(lt, f(1, .55)), 'check');
      over += pill(COL(5).x, COL(5).y, 'new model: test both again', 'violet', inA(lt, L[2] + .2));
      over += pill(COL(6).x, COL(6).y, 'reasoning: maybe none', 'plain', inA(lt, f(2, .6)));
      var pk = loop(c.t.pts, lt, .3, 99, 1.2, 'req') + loop(c.r.pts, lt, .9, 99, 1.2, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    dynamic: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, emb = lt >= L[1];
      var a = D.Connect(Dy.input, Dy.emb, {}), b = D.Connect(Dy.emb, Dy.db, {});
      var ents = D.Docs({ x: Dy.input.x, y: Dy.input.y, count: 1, highlight: emb && lt < f(1, .5) }) + D.Embedder({ x: Dy.emb.x, y: Dy.emb.y, highlight: emb && lt < L[2] }) +
        D.VectorDB({ x: Dy.db.x, y: Dy.db.y, highlight: lt < L[1] || (lt >= f(1, .5) && lt < L[2]) });
      var over = name(Dy.input, 'New input', 'file') + name(Dy.emb, 'Embedder') + name(Dy.db, 'Pool, embedded once');
      over += rail('Dynamic few-shot', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(1).x, COL(1).y, 'the most similar examples', 'violet', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'the closest few: in the prompt', 'mint', inA(lt, f(1, .75)), 'check');
      over += pill(COL(4).x, COL(4).y, 'Anthropic: 68 test tickets', 'plain', inA(lt, L[2] + .3), 'file');
      over += pill(COL(5).x, COL(5).y, 'simple prompt: 0.74', 'sand', inA(lt, f(2, .35)));
      over += pill(COL(6).x, COL(6).y, '5 retrieved examples: 0.94', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = (emb ? loop(a.pts, lt, L[1], 99, 1.2, 'req') + loop(b.pts, lt, L[1] + .6, 99, 1.2, 'msg', true, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = run({ ex: EX3.map(function (r) { return { label: r.label, mark: 'ok' }; }), status: marks(1, 8), hiEx: lt >= f(1, .6), hiTest: lt >= L[1] && lt < f(1, .3), hiRes: lt >= f(1, .3) && lt < f(1, .6) });
      var over = c.over + rail('Who is right? Your own test, on your own model.', 'mint', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'split first', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'read the misses', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(3).x, COL(3).y, 'keep what fixes them', 'mint', inA(lt, f(1, .6)), 'check');
      over += rail('Next: models that think first', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.e.pts, lt, .2, 99, 1.2, 'mine') + loop(c.t.pts, lt, .5, 99, 1.2, 'req') + loop(c.r.pts, lt, 1.1, 99, 1.2, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
