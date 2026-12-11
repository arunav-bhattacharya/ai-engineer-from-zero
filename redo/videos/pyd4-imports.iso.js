/* House 3D frames for "Modules, imports and the __main__ guard" (pyd4-imports).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question scene runs along U: a test (a Form) -(10 cells)-> fees.py (an App) -(10)-> its print (a Receipt), with a
   network call (a Tool) 10 cells up its V line. The courier scene puts sys.path (a Signpost) 6 cells down U from your
   script, with routes of 8 cells to the folder of the script (V) and to .venv (U). The guard scenes put You 10 cells
   up U, a test 10 cells up V, and the guard (a Gate) 5 cells down U, then the quick check (a Receipt) 5 cells more. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', runs: 'Make a guess', courier: 'Map it', name: 'Name it', guard: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var Q = { test: G.form(-280, -70), fees: G.app(-140, 0), out: G.receipt(0, 70), api: G.tool(0, -70) };
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };
  var R = { use: G.app(-224, -42), fees: G.docs(-84, 28) };                                                  // use_fees.py -U(10)-> fees.py
  var C = { app: G.app(-84, -14), or: G.signpost(0, 28), up: G.docs(112, -28), dn: G.tool(112, 84) };
  var M = { you: G.person(-224, -84), test: G.form(56, -84), fees: G.app(-84, -14), gate: G.gate(-14, 21), chk: G.receipt(56, 56) };

  // the guard: o.by 'test' | 'you' | null, o.gate 'open' | 'closed', o.chk (show the result), o.hi, o.n
  function guard(lt, o) {
    var hi = o.hi || {}, n = o.n || {};
    var y = D.Connect(M.you, M.fees, { variant: o.by === 'you' ? 'solid' : 'dashed' }), t = D.Connect(M.test, M.fees, { variant: o.by === 'test' ? 'solid' : 'dashed' });
    var g = o.gate ? D.Connect(M.fees, M.gate, {}) : null, c = o.gate ? D.Connect(M.gate, M.chk, { variant: o.gate === 'open' ? 'solid' : 'off' }) : null;
    var ents = D.Person({ x: M.you.x, y: M.you.y, role: 'engineer', face: 'right', highlight: hi.you }) +
      D.Form({ x: M.test.x, y: M.test.y, title: 'test', rows: [{ label: 'import' }, { label: 'fees' }], highlight: hi.test }) +
      D.App({ x: M.fees.x, y: M.fees.y, highlight: hi.fees }) +
      (o.gate ? D.Gate({ x: M.gate.x, y: M.gate.y, state: o.gate, highlight: hi.gate }) + dim(D.Receipt({ x: M.chk.x, y: M.chk.y, lines: 2, total: '6.0', highlight: hi.chk }), o.gate === 'open') : '');
    var over = name(M.you, n.you || 'You: a direct run', hi.you ? 'mint' : 'plain') + name(M.test, n.test || 'a test imports fees', hi.test ? 'mint' : 'plain') +
      name(M.fees, n.fees || 'fees.py', hi.fees ? 'violet' : 'plain') +
      (o.gate ? P({ x: M.gate.x - 46, y: M.gate.y + 67, text: n.gate || 'the main guard', tone: hi.gate ? 'mint' : 'plain' }) +
        name(M.chk, o.gate === 'open' ? 'quick check: 6.0' : 'quick check: silent', o.gate === 'open' ? 'mint' : 'plain') : '');
    return { links: y.svg + t.svg + (g ? g.svg + c.svg : ''), ents: ents, packets: '', over: over, pts: { y: y.pts, t: t.pts, g: g && g.pts, c: c && c.pts } };
  }
  function by(r, lt, t0, t1, who, open) {  // a run arrives from You or the test, then meets the guard
    var p = loop(r.pts[who === 'you' ? 'y' : 't'], lt, t0, t1, 1.1, 'req');
    if (r.pts.g) p += loop(r.pts.g, lt, t0 + 1.1, t1, 1.1, 'req');
    if (open && r.pts.c) p += loop(r.pts.c, lt, t0 + 2.2, t1, 1.1, 'back');
    r.packets += p;
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.test, Q.fees, {}), b = D.Connect(Q.fees, Q.out, {}), c = D.Connect(Q.fees, Q.api, { busy: on(1) });
      var ents = D.Tool({ x: Q.api.x, y: Q.api.y, highlight: on(1) }) + D.Form({ x: Q.test.x, y: Q.test.y, title: 'test', rows: [{ label: 'import' }, { label: 'fees' }], highlight: !on(1) }) +
        D.App({ x: Q.fees.x, y: Q.fees.y, highlight: !on(1) }) + (on(1) ? D.Receipt({ x: Q.out.x, y: Q.out.y, lines: 2, total: '6.0', highlight: true }) : '');
      var over = name(Q.test, 'test_billing_fees.py') + name(Q.fees, 'fees.py: imported only') + P({ x: Q.api.x + 110, y: Q.api.y - 6, text: on(1) ? 'a network call: waiting…' : 'a payments API', tone: on(1) ? 'danger' : 'plain' }) +
        (on(1) ? name(Q.out, 'quick check: 6.0', 'danger') : '');
      over += code(-390, 160, 0, 'from pya.billing.fees import late_fee', 'violet', inA(lt, L[0] + .3));
      over += rail('You called nothing. Who started that code?', 'ink', inA(lt, L[2]), 0);
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.1, 'req') + (on(1) ? loop(b.pts, lt, L[1], 99, 1.1, 'poison') + loop(c.pts, lt, L[1] + .5, 99, 1.4, 'poison') : '');
      return { links: a.svg + (on(1) ? b.svg : '') + c.svg, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, {});
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + dim(D.App({ x: X.jvm.x, y: X.jvm.y, highlight: !on(1) }), !on(1));
      var over = name(X.kt, 'Fees.kt') + name(X.jvm, 'the compiler: names only', 'mint');
      var x0 = -40;
      over += code(x0, -150, 0, 'import billing.lateFee', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -120, 0, '→ nothing runs', 'mint', inA(lt, L[0] + 1.5));
      over += code(x0, -70, 0, 'from pya.billing.fees import late_fee', 'violet', inA(lt, L[1]));
      over += code(x0, -40, 0, '→ the same, you expect', 'sand', inA(lt, L[1] + 1.5));
      over += pill(230, 160, 'a test hangs, on a line that you never called', 'danger', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: on(1) ? '' : loop(l.pts, lt, .3, 99, 1.2, 'write'), over: over };
    },
    runs: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(R.use, R.fees, {});
      var ents = D.App({ x: R.use.x, y: R.use.y, highlight: during(0, 1) }) + D.Docs({ x: R.fees.x, y: R.fees.y, highlight: during(2, 3) });
      var over = name(R.use, 'use_fees.py') + name(R.fees, on(3) ? 'fees.py: loaded once' : 'fees.py', on(3) ? 'mint' : 'plain');
      over += rail('What runs, the first time?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      over += rail('The whole file, top to bottom', 'violet', inA(lt, L[2]), 0);
      var x0 = 60, LN = ['RATE = 0.015', 'def late_fee(balance, days_late, …):', 'print(f"loading {__name__}")', 'if __name__ == "__main__":'];
      LN.forEach(function (t, i) { over += code(x0, -100 + i * 30, 0, t, during(2, 3) ? (i === 1 || i === 2 ? 'mint' : 'plain') : 'plain', inA(lt, L[0] + .5 + i * .3)); });
      over += pill(220, 60, 'each def: a statement that runs', 'violet', inA(lt, L[2] + 1.2));
      over += pill(220, 150, 'a second import: the loaded module, no new run', 'mint', inA(lt, L[3]));
      var pk = ride(l.pts, lt, L[0] + .3, 1.2, 'req') + (during(2, 3) ? loop(l.pts, lt, L[2], L[3], 1.2, 'write', true) : '') + (on(3) ? ride(l.pts, lt, L[3] + .3, 1.2, 'req') : '');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    courier: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(C.app, C.or, {}), u = D.Connect(C.or, C.up, {}), d = D.Connect(C.or, C.dn, {});
      var bad = on(4);
      var ents = D.App({ x: C.app.x, y: C.app.y, highlight: during(0, 2) }) +
        D.Signpost({ x: C.or.x, y: C.or.y, arms: [{ dir: 'V', label: '1st', on: true }, { dir: 'U', label: '2nd', on: !bad }], highlight: during(2, 3) }) +
        D.Docs({ x: C.up.x, y: C.up.y, highlight: during(3, 4) || bad }) + dim(D.Tool({ x: C.dn.x, y: C.dn.y, highlight: during(3, 4) }), !bad);
      var over = name(C.app, on(2) ? 'your script' : 'the courier, with a parcel') +
        P({ x: C.or.x - 40, y: C.or.y + 64, text: on(2) ? 'sys.path, in order' : 'a list of addresses', tone: during(2, 3) ? 'mint' : 'plain' }) +
        name(C.up, bad ? 'json.py · your notes' : on(3) ? '1: the folder of the script' : 'address 1', bad ? 'danger' : during(3, 4) ? 'mint' : 'plain') +
        name(C.dn, on(3) ? '2: .venv, the libraries' : 'address 2', during(3, 4) ? 'mint' : 'plain');
      over += rail('A courier with a list of addresses', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(250, -110, 'the first door with the right name', 'sand', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += code(-390, 150, 0, 'import json → your notes file', 'danger', inA(lt, L[4] + .4));
      over += code(-390, 180, 0, "AttributeError: no attribute 'loads'", 'danger', inA(lt, L[4] + 1.6));
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.6, bad ? 'poison' : 'write') + loop(u.pts, lt, L[0] + 2.1, 99, 1.6, bad ? 'poison' : 'write');
      return { links: a.svg + u.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = guard(lt, { by: during(2, 3) ? 'test' : on(3) ? 'you' : null, gate: on(3) ? 'closed' : null, hi: { fees: during(1, 2), test: during(2, 3), you: on(3), gate: on(3) } });
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += code(-390, 110, 0, 'a module: one .py file', 'violet', inA(lt, L[1]));
      r.over += code(-390, 140, 0, 'a package: a folder with __init__.py', 'violet', inA(lt, L[1] + 1.4));
      r.over += pill(250, -120, '__name__ == "pya.billing.fees"', 'violet', inA(lt, L[2]));
      r.over += pill(250, -88, '__name__ == "__main__"', 'mint', inA(lt, L[3]));
      r.over += rail('Did someone start me directly?', 'mint', inA(lt, L[3] + 1.2), 0);
      if (during(2, 3)) by(r, lt, L[2], L[3], 'test');
      if (on(3)) by(r, lt, L[3], 99, 'you');
      return r;
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var open = on(3);
      var r = guard(lt, { by: during(2, 3) ? 'test' : on(3) ? 'you' : null, gate: open ? 'open' : 'closed', hi: { gate: during(0, 2), test: during(2, 3), you: on(3), chk: on(3) } });
      r.over += code(-390, 140, 0, 'if __name__ == "__main__":', 'violet', inA(lt, L[0] + .3));
      r.over += code(-390, 170, 1, 'print("quick check:", late_fee(400.0, 3))', 'plain', inA(lt, L[0] + 1.2));
      r.over += rail('The test imports fees. Does the check run?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('No: the guard skips it', 'mint', inA(lt, L[2] + .4) * (on(3) ? 0 : 1), 0);
      r.over += rail('A direct run: the check runs', 'mint', inA(lt, L[3]), 0);
      if (during(2, 3)) by(r, lt, L[2], L[3], 'test');
      if (on(3)) by(r, lt, L[3], 99, 'you', true);
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = guard(lt, { by: during(1, 2) ? 'test' : during(2, 3) ? 'you' : null, gate: 'closed', hi: { fees: during(1, 2), you: during(2, 3) },
        n: { you: during(2, 3) ? 'python3 use_fees.py' : null, fees: on(1) && !on(2) ? 'fees.py: a slow top-level line' : null } });
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -120, 'top-level code: runs on every first import', 'danger', inA(lt, L[1]));
      r.over += code(-390, 160, 0, "python3 use_fees.py → No module named 'pya'", 'danger', inA(lt, L[2] + .3) * (on(3) ? 0 : 1));
      r.over += rail('Keep top-level code small · run with uv run', 'mint', inA(lt, L[3]), 0);
      if (during(1, 2)) r.packets += loop(r.pts.t, lt, L[1], L[2], 1.1, 'poison');
      if (during(2, 3)) r.packets += loop(r.pts.y, lt, L[2], L[3], 1.1, 'poison');
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = guard(lt, { by: 'test', gate: 'closed', hi: { gate: on(2) && !on(3), fees: on(1) && !on(2) } });
      by(r, lt, .3, 99, 'test');
      r.over += rail('Who started that code?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('The import: it runs the whole file, once', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('The main guard keeps the script part out', 'mint', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Never give a file the name of a library', 'mint', inA(lt, L[3]), 0);
      r.over += pill(-230, 175, 'next: settings and pytest', 'sand', inA(lt, L[4]));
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
