/* House 3D frames for "Will it fit? Part one: the weights" (w11d2-weights).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Files you know', break: 'One byte each?', analogy: 'A thermometer with 15 marks', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // M: model hub -U-> the 8B model -V-> the memory of the laptop (a tray of 16 cells, 1 GB each); the teammate stands by
  var ML = { hub: G.globe(-224, 28), model: G.model(-98, 91), tray: G.budget(84, 0, 16), mate: G.person(-336, 84), tab: G.table(-266, -63, 4, 2) };
  // F: a photo, and the model file -U-> its list of numbers (a table)
  var FL = { photo: G.photo(-252, -14), model: G.model(-42, -21), tab: G.table(98, 49, 4, 3) };
  // A: a thermometer as a bar of 15 marks along V (no links: an analogy)
  var AN = { bar: G.budget(-56, 14, 15) };
  // Q: four 16-bit weights as bricks along V, each -U-> its 4-bit mark
  var QB = [[-196, 42], [-140, 14], [-84, -14], [-28, -42]], QV = ['0.12', '-0.31', '0.05', '0.27'], QI = ['3', '-7', '1', '6'];

  function mchain(lt, o) {  // the hub, the model and the memory tray
    var L = { hm: D.Connect(ML.hub, ML.model, { variant: 'solid' }), mt: D.Connect(ML.model, ML.tray, { variant: 'solid' }) };
    var ents = D.Globe({ x: ML.hub.x, y: ML.hub.y }) + D.Budget({ x: ML.tray.x, y: ML.tray.y, cap: 16, parts: o.parts || [], highlight: o.hiT }) +
      D.Model({ x: ML.model.x, y: ML.model.y, mat: 'blue', highlight: o.hiM }) + D.Person({ x: ML.mate.x, y: ML.mate.y, role: 'engineer', face: 'right', highlight: o.hiP });
    var over = name(ML.hub, 'model hub', 'globe') + name(ML.model, '8B model', 'file') + name(ML.mate, 'teammate', 'user') +
      P({ x: 84, y: G.under(ML.tray), text: 'the laptop: 16 GB, 1 GB a cell', tone: o.trayTone || 'plain' });
    return { L: L, links: links(L), ents: ents, over: over };
  }
  function marks(hot, tone) {  // 15 cells, -7 to 7; the cell `hot` (an index) lights up
    var p = []; for (var i = 0; i < 15; i++) p.push({ n: 1, mat: i === hot ? (tone || 'green') : (i % 2 ? 'yellow' : 'orange') }); return p;
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mchain(lt, { hiM: on(2) && lt < L[3], hiP: lt < L[1] });
      var over = m.over;
      over += rail('Will an 8B model fit in 16 GB?', 'ink', inA(lt, L[1]));
      over += fade(P({ x: -230, y: -60, text: 'the download: about 5 GB', tone: 'sand' }), inA(lt, L[2] + .3));
      over += fade(P({ x: 250, y: 120, text: 'what sits behind that number?', tone: 'violet' }), inA(lt, L[3] + .3));
      var pk = loop(m.L.hm.pts, lt, 0.4, 99, 1.6, 'write') + (on(2) ? loop(m.L.mt.pts, lt, L[2] + .3, 99, 1.4, 'write') : '');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var L1 = D.Connect(FL.model, FL.tab, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Photo({ x: FL.photo.x, y: FL.photo.y, highlight: lt < L[1] }) + fade(D.Model({ x: FL.model.x, y: FL.model.y, mat: 'blue', highlight: on(1) && lt < L[2] }), inA(lt, L[1] - .4)) +
        fade(D.Table({ x: FL.tab.x, y: FL.tab.y, rows: 4, cols: 3, highlight: on(2) }), inA(lt, L[1] + .6));
      var over = name(FL.photo, 'a photo: a few MB', 'file') + fade(P({ x: FL.photo.x, y: G.under(FL.photo) + 34, text: 'a movie: a few GB', tone: 'plain' }), inA(lt, 1.6));
      over += fade(name(FL.model, 'a model file', 'file'), inA(lt, L[1] - .4)) + fade(name(FL.tab, 'the weights: 8 billion numbers', null, 'violet'), inA(lt, L[1] + .8));
      over += fade(P({ x: 230, y: -40, text: 'bytes per number?', tone: 'danger' }), inA(lt, L[2] + .3));
      over += fade(P({ x: 230, y: -6, text: 'the page shows a size, and no rule', tone: 'sand' }), inA(lt, L[2] + 1.4));
      over += rail('We want a rule that you can do in your head.', 'mint', inA(lt, L[3]));
      var pk = on(1) ? loop(L1.pts, lt, L[1] + .6, 99, 1.4, 'mine') : '';
      return { links: L1.svg, ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var parts = !on(1) ? [{ n: 8, label: 'one byte each: 8 GB?', mat: 'blue', dim: lt < .8 }]
        : !on(2) ? [{ n: 16, label: 'bf16: 16 GB', mat: 'blue' }]
        : [{ n: 5, label: '4-bit: 5 GB', mat: 'blue' }, { n: 11, label: 'bf16: 16 GB', mat: 'blue', dim: true }];
      var m = mchain(lt, { parts: parts, hiT: on(1) });
      var over = m.over;
      over += rail('The obvious rule: one byte per weight', 'ink', span(lt, 0.3, L[1]));
      over += fade(P({ x: -230, y: -60, text: '8 billion × 1 byte = 8 GB', tone: 'violet' }), span(lt, 0.8, L[1]));
      over += fade(P({ x: -230, y: -60, text: 'bf16 file: about 16 GB', tone: 'danger' }), inA(lt, L[1] + .3));
      over += fade(P({ x: -230, y: -26, text: '4-bit file: about 5 GB', tone: 'danger' }), inA(lt, L[2] + .3));
      over += rail('One model, two files. The rule of one byte missed both.', 'ink', inA(lt, L[3]));
      var pk = loop(m.L.mt.pts, lt, 0.4, 99, 1.4, 'write');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var hot = on(3) ? 7 : on(1) ? 10 : -1;
      var ents = D.Budget({ x: AN.bar.x, y: AN.bar.y, cap: 15, parts: marks(hot, on(3) ? 'blue' : 'green'), highlight: lt < L[1] });
      var over = P({ x: -56, y: G.under(AN.bar), text: 'a thermometer with 15 marks: -7 to 7', tone: lt < L[1] ? 'mint' : 'plain' }) +
        P({ x: -190, y: 96, text: '-7', tone: 'plain' }) + P({ x: 96, y: -62, text: '7', tone: 'plain' });
      over += fade(P({ x: -230, y: -90, text: 'the gap between marks fits the hottest reading', tone: 'sand' }), span(lt, L[1], L[3]));
      over += fade(P({ x: -230, y: -56, text: 'a reading of 16 degrees: mark 3', tone: 'mint' }), span(lt, L[1] + 1.2, L[3]));
      over += col([['the readings = the weights', 'violet'], ['the gap = the scale', 'mint'], ['the mark = the whole number you store', 'sand']], 250, -60, lt, L[2], .9);
      over += fade(P({ x: -230, y: -90, text: 'one very hot day: a wide gap', tone: 'danger' }), inA(lt, L[3] + .2));
      over += fade(P({ x: -230, y: -56, text: 'every mild day: mark 0', tone: 'danger' }), inA(lt, L[3] + 1.4));
      over += rail('Small blocks: about 32 weights, each with its own scale', 'mint', inA(lt, L[4]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var lo = QB.map(function (p) { return [p[0] + 84, p[1] + 42]; }), Ls = {}, ents = '', pk = '';
      QB.forEach(function (p, i) { Ls['q' + i] = on(2) ? D.Connect(G.brick(p[0], p[1], 2), G.brick(lo[i][0], lo[i][1], 1), { variant: 'solid' }) : null; });
      QB.forEach(function (p, i) { ents += D.Brick({ x: p[0], y: p[1], n: 2, mat: 'blue', label: QV[i], highlight: (i === 1 && on(1) && lt < L[2]) || (i === 0 && on(3)) }); });
      lo.forEach(function (p, i) { ents += fade(D.Brick({ x: p[0], y: p[1], n: 1, mat: 'purple', label: QI[i], highlight: i === 0 && on(3) }), inA(lt, L[2] + .3 + i * .3)); });
      if (on(2)) QB.forEach(function (p, i) { pk += ride(Ls['q' + i].pts, lt, L[2] + i * .3, 1.1, 'mine'); });
      var over = P({ x: -250, y: -30, text: 'four 16-bit weights', tone: lt < L[1] ? 'mint' : 'plain' });
      over += fade(P({ x: 210, y: -90, text: 'largest size: 0.31', tone: 'violet' }), inA(lt, L[1] + .2));
      over += fade(P({ x: 210, y: -56, text: 'the scale: 0.31 ÷ 7, about 0.044', tone: 'violet' }), inA(lt, L[1] + 1.4));
      over += fade(P({ x: 40, y: 124, text: 'the marks: 3, -7, 1 and 6', tone: 'mint' }), inA(lt, L[2] + 1.2));
      over += fade(P({ x: 210, y: 20, text: 'pause and guess: how close to 0.12?', tone: 'sand' }), span(lt, L[3] + .2, L[4]));
      over += fade(P({ x: 210, y: 20, text: '3 × 0.044 ≈ 0.13', tone: 'mint' }), inA(lt, L[4] + .2));
      over += fade(P({ x: 210, y: 54, text: 'the small error: lost for good', tone: 'danger' }), inA(lt, L[4] + 1.6));
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mchain(lt, { parts: [{ n: 5, label: '4-bit: about 5 GB', mat: 'blue' }], hiT: on(2) && lt < L[3] });
      var ents = m.ents + fade(D.Stopwatch({ x: 280, y: 42, value: .45, highlight: on(3) }), inA(lt, L[3]));
      var over = m.over;
      over += rail('Quantization: fewer bits per weight, plus one scale per block', 'ink', inA(lt, 0.3));
      over += rail('memory = parameters × bytes per weight', 'mint', inA(lt, L[1]), 1);
      over += col([['bf16: 2 bytes per weight', 'sand'], ['4-bit: about half a byte', 'mint'], ['the scales: a little more', 'plain']], -250, -96, lt, L[2], .9);
      over += col([['4-bit: about 72 tokens/s', 'mint'], ['16-bit: about 29 tokens/s', 'sand']], 280, 110, lt, L[3] + .4, 1.2);
      over += fade(P({ x: 280, y: 178, text: 'fewer bytes to read: more speed', tone: 'mint' }), inA(lt, L[4] + .3));
      var pk = loop(m.L.mt.pts, lt, 0.4, 99, 1.4, 'write');
      return { links: m.links, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var parts = [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }];
      if (on(2)) parts.push({ n: 4, label: 'editor, browser', mat: 'green' });
      if (on(3)) parts.push({ n: 6, label: 'the cache?', mat: 'yellow', dim: true });
      var m = mchain(lt, { parts: parts, hiT: on(2) });
      var ents = m.ents + fade(D.Table({ x: ML.tab.x, y: ML.tab.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = m.over;
      over += rail('Always the smallest file? Not always.', 'ink', inA(lt, 0.3));
      over += fade(name(ML.tab, 'your own cases decide', 'check', 'mint'), inA(lt, L[1] + .2));
      over += fade(P({ x: 290, y: 96, text: 'a study: 4-bit close to 8-bit', tone: 'sand' }), inA(lt, L[1] + 1.2));
      over += fade(P({ x: 290, y: 130, text: 'the GPU: only part of the memory', tone: 'sand' }), inA(lt, L[2] + .3));
      over += fade(P({ x: 290, y: 164, text: 'part two: the cache', tone: 'violet' }), inA(lt, L[3] + .6));
      var pk = loop(m.L.mt.pts, lt, 0.4, 99, 1.4, 'write');
      return { links: m.links, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mchain(lt, { parts: [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }, { n: 7, label: 'room for the cache', mat: 'yellow', dim: true }], hiP: lt < L[1], hiT: on(1) && lt < L[2], trayTone: on(1) ? 'mint' : 'plain' });
      var over = m.over;
      over += fade(P({ x: -230, y: -60, text: '8 billion × half a byte: about 5 GB', tone: 'violet' }), inA(lt, 0.6));
      over += fade(P({ x: 250, y: 110, text: 'it fits, with room to spare', tone: 'mint' }), inA(lt, L[1] + .3));
      over += rail('memory = parameters × bytes per weight', 'ink', span(lt, L[2], L[4]));
      over += rail('Fewer bytes: more speed, a little less detail. Test it.', 'mint', span(lt, L[3], L[4]), 1);
      over += rail('Next: the KV cache, which grows with the context', 'sand', inA(lt, L[4]));
      var pk = loop(m.L.hm.pts, lt, 0.3, 99, 1.6, 'write') + loop(m.L.mt.pts, lt, 0.9, 99, 1.4, 'write');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
