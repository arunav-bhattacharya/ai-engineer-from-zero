/* House 3D frames for "Retries, then async and await on a timeline" (pyd5-async).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   One hub: the support screen (an App), with three status calls (Receipts) 10 cells up V, down U and down -V. The retry
   scene puts the partner API (a Tool) 10 cells down U, and the attempts (a Receipt) down -V. The cashier scene puts a
   cashier (a Person) at the hub, with three customers (Persons) on the same three spokes. The timeline bars are a flat
   overlay in the corner of an iso scene. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', retry: 'Make a guess', cashier: 'Map it', name: 'Name it', gather: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };
  var H = { app: G.app(-84, -14), ne: G.receipt(56, -84), se: G.receipt(56, 56), sw: G.receipt(-224, 56), api: G.tool(56, 56) };
  var C = { me: G.person(-84, -14), ne: G.person(56, -84), se: G.person(56, 56), sw: G.person(-224, 56) };
  var IDS = [['ne', 'P-1001', 'settled'], ['se', 'P-1002', 'pending'], ['sw', 'P-9999', 'unknown']];

  // the screen and its three calls: o.done ([bool, bool, bool]), o.bad (index of a failed call), o.n
  function screen(lt, o) {
    var Ls = {}, ents = D.App({ x: H.app.x, y: H.app.y, highlight: o.hiApp }), over = name(H.app, o.appName || 'the support screen', o.hiApp ? 'mint' : 'plain');
    IDS.forEach(function (c, i) {
      var k = c[0], tgt = H[k], bad = o.bad === i, done = o.done && o.done[i];
      Ls[k] = D.Connect(H.app, tgt, { variant: bad ? 'dashed' : 'solid' });
      ents += dim(D.Receipt({ x: tgt.x, y: tgt.y, lines: 2, total: bad ? '503' : c[2], highlight: done || bad }), done || bad);
      over += name(tgt, bad ? c[1] + ': 503' : done ? c[1] + ': ' + c[2] : c[1], bad ? 'danger' : done ? 'mint' : 'plain');
    });
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { ne: Ls.ne.pts, se: Ls.se.pts, sw: Ls.sw.pts } };
  }
  function calls(r, lt, t0, t1, par, kind) {  // three calls, one by one or together
    ['ne', 'se', 'sw'].forEach(function (k, i) { r.packets += par ? loop(r.pts[k], lt, t0, t1, 1.1, kind || 'req') : loop(r.pts[k], lt, t0 + i * 1.3, t1, 3.4, kind || 'req'); });
  }
  function bars(lt, t0, par, a) {  // a flat timeline: three bars of one second each
    var x0 = 130, y0 = 100, w = 70, s = '<g opacity="' + a.toFixed(3) + '">';
    for (var i = 0; i < 3; i++) {
      var x = x0 + (par ? 0 : i * w), f = cl((lt - t0 - (par ? 0 : i * .5)) / .5);
      s += '<rect x="' + x + '" y="' + (y0 + i * 22) + '" width="' + (w * f).toFixed(1) + '" height="14" rx="4" fill="#f3b47f" stroke="#2a2a2a" stroke-width="1.2"/>';
    }
    s += '<line x1="' + x0 + '" y1="' + (y0 + 72) + '" x2="' + (x0 + 3 * w) + '" y2="' + (y0 + 72) + '" stroke="#2a2a2a" stroke-width="1.2"/>';
    return s + '</g>' + pill(x0 + 1.5 * w, y0 + 92, par ? 'gather: 1.0 s' : 'one by one: 3.0 s', par ? 'mint' : 'danger', a);
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = screen(lt, { bad: on(1) && !on(3) ? 1 : null, done: on(3) ? [false, false, false] : null, hiApp: on(2) });
      calls(r, lt, L[0] + .3, 99, false, on(1) && !on(3) ? 'poison' : 'req');
      r.over += pill(230, 150, 'each call: about one second', 'sand', inA(lt, L[1]));
      r.over += pill(230, 180, 'the screen: one second, at most', 'violet', inA(lt, L[2]));
      r.over += rail('Three answers in one second, through the failures?', 'ink', inA(lt, L[3]), 0);
      return r;
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, {});
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + D.App({ x: X.jvm.x, y: X.jvm.y, highlight: on(1) });
      var over = name(X.kt, 'Kotlin') + name(X.jvm, on(1) ? 'Python: a plain loop' : 'coroutines · @Retry', on(2) ? 'danger' : 'plain');
      var x0 = -40;
      over += code(x0, -150, 0, 'ids.map { async { status(it) } }.awaitAll()', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -120, 0, '@Retry(maxRetries = 3, delay = 200)', 'plain', inA(lt, L[0] + 1.8));
      over += code(x0, -70, 0, 'for pid in ids: status(pid)   → 3.0 s', 'danger', inA(lt, L[1]));
      over += pill(230, 160, 'one 503: the whole screen fails', 'danger', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, .3, 99, 1.2, on(2) ? 'poison' : 'write'), over: over };
    },
    retry: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var bad = on(2), ok = during(1, 2) && lt > L[1] + 3;
      var a = D.Connect(H.app, H.api, {}), t = D.Connect(H.app, H.sw, {});
      var ents = D.App({ x: H.app.x, y: H.app.y }) + D.Tool({ x: H.api.x, y: H.api.y, highlight: true }) + D.Receipt({ x: H.sw.x, y: H.sw.y, lines: 3, total: bad ? '422' : ok ? '200' : '503', highlight: true });
      var over = name(H.app, 'retry_http.py') + name(H.api, bad ? 'the API: 422' : ok ? 'the API: 200' : 'the API: 503', bad || !ok ? 'danger' : 'mint') +
        name(H.sw, bad ? 'no retry: raise at once' : ok ? 'attempt 3: success' : 'attempts, with backoff', bad ? 'danger' : ok ? 'mint' : 'sand');
      over += code(130, 100, 0, 'attempt 1: HTTP 503 · wait 0.2 s', 'plain', inA(lt, L[0] + .4));
      over += code(130, 130, 0, 'attempt 2: HTTP 503 · wait 0.4 s', 'plain', inA(lt, L[1]));
      over += code(130, 160, 0, "attempt 3: success · {'ok': True}", 'mint', inA(lt, L[1] + 3));
      over += rail('A 422 comes back. Retry it?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      over += rail('Retry: timeouts, connection errors, 429, 5xx', 'mint', inA(lt, L[3]), 0);
      var pk = bad ? loop(a.pts, lt, L[2], 99, 1.2, 'poison', true) : loop(a.pts, lt, .3, L[2], 1.2, ok ? 'back' : 'poison', true) + loop(t.pts, lt, .9, L[2], 1.6, 'write');
      return { links: a.svg + t.svg, ents: ents, packets: pk, over: over };
    },
    cashier: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var map = on(2), Ls = {}, ents = D.Person({ x: C.me.x, y: C.me.y, role: 'librarian', face: 'right', highlight: during(2, 3) || on(4) }), over = '';
      var turn = Math.floor(Math.max(0, lt - L[1]) / 1.4) % 3;   // the customer the cashier serves now
      ['ne', 'se', 'sw'].forEach(function (k, i) {
        Ls[k] = D.Connect(C.me, C[k], { heads: 'both', variant: on(1) && turn === i ? 'solid' : 'dashed' });
        ents += D.Person({ x: C[k].x, y: C[k].y, role: 'person', face: 'left', highlight: during(3, 4) || (on(1) && turn !== i) });
        over += name(C[k], map ? (turn === i ? 'a coroutine, served' : 'a coroutine, in a wait') : (on(1) && turn !== i ? 'a customer: searching…' : 'a customer'), on(1) && turn !== i ? 'sand' : 'plain');
      });
      over += name(C.me, map ? 'the cashier = the event loop' : 'the cashier', during(2, 3) || on(4) ? 'violet' : 'plain');
      over += rail('A cashier at a busy shop', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(240, -110, 'the search for a card = a network wait', 'violet', inA(lt, L[3]));
      over += pill(240, -78, 'the turn to the next customer = await', 'violet', inA(lt, L[4]));
      var pk = '';
      if (on(1)) ['ne', 'se', 'sw'].forEach(function (k, i) { if (turn === i) pk += loop(Ls[k].pts, lt, L[1] + i * 1.4, 99, 1.2, 'req'); });
      return { links: Ls.ne.svg + Ls.se.svg + Ls.sw.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = screen(lt, { done: on(3) ? [true, true, true] : null, hiApp: on(1) && !on(3), appName: 'async_demo.py' });
      if (on(3)) calls(r, lt, L[3], 99, true);
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += code(-390, -150, 0, 'async def fetch(client, s):', 'violet', inA(lt, L[1]));
      r.over += code(-390, -120, 1, 'await client.get(…)', 'violet', inA(lt, L[2]));
      r.over += code(-390, 180, 0, 'await asyncio.gather(fetch(…), fetch(…), fetch(…))', 'mint', inA(lt, L[3]));
      return r;
    },
    gather: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var par = on(3);
      var r = screen(lt, { done: par ? [true, true, true] : during(1, 3) ? [true, true, true] : null, hiApp: true, appName: par ? 'with gather' : 'one by one' });
      if (during(1, 3)) calls(r, lt, L[1], L[3], false);
      if (par) calls(r, lt, L[3], 99, true);
      r.over += rail('Three calls of one second each', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      r.over += rail('With gather: how long?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('About one second: the waits overlap', 'mint', inA(lt, L[3]), 0);
      r.over += bars(lt, par ? L[3] : L[1], par, inA(lt, L[1]));
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var frozen = during(2, 3), Ls = {}, ents = D.Person({ x: C.me.x, y: C.me.y, role: 'librarian', face: 'right', highlight: during(1, 2) }), over = '';
      ['ne', 'se', 'sw'].forEach(function (k) {
        Ls[k] = D.Connect(C.me, C[k], { heads: 'both', variant: frozen ? 'off' : 'dashed' });
        ents += dim(D.Person({ x: C[k].x, y: C[k].y, role: 'person', face: 'left' }), !frozen);
        over += name(C[k], frozen ? 'frozen' : 'a coroutine', frozen ? 'danger' : 'plain');
      });
      over += name(C.me, frozen ? 'time.sleep(2): the loop stops' : 'the event loop: one at a time', frozen ? 'danger' : during(1, 2) ? 'violet' : 'plain');
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += rail('Only one coroutine runs at a time', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      over += rail('A blocking sleep freezes the whole shop', 'danger', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      over += rail('fetch(…) without await: nothing runs', 'danger', inA(lt, L[3]), 0);
      over += code(-390, 160, 0, "RuntimeWarning: coroutine 'fetch' was never awaited", 'danger', inA(lt, L[3] + .8));
      var pk = frozen || on(3) ? '' : loop(Ls.ne.pts, lt, .3, 99, 1.2, 'req');
      return { links: Ls.ne.svg + Ls.se.svg + Ls.sw.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = screen(lt, { done: on(2) ? [true, true, true] : null, bad: on(3) && !on(4) ? null : null, hiApp: on(2) });
      calls(r, lt, .3, 99, on(2));
      r.over += rail('Three answers in one second, through the failures?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('A timeout · retry only what can clear', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('gather: the waits overlap, about one second', 'mint', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('return_exceptions=True: one failure, a value', 'mint', inA(lt, L[3]), 0);
      r.over += pill(-230, 175, 'next: Drills day', 'sand', inA(lt, L[4]));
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
