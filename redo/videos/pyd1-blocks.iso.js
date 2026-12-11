/* House 3D frames for "Blocks, names and keyword arguments" (pyd1-blocks).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Two layouts: You -(U, 12 cells)-> the file or your code, and your code -(U, 12)-> the late_fee function, with a gate on
   the middle of that line once the bare * guards it. Code lines are pills; a block's lines are pushed right by their indent. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', strict: 'The obvious guess', car: 'Map it', guess: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function name(o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function rail(text, tone, a, row) { return pill(0, row ? -150 : -184, text, tone, a); }
  function code(x, y, lvl, text, tone, a) {  // a left-aligned code pill, pushed right 24 px for each level of indent
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18;
    return pill(x + lvl * 24 + w / 2, y, text, tone, a);
  }
  function dim(svg, on) { return on ? svg : '<g opacity=".4">' + svg + '</g>'; }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-168, -42), file: G.docs(0, 42), app: G.app(0, 42) };                  // you -U(12)-> file or code
  var T = { app: G.app(-140, -42), fn: G.tool(28, 42), gate: G.gate(-56, 0) };                    // code -U(12)-> late_fee
  var S2 = { kt: G.docs(-196, -28), py: G.app(-28, 56) };                                          // Kotlin file -U(12)-> Python code

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(A.you, A.file, { heads: 'end', variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Docs({ x: A.file.x, y: A.file.y, highlight: on(1) });
      var over = name(A.you, 'You, the reviewer') + name(A.file, 'late_fee.py');
      over += pill(-250, -150, 'a review of the late fee code', 'sand', inA(lt, L[0] + .6) * (on(3) ? 0 : 1));
      ['no braces', 'no val', 'no types', 'no main()'].forEach(function (t, i) { over += pill(240, -90 + i * 32, t, 'danger', inA(lt, L[1] + .5 + i * .9)); });
      over += pill(240, 46, 'the tests: passed', 'mint', inA(lt, L[2]));
      over += rail('Where does Python keep its rules?', 'ink', inA(lt, L[3]), 0);
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, L[0] + .4, L[2], 1.2, 'req'), over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(S2.kt, S2.py, { heads: 'end', variant: on(1) ? 'solid' : 'off' });
      var ents = D.Docs({ x: S2.kt.x, y: S2.kt.y, highlight: lt < L[1] }) + dim(D.App({ x: S2.py.x, y: S2.py.y, highlight: on(1) && lt < L[2] }), on(1));
      var over = name(S2.kt, 'Kotlin: what you know') + name(S2.py, 'Python: the new file');
      over += code(-390, -150, 0, 'fun lateFee(balance: Double, ...): Double {', 'plain', inA(lt, L[0] + .3));
      over += code(-390, -120, 1, 'val fee = balance * rate', 'plain', inA(lt, L[0] + .9));
      over += code(-390, -90, 0, '}', 'plain', inA(lt, L[0] + 1.4));
      over += pill(-250, 120, 'braces mark each block', 'violet', inA(lt, L[0] + 2)) + pill(-250, 152, 'the compiler checks every type', 'violet', inA(lt, L[0] + 2.8));
      over += code(90, -70, 0, 'def late_fee(balance, days_late, ...):', 'plain', inA(lt, L[1] + .3));
      over += code(90, -40, 1, 'fee = balance * rate', 'plain', inA(lt, L[1] + .9));
      over += pill(250, 0, 'every line looks loose', 'danger', inA(lt, L[1] + 1.8));
      over += rail('Can any name hold anything, anywhere?', 'ink', inA(lt, L[2]), 0);
      return { links: l.svg, ents: ents, packets: on(1) ? loop(l.pts, lt, L[1], 99, 1.3, 'write') : '', over: over };
    },
    strict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(A.you, A.app, { heads: 'both', busy: during(1, 3) });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: during(1, 2) }) +
        D.App({ x: A.app.x, y: A.app.y, highlight: during(2, 3) || on(3) });
      var over = name(A.you, 'You, in the REPL') + name(A.app, 'Python');
      over += pill(-250, -150, 'no declared types: anything goes?', 'sand', inA(lt, L[0] + .4) * (on(2) ? 0 : 1));
      over += pill(240, -110, '>>> "1" + 1', 'ink', inA(lt, L[1] + .4));
      over += pill(240, -78, 'TypeError: can only concatenate str', 'danger', inA(lt, L[2]));
      over += pill(240, -46, 'raise = the Python word for throw', 'violet', inA(lt, L[2] + 2));
      over += pill(-250, 120, 'Python: checks types when the line runs', 'mint', inA(lt, L[3]));
      over += pill(-250, 152, 'Kotlin: checks types when it compiles', 'plain', inA(lt, L[3] + 2.2));
      var pk = ride(l.pts, lt, L[1] + .8, 1.1, 'req') + ride(l.pts, lt, L[2] - .1, 1.1, 'poison', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    car: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(S2.kt, S2.py, { heads: 'end', busy: on(3) });
      var ents = D.Docs({ x: S2.kt.x, y: S2.kt.y, highlight: during(0, 2) }) + D.App({ x: S2.py.x, y: S2.py.y, highlight: on(3) });
      var over = name(S2.kt, 'Kotlin: your own car') + name(S2.py, 'Python: the rental abroad');
      over += rail('A rental car in another country', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(240, -150, 'the same pedals, wheel and road', 'mint', inA(lt, L[1]));
      over += pill(240, -118, 'a few controls in odd places', 'sand', inA(lt, L[1] + 2.4));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(220, -40, 'wipers on the wrong stalk = colon + indent', 'violet', inA(lt, L[3]));
      over += pill(220, -8, 'the word on the fuel cap = None, not null', 'violet', inA(lt, L[4]));
      over += pill(220, 24, 'the light switch = and, not &&', 'violet', inA(lt, L[5]));
      var pk = on(3) ? loop(l.pts, lt, L[3] + .2, 99, 1.3, 'write') : '';
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var guard = on(3), links = '', pts;
      if (guard) { var a = D.Connect(T.app, T.gate), b = D.Connect(T.gate, T.fn, { variant: 'off' }); links = a.svg + b.svg; pts = a.pts; }
      else { var c = D.Connect(T.app, T.fn, { busy: during(1, 3) }); links = c.svg; pts = c.pts; }
      var ents = D.App({ x: T.app.x, y: T.app.y, highlight: during(1, 2) }) + D.Tool({ x: T.fn.x, y: T.fn.y, highlight: during(2, 3) || during(0, 1) }) +
        (guard ? D.Gate({ x: T.gate.x, y: T.gate.y, state: 'closed', highlight: during(3, 4) || on(4) }) : '');
      var over = name(T.app, 'The caller') + name(T.fn, 'late_fee()', during(2, 3) ? 'danger' : 'plain');
      over += code(-390, -146, 0, guard ? 'def late_fee(balance, days_late, *, rate=0.015, cap=25.0):' : 'def late_fee(balance, days_late, rate=0.015, cap=25.0):', guard ? 'mint' : 'plain', inA(lt, L[0] + .3));
      over += pill(240, -100, 'late_fee(400.0, 3, 25.0)', 'ink', inA(lt, L[1]));
      over += pill(240, -68, 'Which setting gets the 25?', 'violet', inA(lt, L[1] + 2.4) * (on(2) ? 0 : 1));
      over += pill(240, -68, 'rate = 25.0 · the caller meant cap', 'danger', inA(lt, L[2]));
      over += pill(240, -36, 'the fee jumps to the cap: 25.0', 'danger', inA(lt, L[2] + 2.4));
      if (guard) over += pill(T.gate.x + 24, T.gate.y - 50, 'the bare *', 'mint', inA(lt, L[3]));
      over += pill(240, 120, 'TypeError, before a wrong fee goes out', 'mint', inA(lt, L[4]));
      var pk = guard ? loop(pts, lt, L[4], 99, 1.1, 'poison') : loop(pts, lt, L[1] + .3, L[3], 1.2, 'req');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(T.app, T.gate), b = D.Connect(T.gate, T.fn);
      var ents = D.App({ x: T.app.x, y: T.app.y, highlight: during(1, 2) }) + D.Gate({ x: T.gate.x, y: T.gate.y, state: 'open', highlight: during(3) }) +
        D.Tool({ x: T.fn.x, y: T.fn.y, highlight: during(2, 3) });
      var over = name(T.app, 'The caller') + name(T.fn, 'late_fee()');
      over += code(-390, -146, 0, 'def late_fee(balance, days_late, *, rate=0.015, cap=25.0):', 'plain', inA(lt, L[0] + .3));
      over += code(-390, -116, 1, 'if days_late <= 0:', 'plain', inA(lt, L[1]));
      over += code(-390, -86, 2, 'return 0.0', 'plain', inA(lt, L[1] + .5));
      over += pill(230, -40, 'a block: the lines under a colon', 'violet', inA(lt, L[1] + 1));
      over += pill(230, -8, 'a keyword argument: rate=0.05', 'violet', inA(lt, L[2]));
      over += pill(230, 24, 'keyword-only: any parameter after *', 'violet', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[2], 99, 1, 'req') + loop(b.pts, lt, L[2] + 1, 99, 1, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(A.you, A.app, { heads: 'both', busy: on(3) });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: on(3) }) +
        D.App({ x: A.app.x, y: A.app.y, mat: during(2, 3) ? 'orange' : 'blue', highlight: during(2, 3) });
      var over = name(A.you, 'You') + name(A.app, on(3) ? 'Python: the REPL' : 'Python');
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      over += pill(240, -100, 'a rental car: a warning light', 'mint', inA(lt, L[1]));
      over += pill(240, -68, 'Python: no warning light for types', 'danger', inA(lt, L[2]));
      over += pill(240, -36, 'a bad type shows only when its line runs', 'danger', inA(lt, L[2] + 2));
      over += rail('Run each new line once, in the REPL', 'violet', inA(lt, L[3]), 0);
      var pk = on(3) ? loop(l.pts, lt, L[3] + .3, 99, 1, 'req') + loop(l.pts, lt, L[3] + .9, 99, 1, 'back', true) : '';
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T.app, T.gate), b = D.Connect(T.gate, T.fn);
      var ents = D.App({ x: T.app.x, y: T.app.y, highlight: on(1) && !on(2) }) + D.Gate({ x: T.gate.x, y: T.gate.y, state: 'open', highlight: on(3) && !on(4) }) +
        D.Tool({ x: T.fn.x, y: T.fn.y, highlight: on(2) && !on(3) });
      var over = name(T.app, 'Your code') + name(T.fn, 'late_fee()');
      over += rail('Where does Python keep its rules?', 'ink', inA(lt, L[0]), 0);
      over += pill(240, -60, '1 · in the indent: each block', 'mint', inA(lt, L[1]));
      over += pill(240, -28, '2 · in the values: their types', 'mint', inA(lt, L[2]));
      over += pill(240, 4, '3 · in the names, after a bare *', 'mint', inA(lt, L[3]));
      over += pill(-230, 150, 'next: f-strings, and a zero that counts as false', 'sand', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1, 'req') + loop(b.pts, lt, L[0] + 1.3, 99, 1, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = s.id === 'name' && lt >= L[0] && lt < L[1] + .2 ? '<div class="big" style="top:22px;font-size:34px;opacity:' + (cl((lt - L[0]) / .4) * cl((L[1] + .2 - lt) / .4)).toFixed(2) + '">Three names</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
