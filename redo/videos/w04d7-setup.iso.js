/* House 3D frames for "The ticket classifier and its test" (w04d7-setup).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'Route one ticket', fix: 'The obvious fix', ab: 'An A/B test', tricky: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // the rail, left of the chat column
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, run 1 over run 2
  function chat(text, tone, a, row) { return fade(Say({ x: 210, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function col(i, text, tone, a) { return note(-268, -150 + i * 28, text, tone, a); }  // a column on the left


  // layouts (top-face centres on grid nodes)
  var E = { tix: G.docs(-112, -42), pool: G.docs(-112, 98), app: G.app(28, 28), llm: G.model(168, 98) };
  var X = { traffic: G.docs(-140, 0), a: G.app(0, -70), b: G.app(0, 70) };

  var S = {
    ask: function (lt, L) { return sys(lt, L, 'ask'); },
    why: function (lt, L) { return sys(lt, L, 'why'); },
    fix: function (lt, L) { return sys(lt, L, 'fix'); },
    ab: function (lt, L) {
      var la = D.Connect(X.traffic, X.a, {}), lb = D.Connect(X.traffic, X.b, {});
      var ents = D.Docs({ x: X.traffic.x, y: X.traffic.y, count: null, highlight: lt < L[1] }) + D.App({ x: X.a.x, y: X.a.y }) + D.App({ x: X.b.x, y: X.b.y });
      var over = name(X.traffic, 'Replayed traffic', 'file') + name(X.a, 'Retry policy A', 'server') + name(X.b, 'Retry policy B', 'server');
      var maps = [['the traffic = the 20 labeled tickets', 1], ['the policies = the prompts: only the examples change', 2], ['the metrics = scores against the gold labels', 3]];
      maps.forEach(function (m, i) { over += note(220, -28 + i * 28, m[0], 'violet', inA(lt, L[m[1]])); });
      return { links: la.svg + lb.svg, ents: ents, packets: loop(la.pts, lt, L[0] + .4, 99, 1.2, 'req') + loop(lb.pts, lt, L[0] + .4, 99, 1.2, 'req'), over: over };
    },
    tricky: function (lt, L) { return sys(lt, L, 'tricky'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: test tickets -U-> classify.py -U-> the model; in "fix" the example pool joins -V-> classify.py
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var pool = k === 'fix' && on(1);
    var ta = D.Connect(E.tix, E.app, {}), al = D.Connect(E.app, E.llm, { heads: 'both' });
    var pa = pool ? D.Connect(E.pool, E.app, {}) : null;
    var ents = D.Docs({ x: E.tix.x, y: E.tix.y, count: 20, highlight: (k === 'why' && during(0, 2)) || k === 'tricky' }) +
      (pool ? D.Docs({ x: E.pool.x, y: E.pool.y, count: 14 }) : '') +
      D.App({ x: E.app.x, y: E.app.y, highlight: k === 'name' }) +
      D.Model({ x: E.llm.x, y: E.llm.y, mat: (k === 'fix' && on(1)) || (k === 'limits' && on(1)) ? 'orange' : 'blue', highlight: k === 'fix' && on(1), glow: k === 'fix' && on(1) });
    var over = name(E.tix, 'Test tickets', 'file') + name(E.app, 'classify.py', 'server') + name(E.llm, 'The model', 'zap') + (pool ? name(E.pool, 'Example pool', 'file') : '');
    var pk = '';
    if (k === 'ask') {
      over += col(1, 'zero-shot: 16 of 20', 'mint', inA(lt, L[0] + .3)) + col(2, 'few-shot: 17 of 20', 'sand', inA(lt, L[0] + 1.3));
      over += railL('So is few-shot better?', 'ink', inA(lt, L[1] + .3));
      pk = loop(ta.pts, lt, L[0], 99, 1.2, 'req');
    }
    if (k === 'why') {
      over += chat('#1: My payment failed, and the bill is due tomorrow.', 'ask', inA(lt, L[1]));
      over += chat('{"category": "payment_failed", "priority": "high"}', 'good', inA(lt, L[2] + 1.2), 1);
      over += col(2, 'rules only?', 'sand', inA(lt, L[3] + .6)) + col(3, 'rules + examples?', 'sand', inA(lt, L[3] + 1.8));
      over += note(210, -70, 'the wish: a number that says which is better', 'violet', inA(lt, L[4]));
      pk = ride(ta.pts, lt, L[1] + .3, 1.1, 'req') + ride(al.pts, lt, L[2], 1.0, 'req') + ride(al.pts, lt, L[2] + 1.0, 1.0, 'back', true);
    }
    if (k === 'fix') {
      over += col(1, 'try a few tickets by hand', 'sand', inA(lt, L[0] + .6));
      over += col(2, 'new examples + a new model', 'danger', inA(lt, L[1] + .4));
      over += note(210, -150, 'the score moves', 'sand', inA(lt, L[2]));
      over += note(210, -122, 'which change moved it?', 'danger', inA(lt, L[2] + 1.2));
      over += railL('Two changes at once teach you nothing.', 'ink', inA(lt, L[3]));
      pk = (pa ? ride(pa.pts, lt, L[1] + .4, 1.1, 'msg', false, 'rect') : '') + loop(al.pts, lt, L[1] + 1.4, L[3], 1.2, 'req');
    }
    if (k === 'tricky') {
      over += rail('Pause, and make a guess.', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      var TK = ['#7: Autopay did not run for my internet bill and it is due today.',
        '#19: The late fee shows up two times on my statement for the same bill.',
        '#20: I got an email saying my payment failed, asking me to confirm my card number on a link.'];
      TK.forEach(function (t, i) { over += chat(t, 'ask', inA(lt, L[1 + i]) * (lt < (L[2 + i] == null ? 1e9 : L[2 + i]) ? 1 : 0)); });
      over += col(1, '#7 → autopay / high', 'mint', inA(lt, L[1] + 1.6)) + col(2, '#19 → fees / medium', 'mint', inA(lt, L[2] + 1.6)) + col(3, '#20 → fraud / high', 'danger', inA(lt, L[4]));
      over += note(210, -84, 'tie-break: fraud wins', 'ink', inA(lt, L[4] + 1.4));
      pk = ride(ta.pts, lt, L[1], 1.1, 'req') + ride(ta.pts, lt, L[2], 1.1, 'req') + ride(ta.pts, lt, L[3], 1.1, 'req');
    }
    if (k === 'name') {
      over += rail('a classifier: one label from a fixed set', 'ink', inA(lt, L[0]));
      over += col(2, 'gold label: the answer a person chose', 'violet', inA(lt, L[1] + .4));
      over += col(3, 'accuracy: the share that matches gold', 'violet', inA(lt, L[2] + .4));
      pk = loop(al.pts, lt, L[0], 99, 1.3, 'back', true);
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += chat('Run 1: #19 fees / medium', 'good', inA(lt, L[1] + .6)) + chat('Run 2: #19 duplicate_charge', 'bad', inA(lt, L[1] + 2.2), 1);
      over += col(1, '20 tickets: 1 ticket = 5 points', 'sand', inA(lt, L[2] + .4));
      over += col(2, 'run twice', 'violet', inA(lt, L[3] + .4)) + col(3, 'read the misses', 'violet', inA(lt, L[3] + 1.2)) + col(4, 'grow the test set', 'violet', inA(lt, L[3] + 2.2));
      pk = ride(al.pts, lt, L[1] + .2, 1.0, 'back', true) + ride(al.pts, lt, L[1] + 1.8, 1.0, 'back', true);
    }
    if (k === 'moral') {
      over += railL('One ticket better. Is it better?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += col(1, 'not yet: one ticket is noise', 'sand', inA(lt, L[1]));
      over += railL('Change one thing. Count fraud on its own.', 'violet', inA(lt, L[2] + .2));
      over += note(210, -92, 'next: how the script scores a reply', 'sand', inA(lt, L[3]));
      pk = loop(ta.pts, lt, L[2], 99, 1.3, 'req');
    }
    return { links: ta.svg + al.svg + (pa ? pa.svg : ''), ents: ents, packets: pk, over: over };
  }
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
