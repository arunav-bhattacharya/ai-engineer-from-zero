/* House 3D frames for "The week in one path" (w02d7-review).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The same path as the lesson stage, 2 cells right and 6 rows lower: a customer -(U, 7)-> the tokenizer -(V)-> the window (a Budget tray,
   10 cells) -(U, 8)-> the model -(V, 9)-> the odds chart, a dashed loop back to the far end of the window (one bend),
   and the embedder on a side path, 8 cells along U from the tokenizer. In "faq" a stack of 40 help pages stands
   where the customer stood. The odds bars are illustrative: the lesson gives only the winner, " Your". */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', service: 'A request you already know', path: 'One pass, one token', loop: 'Around the loop',
    side: 'Beside the path', faq: 'One problem, the whole path', quiet: 'Bugs with no error', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 280, y: -150 + 34 * k }; };

  var W = { x: -112, y: 14 };
  var O = { cust: G.person(-350, 35), tok: G.chunker(-252, 84), win: G.budget(W.x, W.y, 10), llm: G.model(0, 70),
    odds: G.odds(126, 7, 3, 3), emb: G.embedder(-140, 140), docs: G.docs(-350, 35) };
  var WIN_U = { x: W.x, y: W.y, a: 30, t: 8 };
  var AT = { tok: { x: -274, y: G.under(O.tok) }, win: { x: -148, y: -52 }, llm: { x: 0, y: G.under(O.llm) },
    odds: { x: 158, y: 84 }, emb: { x: -32, y: 156 } };
  var NAME = { tok: 'Tokenizer', win: 'Context window', llm: 'Model', odds: 'Next-token odds', emb: 'Embedder' };
  var SAY_AT = { x: -270, y: -24 };
  var q = { n: 1, mat: 'yellow' }, ans = { n: 1, mat: 'green' };
  var BARS = [{ label: ' Your', p: 0.62, t: '' }, { label: ' It', p: 0.22, t: '' }, { label: ' The', p: 0.1, t: '' }];

  // the base picture. o: parts (window), hi {stop: true}, pick (bar index or null), lab {stop: [text, tone, alpha]},
  // live [link ids drawn solid], docs (the help pages stand in for the customer), say (alpha of the question bubble)
  function base(o) {
    var live = o.live || [], v = function (id) { return live.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var src = o.docs ? O.docs : O.cust;
    var L = {
      ct: D.Connect(src, O.tok, { variant: v('ct') }), tw: D.Connect(O.tok, O.win, { variant: v('tw') }),
      wm: D.Connect(WIN_U, O.llm, { variant: v('wm') }), mo: D.Connect(O.llm, O.odds, { variant: v('mo') }),
      lp: D.Connect(O.odds, O.win, { variant: 'dashed', prefer: 'U' }), te: D.Connect(O.tok, O.emb, { variant: v('te') })
    };
    var hi = o.hi || {};
    var ents = (o.docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 40, highlight: hi.docs }) : D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right' })) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) +
      D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      D.Budget({ x: W.x, y: W.y, cap: 10, parts: o.parts || [], highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Odds({ x: O.odds.x, y: O.odds.y, gap: 3, max: 60, bars: BARS, pick: o.pick == null ? null : o.pick, highlight: hi.odds });
    var over = o.say ? fade(Say({ x: SAY_AT.x, y: SAY_AT.y, text: 'When is my bill due?', from: 'person', tail: 'bl', max: 200 }), o.say) : '';
    var lab = o.lab || {};
    Object.keys(AT).forEach(function (k) {
      var x = lab[k];
      if (x && x[2] > 0) over += fade(P({ x: AT[k].x, y: AT[k].y, text: x[0], tone: x[1] }), x[2]) + (x[2] < 1 ? fade(P({ x: AT[k].x, y: AT[k].y, text: NAME[k], tone: 'plain' }), 1 - x[2]) : '');
      else over += P({ x: AT[k].x, y: AT[k].y, text: NAME[k], tone: hi[k] ? 'mint' : 'plain' });
    });
    if (o.docs) over += P({ x: O.docs.x + 20, y: O.docs.y - 38, text: '40 help pages', tone: 'sand' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { L: L, links: links, ents: ents, over: over };
  }
  var ALL = ['ct', 'tw', 'wm', 'mo'];

  var S = {
    ask: function (lt, L) {
      var b = base({ say: inA(lt, L[0] + .4), live: [] });
      var over = b.over;
      ['tokens', 'the window', 'attention', 'the odds'].forEach(function (t, k) { over += pill(COL(k).x, COL(k).y, t, 'plain', inA(lt, L[1] + 1.2 + .6 * k)); });
      over += rail('One story, in order, with no notes?', 'violet', inA(lt, L[2] + .4));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    service: function (lt, L) {
      var b = base({ say: 1, live: ALL, lab: { tok: ['the parser', 'violet', inA(lt, L[2] + .8)], win: ['the size limit', 'violet', inA(lt, L[2] + 2.6)],
        llm: ['the join', 'violet', inA(lt, L[3])], odds: ['builds the reply', 'violet', inA(lt, L[3] + 1.6)] } });
      var over = b.over + rail('One request through a web service', 'ink', inA(lt, L[0] + .4));
      ['parser', 'size limit', 'join', 'response'].forEach(function (t, k) { over += pill(COL(k).x, COL(k).y, t, 'sand', inA(lt, L[1] + .8 * k) * (lt < L[2] ? 1 : 0)); });
      over += rail('It breaks in one place', 'danger', inA(lt, L[4] + .6), 1);
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    path: function (lt, L) {
      var parts = lt < L[2] ? [] : (lt < L[5] + 2.2 ? [q] : [q, ans]);
      var hi = {}; hi[lt < L[1] ? 'none' : lt < L[2] ? 'tok' : lt < L[3] ? 'win' : lt < L[4] ? 'llm' : 'odds'] = true;
      var live = ['ct'].concat(lt >= L[2] ? ['tw'] : [], lt >= L[3] ? ['wm'] : [], lt >= L[4] ? ['mo'] : []);
      var b = base({ say: 1, parts: parts, hi: hi, live: live, pick: lt >= L[5] ? 0 : null });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'about 6 tokens, with IDs', 'plain', inA(lt, L[1] + .8));
      over += pill(COL(1).x, COL(1).y, 'fits a 4,000-token window', 'plain', inA(lt, L[2] + .6));
      over += pill(COL(2).x, COL(2).y, '"due" looks back at "bill"', 'violet', inA(lt, L[3] + .6));
      over += pill(COL(3).x, COL(3).y, 'top score: " Your"', 'mint', inA(lt, L[4] + 1.6));
      var pk = ride(b.L.ct.pts, lt, L[1], 1.0, 'req') + ride(b.L.tw.pts, lt, L[2], 1.1, 'req') + ride(b.L.wm.pts, lt, L[3], 1.1, 'req') +
        ride(b.L.mo.pts, lt, L[4], 1.0, 'req') + ride(b.L.lp.pts, lt, L[5] + .6, 1.6, 'back');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      // after the reveal, one trip every 0.9 s: each trip adds a green token to the window, up to 6 drawn
      var trips = lt < L[1] ? 0 : Math.min(6, Math.floor((lt - L[1]) / .9));
      var parts = [q, ans].concat(Array.apply(null, Array(trips)).map(function () { return { n: .6, mat: 'green' }; }));
      var other = lt >= L[3] + 1.4;
      var b = base({ say: 1, parts: parts, live: ALL, pick: other ? 1 : 0, hi: { odds: lt >= L[3] } });
      var over = b.over + rail('Pause and guess: a 20-token reply, how many trips?', 'violet', inA(lt, L[0] + .4) * (lt < L[1] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, '20 tokens = 20 trips', 'mint', inA(lt, L[1] + .3));
      over += pill(COL(1).x, COL(1).y, 'so replies stream', 'plain', inA(lt, L[1] + 2.4));
      over += pill(COL(2).x, COL(2).y, 'service: same request, same reply', 'sand', inA(lt, L[2] + .8));
      over += pill(COL(3).x, COL(3).y, 'a model: the odds can pick " It"', 'danger', inA(lt, L[3] + 1.4));
      var pk = '';
      if (lt >= L[1]) { var f = ((lt - L[1]) % .9) / .9, p = G.pathAt(b.L.lp.pts, ease(f)); if (trips < 6) pk = K({ x: p[0], y: p[1], kind: 'back' }); }
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    side: function (lt, L) {
      var b = base({ say: 1, parts: [q, ans], pick: 0, live: ALL.concat(lt >= L[1] ? ['te'] : []), hi: { emb: lt >= L[1] && lt < L[2], llm: lt >= L[3] },
        lab: { emb: ['Embedder (w02d4)', 'mint', inA(lt, L[1] + .4) * (lt < L[2] ? 1 : 0)] } });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'text → a vector', 'violet', inA(lt, L[1] + 1.4));
      over += pill(COL(1).x, COL(1).y, 'compare meaning, write no text', 'violet', inA(lt, L[1] + 3.4));
      over += rail('The model pick (w02d6) sets every number', 'sand', inA(lt, L[2] + .6));
      over += rail('from the tokenizer to the price', 'sand', inA(lt, L[2] + 2.4), 1);
      over += pill(COL(2).x, COL(2).y, 'training set the weights (w02d8)', 'sand', inA(lt, L[3] + .6));
      over += pill(COL(3).x, COL(3).y, 'pre-training, then post-training', 'sand', inA(lt, L[3] + 2.4));
      var pk = ride(b.L.te.pts, lt, L[1] + .4, 1.2, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    faq: function (lt, L) {
      var fixed = lt >= L[5] + .6;
      var parts = fixed ? [{ n: 2, label: 'top 3', mat: 'purple' }, q] : [{ n: 8, label: '40 pages', mat: 'purple' }, q];
      var b = base({ docs: true, parts: parts, live: ALL.concat(fixed ? ['te'] : []),
        hi: { win: lt >= L[0] + 1 && lt < L[1], tok: lt >= L[3] && lt < L[4], llm: lt >= L[4] && lt < L[5], emb: fixed },
        lab: { tok: ['about 30% more tokens', 'danger', inA(lt, L[3] + .6)], llm: ['attention spreads thin', 'danger', inA(lt, L[4] + 1.4)],
          emb: ['embed once', 'mint', inA(lt, L[5] + .6)] } });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'newer Claude, same list price', 'plain', inA(lt, L[1] + .4));
      over += pill(COL(1).x, COL(1).y, 'bill: about 30% up', 'danger', inA(lt, L[1] + 2.4));
      over += pill(COL(2).x, COL(2).y, 'late-fee answers: worse', 'danger', inA(lt, L[1] + 4.2));
      over += rail('The easy guess: the new model is worse', 'ink', inA(lt, L[2] + .3) * (lt < L[3] ? 1 : 0));
      over += pill(COL(3).x, COL(3).y, 'send only the 3 closest chunks', 'mint', inA(lt, L[5] + 1.6));
      over += pill(COL(4).x, COL(4).y, 'fewer tokens, less noise', 'mint', inA(lt, L[5] + 3.6));
      var pk = ride(b.L.ct.pts, lt, L[0] + .8, 1.0, 'write') + (fixed ? ride(b.L.te.pts, lt, L[5] + .8, 1.2, 'write') : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    quiet: function (lt, L) {
      var cut = lt >= L[1];
      var b = base({ say: 1, parts: cut ? [{ n: 2, mat: 'purple' }, { n: 5, label: 'cut', mat: 'purple', dim: true }, q] : [q, ans], live: ALL, pick: 0,
        hi: { win: cut && lt < L[2], llm: cut && lt < L[2] },
        lab: { win: ['cut with no error', 'danger', inA(lt, L[1] + 1.4)], llm: ['thin attention on a rule', 'danger', inA(lt, L[1] + 3.6)] } });
      var over = b.over + rail('No error. The answer just got worse.', 'danger', inA(lt, L[0] + 1.2));
      over += pill(COL(0).x, COL(0).y, 'measure the tokens first', 'mint', inA(lt, L[2] + 2.2));
      over += pill(COL(1).x, COL(1).y, 'log prompt_tokens on every call', 'mint', inA(lt, L[2] + 3.8));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var b = base({ say: 1, parts: [q, ans], live: ALL, pick: 0,
        lab: { tok: ['w02d1', 'mint', inA(lt, L[1])], win: ['w02d3', 'mint', inA(lt, L[1] + .3)], llm: ['w02d5', 'mint', inA(lt, L[1] + .6)],
          odds: ['w02d2', 'mint', inA(lt, L[1] + .9)], emb: ['w02d4', 'mint', inA(lt, L[1] + 1.2)] } });
      var over = b.over + rail('Tokens, a window, attention, the next token', 'ink', inA(lt, L[0] + 1.2));
      over += rail('Every stop is one lesson', 'violet', inA(lt, L[1]), 1);
      over += pill(COL(0).x, COL(0).y, 'training set the weights (w02d8)', 'sand', inA(lt, L[2] + .4));
      over += pill(COL(1).x, COL(1).y, 'each block keeps its shape (w02d9)', 'violet', inA(lt, L[2] + 2.6));
      over += pill(COL(2).x, COL(2).y, 'next: your first API call (w03d1)', 'plain', inA(lt, L[3] + .4));
      var pk = ride(b.L.ct.pts, lt, L[0] + .2, .9, 'req') + ride(b.L.tw.pts, lt, L[0] + 1.1, .9, 'req') + ride(b.L.wm.pts, lt, L[0] + 2.0, .9, 'req') +
        ride(b.L.mo.pts, lt, L[0] + 2.9, .9, 'req') + ride(b.L.lp.pts, lt, L[0] + 3.8, 1.3, 'back');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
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
