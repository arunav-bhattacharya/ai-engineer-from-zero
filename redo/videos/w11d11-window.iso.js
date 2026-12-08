/* House 3D frames for "What a window forgets" (w11d11-window).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   An attention mask is a PairGrid floor tile: row i (along U) is the token that looks, column j (along V) the key it
   reads; violet cells are read, green cells are sinks, and dashed cells are skipped.
   Numbers: 8 tokens give 36 pairs, 16 give 136; 131,072 tokens give 8,590,000,128 pairs for one head, and a window of
   4,096 gives 16.3 times less work (w11/window_attention.py). Gemma 3 4B at 128k tokens: 2,676 MiB with 29 window layers
   of 1,024 tokens and 5 global layers, 17,408 MiB with all layers global (w11/long_context_kv.py). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'A window?', analogy: 'Shop cameras', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 220 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  // masks: n x n arrays of 0 (skipped), 1 (read) and 2 (a sink)
  function mask(n, f) { var m = []; for (var q = 0; q < n; q++) { m.push([]); for (var k = 0; k < n; k++) m[q].push(k > q ? 0 : f(q, k)); } return m; }
  var FULL = function (n) { return mask(n, function () { return 1; }); };
  var WIN = mask(8, function (q, k) { return q - k < 3 ? 1 : 0; });
  var SINK = mask(8, function (q, k) { return q - k < 3 ? 1 : (k < 2 ? 2 : 0); });

  // layouts (top-face centres on grid nodes)
  // A: the contract -U-> the model -V-> the attention mask (ask, familiar, break, guard, moral)
  var AL = { doc: G.docs(-280, -28), user: G.person(-280, -28), model: G.model(-168, 28), grid: G.pairGrid(-28, -42, 8, 11) };
  // N: six shop cameras along V; the disk use of each camera as bars
  var CAMS = [[-336, 98], [-280, 70], [-224, 42], [-168, 14], [-112, -14], [-56, -42]].map(function (p) { return G.camera(p[0], p[1]); });
  var DISK = { x: 28, y: 98 }, OWNER = G.person(-322, -21);
  // P: the config -V-> the KV cache per layer, then hybrid against all global
  var PCH = { x: -140, y: 56 }, PCFG = G.form(-308, 140);
  // M: six layers as small masks along V, five window and one global
  var LAY = [[-322, 105], [-252, 70], [-182, 35], [-112, 0], [-42, -35], [28, -70]].map(function (p) { return G.pairGrid(p[0], p[1], 8, 5); });

  function chain(lt, o) {  // the contract (or a chatting user) -U-> the model -V-> the mask
    o = o || {};
    var from = o.user ? AL.user : AL.doc;
    var Lk = { dm: D.Connect(from, AL.model, { variant: 'solid' }), mg: o.grid ? D.Connect(AL.model, AL.grid, { variant: 'solid' }) : null };
    var ents = (o.user ? D.Person({ x: AL.user.x, y: AL.user.y, role: 'customer', face: 'right', hold: 'phone' }) : D.Docs({ x: AL.doc.x, y: AL.doc.y, highlight: o.hiD })) +
      D.Model({ x: AL.model.x, y: AL.model.y, highlight: o.hiM }) +
      (o.grid ? fade(D.PairGrid({ x: AL.grid.x, y: AL.grid.y, n: o.n || 8, c: o.c || 11, pat: o.grid, row: o.row, highlight: o.hiG }), o.ga == null ? 1 : o.ga) : '');
    var over = (o.user ? name(AL.user, 'a long chat') : name(AL.doc, 'a 30,000-token contract')) +
      P({ x: AL.model.x, y: AL.model.y - 42, text: 'card: 32k context', tone: 'plain' });
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(lt, { hiD: lt < L[1], hiM: on(1) && lt < L[2] });
      var over = c.over;
      over += chat(10, 0, 'The last pages: all clear.', 'bot', inA(lt, L[1] + .3), { verdict: 'right' });
      over += chat(30, 64, 'Page 2 has no late-fee clause.', 'bot', inA(lt, L[1] + 2.4), { verdict: 'wrong' });
      over += rail('The whole contract fit. Why did page 2 go missing?', 'violet', inA(lt, L[2] + .3));
      var pk = loop(c.L.dm.pts, lt, .4, L[1], 1.3, 'req', false, null, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var big = on(2), n = big ? 16 : 8;
      var c = chain(lt, { grid: FULL(n), n: n, c: big ? 5.5 : 11, hiG: on(1) && lt < L[3], ga: inA(lt, L[1]) });
      var over = rail('What you know: causal attention', 'ink', inA(lt, .3)) + c.over;
      over += fade(name(AL.grid, big ? '16 tokens: 136 pairs' : '8 tokens: 36 pairs', null, big ? 'danger' : 'violet', 8), inA(lt, L[1] + .5));
      over += col([['twice the tokens: about 4 times the pairs', 'danger'], ['128k tokens: 8.6 billion pairs per head', 'danger']], 250, -64, lt, L[2] + .4, 2.4);
      over += col([['in every layer, for every head', 'sand']], 250, 4, lt, L[3] + .3);
      var pk = loop(c.L.mg ? c.L.mg.pts : null, lt, L[1] + .3, 99, 1.2, 'mine', false, null, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(lt, { grid: WIN, hiG: lt < L[1], row: on(3) && lt < L[4] ? 7 : null, hiD: on(3) && lt < L[4] });
      var over = rail('The obvious fix: a window of the last 4,096 tokens', 'sand', span(lt, .3, L[4])) + c.over;
      over += fade(name(AL.grid, 'each token reads the last few', null, 'mint', 8), inA(lt, .8));
      over += col([['work: a straight line', 'mint'], ['cache: a fixed size', 'mint'], ['128k tokens: 16 times less work', 'mint']], 250, -64, lt, L[1] + .3, 1.6);
      over += col([['the contract model: a window in every layer', 'sand']], 250, 38, lt, L[2] + .3);
      over += fade(P({ x: AL.doc.x, y: AL.doc.y - 40, text: 'page 2: far behind the window', tone: 'danger' }), inA(lt, L[3] + .3));
      over += rail('The cost went down. So did the memory of page 2.', 'ink', inA(lt, L[4] + .2));
      var pk = loop(c.L.mg.pts, lt, .5, L[3], 1.2, 'mine', false, null, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var all = on(2), glob = 5;
      var ents = '';
      for (var k = 5; k >= 0; k--) {  // back (up-right) to front
        var o = CAMS[k], g = all && k === glob; ents += fade(D.Camera({ x: o.x, y: o.y, label: g ? 'all day' : '1 h', mat: g ? 'yellow' : null, highlight: (g && on(2) && lt < L[4]) || (k === 0 && lt < L[1]) }), inA(lt, .2 + .15 * (5 - k))); }
      ents = fade(D.Person({ x: OWNER.x, y: OWNER.y, role: 'person', face: 'right' }), inA(lt, .6)) + ents;
      var bars = [0, 1, 2, 3, 4, 5].map(function (i) { return { label: 'cam ' + (i + 1), p: all && i === glob ? 1 : .06, t: all && i === glob ? '24 h' : '1 h' }; });
      ents += fade(D.Odds({ x: DISK.x, y: DISK.y, bars: bars, gap: 2, max: 64, pct: true, pick: all ? glob : null, highlight: on(2) && lt < L[3] }), inA(lt, L[0] + 2));
      var over = rail('The security cameras of a corner shop', 'ink', inA(lt, .3));
      over += fade(P({ x: DISK.x, y: DISK.y + 70, text: 'the disk: what each camera keeps', tone: 'plain' }), inA(lt, L[0] + 2.3));
      over += chat(-250, -84, 'What happened this morning?', 'person', span(lt, L[1] + .2, L[2] + .3));
      over += fade(name(OWNER, 'the owner'), inA(lt, .8));
      over += fade(P({ x: CAMS[0].x + 100, y: CAMS[0].y + 60, text: 'nothing: only the last hour', tone: 'danger' }), span(lt, L[1] + .8, L[2] + .3));
      over += fade(P({ x: CAMS[glob].x, y: CAMS[glob].y - 34, text: 'keeps the whole day', tone: 'sand' }), inA(lt, L[2] + .5));
      over += col([['camera = a layer', 'plain'], ['the last hour = the window', 'violet']], 250, -64, lt, L[3] + .2, 1.6);
      over += col([['all day = a global layer', 'sand'], ['the disk = the KV cache', 'violet']], 250, 4, lt, L[4] + .2, 1.6);
      over += rail('Where it breaks: layers pass a summary up', 'danger', inA(lt, L[5] + .3), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var two = on(2), k = two ? 2 : 6, gap = two ? 4 : 2;
      var chart = G.odds(PCH.x, PCH.y, k, gap);
      var Lk = { cc: D.Connect(PCFG, chart, { variant: 'solid' }) };
      var bars = two ? [{ label: 'hybrid', p: 2676 / 17408, t: '2,676 MiB' }, { label: 'all global', p: 1, t: '17,408 MiB' }]
        : [1, 2, 3, 4, 5, 6].map(function (i) { return { label: i === 6 ? 'global' : 'win', p: i === 6 ? 1 : .06, t: i === 6 ? '128k' : '1k' }; });
      var ents = D.Form({ x: PCFG.x, y: PCFG.y, title: 'config', rows: [{ label: '34' }, { label: '1024' }, { label: '6' }] }) +
        D.Odds({ x: chart.x, y: chart.y, bars: bars, gap: gap, max: 70, pct: true, pick: two ? 0 : null, highlight: two && lt < L[3] });
      var over = name(PCFG, 'Gemma 3 4B config');
      over += col([['29 window layers: 1,024 tokens', 'mint'], ['5 global layers: every token', 'sand']], 250, -64, lt, .8, 1.6);
      over += rail('Pause and guess: how much smaller at 128k?', 'violet', span(lt, L[1] + .2, L[2] + .6));
      over += col([['2,676 MiB instead of 17,408', 'mint']], 250, 4, lt, L[2] + .4);
      over += rail('More than 6 times smaller', 'ink', inA(lt, L[2] + .6), 1);
      over += col([['the 5 global layers still read page 2', 'sand']], 250, 38, lt, L[3] + .3);
      var pk = loop(Lk.cc.pts, lt, .4, 99, 1.3, 'req', false, null, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = '';
      for (var k = 5; k >= 0; k--) {
        var o = LAY[k], g = k === 5;
        ents += fade(D.PairGrid({ x: o.x, y: o.y, n: 8, c: 5, pat: g ? FULL(8) : WIN, highlight: g && on(1) && lt < L[2] }), inA(lt, .3 + .2 * k));
      }
      var over = rail('The name: a hybrid of window and global layers', 'ink', inA(lt, .3));
      over += fade(name(LAY[0], 'a window layer', null, 'mint', 6), inA(lt, 1));
      over += fade(name(LAY[5], 'a global layer', null, 'sand', 6), inA(lt, 1.6));
      over += col([['Gemma 3: 5 window layers, then 1 global', 'plain'], ['other models: other ratios', 'plain']], 250, -64, lt, L[1] + .3, 2);
      over += col([['config: sliding_window, layer_types', 'violet'], ['count the global layers', 'mint']], 250, 4, lt, L[2] + .3, 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(lt, { user: true, grid: on(2) ? SINK : WIN, hiG: on(2) && lt < L[3] });
      var over = rail('Do windows make long context free?', 'sand', inA(lt, .3)) + c.over;
      over += fade(name(AL.grid, 'window + 2 sinks', null, 'mint', 8), inA(lt, L[2] + .6));
      over += col([['1. global layers: still quadratic', 'danger']], 250, -64, lt, L[1] + .3);
      over += col([['2. keep the first tokens: sinks', 'sand']], 250, -30, lt, L[2] + .3);
      over += col([['3. test a fact at 3 depths', 'mint']], 250, 4, lt, L[3] + .3);
      var pk = loop(c.L.dm.pts, lt, .4, 99, 1.3, 'req', false, null, .8) + loop(c.L.mg.pts, lt, 1, 99, 1.2, 'mine', false, null, .8);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(lt, { grid: SINK, hiD: lt < L[1] });
      var over = c.over + fade(P({ x: AL.model.x, y: AL.model.y + 62, text: 'config: what each layer reads', tone: 'violet' }), inA(lt, L[1] + 2));
      over += rail('Count the global layers, then test the start of your prompt', 'violet', inA(lt, L[2] + .3));
      over += rail('Before you trust the card, test page 2', 'ink', inA(lt, L[3] + .3), 1);
      var pk = loop(c.L.dm.pts, lt, .4, 99, 1.2, 'req', false, null, .8) + loop(c.L.mg.pts, lt, 1.2, 99, 1.2, 'mine', false, null, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
