/* House 3D frames for "Exact values from systems, and a count of wrong answers" (w04d6-count).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The quiz from Open A I runs through the video: two models, one score each, then three counts each.
   The analogy is a cashier who scans the barcode instead of a guess at the price. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Two models, one quiz', reveal: 'What else they did', three: 'Three counts', set: 'A test set', cashier: 'A cashier at a till',
    values: 'Exact values from systems', checks: 'Two more checks', moral: 'The moral' };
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

  // two lanes along U: the first model -> its quiz score; the second model -> its quiz score
  var La = { mA: G.model(-252, -14), sA: G.form(-112, 56), mB: G.model(-112, -84), sB: G.form(28, -14) };
  function lanes(lt, o) {
    var a = D.Connect(La.mA, La.sA, {}), b = D.Connect(La.mB, La.sB, {});
    var ents = D.Model({ x: La.mA.x, y: La.mA.y, glow: true, highlight: o.hiA }) + D.Model({ x: La.mB.x, y: La.mB.y, glow: true, highlight: o.hiB }) +
      D.Form({ x: La.sA.x, y: La.sA.y, title: 'Quiz', rows: o.a, mat: 'yellow', highlight: o.hiSA }) +
      D.Form({ x: La.sB.x, y: La.sB.y, title: 'Quiz', rows: o.b, mat: 'yellow', highlight: o.hiSB });
    var over = name(La.mA, 'First model') + name(La.mB, 'Second model');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  var ONE_A = [{ label: 'right: 22%' }], ONE_B = [{ label: 'right: 24%' }];
  var ALL_A = [{ label: 'right: 22%' }, { label: 'abstain: 52%' }, { label: 'wrong: 26%' }];
  var ALL_B = [{ label: 'right: 24%' }, { label: 'abstain: rarely' }, { label: 'wrong: 75%', mark: 'bad' }];

  // two trays, 13 cells each (about 8 percent a cell): right in green, abstained in yellow, wrong in orange
  var TrA = { x: -196, y: -14 }, TrB = { x: -84, y: 42 };
  function trays(lt, dimAb, dimWr, hiWr) {
    var A = [{ n: 3, label: '22%', mat: 'green' }, { n: 7, label: '52%', mat: 'yellow', dim: dimAb }, { n: 3, label: '26%', mat: 'orange', dim: dimWr }];
    var B = [{ n: 3, label: '24%', mat: 'green' }, { n: 10, label: '75%', mat: 'orange', dim: dimWr }];
    return D.Budget({ x: TrA.x, y: TrA.y, cap: 13, parts: A }) + D.Budget({ x: TrB.x, y: TrB.y, cap: 13, parts: B, highlight: hiWr });
  }

  // the test set -(U)-> the bot -(V)-> the results
  var St = { set: G.table(-252, -14, 5, 3), bot: G.model(-112, 56), res: G.table(28, -14, 5, 3) };
  // a model -(U)-> its reply, with guessed values; then: the cashier -(U)-> the register -(V)-> the price
  var Ch = { llm: G.model(-252, -14), reply: G.form(-112, 56), cash: G.person(-252, -14), reg: G.app(-112, 56), price: G.form(28, -14) };
  // the model -(U)-> a tool in your code -(V)-> your systems; the tool -(U)-> the schema
  var Vl = { llm: G.model(-252, -14), app: G.app(-112, 56), db: { x: 28, y: -14, a: 34, t: 30 }, schema: G.form(28, 126) };
  // a question -(U)-> the model -(V)-> three answers; then: an answer -(U)-> a checker -(V)-> a verdict; the sources -(V)-> the checker
  var Cq = { q: G.form(-252, -14), llm: G.model(-112, 56), runs: G.docs(28, -14), ans: G.form(-252, -14), chk: G.model(-112, 56), ver: G.form(28, -14), src: G.docs(-252, 126) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = lanes(lt, { a: ONE_A, b: ONE_B, hiSA: lt >= f(0, .45) && lt < f(0, .75), hiSB: lt >= f(0, .75) && lt < L[1] });
      var over = g.over + pill(COL(0).x, COL(0).y, 'OpenAI: a fact quiz', 'plain', inA(lt, f(0, .15)), 'file');
      over += pill(COL(2).x, COL(2).y, 'first model: 22% right', 'plain', inA(lt, f(0, .45)));
      over += pill(COL(3).x, COL(3).y, 'second model: 24% right', 'plain', inA(lt, f(0, .75)));
      over += rail('Which one do you ship? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2));
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    reveal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, b = lt >= L[1];
      var g = lanes(lt, { a: ALL_A, b: b ? ALL_B : ONE_B, hiSA: lt < L[1], hiSB: b && lt < L[2], hiB: lt >= L[2] });
      var over = g.over + pill(COL(0).x, COL(0).y, 'first: I do not know, 52%', 'sand', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, 'first: wrong, 26%', 'danger', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'second: almost never abstains', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'second: wrong, 75%', 'danger', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'accuracy alone: second wins', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(7).x, COL(7).y, 'and far more errors', 'danger', inA(lt, f(2, .6)));
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = trays(lt, lt < L[1], lt < L[2], lt >= L[2] && lt < L[3]);
      var over = P({ x: -280, y: 62, text: 'First model', tone: 'plain' }) + P({ x: -168, y: 118, text: 'Second model', tone: 'plain' });
      over += pill(COL(0).x, COL(0).y, 'correct: the right answer', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'or I do not know: no source', 'mint', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, 'abstained: safe, unhelpful', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'wrong: not in the sources', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'the number that costs money', 'danger', inA(lt, f(2, .6)));
      over += rail('Drive the wrong count down. Watch the abstain count.', 'violet', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'refuse everything: useless', 'sand', inA(lt, f(3, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    set: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, run = lt >= f(0, .5);
      var a = D.Connect(St.set, St.bot, {}), b = D.Connect(St.bot, St.res, {});
      var ents = D.Table({ x: St.set.x, y: St.set.y, rows: 5, cols: 3, hl: lt >= L[1] && lt < L[2] ? [2, 4] : [], highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Model({ x: St.bot.x, y: St.bot.y, glow: true }) +
        fade(D.Table({ x: St.res.x, y: St.res.y, rows: 5, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'ok'], highlight: lt >= L[2] }), inA(lt, f(0, .6)));
      var over = P({ x: St.set.x - 28, y: G.under(St.set), text: 'Known answers', icon: 'file', tone: 'plain' }) + name(St.bot, 'The bot') + fade(name(St.res, 'Results'), inA(lt, f(0, .6)));
      over += pill(COL(0).x, COL(0).y, 'a few good chats: no count', 'danger', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'a set with known answers', 'mint', inA(lt, f(0, .6)), 'check');
      over += pill(COL(3).x, COL(3).y, 'answerable questions', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'and ones with no source', 'sand', inA(lt, f(1, .3)));
      over += pill(COL(5).x, COL(5).y, 'near miss: $35, not $30', 'danger', inA(lt, f(1, .7)));
      over += pill(COL(7).x, COL(7).y, 'rerun: prompt, model, sources', 'mint', inA(lt, L[2] + .3), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (run ? loop(b.pts, lt, f(0, .6), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, inA(lt, f(0, .6))), ents: ents, packets: pk, over: over };
    },

    cashier: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, till = lt >= f(0, .6), m = inA(lt, L[2]);
      if (!till) {
        var a0 = D.Connect(Ch.llm, Ch.reply, {});
        var e0 = D.Model({ x: Ch.llm.x, y: Ch.llm.y, glow: true }) + D.Form({ x: Ch.reply.x, y: Ch.reply.y, title: 'Reply', rows: [{ label: 'an amount', mark: 'bad' }, { label: 'a date', mark: 'bad' }], mat: 'purple', highlight: true });
        var o0 = name(Ch.llm, 'The model') + name(Ch.reply, 'Exact values, guessed', 'file', 'danger');
        o0 += pill(COL(0).x, COL(0).y, 'wrong: an amount, a date', 'danger', inA(lt, f(0, .2)));
        return { links: a0.svg, ents: e0, packets: loop(a0.pts, lt, .3, 99, 1.3, 'poison'), over: o0 };
      }
      var a = D.Connect(Ch.cash, Ch.reg, {}), b = D.Connect(Ch.reg, Ch.price, {});
      var ents = D.Person({ x: Ch.cash.x, y: Ch.cash.y, role: 'staff', face: 'right', highlight: lt < L[1] }) + D.App({ x: Ch.reg.x, y: Ch.reg.y, highlight: lt >= f(1, .5) && lt < L[2] }) +
        fade(D.Form({ x: Ch.price.x, y: Ch.price.y, title: 'Price', rows: [{ label: 'looked up', mark: 'ok' }], mat: 'green' }), inA(lt, f(1, .5)));
      var over = name(Ch.cash, 'The cashier', 'user') + name(Ch.reg, 'Scanner, register') + fade(name(Ch.price, 'The price', 'file'), inA(lt, f(1, .5)));
      over += pill(COL(0).x, COL(0).y, 'wrong: an amount, a date', 'danger', 1);
      over += pill(COL(1).x, COL(1).y, 'never a price from memory', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'scan; the register looks it up', 'mint', inA(lt, f(1, .5)), 'check');
      over += rail('Map it, part by part', 'violet', m);
      over += pill(COL(4).x, COL(4).y, 'the cashier = the model', 'violet', inA(lt, f(2, .12)));
      over += pill(COL(5).x, COL(5).y, 'the price = an exact value', 'violet', inA(lt, f(2, .35)));
      over += pill(COL(6).x, COL(6).y, 'the scanner = a tool', 'violet', inA(lt, f(2, .62)));
      over += pill(COL(7).x, COL(7).y, 'the register = your code', 'violet', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, f(0, .65), 99, 1.3, 'req') + (lt >= f(1, .5) ? loop(b.pts, lt, f(1, .5), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, inA(lt, f(1, .5))), ents: ents, packets: pk, over: over };
    },

    values: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sc = inA(lt, L[1]);
      var a = D.Connect(Vl.llm, Vl.app, {}), b = D.Connect(Vl.app, Vl.db, {}), c = D.Connect(Vl.app, Vl.schema, {});
      var ents = D.Model({ x: Vl.llm.x, y: Vl.llm.y, glow: true, highlight: lt >= L[2] }) + D.App({ x: Vl.app.x, y: Vl.app.y, highlight: lt < L[1] }) +
        D.Cylinder({ x: Vl.db.x, y: Vl.db.y, rx: 34, h: 30, icon: 'database' }) +
        fade(D.Form({ x: Vl.schema.x, y: Vl.schema.y, title: 'Schema', rows: [{ label: 'label: an enum', mark: 'ok' }, { label: 'made-up label', mark: 'bad' }], mat: 'orange', highlight: sc >= 1 && lt < L[2] }), sc);
      var over = name(Vl.llm, 'The model') + name(Vl.app, 'A tool, in your code') + name(Vl.db, 'Your systems', 'database') + fade(name(Vl.schema, 'Fails validation', 'file', 'danger'), sc);
      over += pill(COL(0).x, COL(0).y, 'exact values: from systems', 'mint', inA(lt, f(0, .25)), 'check');
      over += pill(COL(1).x, COL(1).y, 'fetch with a tool', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'or compute in code', 'plain', inA(lt, f(0, .8)));
      over += pill(COL(4).x, COL(4).y, 'enums and schemas', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(6).x, COL(6).y, 'agents: look before you speak', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(7).x, COL(7).y, 'Anthropic: never speculate', 'plain', inA(lt, f(2, .5)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.7, 99, 1.3, 'mine', true) +
        (sc >= 1 ? loop(c.pts, lt, L[1] + .4, 99, 1.3, 'poison') : '');
      return { links: a.svg + b.svg + fade(c.svg, sc), ents: ents, packets: pk, over: over };
    },

    checks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt < L[1]) {
        var a0 = D.Connect(Cq.q, Cq.llm, {}), b0 = D.Connect(Cq.llm, Cq.runs, {});
        var e0 = D.Form({ x: Cq.q.x, y: Cq.q.y, title: 'Question', rows: [{ label: 'the same, again' }], mat: 'purple' }) + D.Model({ x: Cq.llm.x, y: Cq.llm.y, glow: true }) +
          D.Docs({ x: Cq.runs.x, y: Cq.runs.y, count: 3, highlight: lt >= f(0, .5) });
        var o0 = name(Cq.q, 'Asked a few times', 'file') + name(Cq.llm, 'The model') + name(Cq.runs, 'Do they agree?', 'file');
        o0 += pill(COL(0).x, COL(0).y, 'ask the same question again', 'plain', inA(lt, f(0, .2)));
        o0 += pill(COL(1).x, COL(1).y, 'they disagree: it is unsure', 'sand', inA(lt, f(0, .5)));
        o0 += pill(COL(2).x, COL(2).y, 'best-of-N consistency check', 'violet', inA(lt, f(0, .8)));
        return { links: a0.svg + b0.svg, ents: e0, packets: loop(a0.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b0.pts, lt, .9, 99, 1.3, 'mine'), over: o0 };
      }
      var ok = lt >= f(1, .55);
      var a = D.Connect(Cq.ans, Cq.chk, {}), s = D.Connect(Cq.src, Cq.chk, {}), b = D.Connect(Cq.chk, Cq.ver, {});
      var ents = D.Form({ x: Cq.ans.x, y: Cq.ans.y, title: 'Answer', rows: [{ label: 'the reply' }], mat: 'purple' }) + D.Docs({ x: Cq.src.x, y: Cq.src.y, count: 2 }) +
        D.Model({ x: Cq.chk.x, y: Cq.chk.y, glow: true, highlight: lt < L[2] }) +
        D.Form({ x: Cq.ver.x, y: Cq.ver.y, title: 'Verdict', rows: [{ label: ok ? 'supported' : '...', mark: ok ? 'ok' : undefined }, { label: 'not supported' }], mat: 'yellow', highlight: ok && lt < L[2] });
      var over = name(Cq.ans, 'The answer', 'file') + name(Cq.src, 'The sources', 'file') + name(Cq.chk, 'A second call') + name(Cq.ver, 'The verdict', 'file');
      over += pill(COL(0).x, COL(0).y, 'best-of-N consistency check', 'violet', 1);
      over += pill(COL(3).x, COL(3).y, 'a second call: compare', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'supported, or not supported', 'mint', inA(lt, f(1, .55)), 'check');
      over += pill(COL(6).x, COL(6).y, 'bigger is not always safer', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(7).x, COL(7).y, 'small models can know limits', 'plain', inA(lt, f(2, .55)), 'file');
      var pk = loop(a.pts, lt, L[1] + .2, 99, 1.3, 'msg', false, 'rect') + loop(s.pts, lt, L[1] + .5, 99, 1.3, 'msg', false, 'rect') + (ok ? loop(b.pts, lt, f(1, .55), 99, 1.3, 'mine') : '');
      return { links: a.svg + s.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = lanes(lt, { a: ALL_A, b: ALL_B, hiA: lt >= f(0, .3) && lt < L[1], hiSA: lt >= f(0, .3) && lt < L[1] });
      var over = g.over + pill(COL(0).x, COL(0).y, 'ship: fewer wrong answers', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'and not one that refuses all', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, 'exact values from your systems', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(4).x, COL(4).y, 'three counts, kept apart', 'violet', inA(lt, f(1, .4)));
      over += pill(COL(5).x, COL(5).y, 'a test set, on every change', 'violet', inA(lt, f(1, .7)), 'check');
      over += rail('Next: a ticket classifier, and its score', 'violet', inA(lt, L[2] + .2), 1);
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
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
