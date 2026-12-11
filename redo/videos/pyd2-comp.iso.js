/* House 3D frames for "Slices, and comprehensions as filter and map" (pyd2-comp).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The comprehension is a packing line along U: your code -(10 cells)-> an if gate -(10)-> a belt of bills -(10)-> a
   stamp (a Tool) that prints each id. The total swaps the stamp for coins. The slice is a card on your code's U line. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', slice: 'Make a guess', belt: 'Map it', name: 'Name it', gen: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var H = { mate: G.person(-336, -126), file: G.docs(-196, -56), app: G.app(-56, 14), you: G.person(84, -56) };  // mate -U(10)-> file -U(10)-> code <-(-V, 10)- you
  var X = { kt: G.docs(-280, -42), py: G.app(-168, 14) };                                                         // Kotlin -U(8)-> Python
  var C = { app: G.app(-168, -42), card: G.card(28, 56) };                                                         // code -U(14)-> card
  var B = { app: G.app(-252, -98), gate: G.gate(-112, -28), belt: G.conveyor(28, 42, 6, 'U'), stamp: G.tool(168, 112), sum: G.coins(168, 112, 1) };  // code -U(10)-> gate -U(10)-> belt -U(10)-> stamp

  // the packing line: o.gate (show the gate), o.end 'stamp' | 'sum' | null, o.items (belt boxes), o.hi, o.busy
  function line(lt, o) {
    var L = {}, end = o.end ? B[o.end] : null;
    if (o.gate) { L.a = D.Connect(B.app, B.gate, { busy: o.busy }); L.b = D.Connect(B.gate, B.belt, { busy: o.busy }); }
    else L.a = D.Connect(B.app, B.belt, { busy: o.busy });
    if (end) L.c = D.Connect(B.belt, end, { busy: o.busy });
    var ents = D.App({ x: B.app.x, y: B.app.y, highlight: o.hi === 'app' }) +
      (o.gate ? D.Gate({ x: B.gate.x, y: B.gate.y, state: 'open', highlight: o.hi === 'gate' }) : '') +
      D.Conveyor({ x: B.belt.x, y: B.belt.y, cells: 6, axis: 'U', items: o.items || ['orange', 'orange', 'orange'], highlight: o.hi === 'belt' }) +
      (o.end === 'stamp' ? D.Tool({ x: B.stamp.x, y: B.stamp.y, highlight: o.hi === 'stamp' }) : '') +
      (o.end === 'sum' ? D.Coins({ x: B.sum.x, y: B.sum.y, stacks: [3, 5, 2], highlight: o.hi === 'sum' }) : '');
    var over = name(B.app, 'Your code') + (o.gate ? P({ x: B.gate.x - 70, y: B.gate.y + 34, text: o.gateName || 'the gate', tone: o.hi === 'gate' ? 'mint' : 'plain' }) : '') +
      name(B.belt, o.beltName || 'the belt of bills', o.hi === 'belt' ? 'mint' : 'plain') +
      (end ? name(end, o.endName || (o.end === 'sum' ? 'sum()' : 'the stamp'), o.hi === o.end ? 'mint' : 'plain') : '');
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { a: L.a.pts, b: L.b && L.b.pts, c: L.c && L.c.pts } };
  }
  function flow(r, lt, t0, t1, kind) {  // packets down the whole line, one leg after the other
    var legs = [r.pts.a, r.pts.b, r.pts.c].filter(Boolean), d = 1, cyc = legs.length * d + .6;
    if (lt < t0 || lt > t1) return; var k = (lt - t0) % cyc;
    legs.forEach(function (p, i) { r.packets += ride(p, k, i * d, d, kind || 'req'); });
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(H.mate, H.file, {}), b = D.Connect(H.file, H.app, {}), c = D.Connect(H.you, H.app, { heads: 'both', variant: 'dashed' });
      var ents = D.Person({ x: H.mate.x, y: H.mate.y, role: 'person', face: 'right', highlight: !on(1) }) + D.Docs({ x: H.file.x, y: H.file.y, highlight: !on(1) }) +
        D.App({ x: H.app.x, y: H.app.y, highlight: on(3) }) + D.Person({ x: H.you.x, y: H.you.y, role: 'engineer', face: 'left', highlight: on(1) && !on(3) });
      var over = name(H.mate, 'a teammate') + name(H.file, 'bills.json · 6 fake bills') + name(H.app, 'Your code (Python)') + name(H.you, 'You');
      over += pill(250, -120, 'Which bills are due?', 'sand', inA(lt, L[1]));
      over += pill(250, -88, 'How much do the open ones add up to?', 'sand', inA(lt, L[1] + 1.6));
      over += pill(250, 150, 'Kotlin: filter, map, sumOf · done', 'plain', inA(lt, L[2]));
      over += rail('How does Python say it in one line?', 'ink', inA(lt, L[3]), 0);
      var pk = ride(a.pts, lt, L[0] + .3, 1.2, 'write') + ride(b.pts, lt, L[0] + 1.6, 1.2, 'write') + (on(1) ? loop(c.pts, lt, L[1] + .3, L[3], 1.2, 'req') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(X.kt, X.py, { busy: on(1) });
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: !on(1) }) + dim(D.App({ x: X.py.x, y: X.py.y, highlight: on(1) }), on(1));
      var over = name(X.kt, 'Kotlin') + name(X.py, 'Python, word for word');
      var x0 = -110;
      over += code(x0, -170, 0, 'bills.filter { it.status == "due" }.map { it.id }', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -140, 0, 'bills.filter { it.status != "paid" }.sumOf { it.amount }', 'plain', inA(lt, L[0] + 1.6));
      over += code(x0, -80, 0, 'due = []', 'sand', inA(lt, L[1]));
      over += code(x0, -50, 0, 'for b in bills:', 'sand', inA(lt, L[1] + .5));
      over += code(x0, -20, 1, 'if b["status"] == "due":', 'sand', inA(lt, L[1] + 1));
      over += code(x0, 10, 2, 'due.append(b["id"])', 'sand', inA(lt, L[1] + 1.5));
      over += code(x0, 40, 0, 'total = 0 · for b in bills: · if … · total += …', 'sand', inA(lt, L[1] + 2));
      over += pill(230, 150, 'six lines · every reviewer: shorten it', 'danger', inA(lt, L[2] + .6));
      return { links: l.svg, ents: ents, packets: on(1) ? loop(l.pts, lt, L[1], 99, 1.2, 'write') : '', over: over };
    },
    slice: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(C.app, C.card, { busy: during(2, 4) });
      var ents = D.App({ x: C.app.x, y: C.app.y, highlight: during(1, 2) }) + D.Card({ x: C.card.x, y: C.card.y, mask: on(3) ? true : false, last4: '1111', highlight: on(2) });
      var over = name(C.app, 'Your code') + name(C.card, on(3) ? 'the card, masked' : 'a test card', on(3) ? 'mint' : 'plain');
      over += code(-390, 100, 0, 'card = "4111111111111111"', 'plain', inA(lt, L[0] + .4));
      over += rail('card[-4:] → ?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      over += code(-390, 130, 0, 'card[-4:] → "1111"', 'mint', inA(lt, L[2]));
      over += pill(250, -120, 'negative indexes count from the end', 'violet', inA(lt, L[2] + 1));
      over += code(-390, 160, 0, '"*" * 12 + card[-4:] → "************1111"', 'mint', inA(lt, L[3]));
      over += pill(250, -88, '"abc"[:10] → "abc" · no IndexError', 'violet', inA(lt, L[4]));
      return { links: l.svg, ents: ents, packets: on(2) ? loop(l.pts, lt, L[2], L[4], 1.2, 'req') : '', over: over };
    },
    belt: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = line(lt, { gate: on(2), end: on(3) ? 'stamp' : null, items: on(2) ? ['green', 'slab', 'green'] : null,
        hi: during(1, 2) ? 'belt' : during(2, 3) ? 'gate' : during(3, 4) ? 'stamp' : null, busy: on(1),
        gateName: on(4) ? 'the gate = the filter' : 'the gate: only due bills',
        beltName: on(4) ? 'the belt = the loop' : 'the belt of bills', endName: on(4) ? 'the stamp = what each bill becomes' : 'the stamp: prints the id' });
      r.over += rail('A conveyor belt in a packing room', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), 0);
      r.over += rail('Map it, part by part', 'ink', inA(lt, L[4]), 0);
      if (on(3)) r.over += pill(250, -120, 'B-101 · B-103 · B-105 · B-106', 'mint', inA(lt, L[3] + 1));
      flow(r, lt, L[1] + .3, 99, 'req');
      return r;
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = line(lt, { gate: true, end: 'stamp', items: ['green', 'slab', 'green'], hi: during(1, 2) ? 'belt' : during(2, 3) ? 'gate' : null, busy: true,
        gateName: on(2) ? 'if b["status"] == "due"' : 'the gate', beltName: on(1) ? 'for b in bills' : 'the belt', endName: on(2) ? 'b["id"] · at the front' : 'the stamp' });
      r.over += rail('A list comprehension', 'ink', inA(lt, L[0]), 0);
      r.over += code(-390, 110, 0, '[b["id"] for b in bills if b["status"] == "due"]', on(1) ? 'mint' : 'plain', inA(lt, L[0] + .6));
      r.over += pill(250, -120, 'read it from the middle out', 'violet', inA(lt, L[1]));
      r.over += code(-390, 145, 0, '[ ... ] → a list', 'violet', inA(lt, L[3]));
      r.over += code(-390, 180, 0, '{b["id"]: b["amount"] for b in bills} → a dict', 'violet', inA(lt, L[3] + 1.4));
      flow(r, lt, .3, 99, 'req');
      return r;
    },
    gen: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = line(lt, { gate: true, end: 'sum', items: ['green', 'green', 'slab'], hi: on(3) ? 'sum' : null, busy: on(2),
        gateName: 'if b["status"] != "paid"', beltName: 'for b in bills', endName: on(3) ? 'sum() → 1545.28' : 'sum()' });
      r.over += code(-390, 120, 0, 'sum(b["amount"] for b in bills if b["status"] != "paid")', 'mint', inA(lt, L[0] + .3));
      r.over += rail('Does Python build a list of amounts first?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      r.over += pill(250, -120, 'no list: one amount at a time', 'violet', inA(lt, L[2]));
      r.over += pill(250, -88, 'like a Sequence in Kotlin', 'violet', inA(lt, L[2] + 1.6));
      r.over += rail('$1,545.28 · in one line', 'mint', inA(lt, L[3]), 0);
      if (on(2)) flow(r, lt, L[2], 99, 'msg');
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = line(lt, { gate: true, end: 'stamp', items: ['green', 'slab', 'green'], hi: during(1, 2) ? 'gate' : null, busy: true });
      if (during(1, 2)) r.ents = '<g opacity=".55">' + r.ents + '</g>';
      r.over += rail('Where does the belt break?', 'ink', inA(lt, L[0]), 0);
      r.over += code(-390, 100, 0, '[x for b in bills if ok(b) for x in b["items"] if x > 0]', 'danger', inA(lt, L[1]) * (on(2) ? .45 : 1));
      r.over += pill(250, -120, 'two loops, two conditions: hard to read', 'danger', inA(lt, L[1] + 1));
      r.over += code(-390, 135, 0, 'for b in bills:  if ok(b):  for x in b["items"]: …', 'mint', inA(lt, L[2]));
      r.over += pill(250, -88, 'a plain for loop wins', 'mint', inA(lt, L[2] + .5));
      r.over += code(-390, 170, 0, '[ ... ] builds it all · ( ... ) one at a time', 'violet', inA(lt, L[3]));
      flow(r, lt, .3, 99, 'req');
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = line(lt, { gate: true, end: 'stamp', items: ['green', 'slab', 'green'], hi: on(1) && !on(2) ? 'belt' : null, busy: true,
        gateName: 'the filter', beltName: 'the loop', endName: 'what each bill becomes' });
      r.over += rail('How does Python say it in one line?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('A comprehension, read from the middle out', 'violet', inA(lt, L[1]), 0);
      r.over += pill(250, -120, 'a slice never fails', 'mint', inA(lt, L[2]));
      r.over += pill(250, -88, 'a generator in sum() builds no list', 'mint', inA(lt, L[3]));
      r.over += pill(-230, 160, 'next: numbers, pairs, and a sort', 'sand', inA(lt, L[4]));
      flow(r, lt, .3, 99, 'req');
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
