/* House 3D frames for "Score each reply, and read the misses first" (w04d7-score).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The five replies scored by hand run through the video; the analogy is a forecaster who says sunny every day. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A label called billing', parse: 'Parse with care', hand: 'Five replies, by hand', forecast: 'A forecaster who says sunny', fraud: 'Recall for fraud',
    misses: 'A cause for each miss', read: 'Read your own results', scale: 'A sense of scale', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  var BOTH = ['ok', 'bad', 'bad', 'bad', 'ok'];   // tickets 2, 7, 11, 19, 20: both labels right only on 2 and 20

  // a ticket -(U)-> the classifier -(V)-> its JSON reply
  var Tk = { tk: G.form(-252, -14), llm: G.model(-112, 56), reply: G.form(28, -14) };
  // the reply -(U)-> the parser -(V)-> the score; the parser -(U)-> a retry or a human
  var Pa = { reply: G.form(-252, -14), app: G.app(-112, 56), score: G.form(28, -14), human: G.person(28, 126) };
  function parser(lt, o) {
    var a = D.Connect(Pa.reply, Pa.app, {}), b = D.Connect(Pa.app, Pa.score, {}), c = D.Connect(Pa.app, Pa.human, {}), h = o.human;
    var ents = D.Form({ x: Pa.reply.x, y: Pa.reply.y, title: 'Reply', rows: o.rows, mat: 'purple', highlight: o.hiReply }) + D.App({ x: Pa.app.x, y: Pa.app.y, highlight: o.hiApp }) +
      D.Form({ x: Pa.score.x, y: Pa.score.y, title: 'Score', rows: [{ label: 'billing: wrong', mark: 'bad' }], mat: 'yellow', highlight: o.hiScore }) +
      fade(D.Person({ x: Pa.human.x, y: Pa.human.y, role: 'agent', face: 'left', highlight: h >= 1 && o.hiHuman }), h);
    var over = name(Pa.reply, 'The raw reply', 'file') + name(Pa.app, 'The parser') + name(Pa.score, 'Counts as wrong', 'file', 'danger') + fade(name(Pa.human, 'A retry, or a human', 'user'), h);
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'poison') + (h >= 1 ? loop(c.pts, lt, o.hT, 99, 1.3, 'req') : '');
    return { links: a.svg + b.svg + fade(c.svg, h), ents: ents, packets: pk, over: over };
  }
  // you -(U)-> the five replies -(V)-> the tally
  var Hd = { you: G.person(-252, -14), tab: G.table(-112, 56, 5, 3), sum: G.form(28, -14) };
  // the forecaster -(U)-> the forecast
  var Fc = { man: G.person(-252, -14), board: G.form(-112, 56) };
  // five replies -(U)-> the classifier -(V)-> the fraud queue; the classifier -(U)-> the login queue
  var Fr = { tk: G.docs(-252, -14), llm: G.model(-112, 56), fq: G.form(28, -14), lq: G.form(28, 126) };
  // the five replies -(U)-> you -(V)-> the fixes
  var Ms = { tab: G.table(-252, -14, 5, 3), you: G.person(-112, 56), fix: G.form(28, -14) };
  // zero-shot results -(U)-> the scales <-(V)- few-shot results; the scales -(V)-> you
  var Rd = { zero: G.table(-252, -14, 5, 3), few: G.table(-252, 126, 5, 3), sc: G.scales(-112, 56), you: G.person(28, -14) };
  // test sets that grow, along U: 20 -> 100 -> 400
  var Sz = { a: G.docs(-252, -14), b: G.docs(-112, 56), c: G.docs(28, 126) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, said = inA(lt, f(0, .2));
      var a = D.Connect(Tk.tk, Tk.llm, {}), b = D.Connect(Tk.llm, Tk.reply, {});
      var ents = D.Form({ x: Tk.tk.x, y: Tk.tk.y, title: 'Ticket', rows: [{ label: 'support ticket' }], mat: 'yellow' }) + D.Model({ x: Tk.llm.x, y: Tk.llm.y, glow: true }) +
        fade(D.Form({ x: Tk.reply.x, y: Tk.reply.y, title: 'Reply', rows: [{ label: 'category: billing' }, { label: 'priority: low' }], mat: 'purple', highlight: lt >= f(0, .55) }), said);
      var over = name(Tk.tk, 'A ticket', 'file') + name(Tk.llm, 'The classifier') + fade(name(Tk.reply, 'Valid JSON', 'file'), said);
      over += pill(COL(0).x, COL(0).y, 'valid JSON', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'billing: not one of the 7', 'danger', inA(lt, f(0, .65)));
      over += rail('Does it count as right? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (said >= 1 ? loop(b.pts, lt, f(0, .3), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, said), ents: ents, packets: pk, over: over };
    },

    parse: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var rows = [{ label: '<think> ...', mark: lt >= f(1, .25) ? 'bad' : undefined }, { label: 'category: billing', mark: lt >= f(0, .4) ? 'bad' : undefined }];
      var g = parser(lt, { rows: rows, hiApp: lt >= L[1] && lt < L[2], hiScore: lt < L[1], human: inA(lt, f(2, .45)), hiHuman: true, hT: f(2, .5) });
      var over = g.over + pill(COL(0).x, COL(0).y, 'outside the set = wrong', 'danger', inA(lt, f(0, .4)));
      over += pill(COL(2).x, COL(2).y, '1. drop any think block', 'violet', inA(lt, f(1, .2)));
      over += pill(COL(3).x, COL(3).y, '2. find the JSON', 'violet', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y, '3. both labels allowed?', 'violet', inA(lt, f(1, .78)));
      over += pill(COL(6).x, COL(6).y, 'cannot parse = wrong', 'danger', inA(lt, L[2] + .2));
      over += pill(COL(7).x, COL(7).y, 'production: retry, or a human', 'mint', inA(lt, f(2, .55)), 'check');
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    hand: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, t1 = inA(lt, f(1, .1));
      var a = D.Connect(Hd.you, Hd.tab, {}), b = D.Connect(Hd.tab, Hd.sum, {});
      var rows = [{ label: 'category: 3/5' }];
      if (lt >= f(1, .5)) rows.push({ label: 'priority: 4/5' });
      if (lt >= f(1, .78)) rows.push({ label: 'both: 2/5', mark: 'bad' });
      var ents = D.Person({ x: Hd.you.x, y: Hd.you.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Table({ x: Hd.tab.x, y: Hd.tab.y, rows: 5, cols: 3, status: lt >= f(1, .78) ? BOTH : [], highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Form({ x: Hd.sum.x, y: Hd.sum.y, title: 'Tally', rows: rows, mat: 'yellow', highlight: lt >= L[2] }), t1);
      var over = name(Hd.you, 'You', 'user') + name(Hd.tab, 'Five replies, gold labels', 'file') + fade(name(Hd.sum, 'The tally', 'file'), t1);
      over += pill(COL(0).x, COL(0).y, 'before 60 calls: 5 by hand', 'sand', inA(lt, f(0, .25)));
      over += pill(COL(2).x, COL(2).y, 'category: 3 of 5', 'plain', inA(lt, f(1, .25)));
      over += pill(COL(3).x, COL(3).y, 'priority: 4 of 5', 'plain', inA(lt, f(1, .5)));
      over += pill(COL(4).x, COL(4).y, 'both labels: 2 of 5', 'danger', inA(lt, f(1, .78)));
      over += pill(COL(6).x, COL(6).y, 'each label, and both', 'violet', inA(lt, L[2] + .2));
      over += pill(COL(7).x, COL(7).y, 'routing needs both right', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (t1 >= 1 ? loop(b.pts, lt, f(1, .15), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, t1), ents: ents, packets: pk, over: over };
    },

    forecast: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, storm = lt >= f(1, .55);
      var a = D.Connect(Fc.man, Fc.board, {});
      var ents = D.Person({ x: Fc.man.x, y: Fc.man.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        fade(D.Form({ x: Fc.board.x, y: Fc.board.y, title: 'Forecast', rows: [{ label: 'sunny', mark: lt >= L[1] ? 'ok' : undefined }, { label: 'sunny', mark: lt >= L[1] ? 'ok' : undefined }, { label: 'sunny', mark: storm ? 'bad' : undefined }], mat: 'yellow', highlight: storm && lt < L[2] }), inA(lt, f(0, .5)));
      var over = name(Fc.man, 'A forecaster', 'user') + fade(name(Fc.board, storm ? 'A storm, missed' : 'Sunny, every day', 'file', storm ? 'danger' : 'plain'), inA(lt, f(0, .5)));
      over += pill(COL(0).x, COL(0).y, 'one score hides a costly miss', 'danger', inA(lt, f(0, .25)));
      over += pill(COL(2).x, COL(2).y, 'right most days', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(3).x, COL(3).y, 'misses every storm', 'danger', inA(lt, f(1, .6)));
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += pill(COL(5).x, COL(5).y, 'the forecast = the label', 'violet', inA(lt, f(2, .15)));
      over += pill(COL(6).x, COL(6).y, 'the storm = a fraud ticket', 'violet', inA(lt, f(2, .4)));
      over += pill(COL(7).x, COL(7).y, 'storms called = recall', 'violet', inA(lt, f(2, .75)));
      over += rail('Storms are rare. Fraud here: 3 of 20, on purpose.', 'sand', inA(lt, L[3] + .3), 1);
      return { links: fade(a.svg, inA(lt, f(0, .5))), ents: ents, packets: lt >= f(0, .5) ? loop(a.pts, lt, f(0, .5), 99, 1.3, 'mine') : '', over: over };
    },

    fraud: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, lg = inA(lt, L[2]);
      var a = D.Connect(Fr.tk, Fr.llm, {}), b = D.Connect(Fr.llm, Fr.fq, {}), c = D.Connect(Fr.llm, Fr.lq, {});
      var ents = D.Docs({ x: Fr.tk.x, y: Fr.tk.y, count: 5 }) + D.Model({ x: Fr.llm.x, y: Fr.llm.y, glow: true }) +
        D.Form({ x: Fr.fq.x, y: Fr.fq.y, title: 'Fraud queue', rows: [{ label: 'ticket 20', mark: lt >= f(1, .4) ? 'ok' : undefined }], mat: 'green', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Form({ x: Fr.lq.x, y: Fr.lq.y, title: 'Login queue', rows: [{ label: 'password resets' }, { label: 'ticket 11', mark: 'bad' }], mat: 'blue', highlight: lt >= L[2] && lt < L[3] }), lg);
      var over = name(Fr.tk, 'Five replies', 'file') + name(Fr.llm, 'The classifier') + name(Fr.fq, 'Caught', 'file', 'mint') + fade(name(Fr.lq, 'Missed', 'file', 'danger'), lg);
      over += pill(COL(0).x, COL(0).y, 'recall: real fraud, caught', 'violet', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'fraud tickets: 2', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'caught: 1 of 2, or 50%', 'danger', inA(lt, f(1, .65)));
      over += pill(COL(5).x, COL(5).y, 'ticket 11: login queue', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'behind password resets', 'danger', inA(lt, f(2, .7)));
      over += rail('The costly miss: count fraud on its own', 'violet', inA(lt, L[3] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1], 99, 1.3, 'mine') : '') + (lg >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'poison') : '');
      return { links: a.svg + b.svg + fade(c.svg, lg), ents: ents, packets: pk, over: over };
    },

    misses: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fx = inA(lt, L[2]);
      var a = D.Connect(Ms.tab, Ms.you, {}), b = D.Connect(Ms.you, Ms.fix, {});
      var hl = lt < f(0, .4) ? [] : (lt < L[1] ? [1] : (lt < L[2] ? [1, 2, 3] : []));
      var ents = D.Table({ x: Ms.tab.x, y: Ms.tab.y, rows: 5, cols: 3, status: BOTH, hl: hl }) + D.Person({ x: Ms.you.x, y: Ms.you.y, role: 'engineer', face: 'right', highlight: lt < L[2] }) +
        fade(D.Form({ x: Ms.fix.x, y: Ms.fix.y, title: 'Fixes', rows: [{ label: 'example: 7, 19', mark: 'ok' }, { label: 'tie-break: 11', mark: lt >= f(2, .6) ? 'ok' : undefined }], mat: 'green', highlight: fx >= 1 }), fx);
      var over = name(Ms.tab, 'The misses', 'file') + name(Ms.you, 'Reads each miss', 'user') + fade(name(Ms.fix, 'A fix per cause', 'file'), fx);
      over += pill(COL(0).x, COL(0).y, '7: due today, ignored', 'sand', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, '19: a keyword beat the rule', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, '11: the tie-break missed', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y, 'an example for 7 and 19', 'mint', inA(lt, f(2, .3)), 'check');
      over += pill(COL(5).x, COL(5).y, 'a clearer tie-break for 11', 'mint', inA(lt, f(2, .65)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (fx >= 1 ? loop(b.pts, lt, L[2] + .2, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, fx), ents: ents, packets: pk, over: over };
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tilt = lt >= L[1] && lt < L[2] ? .6 : 0;
      var a = D.Connect(Rd.zero, Rd.sc, {}), s = D.Connect(Rd.few, Rd.sc, {}), b = D.Connect(Rd.sc, Rd.you, {});
      var ents = D.Table({ x: Rd.zero.x, y: Rd.zero.y, rows: 5, cols: 3, status: ['ok', 'bad', 'ok', 'bad', 'ok'] }) +
        D.Table({ x: Rd.few.x, y: Rd.few.y, rows: 5, cols: 3, status: ['ok', 'ok', 'ok', 'bad', 'ok'], hl: lt >= L[1] && lt < L[2] ? [1] : [] }) +
        D.Scales({ x: Rd.sc.x, y: Rd.sc.y, tilt: tilt, left: 'blue', right: 'green' }) + D.Person({ x: Rd.you.x, y: Rd.you.y, role: 'engineer', face: 'left', highlight: lt < L[1] || lt >= L[3] });
      var over = name(Rd.zero, 'Zero-shot', 'file') + name(Rd.few, 'Few-shot', 'file') + name(Rd.sc, 'Compare') + name(Rd.you, 'Reads the misses', 'user');
      over += pill(COL(0).x, COL(0).y, 'misses first, then the score', 'mint', inA(lt, f(0, .4)), 'check');
      over += pill(COL(2).x, COL(2).y, 'few-shot wins: what flipped?', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'a boundary an example covers', 'plain', inA(lt, f(1, .6)));
      over += pill(COL(5).x, COL(5).y, 'a tie: zero-shot costs less', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(COL(6).x, COL(6).y, 'a wrong gold label? fix it', 'sand', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'bad JSON: fix it first', 'sand', inA(lt, f(3, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(s.pts, lt, .7, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.3, 99, 1.3, 'mine');
      return { links: a.svg + s.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    scale: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, five = inA(lt, L[1]), grow = lt >= L[2];
      var g1 = D.Connect(Sz.a, Sz.b, { variant: 'dashed' }), g2 = D.Connect(Sz.b, Sz.c, { variant: 'dashed' }), gi = inA(lt, L[2]);
      var ents = fade(D.Docs({ x: Sz.a.x, y: Sz.a.y, count: grow ? 20 : 5, highlight: !grow && five >= 1 }), five) + D.Docs({ x: Sz.b.x, y: Sz.b.y, count: grow ? 100 : 68 }) +
        fade(D.Docs({ x: Sz.c.x, y: Sz.c.y, count: 400 }), gi);
      var over = fade(name(Sz.a, grow ? '20: 62% to 98%' : 'Five tickets', 'file', grow ? 'plain' : 'danger', -28), five) + name(Sz.b, grow ? '100: 72% to 88%' : 'The Anthropic guide', 'file', 'plain', -28) +
        fade(name(Sz.c, '400: 76% to 84%', 'file', 'mint', -28), gi);
      over += pill(COL(0).x, COL(0).y, '10 categories, 68 tickets', 'plain', inA(lt, f(0, .2)), 'file');
      over += pill(COL(1).x, COL(1).y, 'a simple prompt: 0.74', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'retrieved examples: 0.94', 'mint', inA(lt, f(0, .85)), 'check');
      over += pill(COL(4).x, COL(4).y, 'five tickets: 20 points each', 'danger', inA(lt, f(1, .35)));
      over += pill(COL(5).x, COL(5).y, 'never ship on five', 'sand', inA(lt, f(1, .75)));
      over += pill(COL(7).x, COL(7).y, 'at 80% right, a rough range', 'violet', inA(lt, L[2] + .2));
      return { links: fade(g1.svg + g2.svg, gi), ents: ents, packets: gi >= 1 ? loop(g1.pts, lt, L[2] + .4, 99, 1.3, 'mine') + loop(g2.pts, lt, L[2] + 1, 99, 1.3, 'mine') : '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = parser(lt, { rows: [{ label: 'category: billing', mark: 'bad' }], hiScore: lt < L[1], human: 1, hiHuman: lt >= f(0, .6) && lt < L[1], hT: .6 });
      var over = g.over + pill(COL(0).x, COL(0).y, 'valid JSON is not enough', 'sand', inA(lt, f(0, .25)));
      over += pill(COL(1).x, COL(1).y, 'outside the set: retry, human', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'parse with care', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(4).x, COL(4).y, 'fraud, counted on its own', 'violet', inA(lt, f(1, .35)));
      over += pill(COL(5).x, COL(5).y, 'misses before the score', 'violet', inA(lt, f(1, .7)), 'check');
      over += rail('Next: from experiment to service', 'violet', inA(lt, L[2] + .2), 1);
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
