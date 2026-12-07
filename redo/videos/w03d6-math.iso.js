/* House 3D frames for "Pricing a call by hand" (w03d6-math).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', agency: 'A translation agency', predict: 'Price it by hand', scale: 'A million turns', chat: 'A chat of 20 turns', limits: 'Three cautions', moral: 'The moral' };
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
  function words(pts, lt, t0, t1, gap, kind) {  // output tokens: one packet after another, while a line is spoken
    var s = ''; if (lt < t0) return s;
    for (var k = 0; t0 + k * gap < Math.min(lt, t1); k++) s += ride(pts, lt, t0 + k * gap, .9, kind || 'back', true);
    return s;
  }
  function burst(pts, lt, t0, n, kind) {  // input tokens: read together, so they travel as one group
    var s = ''; for (var k = 0; k < n; k++) s += ride(pts, lt, t0 + k * .09, .8, kind || 'req'); return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }
  // two cost bars that grow in: rows of [label, value, max, fill, value text, start time]
  function bars(lt, rows, x0, y0, wmax) {
    var s = '';
    rows.forEach(function (r, i) {
      var y = y0 + i * 32, shown = inA(lt, r[5]); if (shown <= 0) return;
      var w = Math.max(3, wmax * r[1] / r[2] * ease((lt - r[5]) / .8));
      var g = '<rect x="' + (x0 + 44) + '" y="' + (y - 8) + '" width="' + wmax + '" height="16" rx="5" fill="#fbf6ef" stroke="#d8cdbd" stroke-width="1"/>';
      g += '<rect x="' + (x0 + 44) + '" y="' + (y - 8) + '" width="' + w.toFixed(1) + '" height="16" rx="5" fill="' + r[3] + '" stroke="#211e1b" stroke-width="1.4"/>';
      g += '<text x="' + (x0 + 52 + wmax) + '" y="' + (y + 4) + '" font-family="Comfortaa" font-size="11" font-weight="700" fill="#211e1b">' + r[4] + '</text>';
      s += fade(P({ x: x0, y: y, text: r[0], tone: 'plain' }) + g, shown);
    });
    return s;
  }

  // layouts (top-face centres on grid nodes)
  var A = { user: G.person(-280, -14), app: G.app(-112, 70), model: G.model(84, -28), small: G.model(-252, 140), hist: G.docs(-252, 140) };
  var T = { doc: G.docs(-112, 70), tr: G.person(84, -28), out: G.docs(280, 70) };
  var IN = '#e8834d', OUT = '#9fd28f';

  function job(lt, o) {
    var ua = D.Connect(A.user, A.app, { heads: 'both', variant: o.ua ? 'solid' : 'dashed' }), am = D.Connect(A.app, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' });
    var as = o.small ? D.Connect(A.app, A.small, { heads: 'both', variant: o.as ? 'solid' : 'off' }) : null;
    var ents = (o.small ? fade(D.Model({ x: A.small.x, y: A.small.y, mat: 'green', highlight: o.hiSmall, glow: o.hiSmall }), o.small) : '') +
      (o.hist ? D.Docs({ x: A.hist.x, y: A.hist.y, count: o.hist, highlight: o.hiHist }) : '') +
      D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right', highlight: o.hiUser }) +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.user, 'Customer', 'user') + name(A.app, 'Your code', 'server') + name(A.model, o.modelName || 'Claude', 'zap') +
      (o.small ? fade(name(A.small, 'Haiku 5.5', 'zap', o.hiSmall ? 'mint' : 'plain'), o.small) : '') + (o.hist ? name(A.hist, 'History', 'file') : '');
    return { ua: ua, am: am, as: as, links: ua.svg + am.svg + (as ? as.svg : ''), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var c = job(lt, { ua: true, am: true, hiModel: lt >= L[0] + 1.2 });
      var over = c.over;
      over += pill(270, 40, '2,000 tokens in', 'sand', inA(lt, L[0] + 1.0));
      over += pill(270, 72, '500 tokens out', 'mint', inA(lt, L[0] + 2.4));
      over += rail('Which side costs more?', 'ink', inA(lt, L[1] + .6));
      var pk = ride(c.ua.pts, lt, L[0], .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + .8, .9, 'heavy') +
        words(c.am.pts, lt, L[0] + 2.0, L[0] + 3.6, .4) + loop(c.am.pts, lt, L[1], 99, 1.1, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    agency: function (lt, L) {
      var dt = D.Connect(T.doc, T.tr, { variant: lt >= L[1] ? 'solid' : 'dashed' }), to = D.Connect(T.tr, T.out, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: T.doc.x, y: T.doc.y, highlight: during(lt, L, 1, 2) }) +
        D.Person({ x: T.tr.x, y: T.tr.y, role: 'person', face: 'left', highlight: lt >= L[1] }) +
        fade(D.Docs({ x: T.out.x, y: T.out.y, highlight: during(lt, L, 2, 3) }), inA(lt, L[2]));
      var over = name(T.doc, 'Your document', 'file') + name(T.tr, 'Translator', 'user') + fade(name(T.out, 'The translation', 'file'), inA(lt, L[2]));
      over += rail('a translation agency', 'sand', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += pill(-100, -100, 'reads the whole page at once: input', 'mint', inA(lt, L[1] + .6));
      over += pill(-20, 176, 'writes one word after another: output', 'sand', inA(lt, L[2] + .6));
      over += rail('each written word costs more: 5 × on Claude 5.5', 'ink', inA(lt, L[3]));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += burst(dt.pts, lt, L[1] + .3 + k * 1.6, 4);
      pk += words(to.pts, lt, L[2] + .3, 99, .55);
      return { links: dt.svg + to.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var c = job(lt, { am: true, hiApp: during(lt, L, 1, 2), hiModel: lt >= L[2] });
      var over = c.over;
      over += rail('for each side: tokens × price ÷ 1 million', 'ink', inA(lt, L[0]));
      over += pill(270, 40, 'input: 2,000 × $2 ÷ 1M = $0.004', 'sand', inA(lt, L[1] + .4));
      over += pill(270, 72, 'output: 500 × $10 ÷ 1M = $0.005', 'sand', inA(lt, L[2] + .4));
      over += pill(270, 104, 'total: $0.009', 'mint', inA(lt, L[3] + .4));
      over += pill(-40, -100, 'a quarter of the tokens, more of the cost', 'violet', inA(lt, L[3] + 1.4));
      over += bars(lt, [['input', 4, 5, IN, '$0.004', L[1] + .4], ['output', 5, 5, OUT, '$0.005', L[2] + .4]], 20, 150, 200);
      var pk = burst(c.am.pts, lt, L[1], 5, 'heavy') + words(c.am.pts, lt, L[2], L[3], .45);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    scale: function (lt, L) {
      var c = job(lt, { am: true, as: lt >= L[2], small: inA(lt, L[2]), hiModel: during(lt, L, 1, 2), hiSmall: lt >= L[2], modelName: 'Sonnet 5.5' });
      var over = c.over;
      over += rail('1 million turns a month', 'ink', inA(lt, L[0]));
      over += pill(270, 40, 'Sonnet 5.5: $9,000 a month', 'sand', inA(lt, L[1] + .4));
      over += pill(270, 72, 'Haiku 5.5: $450 a month', 'mint', inA(lt, L[2] + .6));
      over += pill(270, 104, 'about 20 times less', 'mint', inA(lt, L[2] + 2.2));
      var pk = loop(c.am.pts, lt, L[0], L[2], .9, 'heavy') + (lt >= L[2] && c.as ? loop(c.as.pts, lt, L[2] + .3, 99, .9, 'heavy') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    chat: function (lt, L) {
      var turn = lt < L[1] ? 1 : Math.min(20, 1 + Math.floor((lt - L[1]) / ((L[2] - L[1]) / 20)));
      var c = job(lt, { ua: true, am: true, hist: turn, hiHist: during(lt, L, 1, 2), hiApp: during(lt, L, 1, 2) });
      var over = c.over;
      over += rail('output is the big cost. Right?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('every turn sends the whole history again', 'sand', inA(lt, L[1]));
      over += pill(270, 40, 'turn 1: 1,300 tokens in', 'plain', inA(lt, L[1] + .4));
      over += pill(270, 72, 'turn 20: 12,700 tokens in', 'danger', inA(lt, L[1] + 2.6));
      over += bars(lt, [['input', 28, 28, IN, '$0.28', L[2] + .4], ['output', 6, 28, OUT, '$0.06', L[2] + 2.6]], 150, 112, 150);
      over += pill(-20, 176, 'the history is the big cost, and it grows', 'violet', inA(lt, L[3] + .4));
      var pk = lt >= L[1] ? loop(c.am.pts, lt, L[1], 99, .9, 'heavy') : ride(c.ua.pts, lt, L[0] + .4, .8, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var c = job(lt, { am: true, hiModel: lt >= L[3] });
      var over = c.over;
      over += rail('three cautions before you promise a number', 'ink', inA(lt, L[0]));
      over += pill(270, 40, 'example prices: October 2026', 'sand', inA(lt, L[1] + .4));
      over += pill(270, 72, 'Claude 4.7+: about 30% more tokens', 'sand', inA(lt, L[2] + .4));
      over += pill(270, 104, 'hidden thinking: billed as output', 'danger', inA(lt, L[3] + .4));
      over += pill(-20, 176, 'count the tokens of your own prompts', 'mint', inA(lt, L[3] + 2.2));
      var pk = lt >= L[3] ? words(c.am.pts, lt, L[3] + .3, L[3] + 3, .4, 'mine') : '';
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = job(lt, { ua: true, am: true });
      var over = c.over;
      over += bars(lt, [['input', 4, 5, IN, '$0.004', L[0] + .4], ['output', 5, 5, OUT, '$0.005', L[0] + 1.4]], 20, 150, 200);
      over += rail('tokens in × price in, plus tokens out × price out, ÷ 1 million', 'ink', inA(lt, L[1]));
      over += rail('In a chat, most tokens are history.', 'mint', inA(lt, L[2] + .4), -146);
      var pk = loop(c.ua.pts, lt, L[0], 99, .9, 'msg', false, 'rect') + loop(c.am.pts, lt, L[0] + .5, 99, 1.1, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
    var big = document.getElementById('big');
    big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
