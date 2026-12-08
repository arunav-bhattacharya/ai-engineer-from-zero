/* House 3D frames for "Order matters, for the answer and the bill" (w04d4-order).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The context is a Budget tray: its front (lower-left) end is the top of the prompt, its far end holds the question.
   The judge and the packet come back from the first video of this lesson. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Does the order matter?', judge: 'The packet, in order', order: 'From the top', sources: 'What the guides say',
    cache: 'The order and your bill', stamp: 'A timestamp on top', append: 'Append, do not edit', moral: 'The moral' };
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

  // one context as a tray of 18 cells, centred at (-112, 56): the top of the prompt is at the front end, about (-238, 119)
  function tray(x, y, cap, parts, hi) { return D.Budget({ x: x, y: y, cap: cap, parts: parts, highlight: hi }); }
  var PARTS = [{ n: 2, label: 'rules', mat: 'purple' }, { n: 2, label: 'tools', mat: 'blue' }, { n: 3, label: 'examples', mat: 'yellow' },
    { n: 4, label: 'documents', mat: 'green' }, { n: 3, label: 'summary', mat: 'purple' }, { n: 3, label: 'recent', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }];
  var MIXED = [{ n: 3, label: 'recent', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }, { n: 2, label: 'rules', mat: 'purple' },
    { n: 4, label: 'documents', mat: 'green' }, { n: 3, label: 'summary', mat: 'purple' }];
  // the packet -(V)-> the judge
  var J = { packet: G.form(-112, 56), judge: G.person(28, -14) };
  // your code -(U)-> the history -(V)-> the model
  var Ap = { app: G.app(-252, -14), hist: G.form(-112, 56), llm: G.model(28, -14) };
  var acc = G.gauge(112, 84);

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-112, 56, 18, MIXED, lt >= L[1]);
      var over = rail('The right parts for the bill-pay bot', 'ink', inA(lt, .3) * (lt < L[1] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'the rules', 'plain', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'three policy sections', 'plain', inA(lt, f(0, .42)));
      over += pill(COL(2).x, COL(2).y, 'a summary, the recent turns', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'the question', 'plain', inA(lt, f(0, .8)));
      over += pill(COL(5).x, COL(5).y, 'the model reads them all', 'sand', inA(lt, L[1] + .2));
      over += rail('Does the order matter? Pause, and make a guess.', 'violet', inA(lt, f(1, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    judge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = D.Connect(J.packet, J.judge, {});
      var n = lt < L[1] ? 0 : (lt < f(1, .3) ? 1 : (lt < f(1, .62) ? 3 : 4));
      var rows = [{ label: 'standing rules' }, { label: 'exhibit A' }, { label: 'exhibit B' }, { label: 'the question', mark: 'ok' }].slice(0, n);
      var ents = D.Form({ x: J.packet.x, y: J.packet.y, title: 'Packet', rows: rows.length ? rows : [{ label: '' }], mat: 'yellow', highlight: lt >= L[1] && lt < L[2] }) +
        D.Person({ x: J.judge.x, y: J.judge.y, role: 'person', face: 'left', highlight: lt < L[1] });
      var over = name(J.packet, 'The packet', 'file') + name(J.judge, 'The judge', 'user');
      over += pill(COL(0).x, COL(0).y, 'rules on top', 'sand', inA(lt, f(1, .1)));
      over += pill(COL(1).x, COL(1).y, 'exhibits, each with a tab', 'sand', inA(lt, f(1, .4)));
      over += pill(COL(2).x, COL(2).y, 'the question: last page', 'sand', inA(lt, f(1, .7)));
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += pill(COL(4).x, COL(4).y, 'standing rules = system rules', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(5).x, COL(5).y, 'exhibit = a tagged document', 'violet', inA(lt, f(2, .45)));
      over += pill(COL(6).x, COL(6).y, 'last page = the question', 'violet', inA(lt, f(2, .78)));
      var pk = loop(k.pts, lt, .4, 99, 1.4, 'msg', false, 'rect');
      return { links: k.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var at = [f(0, .3), f(0, .55), f(0, .78), f(1, .25), f(1, .5), f(1, .78), L[2] + .2];
      var shown = PARTS.map(function (p, i) { return lt >= at[i] ? p : { n: p.n, empty: true }; });
      var ents = tray(-112, 56, 18, shown, lt >= L[2]);
      var names = ['1. rules, output format', '2. tool definitions', '3. fixed examples', '4. documents, tagged', '5. summary of older chat', '6. recent turns, word for word', '7. the question, last'];
      var over = rail('From the top', 'ink', inA(lt, .2));
      names.forEach(function (t, i) { over += pill(COL(i).x, COL(i).y, t, i === 6 ? 'mint' : 'plain', inA(lt, at[i]), i === 6 ? 'check' : undefined); });
      over += pill(-238, 152, 'the top', 'plain', inA(lt, at[0]));
      over += pill(60, -36, 'the question', 'mint', inA(lt, at[6]));
      return { links: '', ents: ents, packets: '', over: over };
    },

    sources: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var ents = tray(-112, 56, 18, [{ n: 7, label: 'static parts', mat: 'purple' }, { n: 8, label: 'documents', mat: 'green' }, { n: 2, label: 'dynamic', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }], !two) +
        fade(D.Gauge({ x: acc.x, y: acc.y, value: two ? .5 + .3 * cl((lt - f(1, .45)) / 1.2) : .5, highlight: two }), inA(lt, L[1]));
      var over = fade(name(acc, 'Answer quality'), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, 'OpenAI guide', 'plain', inA(lt, L[0] + .3), 'file');
      over += pill(COL(1).x, COL(1).y, 'static first, dynamic later', 'mint', inA(lt, f(0, .55)), 'check');
      over += pill(COL(3).x, COL(3).y, 'Anthropic', 'plain', inA(lt, L[1] + .2), 'file');
      over += pill(COL(4).x, COL(4).y, 'the question after documents', 'sand', inA(lt, f(1, .3)));
      over += pill(COL(5).x, COL(5).y, 'up to 30% better answers', 'mint', inA(lt, f(1, .65)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    cache: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, hit = lt >= L[1], chg = lt >= f(2, .15), miss = lt >= L[3];
      var c2 = !hit ? [{ n: 10, label: 'stable parts', mat: 'purple' }, { n: 1, label: '', mat: 'orange' }]
        : !chg ? [{ n: 10, label: 'cache hit', mat: 'yellow' }, { n: 1, label: '', mat: 'orange' }]
        : [{ n: 2, label: 'hit', mat: 'yellow' }, { n: 1, label: '', mat: 'orange' }, { n: 7, label: miss ? 'read again' : 'stable parts', mat: miss ? 'blue' : 'purple' }, { n: 1, label: '', mat: 'orange' }];
      var ents = tray(-182, 7, 12, [{ n: 10, label: 'stable parts', mat: 'purple' }, { n: 1, label: '', mat: 'orange' }], false) +
        fade(tray(-70, 63, 12, c2, hit), inA(lt, f(0, .5)));
      var over = rail('Prompt caching: an identical prefix', 'ink', inA(lt, L[0] + .3));
      over += pill(-248, 74, 'call 1', 'plain', inA(lt, .3)) + pill(-136, 130, 'call 2', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'the same first tokens', 'sand', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'call 2 reuses them, pays less', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'change one token near the top', 'danger', inA(lt, f(2, .15)));
      over += rail('What happens to the cache? Pause, and make a guess.', 'violet', inA(lt, f(2, .5)) * (miss ? 0 : 1), 1);
      over += pill(COL(5).x, COL(5).y, 'everything after it: a miss', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(6).x, COL(6).y, 'only the part above still hits', 'plain', inA(lt, f(3, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    stamp: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var call = function (mat) { return [{ n: 1, label: '', mat: mat }, { n: 9, label: two ? 'read again' : 'stable parts', mat: two ? 'blue' : 'purple' }, { n: 1, label: '', mat: 'orange' }]; };
      var ents = tray(-182, 7, 12, call('orange'), false) + fade(tray(-70, 63, 12, call('green'), two), inA(lt, L[1]));
      var over = pill(-248, 74, 'call 1', 'plain', inA(lt, .3)) + fade(pill(-136, 130, 'call 2', 'plain', 1), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, 'a common mistake', 'plain', inA(lt, .3));
      over += pill(COL(1).x, COL(1).y, 'a timestamp at the top', 'danger', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'or the name of the user', 'danger', inA(lt, f(0, .75)));
      over += pill(COL(4).x, COL(4).y, 'rebuilt on every call', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(5).x, COL(5).y, 'the first tokens differ', 'sand', inA(lt, f(1, .45)));
      over += pill(COL(6).x, COL(6).y, 'no cache hit, ever', 'danger', inA(lt, f(1, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    append: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, edit = lt >= f(0, .5) && lt < L[2], add = lt >= f(2, .4);
      var a = D.Connect(Ap.app, Ap.hist, {}), b = D.Connect(Ap.hist, Ap.llm, {});
      var rows = [{ label: 'turn 1', mark: edit ? 'bad' : undefined }, { label: 'thinking' }, { label: 'turn 2' }, { label: 'thinking' }];
      if (add) rows.push({ label: 'new fact', mark: 'ok' });
      var ents = D.App({ x: Ap.app.x, y: Ap.app.y, highlight: edit }) + D.Form({ x: Ap.hist.x, y: Ap.hist.y, title: 'History', rows: rows, mat: 'purple', highlight: add }) +
        D.Model({ x: Ap.llm.x, y: Ap.llm.y, glow: true, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Ap.app, 'Your code') + name(Ap.hist, 'The conversation', 'file') + name(Ap.llm, 'Claude');
      over += pill(COL(0).x, COL(0).y, 'edit an earlier turn', 'danger', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'a 400 error', 'danger', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'thinking: hidden reasoning', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'append-only history', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(6).x, COL(6).y, 'new facts go below', 'mint', inA(lt, f(2, .45)), 'check');
      over += pill(COL(7).x, COL(7).y, 'leave the top alone', 'mint', inA(lt, f(2, .75)), 'check');
      var pk = (edit ? ride(a.pts, lt, f(0, .5), 1.2, 'poison') : '') + (add ? ride(a.pts, lt, f(2, .3), 1.2, 'mine') : '') + loop(b.pts, lt, .4, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-112, 56, 18, PARTS, lt >= L[1] && lt < L[2]);
      var over = rail('Yes: for the answer, and for the bill', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(1).x, COL(1).y, 'stable parts on top', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(2).x, COL(2).y, 'new facts appended below', 'violet', inA(lt, f(1, .4)));
      over += pill(COL(3).x, COL(3).y, 'the question, last', 'violet', inA(lt, f(1, .75)), 'check');
      over += pill(-238, 152, 'the top', 'plain', inA(lt, .3)) + pill(60, -36, 'the question', 'mint', inA(lt, .3));
      over += rail('Next: make the parts fit a budget', 'violet', inA(lt, L[2] + .2), 1);
      return { links: '', ents: ents, packets: '', over: over };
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
