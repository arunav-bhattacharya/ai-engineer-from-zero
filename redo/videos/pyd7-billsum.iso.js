/* House 3D frames for "The billsum build plan: four files, four checkpoints" (pyd7-billsum).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question scene runs along U: the payments file (Docs) -(10 cells)-> billsum (an App) -(10)-> the API (a Tool).
   The batch scene runs along U: read and check (Docs) -(10)-> add up (a Receipt) -(5)-> a retry policy (a Gate) -(5)->
   the network (a Tool). The other scenes use one hub: cli.py (an App), the payments file (Docs) 10 cells up U, models.py
   (a Form) 10 cells up V, summary.py (a Receipt) 10 cells down -V, client.py (a Gate) 5 cells down U, the API 5 more. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', files: 'Make a guess', batch: 'Map it', name: 'Name it', checkpoints: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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

  // layouts (top-face centres on grid nodes)
  var Q = { file: G.docs(-280, -70), app: G.app(-140, 0), api: G.tool(0, 70) };
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };
  var Bt = { read: G.docs(-280, -70), add: G.receipt(-140, 0), gate: G.gate(-70, 35), net: G.tool(0, 70) };
  var H = { file: G.docs(-224, -84), mod: G.form(56, -84), app: G.app(-84, -14), sum: G.receipt(-224, 56), gate: G.gate(-14, 21), api: G.tool(56, 56) };

  // the four-file hub: o.hi (file, mod, app, sum, gate, api), o.n (label overrides)
  function hub(lt, o) {
    var hi = o.hi || {}, n = o.n || {}, Ls = {};
    Ls.f = D.Connect(H.file, H.app, {}); Ls.m = D.Connect(H.mod, H.app, { variant: 'dashed' }); Ls.s = D.Connect(H.app, H.sum, {});
    Ls.g = D.Connect(H.app, H.gate, {}); Ls.a = D.Connect(H.gate, H.api, { variant: o.down ? 'dashed' : 'solid' });
    var ents = D.Docs({ x: H.file.x, y: H.file.y, highlight: hi.file }) +
      D.Form({ x: H.mod.x, y: H.mod.y, title: 'models', rows: [{ label: 'Payment', mark: o.marks ? 'ok' : undefined }, { label: 'Summary', mark: o.marks ? 'ok' : undefined }], highlight: hi.mod }) +
      D.App({ x: H.app.x, y: H.app.y, highlight: hi.app }) + D.Receipt({ x: H.sum.x, y: H.sum.y, lines: 3, total: '$1,777.45', highlight: hi.sum }) +
      D.Gate({ x: H.gate.x, y: H.gate.y, state: 'open', highlight: hi.gate }) + D.Tool({ x: H.api.x, y: H.api.y, highlight: hi.api });
    var t = function (k) { return hi[k] ? (n[k + 'Tone'] || 'mint') : 'plain'; };
    var over = name(H.file, n.file || 'payments.json', t('file')) + P({ x: H.mod.x + 100, y: H.mod.y + 10, text: n.mod || 'models.py', tone: t('mod') }) +
      name(H.app, n.app || 'cli.py', t('app')) + name(H.sum, n.sum || 'summary.py', t('sum')) +
      P({ x: H.gate.x - 46, y: H.gate.y + 67, text: n.gate || 'client.py', tone: t('gate') }) + name(H.api, n.api || 'the fake API', t('api'));
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { f: Ls.f.pts, m: Ls.m.pts, s: Ls.s.pts, g: Ls.g.pts, a: Ls.a.pts } };
  }
  function flow(r, lt, t0, t1) {  // the file in, the summary out, the post at the edge
    r.packets += loop(r.pts.f, lt, t0, t1, 1.2, 'write') + loop(r.pts.s, lt, t0 + 1, t1, 1.2, 'write') +
      loop(r.pts.g, lt, t0 + 2, t1, 1, 'req') + loop(r.pts.a, lt, t0 + 2.9, t1, 1, 'req');
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.file, Q.app, {}), b = D.Connect(Q.app, Q.api, { variant: on(1) ? 'dashed' : 'solid' });
      var ents = D.Docs({ x: Q.file.x, y: Q.file.y, highlight: !on(1) }) + D.App({ x: Q.app.x, y: Q.app.y, highlight: on(2) }) + D.Tool({ x: Q.api.x, y: Q.api.y, highlight: on(1) && !on(2) });
      var over = name(Q.file, on(0) ? 'payments.json: 2 rows broken' : 'payments.json', 'danger') + name(Q.app, on(2) ? 'billsum: count each file once' : 'billsum', on(2) ? 'violet' : 'plain') +
        name(Q.api, on(1) ? 'a payments API: 503 now and then' : 'a payments API', on(1) ? 'danger' : 'plain');
      over += rail('Build it, and know that each piece works?', 'ink', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'write') + loop(b.pts, lt, 1.4, 99, 1.2, on(1) ? 'poison' : 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, {});
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + D.App({ x: X.jvm.x, y: X.jvm.y, highlight: on(1) });
      var over = name(X.kt, 'Kotlin') + name(X.jvm, on(2) ? 'a test needs a server' : on(1) ? 'one big main()' : 'a Quarkus command app', on(2) ? 'danger' : 'plain');
      var x0 = -40;
      over += code(x0, -150, 0, '@Command class BillSum : Runnable { … }', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -120, 0, 'quarkus-picocli: @Parameters, @Option', 'plain', inA(lt, L[0] + 1.8));
      over += code(x0, -70, 0, 'def main(): read, check, sum, post, print', 'danger', inA(lt, L[1]));
      over += pill(230, 160, 'a network hiccup fails the build', 'danger', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, .3, 99, 1.2, on(2) ? 'poison' : 'write'), over: over };
    },
    files: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { marks: on(1), hi: { mod: during(1, 2), sum: during(1, 2), app: during(1, 2), gate: on(3) || during(1, 2), api: on(3) } });
      r.over += rail('Four files, one job each', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      r.over += rail('Which file touches the network?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Only client.py', 'mint', inA(lt, L[3]), 0);
      r.over += pill(240, -116, 'every other file: tests with no network', 'violet', inA(lt, L[3] + .8));
      flow(r, lt, .3, 99);
      return r;
    },
    batch: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(Bt.read, Bt.add, {}), b = D.Connect(Bt.add, Bt.gate, {}), c = D.Connect(Bt.gate, Bt.net, {});
      var map = on(2);
      var ents = D.Docs({ x: Bt.read.x, y: Bt.read.y, highlight: during(2, 3) }) + D.Receipt({ x: Bt.add.x, y: Bt.add.y, lines: 3, total: 'total', highlight: during(3, 4) }) +
        D.Gate({ x: Bt.gate.x, y: Bt.gate.y, state: 'open', highlight: on(4) }) + D.Tool({ x: Bt.net.x, y: Bt.net.y, highlight: on(4) });
      var over = name(Bt.read, map ? 'read, check = models, the loader' : 'read, check', during(2, 3) ? 'violet' : 'plain') +
        P({ x: Bt.add.x - 110, y: Bt.add.y + 20, text: on(3) ? 'add up = the summary' : 'add up', tone: during(3, 4) ? 'violet' : 'plain' }) +
        P({ x: Bt.gate.x - 46, y: Bt.gate.y + 67, text: on(4) ? 'a retry policy = the client' : 'a retry policy', tone: on(4) ? 'violet' : 'plain' }) +
        P({ x: Bt.net.x + 110, y: Bt.net.y + 10, text: 'the network, at the edge', tone: on(4) ? 'violet' : 'plain' });
      over += rail('A small batch job on a payments platform', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(240, -60, 'separate steps, each with a test', 'sand', inA(lt, L[1] + .5));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'write') + loop(b.pts, lt, 1.3, 99, .9, 'req') + loop(c.pts, lt, 2.1, 99, .9, 'req');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { marks: true, hi: { app: during(1, 2), sum: during(2, 3), gate: on(3), api: on(3) },
        n: { app: on(1) ? 'billsum:main' : 'cli.py', sum: on(2) ? 'checkpoint: 3 passed' : 'summary.py', gate: on(3) ? 'Idempotency-Key' : 'client.py' } });
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]), 0);
      r.over += code(130, 120, 0, 'the entry point: [project.scripts]', 'violet', inA(lt, L[1]));
      r.over += code(130, 150, 0, 'a checkpoint: a test run that passes', 'violet', inA(lt, L[2]));
      r.over += code(130, 180, 0, 'the key: one id on every try', 'mint', inA(lt, L[3]));
      flow(r, lt, .3, 99);
      return r;
    },
    checkpoints: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var st = on(3) ? 4 : on(1) ? (lt >= L[1] + 2.4 ? 3 : 2) : 1;
      var r = hub(lt, { marks: st >= 2, hi: { app: st === 1 || st === 4, mod: st === 2, sum: st === 2, gate: st === 3, api: st === 3 } });
      r.over += code(130, 100, 0, 'step 1: uv run billsum → Hello', st === 1 ? 'mint' : 'plain', inA(lt, L[0] + .3));
      r.over += code(130, 126, 0, 'step 2: 3 passed', st === 2 ? 'mint' : 'plain', inA(lt, L[1]));
      r.over += code(130, 152, 0, 'step 3: 4 passed', st === 3 ? 'mint' : 'plain', inA(lt, L[1] + 2.4));
      r.over += code(130, 178, 0, on(3) ? 'step 4: 9 passed (3 + 4 + 2)' : 'step 4: ? passed', on(3) ? 'mint' : 'sand', inA(lt, L[2]));
      r.over += rail('After step four: how many tests pass?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Nine', 'mint', inA(lt, L[3]), 0);
      flow(r, lt, .3, 99);
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { marks: true, hi: { app: on(2) }, n: { app: on(2) ? 'cli.py: run by hand' : 'cli.py' } });
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]), 0);
      r.over += pill(240, -150, 'a real batch job: a scheduler', 'sand', inA(lt, L[1]));
      r.over += pill(240, -120, 'monitoring, and restarts', 'sand', inA(lt, L[1] + 1.2));
      r.over += pill(-230, 180, 'a CLI leaves those to its user', 'violet', inA(lt, L[2] + .6));
      flow(r, lt, .3, 99);
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { marks: true, hi: { gate: on(1) && !on(2), api: on(1) && !on(2), sum: on(2) && !on(3), mod: on(2) && !on(3), file: on(3) } ,
        n: { file: on(3) ? 'key = sha256(payments.json)' : 'payments.json' } });
      flow(r, lt, .3, 99);
      r.over += rail('Build it, and know that each piece works?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('One job per file · the network in the client', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('A checkpoint after each step', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('A key from the file: a replay counts once', 'mint', inA(lt, L[3]), 0);
      r.over += pill(240, 160, 'now build it, one checkpoint at a time', 'sand', inA(lt, L[4]));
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
