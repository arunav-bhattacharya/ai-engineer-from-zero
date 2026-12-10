/* House 3D frames for "How the pieces fit on your Mac" (w00s-setup).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The main layout is the stage layout: Homebrew -V-> uv -V-> Your code -V-> Ollama app; Keychain -V-> direnv -U-> Your code;
   Your code -U-> Postgres; App in a container -(-U)-> Ollama app. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450], INK = '#211e1b';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pile: 'A Mac full of Pythons', box: 'All in containers?', kitchen: 'Kitchen prep', layers: 'Three layers', keys: 'Containers and keys',
    name: 'Name it', limits: 'Read the doctor', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }
  function bar(x, y, w, fill, a) { return fade('<rect x="' + x.toFixed(1) + '" y="' + (y - 10) + '" width="' + Math.max(2, w).toFixed(1) + '" height="20" rx="5" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.4"/>', a); }
  var B = function (x, y) { return { x: x, y: y, a: 30, t: 24 }; };
  function block(o, mat, ic, hi) { return D.Block({ x: o.x, y: o.y, a: o.a, t: o.t, mat: mat, icon: ic, label: '', highlight: hi }); }

  // layouts (top-face centres on grid nodes)
  var Q = { mac: G.device(0, 14), it: [G.app(-140, -56), G.model(140, -56), { x: -140, y: 84, a: 34, t: 30 }, B(140, 84)] };   // four parts around one Mac
  var Y = { code: G.app(0, 14), py1: B(-140, -56), py2: B(-140, 84), pip: G.docs(140, -56) };                                     // three Pythons around your code
  var X = { model: G.model(-28, 14), pg: { x: -168, y: 84, a: 34, t: 30 }, gpu: G.server(112, -56, 34) };                         // inside the VM; the GPU outside
  var M = { brew: B(-280, 112), uv: B(-140, 42), code: G.app(0, -28), ollama: G.model(140, -98), key: B(-280, -28), direnv: G.gate(-140, -98),
    pg: { x: 140, y: 42, a: 34, t: 30 }, phx: B(280, 84), capp: B(280, -28) };
  var DOC = G.gate(-224, 14);

  function main(lt, o) {  // the stage layout; o.hi = parts to highlight, o.dim = parts to fade
    var hi = o.hi || {}, dim = o.dim || {};
    var l = { bu: D.Connect(M.brew, M.uv, {}), uc: D.Connect(M.uv, M.code, {}), co: D.Connect(M.code, M.ollama, { heads: 'both', busy: o.busy }),
      kd: D.Connect(M.key, M.direnv, {}), dc: D.Connect(M.direnv, M.code, {}), cp: D.Connect(M.code, M.pg, { heads: 'both' }),
      ao: D.Connect(M.capp, M.ollama, { variant: o.capp ? 'solid' : 'dashed' }) };
    var A = function (k) { return dim[k] ? .3 : 1; };
    var links = fade(l.bu.svg, Math.min(A('brew'), A('uv'))) + fade(l.uc.svg, Math.min(A('uv'), A('code'))) + fade(l.co.svg, Math.min(A('code'), A('ollama'))) +
      fade(l.kd.svg, Math.min(A('key'), A('direnv'))) + fade(l.dc.svg, Math.min(A('direnv'), A('code'))) + fade(l.cp.svg, Math.min(A('code'), A('pg'))) + fade(l.ao.svg, Math.min(A('capp'), A('ollama')));
    var ents = fade(block(M.brew, 'orange', 'zap', hi.brew), A('brew')) + fade(block(M.key, 'yellow', 'lock', hi.key), A('key')) + fade(block(M.uv, 'green', 'zap', hi.uv), A('uv')) +
      fade(D.Gate({ x: M.direnv.x, y: M.direnv.y, state: 'open', highlight: hi.direnv }), A('direnv')) + fade(D.App({ x: M.code.x, y: M.code.y, highlight: hi.code }), A('code')) +
      fade(D.Model({ x: M.ollama.x, y: M.ollama.y, mat: 'purple', highlight: hi.ollama, glow: hi.ollama }), A('ollama')) + fade(block(M.capp, 'blue', 'server', hi.capp), A('capp')) +
      fade(D.Cylinder({ x: M.pg.x, y: M.pg.y, rx: 34, h: 30, icon: 'database', highlight: hi.pg }), A('pg')) + fade(block(M.phx, 'blue', 'eye', hi.phx), A('phx'));
    var N = { brew: 'Homebrew', uv: 'uv · Python 3.13', code: 'Your code', ollama: 'Ollama app', key: 'Keychain', direnv: 'direnv', pg: 'Postgres + pgvector', phx: 'Phoenix', capp: 'App in a container' };
    var over = Object.keys(N).map(function (k) { return fade(name(M[k], N[k], null, hi[k] ? 'mint' : 'plain'), A(k)); }).join('');
    return { l: l, links: links, ents: ents, over: over };
  }
  function checklist(lt, rows, x0, y0) {  // doctor lines, one per row
    return rows.map(function (r, i) { return pill(x0, y0 + 30 * i, r[0], r[1], inA(lt, r[2])); }).join('');
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var names = ['Your code', 'Models', 'Databases', 'API keys'], links = '', ents = D.Device({ x: Q.mac.x, y: Q.mac.y }), over = name(Q.mac, 'Your Mac'), pk = '';
      Q.it.forEach(function (p, i) {
        var a = inA(lt, L[1] + .6 * i), l = D.Connect(p, Q.mac, { heads: 'none', variant: 'dashed' });
        links += fade(l.svg, a);
        ents += fade(i === 0 ? D.App({ x: p.x, y: p.y }) : i === 1 ? D.Model({ x: p.x, y: p.y, mat: 'purple' }) : i === 2 ? D.Cylinder({ x: p.x, y: p.y, rx: 34, h: 30, icon: 'database' }) : block(p, 'yellow', 'lock'), a);
        over += fade(name(p, names[i]), a);
      });
      over += rail('Code, models, databases, keys: one Mac', 'ink', inA(lt, L[1] + 2.4), 0);
      over += rail('Where does each one live, and why there?', 'violet', inA(lt, L[2]), 1);
      return { links: links, ents: ents, packets: pk, over: over };
    },
    pile: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Y.py1, Y.code, { variant: on(2) ? 'cut' : 'dashed' }), b = D.Connect(Y.py2, Y.code, { variant: 'dashed' }), c = D.Connect(Y.pip, Y.code, { variant: 'dashed' });
      var links = fade(a.svg, inA(lt, L[1])) + fade(b.svg, inA(lt, L[1] + 1.4)) + fade(c.svg, inA(lt, L[1] + 2.8));
      var ents = D.App({ x: Y.code.x, y: Y.code.y, highlight: on(3) }) + fade(block(Y.py1, 'green', 'zap'), inA(lt, L[1])) + fade(block(Y.py2, 'orange', 'zap'), inA(lt, L[1] + 1.4)) +
        fade(D.Docs({ x: Y.pip.x, y: Y.pip.y, count: 3 }), inA(lt, L[1] + 2.8));
      var over = name(Y.code, 'Your code', null, on(3) ? 'mint' : 'plain') + fade(name(Y.py1, 'python3 of macOS'), inA(lt, L[1])) + fade(name(Y.py2, 'Python of Homebrew'), inA(lt, L[1] + 1.4)) +
        fade(name(Y.pip, 'a library from plain pip'), inA(lt, L[1] + 2.8));
      over += rail('Start with something you know: a Mac that collects tools', 'ink', span(lt, L[0], L[2]), 0);
      over += pill(270, 40, 'window 1: the import works', 'mint', span(lt, L[2] + .6, L[3]));
      over += pill(270, 72, 'window 2: the import fails', 'danger', span(lt, L[2] + 1.6, L[3]));
      over += rail('Each tool runs a different Python', 'danger', span(lt, L[2], L[3]), 0);
      over += rail('Wish: one place for each part, and one check for all', 'mint', inA(lt, L[3]), 0);
      var pk = loop(b.pts, lt, L[1] + 1.4, L[3], 1.3, 'req') + loop(c.pts, lt, L[1] + 2.8, L[3], 1.3, 'write');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    box: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var g = D.Connect(X.model, X.gpu, { variant: on(2) ? 'cut' : 'dashed' });
      var ents = D.Model({ x: X.model.x, y: X.model.y, mat: 'purple', highlight: on(0) && !on(2) }) + D.Cylinder({ x: X.pg.x, y: X.pg.y, rx: 34, h: 30, icon: 'database', highlight: on(3) }) +
        fade(D.Server({ x: X.gpu.x, y: X.gpu.y, a: 34, units: 2, highlight: on(3) }), inA(lt, L[2]));
      var over = name(X.model, 'A model', null) + name(X.pg, 'Postgres', null, on(3) ? 'mint' : 'plain') + fade(name(X.gpu, 'Apple GPU'), inA(lt, L[2]));
      over += rail('Put everything in containers?', 'ink', span(lt, L[0], L[1]), 0);
      over += pill(-98, 198, 'containers: inside a small Linux VM', 'sand', inA(lt, L[1] + .4));
      over += rail('The VM does not get the GPU', 'danger', span(lt, L[2], L[3]), 0);
      over += pill(-28, -70, 'on the CPU: slow', 'danger', span(lt, L[2] + 1.6, L[3]));
      over += rail('Containers suit the databases. Models need the GPU.', 'mint', inA(lt, L[3]), 0);
      var links = fade(g.svg, inA(lt, L[2]));
      var pk = loop(g.pts, lt, L[2] + .3, L[2] + 1.6, 1.1, 'req');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    kitchen: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, now = function (i) { return on(i) && !on(i + 1); };
      var hi = {};
      if (now(2)) { hi.brew = hi.uv = true; } if (now(3)) hi.ollama = true; if (now(4)) { hi.pg = hi.phx = hi.capp = true; } if (now(5)) hi.key = true;
      if (now(6)) { hi.brew = hi.uv = hi.code = hi.ollama = hi.pg = hi.phx = hi.capp = hi.key = hi.direnv = true; }
      var m = main(lt, { hi: hi });
      var over = m.over;
      over += rail('Prep in a kitchen, before the first dinner service', 'ink', span(lt, L[0], L[2]), 0);
      over += rail('Map it, part by part', 'violet', span(lt, L[1], L[2]), 1);
      var maps = [[2, 'The tool wall = Homebrew and uv'], [3, 'Ingredients in the fridge = the models'], [4, 'The walk-in cold room = the containers'],
        [5, 'The safe = the Keychain'], [6, 'The checklist of the chef = make doctor']];
      maps.forEach(function (r) { over += rail(r[1], 'sand', span(lt, L[r[0]], L[r[0] + 1]), 0); });
      over += rail('It breaks: a kitchen preps every day. You set up once.', 'danger', inA(lt, L[7]), 0);
      return { links: m.links, ents: m.ents, packets: '', over: over };
    },
    layers: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, now = function (i) { return on(i) && !on(i + 1); };
      var m = main(lt, { hi: { uv: now(1), code: now(1), ollama: on(2) }, dim: { key: 1, direnv: 1, pg: 1, phx: 1, capp: 1 }, busy: on(2) });
      var over = m.over;
      over += rail('Three layers', 'ink', span(lt, L[0], L[1]), 0);
      over += rail('Tools, straight on macOS', 'mint', span(lt, L[1], L[3]), 0);
      over += pill(-262, -160, 'uv run, from the repo root', 'violet', span(lt, L[1] + .8, L[3]));
      over += pill(270, -150, 'the GPU · localhost:11434', 'violet', span(lt, L[2] + .6, L[3]));
      over += rail('32 GB. How much text does a local model see by default?', 'violet', on(3) ? 1 : 0, 0);
      over += rail('4,096 tokens, about 6 pages. Longer input is cut, with no error.', 'danger', inA(lt, L[4]), 1);
      var pk = loop(m.l.bu.pts, lt, L[1], L[2], 1.2, 'write') + loop(m.l.uc.pts, lt, L[1] + .6, L[2], 1.2, 'msg') +
        (on(2) && !on(4) ? loop(m.l.co.pts, lt, L[2], L[4], 1.2, 'req') + loop(m.l.co.pts, lt, L[2] + .85, L[4], 1.2, 'back', true) : '') +
        (on(4) ? loop(m.l.co.pts, lt, L[4], 99, 1.4, 'heavy') : '');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    keys: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, now = function (i) { return on(i) && !on(i + 1); };
      var m = main(lt, { hi: { pg: now(0), phx: now(0), capp: now(1), key: now(2), direnv: now(2), code: on(3) }, capp: now(1), dim: { brew: 1, uv: 1 } });
      var over = m.over;
      over += rail('Databases in containers', 'ink', span(lt, L[0], L[1]), 0);
      over += rail('Every port binds to 127.0.0.1', 'mint', span(lt, L[1], L[2]), 0);
      over += pill(300, -150, 'host.docker.internal:11434', 'violet', span(lt, L[1] + 1.4, L[2]));
      over += rail('Keychain → direnv → an environment variable', 'sand', span(lt, L[2], L[3]), 0);
      over += pill(-262, -160, 'ANTHROPIC_API_KEY', 'violet', inA(lt, L[2] + 2));
      over += rail('No key ever sits in a file', 'mint', inA(lt, L[3]), 0);
      var pk = (now(0) ? loop(m.l.cp.pts, lt, L[0] + .4, L[1], 1.2, 'req') + loop(m.l.cp.pts, lt, L[0] + 1.25, L[1], 1.2, 'back', true) : '') +
        (now(1) ? loop(m.l.ao.pts, lt, L[1] + .4, L[2], 1.3, 'req') : '') +
        ride(m.l.kd.pts, lt, L[2] + .3, 1.3, 'msg') + ride(m.l.dc.pts, lt, L[2] + 1.6, 1.3, 'msg') +
        (on(3) ? loop(m.l.co.pts, lt, L[3], 99, 1.2, 'req') : '');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var over = rail('These ideas have names', 'ink', span(lt, L[0], L[1]), 0), ents = '';
      var x0 = -300, W = 600, y = -110, a = inA(lt, L[1]);
      over += rail('Unified memory: one 32 GB pool for the CPU and the GPU', 'violet', span(lt, L[1], L[2]), 0);
      var segs = [[.38, '#f6e6c9', 'macOS and your apps'], [.2, '#dfebf9', 'your containers'], [.24, '#e6dbf4', 'a loaded model'], [.18, '#fbf6ef', 'free']], x = x0;
      segs.forEach(function (s, i) {
        var aa = inA(lt, L[1] + .5 + .5 * i);
        over += bar(x, y, W * s[0] - 4, s[1], aa * (on(2) ? .45 : 1)) + pill(x + W * s[0] / 2 - 2, y + 30, s[2], i === 2 ? 'violet' : 'plain', aa * (on(2) ? .45 : 1));
        x += W * s[0];
      });
      over += fade(pill(0, y - 34, '32 GB, shared', 'sand', 1), a * (on(2) ? .45 : 1));
      ents += fade(D.Gate({ x: DOC.x, y: DOC.y, state: 'open', highlight: on(2) }), inA(lt, L[2]));
      over += fade(name(DOC, 'make doctor', null, 'mint'), inA(lt, L[2]));
      over += rail('make doctor: one line per part', 'mint', inA(lt, L[2]), 0);
      over += checklist(lt, [['ok · Homebrew, git, uv, Python 3.13', 'mint', L[2] + .6], ['ok · Ollama, 2 models, test chat', 'mint', L[2] + 1.1],
        ['ok · container engine, Postgres', 'mint', L[2] + 1.6], ['warn · a key not added yet', 'sand', L[2] + 2.1], ['ok · JDK 21', 'mint', L[2] + 2.6]], 70, 0);
      return { links: '', ents: ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Gate({ x: DOC.x, y: DOC.y, state: on(1) && !on(3) ? 'closed' : 'open', highlight: on(3) });
      var over = name(DOC, 'make doctor', null, 'mint');
      over += rail('How do you read the doctor?', 'ink', span(lt, L[0], L[1]), 0);
      over += rail('Red FAIL: fix it before the Quick tour. Yellow warn: it can wait.', 'ink', span(lt, L[1], L[2]), 0);
      over += checklist(lt, [['FAIL · Ollama: nothing answers on port 11434', 'danger', L[0] + .8], ['FAIL · Postgres: nothing listens on 5432', 'danger', L[0] + 1.4],
        ['warn · key in the Keychain, no direnv allow', 'sand', L[0] + 2], ['ok · JDK 21', 'mint', L[0] + 2.6]], 70, -60);
      over += pill(270, -60, '← start here', 'violet', span(lt, L[2] + .4, L[3]));
      over += rail('Fix from the top down, then run it again', 'violet', span(lt, L[2], L[3]), 0);
      over += rail('Set a spend limit before your first paid call', 'mint', inA(lt, L[3]), 0);
      over += pill(70, 120, 'a runaway loop → a failed call, not a large bill', 'sand', inA(lt, L[3] + 1.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var hi = on(1) ? { code: inA(lt, L[1]) > 0, uv: true, ollama: lt > L[1] + 1.2, pg: lt > L[1] + 2.4, phx: lt > L[1] + 2.4, key: lt > L[1] + 3.6, direnv: lt > L[1] + 3.6 } : {};
      var m = main(lt, { hi: hi, busy: on(2) });
      var over = m.over;
      over += rail('Where does each part live?', 'ink', span(lt, L[0], L[2]), 0);
      over += pill(-262, -160, 'code in a uv project', 'mint', inA(lt, L[1]));
      over += pill(300, -150, 'models on the GPU', 'mint', inA(lt, L[1] + 1.2));
      over += pill(300, 186, 'databases in containers', 'mint', inA(lt, L[1] + 2.4));
      over += pill(-300, -70, 'keys from the Keychain', 'mint', inA(lt, L[1] + 3.6));
      over += rail('One doctor to check them all', 'mint', inA(lt, L[2]), 0);
      over += pill(40, 190, 'next: The whole map, in one sitting', 'violet', inA(lt, L[3]));
      var pk = loop(m.l.uc.pts, lt, L[1], 99, 1.2, 'msg') + loop(m.l.co.pts, lt, L[1] + .6, 99, 1.2, 'req') + loop(m.l.dc.pts, lt, L[1] + 1.2, 99, 1.3, 'msg');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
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
