/* House 3D frames for "How a timed drill works" (pyd6-drills).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question and the scales scenes run along U: a source -(10 cells)-> a person -(10)-> an App.
   The drill scenes use one hub: you (a Person) 10 cells up U from drills.py (an App), the runner (a Tool) 10 cells up V,
   the test (a Gate) 5 cells down U, the result (a Receipt) 5 cells more, and the log (a Receipt) 10 cells down -V.
   The log scene puts a Signpost 6 cells down U from drill.py --log, with routes of 8 cells to on target (V) and slow (U). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', runner: 'Make a guess', scales: 'Map it', name: 'Name it', log: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  function clock(lt, t0) { var s = Math.max(0, Math.floor((lt - t0) * 6)); s = Math.min(s, 38); return '0:' + (s < 10 ? '0' : '') + s; }

  // layouts (top-face centres on grid nodes)
  var Q = { src: G.docs(-280, -70), you: G.person(-140, 0), out: G.app(0, 70) };
  var X = { kt: G.docs(-280, -42), jvm: G.app(-168, 14) };
  var H = { you: G.person(-224, -84), run: G.tool(56, -84), app: G.app(-84, -14), gate: G.gate(-14, 21), out: G.receipt(56, 56), log: G.receipt(-224, 56) };
  var B = { file: G.docs(-224, -84), app: G.app(-84, -14), or: G.signpost(0, 28), up: G.receipt(112, -28), dn: G.receipt(112, 84) };

  // the drill hub: o.result ('PASS' | 'FAIL' | null), o.log (bool), o.hi, o.n
  function hub(lt, o) {
    var hi = o.hi || {}, n = o.n || {}, Ls = {};
    Ls.y = D.Connect(H.you, H.app, {}); Ls.r = D.Connect(H.run, H.app, { variant: 'dashed' });
    Ls.g = D.Connect(H.app, H.gate, {}); Ls.o = D.Connect(H.gate, H.out, {});
    if (o.log) Ls.l = D.Connect(H.app, H.log, {});
    var bad = o.result === 'FAIL';
    var ents = D.Person({ x: H.you.x, y: H.you.y, role: 'engineer', face: 'right', highlight: hi.you }) + D.Tool({ x: H.run.x, y: H.run.y, highlight: hi.run }) +
      D.App({ x: H.app.x, y: H.app.y, highlight: hi.app }) + D.Gate({ x: H.gate.x, y: H.gate.y, state: bad ? 'closed' : 'open', highlight: hi.gate }) +
      dim(D.Receipt({ x: H.out.x, y: H.out.y, lines: 2, total: o.result || '?', highlight: hi.out }), !!o.result) +
      (o.log ? D.Receipt({ x: H.log.x, y: H.log.y, lines: 3, total: n.logTotal || '0:38', highlight: hi.log }) : '');
    var over = name(H.you, n.you || 'you, typing', hi.you ? 'mint' : 'plain') + P({ x: H.run.x + 100, y: H.run.y + 10, text: n.run || 'drill.py: the runner', tone: hi.run ? 'mint' : 'plain' }) +
      name(H.app, n.app || 'drills.py', hi.app ? 'mint' : 'plain') + P({ x: H.gate.x - 46, y: H.gate.y + 67, text: n.gate || 'the test', tone: hi.gate ? 'mint' : 'plain' }) +
      name(H.out, n.out || (o.result ? o.result : 'PASS or FAIL'), bad ? 'danger' : hi.out ? 'mint' : 'plain') +
      (o.log ? name(H.log, n.log || 'the log', hi.log ? 'mint' : 'plain') : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { y: Ls.y.pts, r: Ls.r.pts, g: Ls.g.pts, o: Ls.o.pts, l: Ls.l && Ls.l.pts } };
  }
  function cycle(r, lt, t0, t1, kind) {  // type, then test, then the result
    r.packets += loop(r.pts.y, lt, t0, t1, 1.2, 'write') + loop(r.pts.g, lt, t0 + .9, t1, 1, 'req') + loop(r.pts.o, lt, t0 + 1.8, t1, 1, kind || 'back');
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.src, Q.you, {}), b = D.Connect(Q.you, Q.out, { variant: on(1) ? 'dashed' : 'solid' });
      var ents = D.Docs({ x: Q.src.x, y: Q.src.y, highlight: !on(1) }) + D.Person({ x: Q.you.x, y: Q.you.y, role: 'engineer', face: 'right', highlight: !on(1) }) +
        D.App({ x: Q.out.x, y: Q.out.y, highlight: on(1) });
      var over = name(Q.src, 'a lesson: [b for b in bills if …]') + name(Q.you, on(2) ? 'familiar, not yours yet' : on(1) ? 'your fingers stall' : 'you: it makes sense', on(1) ? 'danger' : 'mint') +
        name(Q.out, on(1) ? 'a lab: an empty file' : 'the lab', on(1) ? 'danger' : 'plain');
      over += pill(240, -60, 'a search breaks your train of thought', 'sand', inA(lt, L[1] + 1.5));
      over += rail('Python from your fingers, with no search?', 'ink', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, .3, L[1], 1.2, 'msg') + (on(1) ? loop(b.pts, lt, L[1] + .3, 99, 2.4, 'empty') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.jvm, {});
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(2) }) + D.App({ x: X.jvm.x, y: X.jvm.y, highlight: on(2) });
      var over = name(X.kt, 'Kotlin') + name(X.jvm, on(2) ? 'Python: a search for each pattern' : 'years in your fingers', on(2) ? 'danger' : 'mint');
      var x0 = -40;
      over += code(x0, -150, 0, 'bills.filter { it.status == "due" }.map { it.id }', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -120, 0, 'years of practice: no thought needed', 'mint', inA(lt, L[1]));
      over += code(x0, -70, 0, '[b["id"] for b in bills if b["status"] == "due"]   → a search', 'danger', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, .3, 99, 1.2, on(2) ? 'poison' : 'write'), over: over };
    },
    runner: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var cheat = on(2);
      var r = hub(lt, { result: on(1) ? 'PASS' : null, hi: { run: during(1, 2), you: during(1, 2) || on(3), app: during(0, 1), gate: during(1, 2), out: on(1) },
        n: { you: cheat ? (on(3) ? 'your memory: nothing new' : 'you: read, then type') : 'you, typing', out: on(1) ? 'd07: PASS in ' + clock(lt, L[1] + .6) : null, app: 'drills.py: d07' } });
      r.over += code(130, 110, 0, '"""d07: swap((1, 2)) returns (2, 1)."""', 'sand', inA(lt, L[0] + .4));
      r.over += code(130, 140, 0, 'raise NotImplementedError', 'plain', inA(lt, L[0] + 1.6) * (on(1) ? 0 : 1));
      r.over += code(130, 140, 0, 'a, b = pair; return b, a', 'mint', inA(lt, L[1] + .6));
      r.over += rail('Read the solution, then type it. Does it count?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('The test passes. Your memory learns nothing.', 'danger', inA(lt, L[3]), 0);
      if (on(1)) { r.packets += loop(r.pts.r, lt, L[1], L[1] + 1.4, 1.2, 'msg'); cycle(r, lt, L[1] + 1.2, 99); }
      return r;
    },
    scales: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(Q.src, Q.you, {}), b = D.Connect(Q.you, Q.out, {});
      var ents = D.Docs({ x: Q.src.x, y: Q.src.y, highlight: during(2, 3) }) + D.Person({ x: Q.you.x, y: Q.you.y, role: 'person', face: 'right', highlight: during(3, 4) }) +
        D.App({ x: Q.out.x, y: Q.out.y, highlight: on(4) });
      var over = name(Q.src, on(2) ? 'a scale = a drill' : 'the scales', during(2, 3) ? 'violet' : 'plain') +
        name(Q.you, on(3) ? 'the fingers = your recall of syntax' : 'the fingers', during(3, 4) ? 'violet' : 'plain') +
        name(Q.out, on(4) ? 'the music = the AI code in the labs' : 'the music', on(4) ? 'violet' : 'plain');
      over += rail('Scales for a musician', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(240, -60, 'nobody plays scales on stage', 'sand', inA(lt, L[1] + .4));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'write') + loop(b.pts, lt, 1.4, 99, 1.2, 'back');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = hub(lt, { result: 'PASS', log: on(2), hi: { you: during(1, 2), log: during(2, 3), run: on(3), out: on(1) },
        n: { you: on(1) ? 'retrieval practice' : 'you, typing', log: 'the log: repeat after a gap', run: on(3) ? 'a target: 1, 2 or 3 min' : null, out: 'd07: PASS in 0:38' } });
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]), 0);
      r.over += code(130, 140, 0, 'an answer pulled out of memory', 'violet', inA(lt, L[1]));
      r.over += code(130, 170, 0, 'a repeat after a day, or more', 'violet', inA(lt, L[2]));
      cycle(r, lt, .3, 99);
      if (on(2)) r.packets += loop(r.pts.l, lt, L[2], 99, 1.2, 'write');
      return r;
    },
    log: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var f = D.Connect(B.file, B.app, {}), a = D.Connect(B.app, B.or, {}), u = D.Connect(B.or, B.up, {}), d = D.Connect(B.or, B.dn, {});
      var slow = on(2);
      var ents = D.Docs({ x: B.file.x, y: B.file.y, highlight: during(0, 1) }) + D.App({ x: B.app.x, y: B.app.y }) +
        D.Signpost({ x: B.or.x, y: B.or.y, arms: [{ dir: 'V', label: 'on target', on: true }, { dir: 'U', label: 'slow', on: slow }], highlight: during(1, 3) }) +
        D.Receipt({ x: B.up.x, y: B.up.y, lines: 2, total: '38 s' }) + D.Receipt({ x: B.dn.x, y: B.dn.y, lines: 2, total: '240 s', highlight: slow });
      var over = name(B.file, 'drill_log.jsonl') + name(B.app, 'drill.py --log') + P({ x: B.or.x - 40, y: B.or.y + 64, text: 'best time vs target', tone: during(1, 3) ? 'mint' : 'plain' }) +
        name(B.up, 'd07: 38 s', 'mint') + name(B.dn, on(3) ? 'd12: the list for tomorrow' : 'd12: 240 s, target 120 s', on(2) ? 'danger' : 'plain');
      over += rail('Drill twelve: a pass, in four minutes', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += rail('Is drill twelve done?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      over += rail('No: a slow pass, not automatic yet', 'danger', inA(lt, L[2]), 0);
      over += pill(-230, 160, 'tomorrow: type it again, from memory', 'violet', inA(lt, L[3]));
      var pk = loop(f.pts, lt, .3, 99, 1.2, 'write') + loop(a.pts, lt, 1, 99, 1, 'req') + loop(u.pts, lt, 1.8, 99, 1.6, 'back') + (slow ? loop(d.pts, lt, L[2] + .3, 99, 1.6, 'poison') : '');
      return { links: f.svg + a.svg + u.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { result: 'PASS', log: true, hi: { out: on(1) && !on(2), app: on(2) }, n: { out: on(1) ? 'three easy runs: drop it' : 'PASS', logTotal: '3 × PASS', app: on(2) ? 'drills.py: small pieces' : 'drills.py' } });
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]), 0);
      r.over += pill(-230, 180, 'a real lab joins the pieces', 'violet', inA(lt, L[2] + .6));
      r.over += pill(240, -116, 'a musician: the same scale for years', 'sand', inA(lt, L[1]));
      cycle(r, lt, .3, 99);
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = hub(lt, { result: 'PASS', log: on(3), hi: { you: on(1) && !on(2), out: on(2) && !on(3), log: on(3) }, n: { out: 'd07: PASS in 0:38', log: 'repeats: 1 day, 3 days, a week' } });
      cycle(r, lt, .3, 99);
      if (on(3)) r.packets += loop(r.pts.l, lt, L[3], 99, 1.2, 'write');
      r.over += rail('Python from your fingers, with no search?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('Type every drill from memory, on the clock', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('A solution only after a pass, or a timeout', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Repeat the slow ones after a gap', 'mint', inA(lt, L[3]), 0);
      r.over += pill(240, 150, 'next: one tool from these pieces', 'sand', inA(lt, L[4]));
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
