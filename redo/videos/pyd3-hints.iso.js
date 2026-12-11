/* House 3D frames for "Type hints, str | None, and three kinds of record" (pyd3-hints).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The fee line runs along U: your code -(10 cells)-> add_fee (a Tool) -(10)-> the total (a Receipt). The warehouse is a
   belt of labelled boxes, with a worker on its V line and an open door (a Gate) on its U line. The three records sit on
   the code's V line (a TypedDict Form), -V line (a dataclass Form) and U line (a Pydantic Gate, then its Form). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', ignore: 'Make a guess', labels: 'Map it', name: 'Name it', records: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var RED = { top: '#ef8a80', side: '#c95f56' };

  // layouts (top-face centres on grid nodes)
  var H = { mate: G.person(-336, -126), file: G.docs(-196, -56), app: G.app(-56, 14), rep: G.receipt(84, 84) };    // mate -U(10)-> file -U(10)-> code -U(10)-> report
  var X = { kt: G.docs(-280, -42), py: G.app(-168, 14) };                                                            // Kotlin -U(8)-> Python
  var I = { app: G.app(-168, -42), fn: G.tool(-28, 28), rep: G.receipt(112, 98), lens: G.lens(-28, -112) };          // code -U(10)-> add_fee -U(10)-> total; lens -(-V... V 10)- code
  var W = { belt: G.conveyor(-84, 0, 6, 'U'), worker: G.person(56, -70), door: G.gate(56, 70) };                    // belt -V(10)-> worker; belt -U(10)-> door
  var R = { app: G.app(-168, -42), td: G.form(-28, -112), dc: G.form(-308, 28), gate: G.gate(-56, 14), pm: G.form(56, 70), file: G.docs(-308, -112), lens: G.lens(-28, -112) };
  // code -V(10)-> TypedDict; code -(-V, 10)-> dataclass; code -U(8)-> gate -U(8)-> model; file -U(10)-> code

  function feeLine(lt, o) {  // the fee: code -> add_fee -> the total
    var a = D.Connect(I.app, I.fn, { busy: o.busy }), b = D.Connect(I.fn, I.rep, { busy: o.busy });
    var ents = D.App({ x: I.app.x, y: I.app.y, highlight: o.hi === 'app' }) + D.Tool({ x: I.fn.x, y: I.fn.y, highlight: o.hi === 'fn' }) +
      (o.rep ? D.Receipt({ x: I.rep.x, y: I.rep.y, lines: 2, total: o.rep, highlight: o.hi === 'rep' }) : '');
    var over = name(I.app, 'Your code') + name(I.fn, 'add_fee()', o.hi === 'fn' ? 'mint' : 'plain') +
      (o.rep ? name(I.rep, o.repName || 'the total', o.repTone || 'plain') : '');
    return { links: a.svg + (o.rep ? b.svg : ''), ents: ents, packets: '', over: over, pts: { a: a.pts, b: b.pts } };
  }
  function records(lt, o) {  // three records on three lines from your code
    var Ls = {};
    if (o.file) Ls.f = D.Connect(R.file, R.app, {});
    if (o.td) Ls.t = D.Connect(R.app, R.td, {});
    if (o.dc) Ls.d = D.Connect(R.app, R.dc, {});
    if (o.pm) { Ls.g = D.Connect(R.app, R.gate, {}); Ls.m = D.Connect(R.gate, R.pm, { variant: o.refuse ? 'off' : 'solid' }); }
    if (o.lens) Ls.l = D.Connect(R.lens, R.app, { busy: o.lensBusy });
    var row = [{ label: 'id' }, { label: o.oops ? 'oops' : 'amount', mark: o.oops ? 'ok' : undefined }];
    var ents = (o.file ? D.Docs({ x: R.file.x, y: R.file.y, highlight: o.hi === 'file' }) : '') + D.App({ x: R.app.x, y: R.app.y, highlight: o.hi === 'app' }) +
      (o.td ? D.Form({ x: R.td.x, y: R.td.y, title: 'TypedDict', rows: row, highlight: o.hi === 'td' }) : '') +
      (o.lens ? D.Lens({ x: R.lens.x, y: R.lens.y, highlight: o.hi === 'lens' }) : '') +
      (o.dc ? D.Form({ x: R.dc.x, y: R.dc.y, title: 'dataclass', rows: row, highlight: o.hi === 'dc' }) : '') +
      (o.pm ? D.Gate({ x: R.gate.x, y: R.gate.y, state: o.refuse ? 'closed' : 'open', highlight: o.hi === 'gate' }) +
        D.Form({ x: R.pm.x, y: R.pm.y, title: 'BaseModel', rows: [{ label: 'id' }, { label: 'amount' }], highlight: o.hi === 'pm' }) : '');
    var over = (o.file ? name(R.file, 'JSON from outside') : '') + name(R.app, 'Your code') +
      (o.td ? name(R.td, o.tdName || 'a TypedDict', o.taken ? 'danger' : 'plain') : '') +
      (o.lens ? name(R.lens, 'mypy: reads your code') : '') +
      (o.dc ? name(R.dc, o.dcName || 'a dataclass', o.taken ? 'danger' : 'plain') : '') +
      (o.pm ? P({ x: R.gate.x - 60, y: R.gate.y + 50, text: o.refuse ? 'Pydantic: refused' : 'a Pydantic model', tone: o.refuse ? 'mint' : 'plain' }) : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { f: Ls.f && Ls.f.pts, t: Ls.t && Ls.t.pts, d: Ls.d && Ls.d.pts, g: Ls.g && Ls.g.pts, l: Ls.l && Ls.l.pts } };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(H.mate, H.file, {}), b = D.Connect(H.file, H.app, {}), c = D.Connect(H.app, H.rep, { busy: on(2) });
      var ents = D.Person({ x: H.mate.x, y: H.mate.y, role: 'person', face: 'right', highlight: !on(1) }) + D.Docs({ x: H.file.x, y: H.file.y, highlight: !on(1) }) +
        D.App({ x: H.app.x, y: H.app.y, highlight: on(1) && !on(2) }) + (on(2) ? D.Receipt({ x: H.rep.x, y: H.rep.y, lines: 2, total: '1001.5', highlight: true }) : '');
      var over = name(H.mate, 'a partner') + name(H.file, 'payments.json') + name(H.app, 'Your code: a fee on each') + (on(2) ? name(H.rep, 'the report: 1001.5 for 100', 'danger') : '');
      over += code(-390, 110, 0, 'def add_fee(amount: float, fee: float = 1.5) -> float:', 'violet', inA(lt, L[1]));
      over += pill(250, -120, 'the tests: passed', 'mint', inA(lt, L[1] + 1.4));
      over += rail('Where did the extra 900 come from?', 'ink', inA(lt, L[3]), 0);
      var pk = ride(a.pts, lt, L[0] + .3, 1.1, 'write') + ride(b.pts, lt, L[0] + 1.5, 1.1, 'write') + (on(2) ? loop(c.pts, lt, L[2], 99, 1.2, 'poison') : '');
      return { links: a.svg + b.svg + (on(2) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.py, { busy: on(1) });
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + dim(D.App({ x: X.py.x, y: X.py.y, highlight: on(1) }), on(1));
      var over = name(X.kt, 'Kotlin') + name(X.py, 'Python');
      var x0 = -110;
      over += code(x0, -170, 0, 'fun addFee(amount: Double, fee: Double = 1.5): Double', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -140, 0, 'addFee("100", "1.5")  → does not compile', 'mint', inA(lt, L[0] + 2));
      over += code(x0, -80, 0, 'def add_fee(amount: float, fee: float = 1.5) -> float:', 'violet', inA(lt, L[1]));
      over += pill(230, 150, 'a float in, a float out · trusted', 'sand', inA(lt, L[2]));
      return { links: l.svg, ents: ents, packets: on(1) ? loop(l.pts, lt, L[1], 99, 1.2, 'write') : '', over: over };
    },
    ignore: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = feeLine(lt, { busy: on(2), hi: on(3) ? 'rep' : 'fn', rep: on(3) ? '"1001.5"' : null, repName: 'the total, as text', repTone: 'danger' });
      r.packets += loop(r.pts.a, lt, L[0] + .3, 99, 1.2, 'poison') + (on(3) ? loop(r.pts.b, lt, L[3], 99, 1.2, 'poison') : '');
      r.over += code(-390, 110, 0, 'add_fee("100", "1.5")', 'sand', inA(lt, L[0] + .4));
      r.over += rail('Does Python stop the call?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += pill(250, -120, 'hints are ignored at run time', 'danger', inA(lt, L[2]));
      r.over += code(-390, 145, 0, '"100" + "1.5" → "1001.5"', 'danger', inA(lt, L[2] + 1.6));
      return r;
    },
    labels: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var w = D.Connect(W.belt, W.worker, { heads: 'both', variant: 'dashed', busy: during(1, 4) }), d = D.Connect(W.belt, W.door, { busy: on(1) });
      var ents = D.Conveyor({ x: W.belt.x, y: W.belt.y, cells: 6, axis: 'U', items: ['orange', RED, 'orange'], highlight: during(2, 3) }) +
        D.Person({ x: W.worker.x, y: W.worker.y, role: 'librarian', face: 'left', highlight: during(3, 4) }) +
        D.Gate({ x: W.door.x, y: W.door.y, state: 'open', highlight: on(4) });
      var over = name(W.belt, on(2) ? 'the labels = type hints' : 'boxes with labels', on(2) ? 'violet' : 'plain') +
        name(W.worker, on(3) ? 'the careful worker = mypy' : 'a worker who reads labels', on(3) ? 'violet' : 'plain') +
        name(W.door, on(4) ? 'the open door = run time' : 'the door: no guard', on(4) ? 'violet' : 'plain');
      over += rail('Labels on the boxes in a warehouse', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]), 0);
      over += pill(-250, 130, 'a box with a wrong label: through', 'danger', inA(lt, L[1] + 1.6));
      var pk = on(1) ? loop(d.pts, lt, L[1], 99, 1.4, 'poison') : '';
      return { links: w.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = feeLine(lt, { hi: during(1, 2) ? 'fn' : null, rep: on(2) ? '101.5' : null, repName: 'after the fix: 101.5', repTone: 'mint' });
      var l = D.Connect(I.lens, I.app, { busy: during(2, 3) });
      r.links += on(2) ? l.svg : ''; r.ents += on(2) ? D.Lens({ x: I.lens.x, y: I.lens.y, highlight: during(2, 3) }) : '';
      r.over += on(2) ? name(I.lens, 'mypy: a type checker', during(2, 3) ? 'mint' : 'plain') : '';
      r.over += rail('These parts have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += code(-390, 100, 0, 'a type hint: amount: float', 'violet', inA(lt, L[1]));
      r.over += code(-390, 130, 0, 'mypy: 2 errors [arg-type], before a run', 'mint', inA(lt, L[2] + .6));
      r.over += code(-390, 160, 0, 'a union: str | None · if biller is None: …', 'violet', inA(lt, L[3]));
      if (during(2, 3)) r.packets += loop(l.pts, lt, L[2] + .3, L[3], 1.2, 'req');
      return r;
    },
    records: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = records(lt, { file: true, td: on(1), dc: on(1), pm: on(1), refuse: on(3), oops: on(3), taken: on(3), hi: on(3) ? 'gate' : on(1) ? null : 'file',
        tdName: on(3) ? 'TypedDict: takes it' : null, dcName: on(3) ? 'dataclass: takes it' : null });
      r.packets += loop(r.pts.f, lt, L[0] + .3, 99, 1.2, 'poison');
      if (on(3)) r.packets += loop(r.pts.t, lt, L[3], 99, 1.2, 'poison') + loop(r.pts.d, lt, L[3], 99, 1.2, 'poison') + loop(r.pts.g, lt, L[3], 99, 1.2, 'poison');
      r.over += pill(250, -120, '"amount": "oops"', 'danger', inA(lt, L[0] + .4));
      r.over += rail('How many of them complain?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('One: only Pydantic', 'mint', inA(lt, L[3] + .4), 0);
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = records(lt, { file: true, lens: true, lensBusy: during(1, 2), dc: on(2), pm: on(3), oops: on(2), taken: on(2), hi: during(1, 2) ? 'lens' : during(2, 3) ? 'file' : on(3) ? 'gate' : null,
        dcName: on(2) ? 'dataclass: lets it in' : null, refuse: on(3) });
      if (on(2)) r.packets += loop(r.pts.f, lt, L[2], 99, 1.2, 'poison') + loop(r.pts.d, lt, L[2] + .6, on(3) ? L[3] : 99, 1.2, 'poison');
      if (on(3)) r.packets += loop(r.pts.g, lt, L[3], 99, 1.2, 'poison');
      if (during(1, 2)) r.packets += loop(r.pts.l, lt, L[1], L[2], 1.2, 'req');
      r.over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -60, 'mypy reads only your own code', 'violet', inA(lt, L[1]));
      r.over += pill(-230, 150, 'JSON at run time: unseen by mypy', 'danger', inA(lt, L[2] + .4));
      r.over += rail('Check outside data at the boundary', 'mint', inA(lt, L[3]), 0);
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = feeLine(lt, { busy: true, hi: on(2) ? 'rep' : null, rep: on(2) ? '101.5' : '"1001.5"', repName: on(2) ? 'the total: 101.5' : 'the total, as text', repTone: on(2) ? 'mint' : 'danger' });
      var l = D.Connect(I.lens, I.app, {});
      if (on(2)) { r.links += l.svg; r.ents += D.Lens({ x: I.lens.x, y: I.lens.y, highlight: true }); r.over += name(I.lens, 'mypy'); }
      r.packets += loop(r.pts.a, lt, .3, 99, 1.2, on(2) ? 'req' : 'poison') + loop(r.pts.b, lt, 1.5, 99, 1.2, on(2) ? 'back' : 'poison');
      r.over += rail('Where did the extra 900 come from?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('Two strings, joined by +', 'danger', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += rail('A type checker catches it in your code', 'violet', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += rail('At the door: a Pydantic model', 'mint', inA(lt, L[3]), 0);
      r.over += pill(-230, 160, 'next: the model, and its errors', 'sand', inA(lt, L[4]));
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
