/* House 3D frames for "uv: the list, the lock, the toolbox and uv run" (pyd4-uv).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The story scene runs along U: You -(10 cells)-> your app -(10)-> the repo -(10)-> their app, with each .venv (a Tool)
   8 cells off its app, and the teammate on the V line of their app. The other scenes use one hub: the app, with
   pyproject.toml (Docs) 10 cells up U, uv.lock (a Receipt) 10 cells down -V, .venv (a Tool) 10 cells down U, and a
   person or the system python3 (an App) 10 cells up V. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', add: 'Make a guess', workshop: 'Map it', name: 'Name it', sync: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var A = { you: G.person(-336, -126), mine: G.app(-196, -56), repo: G.docs(-56, 14), theirs: G.app(84, 84),
    mate: G.person(196, 28), myV: G.tool(-84, -112), thV: G.tool(-28, 140) };
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };                                   // Gradle -U(8)-> every machine
  var H = { app: G.app(-84, -14), list: G.docs(-224, -84), lock: G.receipt(-224, 56), venv: G.tool(56, 56), who: G.person(56, -84), sys: G.app(56, -84) };

  // the hub: o.mac 'your' | 'their', o.list, o.lock, o.venv ('empty' | 'full'), o.who (text) or o.sys, names in o.n
  function hub(lt, o) {
    var n = o.n || {}, hi = o.hi || {}, Ls = {};
    if (o.list) Ls.l = D.Connect(H.list, H.app, {});
    if (o.lock) Ls.k = D.Connect(H.app, H.lock, {});
    if (o.venv) Ls.v = D.Connect(H.app, H.venv, { variant: o.venv === 'full' ? 'solid' : 'off' });
    if (o.who) Ls.w = D.Connect(H.who, H.app, { heads: 'both', variant: 'dashed' });
    if (o.sys) Ls.s = D.Connect(H.sys, H.app, { variant: 'dashed' });
    var ents = (o.list ? D.Docs({ x: H.list.x, y: H.list.y, highlight: hi.list }) : '') +
      (o.who ? D.Person({ x: H.who.x, y: H.who.y, role: o.role || 'engineer', face: 'left', highlight: hi.who }) : '') +
      (o.sys ? D.App({ x: H.sys.x, y: H.sys.y, highlight: hi.sys }) : '') +
      D.App({ x: H.app.x, y: H.app.y, highlight: hi.app }) +
      (o.lock ? D.Receipt({ x: H.lock.x, y: H.lock.y, lines: 3, total: '0.28.1', highlight: hi.lock }) : '') +
      (o.venv ? dim(D.Tool({ x: H.venv.x, y: H.venv.y, highlight: hi.venv }), o.venv === 'full') : '');
    var over = name(H.app, n.app || 'app.py · ' + (o.mac || 'your') + ' Mac', hi.app ? 'mint' : 'plain') +
      (o.list ? name(H.list, n.list || 'pyproject.toml', hi.list ? 'mint' : 'plain') : '') +
      (o.lock ? name(H.lock, n.lock || 'uv.lock', hi.lock ? 'mint' : 'plain') : '') +
      (o.venv ? name(H.venv, n.venv || '.venv', n.venvTone || (hi.venv ? 'mint' : 'plain')) : '') +
      (o.who ? name(H.who, o.who, hi.who ? 'mint' : 'plain') : '') +
      (o.sys ? name(H.sys, n.sys || 'python3 · macOS', hi.sys ? 'danger' : 'plain') : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { l: Ls.l && Ls.l.pts, k: Ls.k && Ls.k.pts, v: Ls.v && Ls.v.pts, w: Ls.w && Ls.w.pts, s: Ls.s && Ls.s.pts } };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.mine, {}), mv = D.Connect(A.mine, A.myV, {}), b = D.Connect(A.mine, A.repo, {}), c = D.Connect(A.repo, A.theirs, {}),
        m = D.Connect(A.mate, A.theirs, { heads: 'both', variant: 'dashed' }), tv = D.Connect(A.theirs, A.thV, { variant: 'off' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: !on(1) }) + D.Tool({ x: A.myV.x, y: A.myV.y, highlight: !on(1) }) +
        D.App({ x: A.mine.x, y: A.mine.y, highlight: !on(1) }) +
        (on(1) ? D.Docs({ x: A.repo.x, y: A.repo.y, highlight: on(1) && !on(2) }) + D.App({ x: A.theirs.x, y: A.theirs.y, highlight: on(2) }) +
          D.Person({ x: A.mate.x, y: A.mate.y, role: 'person', face: 'left', highlight: on(1) && !on(2) }) + dim(D.Tool({ x: A.thV.x, y: A.thV.y }), false) : '');
      var over = name(A.you, 'You') + name(A.mine, 'app.py · your Mac', on(1) ? 'plain' : 'mint') + name(A.myV, 'your .venv: httpx') +
        (on(1) ? name(A.repo, 'the repo') + name(A.theirs, 'app.py · their Mac', on(2) ? 'danger' : 'plain') + name(A.mate, 'a teammate') + name(A.thV, 'their .venv: no httpx', on(2) ? 'danger' : 'plain') : '');
      over += code(-390, 160, 0, 'import httpx', 'violet', inA(lt, L[0] + .4));
      over += pill(250, -120, "ModuleNotFoundError: No module named 'httpx'", 'danger', inA(lt, L[2] + .3));
      over += rail('Why does the same code fail on the other Mac?', 'ink', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, L[0] + .2, on(1) ? L[1] : 99, 1.1, 'req') + loop(mv.pts, lt, L[0] + 1.3, on(1) ? L[1] : 99, 1.1, 'back') +
        (on(1) ? ride(b.pts, lt, L[1] + .2, 1.1, 'write') + ride(c.pts, lt, L[1] + 1.3, 1.1, 'write') : '') +
        (on(2) ? loop(m.pts, lt, L[2], 99, 1.1, 'req', true) + loop(tv.pts, lt, L[2] + 1.1, 99, 1.1, 'poison') : '');
      return { links: a.svg + mv.svg + (on(1) ? b.svg + c.svg + m.svg + tv.svg : ''), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, { busy: !on(1) });
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + D.App({ x: X.jvm.x, y: X.jvm.y, highlight: !on(1) });
      var over = name(X.kt, 'build.gradle.kts') + name(X.jvm, 'every machine: the same jars', 'mint');
      var x0 = -40;
      over += code(x0, -150, 0, 'dependencies { implementation("…") }', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -100, 0, 'pip install httpx', 'sand', inA(lt, L[1]));
      over += code(x0, -70, 0, 'source .venv/bin/activate', 'sand', inA(lt, L[1] + 1.2));
      over += code(x0, -40, 0, 'requirements.txt', 'sand', inA(lt, L[1] + 2.4));
      over += pill(230, 160, 'pip install on one Mac: recorded in no file', 'danger', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: on(1) ? '' : loop(l.pts, lt, .3, 99, 1.2, 'write'), over: over };
    },
    add: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { who: 'You', list: on(2), lock: on(2), venv: on(2) ? 'full' : 'empty', hi: { who: during(0, 2), list: on(3), lock: on(3), venv: during(2, 3) },
        n: { list: on(3) ? 'pyproject.toml · into git' : null, lock: on(3) ? 'uv.lock · into git' : null, venv: on(3) ? '.venv · never in git' : '.venv: httpx', venvTone: on(3) ? 'danger' : null } });
      r.over += code(-390, 160, 0, 'uv add httpx', 'violet', inA(lt, L[0] + .3));
      r.over += rail('How many places change?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('Three places', 'mint', inA(lt, L[2]), 0);
      r.packets += loop(r.pts.w, lt, L[0] + .3, L[2], 1.1, 'req', true);
      if (on(2)) r.packets += ride(r.pts.l, lt, L[2] + .2, 1.1, 'write', true) + ride(r.pts.k, lt, L[2] + .9, 1.1, 'write') + ride(r.pts.v, lt, L[2] + 1.6, 1.1, 'back');
      return r;
    },
    workshop: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var map = on(2);
      var r = hub(lt, { who: 'You', list: true, lock: true, venv: 'full', hi: { list: during(1, 2) || during(2, 3), lock: during(1, 2) || during(2, 3), venv: during(1, 2) || during(3, 4), who: on(4) },
        n: { app: 'the job', list: map ? 'the list = pyproject.toml' : 'the list of tools', lock: map ? 'the receipt = uv.lock' : 'the receipt: model numbers',
          venv: on(3) ? 'the toolbox = .venv' : 'the toolbox on the bench' } });
      r.over += rail('A well-run workshop', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      r.over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      r.over += pill(250, -60, 'uv run = use the toolbox on this bench', 'violet', inA(lt, L[4]));
      if (on(3)) r.packets += loop(r.pts.k, lt, L[3], 99, 1.1, 'write', true) + loop(r.pts.v, lt, L[3] + 1.1, 99, 1.1, 'back');
      if (on(4)) r.packets += loop(r.pts.w, lt, L[4], 99, 1.1, 'req', true);
      return r;
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { who: 'You', list: true, lock: true, venv: 'full', hi: { venv: during(1, 2), lock: during(2, 3), list: during(3, 4) } });
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += code(130, 110, 0, 'a virtual environment: .venv', 'violet', inA(lt, L[1]));
      r.over += code(130, 140, 0, 'a lock file: uv.lock, exact versions', 'violet', inA(lt, L[2]));
      r.over += code(130, 170, 0, 'uv sync: .venv = uv.lock', 'mint', inA(lt, L[3]));
      if (on(3)) r.packets += loop(r.pts.k, lt, L[3], 99, 1.1, 'write', true) + loop(r.pts.v, lt, L[3] + 1.1, 99, 1.1, 'back');
      return r;
    },
    sync: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { mac: 'their', who: 'a teammate', role: 'person', list: true, lock: true, venv: on(2) ? 'full' : 'empty',
        hi: { who: during(0, 1) || on(3), lock: during(2, 3), venv: during(2, 3), app: on(3) },
        n: { list: 'pyproject.toml · from git', lock: 'uv.lock · from git', venv: on(2) ? '.venv: exactly your versions' : '.venv: empty' } });
      r.over += code(-390, 182, 0, 'git pull && uv sync', 'violet', inA(lt, L[0] + .3));
      r.over += rail('Which versions do they get?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('Exactly yours', 'mint', inA(lt, L[2]), 0);
      r.over += pill(250, -60, 'uv run python app.py → it runs', 'mint', inA(lt, L[3]));
      r.packets += loop(r.pts.w, lt, L[0] + .3, L[2], 1.1, 'req', true);
      if (during(2, 3)) r.packets += loop(r.pts.k, lt, L[2], L[3], 1.1, 'write', true) + loop(r.pts.v, lt, L[2] + 1.1, L[3], 1.1, 'back');
      if (on(3)) r.packets += loop(r.pts.w, lt, L[3], 99, 1.1, 'req', true) + loop(r.pts.v, lt, L[3] + 1.1, 99, 1.1, 'back');
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { list: true, lock: true, venv: on(2) && !on(3) ? 'empty' : 'full', sys: on(2) && !on(3), who: on(2) && !on(3) ? null : 'You',
        hi: { venv: during(1, 2), sys: during(2, 3), who: on(3) }, n: { venv: on(1) && !on(2) ? '.venv: its own Python too' : on(2) && !on(3) ? '.venv: skipped' : '.venv' } });
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -60, 'a toolbox with its own workbench', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1));
      r.over += code(-390, 160, 0, "python3 app.py → No module named 'httpx'", 'danger', inA(lt, L[2] + .3) * (on(3) ? 0 : 1));
      r.over += rail('Start every command with uv run', 'mint', inA(lt, L[3]), 0);
      if (during(2, 3)) r.packets += loop(r.pts.s, lt, L[2], L[3], 1.1, 'poison');
      if (on(3)) r.packets += loop(r.pts.w, lt, L[3], 99, 1.1, 'req', true) + loop(r.pts.v, lt, L[3] + 1.1, 99, 1.1, 'back');
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { mac: 'every', who: 'You', list: true, lock: true, venv: 'full', hi: { list: on(2) && !on(4), lock: on(2) && !on(4), venv: on(2) && !on(3) },
        n: { app: on(2) ? 'app.py · every Mac' : 'app.py · their Mac', venv: on(3) ? '.venv · never in git' : '.venv', venvTone: on(3) ? 'danger' : null } });
      r.packets += loop(r.pts.w, lt, .3, 99, 1.1, 'req', true) + loop(r.pts.v, lt, 1.4, 99, 1.1, 'back');
      r.over += rail('Why did it fail on the other Mac?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('pip install: recorded in no file', 'danger', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('uv add writes the list and the receipt', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Commit the list and the receipt', 'mint', inA(lt, L[3]), 0);
      r.over += pill(-230, 175, 'next: how an import finds a file', 'sand', inA(lt, L[4]));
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
