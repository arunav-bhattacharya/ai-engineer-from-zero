/* House 3D frames for "Temperature and top-p, worked by hand" (w02d2-temperature).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The odds are an Odds chart (three bars: received, declined, lost). Its bars follow softmax(scores / T) live,
   so a change of temperature grows and shrinks them on screen. Scores 3, 2, 0 come from the lesson's worked example. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = {};
  window.CEN = { ask: [-62, 67], scores: [-42, 73], divide: [-42, 73], die: [-42, 84], hand: [-47, 71], name: [-47, 109], limits: [-84, 35], moral: [-42, 81] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 232, -65], scores: [190, 232, -84], divide: [190, 232, -84], die: [190, 232, -63], hand: [190, 232, -87], name: [190, 232, -87], limits: [190, 175, -133], moral: [190, 232, -68] };
  var SLOT = { ask: { 0: [-1, 0], 1: [0, 0], 2: [1, 0] }, scores: { 0: [-1, 0], 1: [1, 0], 2: [1, 1] }, divide: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] }, die: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] }, hand: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0] }, name: { 0: [-1, 0], 1: [1, 0], 2: [1, 1] }, limits: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', scores: 'Scores are no odds', divide: 'The obvious fix', die: 'A loaded die', hand: 'Make a guess', name: 'Name it', limits: 'Where it stops', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  var lerp = function (a, b, f) { return a + (b - a) * f; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // the worked example: three candidates after "Your payment of $40 was"
  var TOK = [' received', ' declined', ' lost'], SCORE = [3, 2, 0];
  function soft(T) { var e = SCORE.map(function (s) { return Math.exp(s / T); }), z = e[0] + e[1] + e[2]; return e.map(function (v) { return v / z; }); }
  var pc = function (p) { return (Math.round(p * 1000) / 10).toFixed(1) + '%'; };
  // layout (top-face centres): your app -(U, 12)-> model -(V, 16)-> odds chart
  var A = { app: G.app(-308, 56), llm: G.model(-140, 140), odds: G.odds(84, 28, 3, 5) };
  var Lm = { app: G.app(-252, 0), local: G.model(-84, 84), hosted: G.model(-84, -84) };
  // the chart and its links: bars = [[p, tag]], o = {kept, hi, glow}
  function base(lt, bars, o) {
    o = o || {};
    var l1 = D.Connect(A.app, A.llm, { heads: 'end', variant: o.req ? 'solid' : 'dashed' });
    var l2 = D.Connect(A.llm, A.odds, { heads: 'end', variant: o.odds ? 'solid' : 'dashed' });
    var ents = D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.llm.x, y: A.llm.y, glow: o.glow, highlight: o.glow }) +
      D.Odds({ x: A.odds.x, y: A.odds.y, gap: 5, max: 110, pct: true, kept: o.kept, highlight: o.hi,
        bars: bars.map(function (b, i) { return { label: TOK[i], p: b[0], t: b[1] }; }) });
    var over = name(A.app, 'Your app', 'server') + name(A.llm, 'The model', 'zap') + P({ x: 196, y: 106, text: 'Odds for the next token' });
    return { l1: l1, l2: l2, links: l1.svg + l2.svg, ents: ents, over: over };
  }
  var live = function (T) { return soft(T).map(function (p) { return [p, pc(p)]; }); };

  var S = {
    ask: function (lt, L) {
      var b = base(lt, [[.04, '?'], [.04, '?'], [.04, '?']], { req: lt >= L[0], odds: lt >= L[2], glow: lt >= L[1] && lt < L[3] });
      var over = b.over + pill(A.app.x, A.app.y - 66, 'Your payment of $40 was ...', 'sand', inA(lt, L[0] + .2));
      over += col(0, 'received?', 'plain', inA(lt, L[2])) + col(1, 'declined?', 'plain', inA(lt, L[2] + .5)) +
        col(2, 'lost?', 'plain', inA(lt, L[2] + 1));
      over += rail('Who sets the odds? Can you change them?', 'ink', inA(lt, L[3]));
      var pk = ride(b.l1.pts, lt, L[0] + .5, 1.3, 'req') + loop(b.l2.pts, lt, L[2], L[3] + 2, 1.1, 'mine');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    scores: function (lt, L) {
      var show = lt >= L[1];
      var bars = SCORE.map(function (s) { return [show ? s / 3 * .8 : .04, show ? String(s) : '?']; });
      var b = base(lt, bars, { odds: true, glow: lt >= L[1] && lt < L[2] });
      var over = b.over + rail('Start with a score', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += col(0, 'raw scores: 3, 2 and 0', 'violet', inA(lt, L[1] + .4));
      over += col(1, 'a score is no probability', 'danger', inA(lt, L[2]));
      over += col(2, '3 out of what?', 'sand', inA(lt, L[2] + 1));
      over += rail('We need odds that add up to 1', 'mint', inA(lt, L[3]));
      return { links: b.links, ents: b.ents, packets: loop(b.l2.pts, lt, L[1], L[2] + 1, 1.1, 'mine'), over: over };
    },
    divide: function (lt, L) {
      var naive = lt >= L[1];
      var bars = SCORE.map(function (s) { return [s / 3 * .8, naive ? Math.round(s / 5 * 100) + '%' : String(s)]; });
      var b = base(lt, bars, { odds: true, hi: lt >= L[1] && lt < L[2] });
      var over = b.over + rail('The obvious fix: divide by the total', 'ink', inA(lt, L[0]) * (lt < L[4] ? 1 : 0));
      over += col(0, '3 + 2 + 0 = 5', 'sand', inA(lt, L[1]));
      over += col(1, 'lost: 0%, never picked', 'plain', inA(lt, L[1] + 1.2));
      over += col(2, 'a score of -2.7?', 'violet', inA(lt, L[2]));
      over += col(3, 'a negative chance: no die rolls that', 'danger', inA(lt, L[3]));
      over += rail('Well. That fix lasted about one slide.', 'violet', inA(lt, L[4]));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    die: function (lt, L) {
      var b = base(lt, soft(1).map(function (p) { return [p, '']; }), { odds: true, hi: lt >= L[3] && lt < L[5] });
      var over = b.over + rail('A loaded die', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += rail('big faces: often · tiny faces: rarely', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0), 1);
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += col(0, 'a face = a token', 'plain', inA(lt, L[3]));
      over += col(1, 'face size = probability', 'plain', inA(lt, L[4]));
      over += col(2, 'softmax paints the faces', 'violet', inA(lt, L[5]));
      over += col(3, 'temperature reshapes the die', 'mint', inA(lt, L[6]));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    hand: function (lt, L) {
      var T = lt < L[4] ? 1 : lt < L[5] ? lerp(1, .5, ease((lt - L[4]) / 1.4)) : lerp(.5, 2, ease((lt - L[5]) / 1.6));
      var bars = lt < L[2] ? SCORE.map(function (s) { return [s / 3 * .8, String(s)]; }) : live(T);
      var b = base(lt, bars, { odds: true, hi: lt >= L[4] });
      var over = b.over + pill(A.app.x, A.app.y - 66, 'temperature ' + (Math.round(T * 10) / 10).toFixed(1), 'ink', inA(lt, L[0]));
      over += col(0, 'e^3 = 20.1 · e^2 = 7.4 · e^0 = 1', 'violet', inA(lt, L[0] + .6) * (lt < L[4] ? 1 : 0));
      over += col(1, 'total 28.5', 'sand', inA(lt, L[1] + 1.4) * (lt < L[4] ? 1 : 0));
      over += col(2, '20.1 / 28.5 = 70.5%', 'mint', inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += rail('Make a guess: does lost grow or shrink?', 'ink', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += col(0, 'scores / 0.5 = 6, 4, 0: the gaps double', 'violet', inA(lt, L[4]) * (lt < L[5] ? 1 : 0));
      over += col(1, 'lost almost vanishes', 'mint', inA(lt, L[4] + 1.6) * (lt < L[5] ? 1 : 0));
      over += col(0, 'scores / 2 = 1.5, 1, 0: the gaps halve', 'violet', inA(lt, L[5]));
      over += col(1, 'lost: 3.5% to 12.2%', 'danger', inA(lt, L[6]));
      over += col(2, 'about money: a real risk', 'danger', inA(lt, L[6] + .8));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var T = lt < L[1] ? 1 : lt < L[1] + 2 ? lerp(1, .5, ease((lt - L[1]) / 1.2)) : lt < L[2] ? lerp(.5, 2, ease((lt - L[1] - 2) / 1.4)) : lt < L[4] ? 1 : 2;
      var kept = lt >= L[3] && lt < L[4] ? 2 : null;
      var b = base(lt, live(T), { odds: true, hi: lt >= L[2] });
      var over = b.over + pill(A.app.x, A.app.y - 66, 'temperature ' + (Math.round(T * 10) / 10).toFixed(1), 'ink', inA(lt, L[0]));
      b.ents = D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.llm.x, y: A.llm.y }) +
        D.Odds({ x: A.odds.x, y: A.odds.y, gap: 5, max: 110, pct: true, kept: kept, highlight: lt >= L[2],
          bars: live(T).map(function (v, i) { return { label: TOK[i], p: v[0], t: v[1] }; }) });
      over += col(0, 'low: sharper · high: flatter', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += col(0, 'top-p 0.9: keep the top tokens to 90%', 'violet', inA(lt, L[2]));
      over += col(1, 'T 1: 70.5 + 25.9 = 96.4%, keep 2', 'mint', inA(lt, L[3]));
      over += col(2, 'T 2: 54.7 + 33.1 = 87.8%, keep 3', 'sand', inA(lt, L[4]));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var l1 = D.Connect(Lm.app, Lm.local, { heads: 'end', variant: lt >= L[4] ? 'solid' : 'dashed', id: 'loc' });
      var l2 = D.Connect(Lm.app, Lm.hosted, { heads: 'end', variant: lt >= L[3] ? 'cut' : 'dashed', id: 'hos' });
      var ents = D.App({ x: Lm.app.x, y: Lm.app.y }) + D.Model({ x: Lm.local.x, y: Lm.local.y, glow: lt >= L[4], highlight: lt >= L[4] }) +
        D.Model({ x: Lm.hosted.x, y: Lm.hosted.y, mat: 'orange' });
      var over = name(Lm.app, 'Your app', 'server') + name(Lm.local, 'Local model (Ollama)', 'zap', lt >= L[4] ? 'mint' : 'plain') +
        P({ x: Lm.hosted.x + 150, y: Lm.hosted.y + 8, text: 'Claude 5.5 (hosted)' });
      over += rail('Where do the dials stop working?', 'ink', inA(lt, L[0]));
      over += col(0, 'one dial at a time', 'violet', inA(lt, L[1]));
      over += col(1, 'temperature 0: no promise here', 'sand', inA(lt, L[2]));
      over += col(2, '400 error: temperature rejected', 'danger', inA(lt, L[3]));
      over += col(3, 'all the dials work here', 'mint', inA(lt, L[4]));
      over += col(4, 'hosted: the tone goes in the prompt', 'mint', inA(lt, L[4] + 1));
      var pk = ride(l2.pts, lt, L[3] - .2, 1.1, 'req') + ride(l2.pts, lt, L[3] + .9, 1.1, 'poison', true) + loop(l1.pts, lt, L[4], L[4] + 6, 1.2, 'req');
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var b = base(lt, live(1), { odds: true, kept: lt >= L[2] ? 2 : null });
      var over = b.over + rail('Who sets the odds?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += col(0, 'the model: the scores', 'plain', inA(lt, L[1]));
      over += col(1, 'softmax: a loaded die', 'violet', inA(lt, L[1] + .8));
      over += col(2, 'temperature: reshapes the die', 'sand', inA(lt, L[2]));
      over += col(3, 'top-p: trims the tiny faces', 'mint', inA(lt, L[2] + .8));
      over += rail('next: why temperature 0 can wobble', 'violet', inA(lt, L[3]));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Temperature', 'Top-p'].map(function (w, i) {
      var lit = lt >= L[i * 2]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
