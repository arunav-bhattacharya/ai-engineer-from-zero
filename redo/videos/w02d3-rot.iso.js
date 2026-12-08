/* House 3D frames for "Fitting is not the same as using" (w02d3-rot).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The chain (12 notes, your app, the window, the model) is the layout of "What happens when the window overflows".
   The analogy is a desk: the desk is the window, the papers are the tokens, papers that only look relevant are distractors.
   The accuracy columns show a shape only (illustrative), not measured values. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Everything fits', rot: 'Context rot', why: 'Why more can be worse', desk: 'A desk', middle: 'Does position matter?', cost: 'Cost and speed', moral: 'The moral' };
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // the chain (top-face centres): docs -(U, 7)-> your app -(V, 13)-> the window -(V, 16)-> the model
  var A = { docs: G.docs(-336, 56), app: G.app(-238, 105), win: G.budget(-56, 14, 16), llm: G.model(168, -98) };
  var WIN_AT = { x: -24, y: 90 }, COL = function (k) { return { x: 282, y: -6 + 34 * k }; };
  var sys = { n: 1, mat: 'blue' }, q = { n: 1, mat: 'yellow' };
  // 12 notes, one cell each; kinds: '' plain, 'r' the note that matters, 'x' a look-alike
  function notes(kinds, dimMid) {
    var out = [];
    for (var i = 0; i < 12; i++) {
      var k = kinds ? kinds[i] : '';
      out.push({ n: 1, mat: k === 'r' ? 'green' : k === 'x' ? 'orange' : 'purple', dim: dimMid && i >= 3 && i < 9 });
    }
    return out;
  }
  var LOOK = ['', '', 'r', '', 'x', '', 'x', '', 'x', '', 'x', ''];
  function base(o) {
    var l0 = D.Connect(A.docs, A.app, { heads: 'end' }), l1 = D.Connect(A.app, A.win, { heads: 'end' }), l2 = D.Connect(A.win, A.llm, { heads: 'end' });
    var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 12 }) + D.App({ x: A.app.x, y: A.app.y }) +
      D.Budget({ x: A.win.x, y: A.win.y, cap: 16, parts: o.parts, highlight: o.hiWin }) + D.Model({ x: A.llm.x, y: A.llm.y, glow: o.glow, highlight: o.glow });
    var over = name(A.docs, '12 case notes') + name(A.app, 'Your app', 'server') + name(A.llm, 'The model', 'zap') +
      P({ x: WIN_AT.x, y: WIN_AT.y, text: 'Context window: 16,384 tokens', tone: o.hiWin ? 'mint' : 'plain' });
    return { l0: l0, l1: l1, l2: l2, links: l0.svg + l1.svg + l2.svg, ents: ents, over: over };
  }

  // accuracy columns along U (input grows toward the viewer): a shape only. The middle of the row sits at (CX, CY).
  var CX = -98, CY = 56, HS = [120, 104, 90, 76, 64, 54];
  function cols(lt, t0, drop) {
    var s = '';
    for (var k = 0; k < 6; k++) {
      var a = inA(lt, t0 + k * .25); if (a <= 0) continue;
      var d = (k - 2.5) * 28, bx = CX + d, by = CY + d / 2, h = (drop ? HS[k] : HS[0]) * ease(a);
      s += D.prism(bx, by - h, 9, 9, h, 'blue', { sw: 1.2 });
    }
    return s;
  }

  // the desk: top-face centre (X, Y), half extents hu along U and hv along V, 12 px high.
  // papers = [[u, v, kind]]: '' plain, 'w' the page that you write on, 'x' looks relevant and is not
  var DK = { x: -112, y: 0 }, DH = 12;
  var SMALL = { hu: 28, hv: 42, papers: [[-14, -28, ''], [-14, 0, ''], [-14, 28, ''], [14, -28, 'w'], [14, 0, ''], [14, 28, '']] };
  var BIG = { hu: 42, hv: 84, papers: [] };
  [-28, 0, 28].forEach(function (u) { [-70, -42, -14, 14, 42, 70].forEach(function (v, j) { BIG.papers.push([u, v, u === 28 && v === -70 ? 'w' : ((j + (u + 28) / 28) % 3 === 1 ? 'x' : '')]); }); });
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WRITE = { top: '#d9efcb', side: '#9fca7f' }, LOOKS = { top: '#f8d5b0', side: '#e8a86e' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  function desk(hu, hv, papers, n, showX, hi) {
    var s = D.prism(DK.x, DK.y, hu, hv, DH, WOOD, { sw: 1.5 });
    papers.slice(0, n).map(function (p) { return [DK.x + p[0] + p[1], DK.y + p[0] / 2 - p[1] / 2, p[2]]; })
      .sort(function (a, b) { return a[1] - b[1]; })
      .forEach(function (p) { s += D.prism(p[0], p[1] - 2, 9, 9, 2, p[2] === 'w' ? WRITE : (p[2] === 'x' && showX) ? LOOKS : PAPER, { shadow: false, sw: 1 }); });
    return s;
  }
  var deskBox = function (hu, hv) { return { x: DK.x, y: DK.y, a: hu + hv, t: DH, hu: hu, hv: hv }; };
  var DP = { who: G.person(-294, 49), shelf: G.shelf(84, 98), app: G.app(84, -98) };   // desk -(U, 14)-> cabinet; app -(-V, 14)-> desk

  var S = {
    ask: function (lt, L) {
      var b = base({ parts: lt >= L[0] + 1.6 ? [sys].concat(notes(), [q]) : [], hiWin: lt >= L[0] + 2.4 && lt < L[1] });
      var over = b.over + rail('A bigger window: all 12 notes fit. Nothing is cut.', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, '12 notes x 450: 5,400 tokens', 'plain', inA(lt, L[0] + 2.4));
      over += pill(COL(1).x, COL(1).y, 'it all fits', 'mint', inA(lt, L[0] + 3.6), 'check');
      over += rail('Does the answer get better? Pause, and make a guess.', 'violet', inA(lt, L[1]), 1);
      var pk = ride(b.l0.pts, lt, L[0] + .2, 1.0, 'write') + ride(b.l1.pts, lt, L[0] + 1.1, 1.0, 'req') + ride(b.l2.pts, lt, L[0] + 2.4, 1.1, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    rot: function (lt, L) {
      var ents = cols(lt, L[0] + .2, lt >= L[1] + 1);
      var over = rail('More context can make answers worse', 'ink', inA(lt, L[0] + .3));
      over += pill(-250, -60, 'accuracy', 'plain', inA(lt, L[0] + .6));
      over += pill(-98, 128, 'input grows', 'plain', inA(lt, L[0] + .6), 'chart');
      over += pill(-98, 162, 'shape only: an illustration', 'plain', inA(lt, L[1] + 2));
      over += pill(COL(0).x, -100, 'Anthropic docs: context rot', 'violet', inA(lt, L[0] + 3));
      over += pill(COL(0).x, -50, 'Chroma, 2025: 18 models', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(1).x, -16, 'accuracy dropped as input grew', 'danger', inA(lt, L[1] + 2.4));
      over += pill(COL(2).x, 18, '1 distractor: worse answers', 'sand', inA(lt, L[2] + 2.4));
      over += pill(COL(3).x, 52, '4 distractors: worse still', 'danger', inA(lt, L[2] + 4.4));
      over += pill(COL(4).x, 96, 'focused: about 300 tokens', 'mint', inA(lt, L[3] + .8));
      over += pill(COL(5).x, 130, 'full: about 113,000 tokens', 'sand', inA(lt, L[3] + 2.6));
      over += pill(COL(6).x, 164, 'focused won, for every model', 'mint', inA(lt, L[3] + 5.4), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    why: function (lt, L) {
      var b = base({ parts: [sys].concat(notes(LOOK), [q]), glow: true });
      var over = b.over + rail('Each new token: the model weighs every token in the window', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, 'the note that matters', 'mint', inA(lt, L[0] + 2));
      over += pill(COL(1).x, COL(1).y, 'look-alike notes', 'sand', inA(lt, L[1] + .3));
      over += pill(262, COL(2).y, 'more chances to lean on the wrong part', 'danger', inA(lt, L[1] + 2));
      var pk = loop(b.l2.pts, lt, L[0] + .6, 99, 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    desk: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var g = on(1) ? ease((lt - L[1]) / 1.2) : 0, hu = SMALL.hu + (BIG.hu - SMALL.hu) * g, hv = SMALL.hv + (BIG.hv - SMALL.hv) * g;
      var big = g >= 1, nP = big ? Math.min(18, Math.floor((lt - L[1] - 1.2) / .12)) : upto(lt, L[0] + .6, 6, .3);
      var showX = on(1) && lt >= L[1] + 4.2, brk = on(3);
      var ents = desk(hu, hv, big ? BIG.papers : SMALL.papers, g > 0 && !big ? 0 : nP, showX, on(2) && !on(3));
      var model = brk && lt >= L[3] + 4.2;
      ents += fade(D.Person({ x: DP.who.x, y: DP.who.y, role: 'person', face: 'right' }), 1 - inA(lt, L[3] + 3.8)) + fade(D.Model({ x: DP.who.x, y: DP.who.y + 28, highlight: model }), inA(lt, L[3] + 4.2));
      var link = '', pk = '';
      if (brk) {
        var sh = D.Connect(deskBox(hu, hv), DP.shelf, { heads: 'both', variant: model ? 'cut' : 'dashed' });
        ents += D.Shelf({ x: DP.shelf.x, y: DP.shelf.y, highlight: !model });
        link += sh.svg; pk += model ? '' : ride(sh.pts, lt, L[3] + 1.6, 1.4, 'mine', true);
        if (lt >= L[3] + 7.4) { var ap = D.Connect(DP.app, deskBox(hu, hv), { heads: 'end' }); link += ap.svg; ents += D.App({ x: DP.app.x, y: DP.app.y, highlight: true }); pk += loop(ap.pts, lt, L[3] + 7.8, 99, 1.2, 'mine'); }
      }
      var over = P({ x: -112, y: 96, text: big ? 'A bigger desk' : 'A desk: everything for one task', tone: 'plain' });
      over += pill(-250, 130, 'the page that you write on: on the desk too', 'mint', inA(lt, L[0] + 3) * (on(1) ? 0 : 1));
      over += pill(-112, -100, 'papers that look relevant, and are not', 'danger', inA(lt, L[1] + 4.4) * (on(2) ? 0 : 1));
      over += pill(-250, 130, 'a small, clean desk does better', 'mint', inA(lt, L[1] + 7) * (on(2) ? 0 : 1));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (brk ? 0 : 1));
      var MAP = [['the desk = the context window', L[2] + 1], ['the papers = the tokens that you send', L[2] + 3], ['look-alike papers = distractors', L[2] + 5.4]];
      MAP.forEach(function (m, i) { over += pill(262, -96 + i * 34, m[0], 'violet', inA(lt, m[1]) * (brk ? 0 : 1)); });
      if (brk) {
        over += rail('The picture breaks at the filing cabinet', 'sand', inA(lt, L[3]));
        over += name(DP.shelf, 'Filing cabinet');
        over += pill(DP.who.x + 20, DP.who.y + 64, model ? 'The model' : 'A person: walks to it', model ? 'plain' : 'mint', 1);
        over += pill(262, 40, 'the model: nothing beyond the desk', 'danger', inA(lt, L[3] + 4.4));
        if (lt >= L[3] + 7.4) over += pill(DP.app.x + 138, DP.app.y + 4, 'unless your code puts it there', 'mint', inA(lt, L[3] + 7.6), 'server');
      }
      return { links: link, ents: ents, packets: pk, over: over };
    },

    middle: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var T = G.budget(-140, 42, 16), dimMid = lt >= L[0] + 3.6 && !on(1);
      var parts = notes(null, dimMid).map(function (p, i) { return (dimMid && (i < 3 || i >= 9)) ? { n: 1, mat: 'green' } : p; });
      var ents = D.Budget({ x: T.x, y: T.y, cap: 16, parts: [sys].concat(parts, [q]), highlight: dimMid });
      var C1 = { x: 56, y: 98 }, C2 = { x: 112, y: 70 }, sc = on(2) ? ease((lt - L[2] - 1.2) / 1.2) : 0;
      if (sc > 0) {
        ents += D.prism(C2.x, C2.y - 27 * sc, 14, 14, 27 * sc, 'orange', { sw: 1.3 }) + D.prism(C1.x, C1.y - 84 * sc, 14, 14, 84 * sc, 'blue', { sw: 1.3 });
      }
      var over = P({ x: T.x + 20, y: 140, text: 'A long prompt: start, middle, end', tone: 'plain' });
      over += rail('Does the position of a fact matter?', 'ink', inA(lt, L[0] + .3) * (on(1) ? 0 : 1));
      over += pill(COL(0).x, -100, 'Lost in the Middle, 2023', 'plain', inA(lt, L[0] + 2.4));
      over += pill(COL(0).x, -66, 'start and end: used best', 'mint', inA(lt, L[0] + 4.2));
      over += pill(COL(1).x, -32, 'Chroma: little effect from position', 'plain', inA(lt, L[1] + .3));
      over += rail('The studies disagree. Treat long context as unreliable.', 'sand', inA(lt, L[1] + 3));
      if (sc > 0) {
        over += pill(C1.x, C1.y - 84 * sc - 34, 'about 84%', 'mint', inA(lt, L[2] + 2.4));
        over += pill(C2.x + 44, C2.y - 27 * sc - 30, 'about 27%', 'danger', inA(lt, L[2] + 2.4));
      }
      over += pill(COL(3).x, COL(3).y, 'vendor scores, one test', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(4).x, COL(4).y, 'at 1 million tokens', 'plain', inA(lt, L[2] + 1));
      over += rail('A 1 million token window: no promise of careful reading', 'violet', inA(lt, L[3]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    cost: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ct = { app: G.app(-266, 21), llm: G.model(-140, -42), coins: G.coins(-14, 21, 2), watch: G.stopwatch(-28, -98) };   // app -(V, 9)-> model -(U, 9)-> bill
      var a = D.Connect(Ct.app, Ct.llm, {}), b = D.Connect(Ct.llm, Ct.coins, {});
      var ents = D.App({ x: Ct.app.x, y: Ct.app.y }) + D.Model({ x: Ct.llm.x, y: Ct.llm.y, glow: on(1) && !on(2) }) +
        D.Coins({ x: Ct.coins.x, y: Ct.coins.y, stacks: [3, 6], highlight: !on(1) }) + fade(D.Stopwatch({ x: Ct.watch.x, y: Ct.watch.y, highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(Ct.app, 'Your app', 'server') + name(Ct.llm, 'The model', 'zap') + name(Ct.coins, 'The bill', 'chart') + fade(name(Ct.watch, 'The first token', 'clock'), inA(lt, L[1]));
      over += pill(250, COL(0).y - 60, 'input tokens: paid on every call', 'sand', inA(lt, L[0] + 1));
      over += pill(250, COL(0).y - 26, 'the first token: later', 'sand', inA(lt, L[1] + .3));
      over += pill(250, COL(1).y, 'the model reads everything first', 'plain', inA(lt, L[1] + 1.6));
      over += pill(250, COL(3).y - 16, 'from Claude 4.6: no extra for long prompts', 'mint', inA(lt, L[2] + .3));
      over += pill(250, COL(4).y - 16, 'one exception: Haiku 5.5', 'plain', inA(lt, L[2] + 3.4));
      over += pill(250, COL(5).y - 16, 'over 100,000 tokens: 5 times per token', 'danger', inA(lt, L[2] + 5));
      var pk = loop(a.pts, lt, L[0] + .4, L[1] + 4, 1.4, 'req') + loop(b.pts, lt, L[0] + 1.2, 99, 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var ents = desk(SMALL.hu, SMALL.hv, SMALL.papers, 6, false, lt >= L[1]) + D.Person({ x: DP.who.x, y: DP.who.y, role: 'person', face: 'right' });
      var over = P({ x: -112, y: 96, text: 'A small, clean desk', tone: 'mint' });
      over += rail('Everything fits. A better answer? Not by itself.', 'ink', inA(lt, L[0] + .3));
      over += rail('Fitting is not the same as using', 'violet', inA(lt, L[0] + 4.4), 1);
      over += pill(COL(0).x, COL(0).y - 40, 'keep the desk small and clean', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(1).x, COL(1).y - 40, 'send what matters', 'mint', inA(lt, L[1] + 2.4), 'check');
      over += pill(COL(2).x, COL(2).y - 40, 'not everything that fits', 'sand', inA(lt, L[1] + 3.4));
      return { links: '', ents: ents, packets: '', over: over };
    }
  };
  function upto(lt, t0, n, dt) { return lt < t0 ? 0 : Math.min(n, 1 + Math.floor((lt - t0) / dt)); }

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
