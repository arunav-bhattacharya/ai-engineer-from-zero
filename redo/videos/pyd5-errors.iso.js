/* House 3D frames for "try, else, finally, raise, and with" (pyd5-errors).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question scene runs along U: the amounts (Docs) -(10 cells)-> one big try (an App) -(10)-> the total (a Receipt).
   The branch scene puts try (a Signpost) 6 cells down U from the script, with routes of 8 cells to except (V) and to
   else (U). The rental scene runs along U: the desk (a Tool) -(10)-> the drive (a Person) -(10)-> the return (a Receipt).
   The other scenes use one hub: the script, its error classes (a Form) 10 cells up V, the traceback (a Receipt) 10 cells
   down -V, and a with block (a Gate) 5 cells down U, then its clean-up (a Receipt) 5 cells more. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', branches: 'Make a guess', rental: 'Map it', name: 'Name it', chain: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var Q = { file: G.docs(-280, -70), app: G.app(-140, 0), out: G.receipt(0, 70) };
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };
  var B = { app: G.app(-84, -14), or: G.signpost(0, 28), up: G.receipt(112, -28), dn: G.receipt(112, 84) };
  var R = { desk: G.tool(-280, -70), you: G.person(-140, 0), back: G.receipt(0, 70) };
  var H = { app: G.app(-84, -14), cls: G.form(56, -84), tb: G.receipt(-224, 56), gate: G.gate(-14, 21), out: G.receipt(56, 56), file: G.docs(-224, -84) };

  // the hub: o.cls, o.tb (traceback text), o.gate ('ok' | 'fail'), o.file (text), o.hi, o.n
  function hub(lt, o) {
    var hi = o.hi || {}, n = o.n || {}, Ls = {};
    if (o.cls) Ls.c = D.Connect(H.cls, H.app, { variant: 'dashed' });
    if (o.tb) Ls.t = D.Connect(H.app, H.tb, {});
    if (o.gate) { Ls.g = D.Connect(H.app, H.gate, {}); Ls.o = D.Connect(H.gate, H.out, {}); }
    if (o.file) Ls.f = D.Connect(H.file, H.app, { variant: 'dashed' });
    var ents = (o.file ? D.Docs({ x: H.file.x, y: H.file.y, highlight: hi.file }) : '') +
      (o.cls ? D.Form({ x: H.cls.x, y: H.cls.y, title: 'errors', rows: [{ label: 'PaymentError' }, { label: 'InvalidAmount' }], highlight: hi.cls }) : '') +
      D.App({ x: H.app.x, y: H.app.y, highlight: hi.app }) +
      (o.gate ? D.Gate({ x: H.gate.x, y: H.gate.y, state: 'open', highlight: hi.gate }) + D.Receipt({ x: H.out.x, y: H.out.y, lines: 2, total: o.gate === 'fail' ? '0 ms' : '200 ms', highlight: hi.out }) : '') +
      (o.tb ? D.Receipt({ x: H.tb.x, y: H.tb.y, lines: 4, total: o.tb, highlight: hi.tb }) : '');
    var over = name(H.app, n.app || 'your script', hi.app ? 'mint' : 'plain') +
      (o.cls ? P({ x: H.cls.x + 100, y: H.cls.y + 10, text: n.cls || 'your error classes', tone: hi.cls ? 'mint' : 'plain' }) : '') +
      (o.tb ? name(H.tb, n.tb || 'the traceback', n.tbTone || (hi.tb ? 'violet' : 'plain')) : '') +
      (o.gate ? P({ x: H.gate.x - 46, y: H.gate.y + 67, text: n.gate || 'with timed(…):', tone: hi.gate ? 'mint' : 'plain' }) +
        name(H.out, n.out || (o.gate === 'fail' ? 'the timer still prints' : 'the clean-up prints'), hi.out ? 'mint' : 'plain') : '') +
      (o.file ? name(H.file, o.file, n.fileTone || (hi.file ? 'danger' : 'plain')) : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { c: Ls.c && Ls.c.pts, t: Ls.t && Ls.t.pts, g: Ls.g && Ls.g.pts, o: Ls.o && Ls.o.pts, f: Ls.f && Ls.f.pts } };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.file, Q.app, {}), b = D.Connect(Q.app, Q.out, {});
      var ents = D.Docs({ x: Q.file.x, y: Q.file.y, highlight: !on(1) }) + D.App({ x: Q.app.x, y: Q.app.y, highlight: on(1) }) + D.Receipt({ x: Q.out.x, y: Q.out.y, lines: 3, total: on(2) ? '???' : '144.19', highlight: on(2) });
      var over = name(Q.file, 'amounts: "84.20", "abc", …') + name(Q.app, on(1) ? 'one big try, except Exception' : 'your loop', on(1) ? 'danger' : 'plain') +
        name(Q.out, on(2) ? 'the total: wrong, and no error' : 'the total', on(2) ? 'danger' : 'plain');
      over += code(-390, 150, 0, 'try:', 'violet', inA(lt, L[1]));
      over += code(-390, 178, 1, '… the whole loop …   except Exception: pass', 'danger', inA(lt, L[1] + .8));
      over += pill(250, -110, 'a typo: tota += amount', 'danger', inA(lt, L[2]));
      over += rail('Skip the bad row, and still see your bugs?', 'ink', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.2, 'write') + (on(2) ? loop(b.pts, lt, L[2], 99, 1.2, 'poison') : loop(b.pts, lt, L[0] + 1.5, 99, 1.2, 'back'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, {});
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + D.App({ x: X.jvm.x, y: X.jvm.y, highlight: on(1) });
      var over = name(X.kt, 'Kotlin') + name(X.jvm, on(2) ? 'a bug, hidden for weeks' : 'one big catch', on(2) ? 'danger' : 'plain');
      var x0 = -40;
      over += code(x0, -150, 0, 'try { … } catch (e: Exception) { }', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -120, 0, 'no checked exceptions in Kotlin, and none in Python', 'sand', inA(lt, L[0] + 2));
      over += code(x0, -70, 0, 'try: … except Exception: pass', 'danger', inA(lt, L[1]));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, .3, 99, 1.2, on(2) ? 'poison' : 'write'), over: over };
    },
    branches: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(B.app, B.or, {}), u = D.Connect(B.or, B.up, {}), d = D.Connect(B.or, B.dn, {});
      var bug = on(3);
      var ents = D.App({ x: B.app.x, y: B.app.y }) + D.Signpost({ x: B.or.x, y: B.or.y, arms: [{ dir: 'V', label: 'except', on: on(1) }, { dir: 'U', label: 'else', on: on(1) }], highlight: during(1, 3) }) +
        dim(D.Receipt({ x: B.up.x, y: B.up.y, lines: 2, total: 'skip', highlight: during(1, 3) }), on(1)) + dim(D.Receipt({ x: B.dn.x, y: B.dn.y, lines: 3, total: bug ? 'NameError' : '144.19', highlight: bug }), on(1));
      var over = name(B.app, 'errors_demo.py') + P({ x: B.or.x - 40, y: B.or.y + 64, text: 'try: float(text)', tone: during(1, 3) ? 'mint' : 'plain' }) +
        name(B.up, "except: skip 'abc'", on(1) ? 'sand' : 'plain') + name(B.dn, bug ? 'a bug in else: it raises, you see it' : 'else: total += amount', bug ? 'mint' : on(1) ? 'sand' : 'plain');
      over += rail('try gets one extra branch: else', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(-230, 150, 'finally: runs every time', 'violet', inA(lt, L[1] + 2));
      over += rail('A bug in the follow-up work: swallowed?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      over += rail('No: else sits outside the try', 'mint', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, .3, 99, 1, 'req') + (on(1) ? loop(u.pts, lt, L[1] + .3, 99, 1.6, 'poison') + loop(d.pts, lt, L[1] + 1, 99, 1.6, bug ? 'poison' : 'back') : '');
      return { links: a.svg + u.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    rental: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(R.desk, R.you, {}), b = D.Connect(R.you, R.back, {});
      var map = on(2);
      var ents = D.Tool({ x: R.desk.x, y: R.desk.y, highlight: during(2, 3) }) + D.Person({ x: R.you.x, y: R.you.y, role: 'engineer', face: 'right', highlight: during(3, 4) }) +
        D.Receipt({ x: R.back.x, y: R.back.y, lines: 2, total: 'returned', highlight: on(4) });
      var over = name(R.desk, map ? 'the keys = the set-up, before yield' : 'the desk hands you the keys', during(2, 3) ? 'violet' : 'plain') +
        name(R.you, on(3) ? 'the drive = the with block' : 'the drive', during(3, 4) ? 'violet' : 'plain') +
        name(R.back, on(4) ? 'the return = finally, after yield' : 'the car goes back', on(4) ? 'violet' : 'plain');
      over += rail('A rental car desk', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(240, -60, 'a crash on the road: the car still goes back', 'danger', inA(lt, L[1] + 2));
      var crash = lt > L[1] + 2;
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.2, 'req') + loop(b.pts, lt, L[0] + 1.6, 99, 1.2, crash ? 'poison' : 'back');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { cls: true, tb: on(2) ? '2 errors' : null, gate: on(3) ? 'ok' : null, hi: { cls: during(1, 2), tb: during(2, 3), gate: on(3), out: on(3) } });
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += code(130, 110, 0, 'raise InvalidAmount(…)', 'violet', inA(lt, L[1]));
      r.over += code(130, 140, 0, 'raise … from e: the cause, kept', 'violet', inA(lt, L[2]));
      r.over += code(130, 170, 0, '@contextmanager on one function', 'mint', inA(lt, L[3]));
      if (during(2, 3)) r.packets += loop(r.pts.t, lt, L[2], L[3], 1.2, 'poison');
      if (on(3)) r.packets += loop(r.pts.g, lt, L[3], 99, 1.1, 'req') + loop(r.pts.o, lt, L[3] + 1.1, 99, 1.1, 'back');
      return r;
    },
    chain: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { cls: true, tb: '2 errors', hi: { tb: on(2), cls: during(0, 1) }, n: { tb: on(3) ? 'the traceback: the direct cause' : on(2) ? 'the traceback: a second bug?' : 'the traceback', tbTone: on(3) ? 'mint' : on(2) ? 'danger' : null } });
      r.packets += loop(r.pts.t, lt, L[0] + .3, 99, 1.2, 'poison');
      r.over += code(-390, -160, 0, "raise InvalidAmount(\"not a number: 'abc'\")", 'violet', inA(lt, L[0] + .3));
      r.over += rail('Without from: what sits between the two errors?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += code(-20, 150, 0, 'During handling of the above exception, another exception occurred:', 'danger', inA(lt, L[2]) * (on(3) ? 0 : 1));
      r.over += code(-20, 150, 0, 'The above exception was the direct cause of the following exception:', 'mint', inA(lt, L[3]));
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { gate: 'ok', file: on(1) ? 'open(path) by hand: still open' : null, hi: { file: during(1, 2), gate: on(3), out: on(3) } });
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += pill(240, -110, 'with cleans up only its own resource', 'violet', inA(lt, L[1] + .6));
      r.over += pill(240, -78, 'code in else: no except protects it', 'danger', inA(lt, L[2]));
      r.over += rail('A small try, and one with for each resource', 'mint', inA(lt, L[3]), 0);
      r.packets += loop(r.pts.g, lt, .3, 99, 1.1, 'req') + loop(r.pts.o, lt, 1.4, 99, 1.1, 'back');
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { cls: true, tb: '2 errors', gate: 'fail', hi: { app: on(1) && !on(2), tb: on(2) && !on(3), gate: on(3), out: on(3) } });
      r.packets += loop(r.pts.g, lt, .3, 99, 1.1, 'poison') + loop(r.pts.o, lt, 1.4, 99, 1.1, 'back');
      r.over += rail('Skip the bad row, and still see your bugs?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('Only the risky line in try · the narrowest except', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('raise … from e: the whole story', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('with does the clean-up, every time', 'mint', inA(lt, L[3]), 0);
      r.over += pill(240, -110, 'next: timeouts, retries, async', 'sand', inA(lt, L[4]));
      return r;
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
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
