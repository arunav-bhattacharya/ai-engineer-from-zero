/* House 3D frames for "Order, layers, and why long prompts cost more" (w02d5-cost).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Sentences stand as rows of bricks along V, 4 cells apart, as in "Query, key and value: the soft lookup".
   A PairGrid with the causal mask is the comparisons: one filled cell for each token and each earlier token.
   The party counts are arithmetic: n guests make n (n - 1) / 2 handshakes. The weights in "thin" are illustrative. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Twice the tokens', bag: 'A bag of tokens', mask: 'The causal mask', stack: 'Heads and layers', square: 'The square', party: 'A party with handshakes',
    cache: 'The KV cache', thin: 'Attention spreads thin', weights: 'One warning', moral: 'The moral' };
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // a pill in the right column: left edge at x 170, or moved left so that its right edge stays at 388
  function cp(k, text, tone, a, icon, dy) {
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18 + (icon ? 16 : 0), x = Math.min(170 + w / 2, 388 - w / 2);
    return pill(x, -100 + 34 * k + (dy || 0), text, tone, a, icon);
  }

  // a row of bricks along V: words[k] at start + k * (56, -28)
  function at(x0, y0, k) { return { x: x0 + 56 * k, y: y0 - 28 * k }; }
  function row(x0, y0, words, o) {
    o = o || {}; var s = '';
    for (var k = words.length - 1; k >= 0; k--) {
      if (o.n != null && k >= o.n) continue;
      var p = at(x0, y0, k);
      s += D.Brick({ x: p.x, y: p.y, n: 2, label: words[k], mat: (o.mats && o.mats[k]) || 'purple', highlight: (o.hi || []).indexOf(k) >= 0 });
    }
    return s;
  }
  function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }
  function grid(x, y, n, c, o) { o = o || {}; return D.PairGrid({ x: x, y: y, n: n, c: c, mask: o.mask !== false, row: o.row, w: o.w, highlight: o.hi }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = row(-308, 14, blank(4)) + fade(row(-308, 140, blank(8), { mats: { 4: 'orange', 5: 'orange', 6: 'orange', 7: 'orange' } }), inA(lt, f(0, .5)));
      var over = pill(-280, 56, '1,000 tokens', 'plain', 1) + pill(-280, 188, '2,000 tokens', 'plain', inA(lt, f(0, .5)));
      over += cp(1, 'twice the tokens', 'sand', inA(lt, f(0, .8)));
      over += rail('Twice the attention work?', 'ink', inA(lt, L[1] + .2));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    bag: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var RA = ['card', 'declined', 'payment'], RB = ['payment', 'declined', 'card'], pos = lt >= L[2];
      var ents = row(-280, 0, RA, { mats: { 0: 'orange' } }) + fade(row(-280, 98, RB, { mats: { 2: 'orange' } }), inA(lt, f(1, .05)));
      ents += fade(D.Bucket({ x: 70, y: 35, fill: .55 }), inA(lt, L[0] + .8) * (pos ? 0 : 1));
      var over = fade(P({ x: 70, y: 100, text: 'A bag of tokens: no order', tone: 'plain' }), inA(lt, L[0] + .8) * (pos ? 0 : 1));
      over += rail('Attention alone: a bag of tokens', 'ink', inA(lt, L[0] + .3) * (pos ? 0 : 1));
      over += cp(1, 'the same bag to attention', 'danger', inA(lt, f(1, .5)) * (pos ? 0 : 1));
      if (pos) {
        [0, 1, 2].forEach(function (k) {
          var a = at(-280, 0, k), b = at(-280, 98, k), on = inA(lt, L[2] + .6 + .3 * k);
          over += fade(D.Spot({ x: a.x, y: a.y - 28, n: k + 1, hot: k === 0 }) + D.Spot({ x: b.x, y: b.y - 28, n: k + 1, hot: k === 2 }), on);
        });
        over += rail('Position information: where each token sits', 'mint', inA(lt, L[2] + .2));
        over += cp(1, 'card at 1, or card at 3', 'mint', inA(lt, f(2, .6)), 'check');
        over += rail('A new order can change the answer', 'sand', inA(lt, L[3] + .3), 1);
      }
      return { links: '', ents: ents, packets: '', over: over };
    },

    mask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = Math.min(4, Math.floor(cl((lt - L[0] - .6) / 6) * 5));
      var ents = grid(-168, 56, 5, 16, { row: lt < L[1] ? r : null, hi: lt < L[1] }) + fade(grid(56, -56, 5, 16, { mask: false, hi: lt >= L[1] }), inA(lt, L[1] + .3));
      var over = name(G.pairGrid(-168, 56, 5, 16), 'Chat model: the causal mask') + fade(name(G.pairGrid(56, -56, 5, 16), 'Embedding model: both ways'), inA(lt, L[1] + .3));
      over += rail('Each token sees only itself and earlier tokens', 'ink', inA(lt, L[0] + .3));
      over += cp(3, 'writing token 50?', 'plain', inA(lt, f(0, .55)));
      over += cp(4, 'token 51 does not exist yet', 'sand', inA(lt, f(0, .75)));
      over += cp(6, 'reads a whole text, writes nothing', 'mint', inA(lt, f(1, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    stack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var HD = [[-14, 119], [42, 91], [98, 63]], ents = '', over = '';
      HD.forEach(function (h, i) { ents += fade(grid(h[0], h[1], 3, 10, { hi: lt < L[1] }), inA(lt, L[0] + .4 + .4 * i)); });
      over += fade(P({ x: 42, y: 160, text: 'heads, side by side', tone: lt < L[1] ? 'mint' : 'plain' }), inA(lt, L[0] + .8));
      var sOn = lt >= L[1], top = lt >= L[2];
      if (sOn) {
        var layers = [{ name: 'next-token scores', mat: 'yellow' }, { name: 'layer: attention + feed-forward', mat: 'blue' }, { name: 'layer: attention + feed-forward', mat: 'blue' },
          { name: 'layer: attention + feed-forward', mat: 'blue' }, { name: 'tokens + position', mat: 'purple' }];
        ents += fade(D.Stack({ x: -238, y: -77, hu: 34, hv: 34, t: 9, gap: 22, layers: layers, hot: top ? 0 : 2, side: 'right' }), inA(lt, L[1] + .2));
      }
      over += cp(0, 'one lookup = one head', 'plain', inA(lt, L[0] + .3));
      over += cp(1, 'GPT-3: 96 heads in each layer', 'plain', inA(lt, f(0, .7)));
      over += cp(2, 'dozens of layers', 'plain', inA(lt, f(1, .85)));
      over += rail('This whole stack: the Transformer', 'ink', inA(lt, f(2, .7)));
      over += cp(3, 'GPT-3: about 58 billion', 'violet', inA(lt, f(3, .3)), null, 10);
      over += cp(4, 'parameters in attention', 'violet', inA(lt, f(3, .3)), null, 10);
      over += cp(5, 'roughly a third of the model', 'mint', inA(lt, f(3, .8)), null, 10);
      return { links: '', ents: ents, packets: '', over: over };
    },

    square: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g4 = G.pairGrid(-196, 70, 4, 14), g8 = G.pairGrid(0, -28, 8, 14);
      var ents = grid(g4.x, g4.y, 4, 14, { hi: lt >= L[1] && lt < f(1, .5) }) + fade(grid(g8.x, g8.y, 8, 14, { hi: lt >= f(1, .5) && lt < L[3] }), inA(lt, f(1, .5)));
      var over = name(g4, '1,000 tokens: about 500,000 comparisons') + fade(P({ x: g8.x + 40, y: G.under(g8) + 6, text: '2,000 tokens: about 2 million', tone: 'sand' }), inA(lt, f(1, .5)));
      over += rail('Every token compares itself with every earlier one', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += rail('Double the prompt: about 4 times the comparisons', 'danger', inA(lt, L[2] + .2));
      over += cp(1, 'not double', 'danger', inA(lt, f(2, .7)));
      over += cp(3, 'square growth', 'violet', inA(lt, L[3] + .2));
      over += cp(4, 'a big reason for context limits', 'plain', inA(lt, f(3, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    party: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GU = [[-336, 42], [-280, 14], [-224, -14], [-280, 84], [-224, 56], [-168, 28]];
      var n = Math.min(6, 1 + Math.floor(cl((lt - L[0] - .4) / (E[0] - L[0])) * 6));
      var ents = '', over = '';
      GU.forEach(function (p, i) { if (i < n) ents += D.Person({ x: p[0], y: p[1], role: ['person', 'customer', 'engineer', 'teacher', 'agent', 'student'][i], face: 'right', highlight: i === n - 1 && lt < L[1] }); });
      ents += fade(grid(70, 49, 6, 12, { row: n - 1 }), inA(lt, L[2] + .2));
      over += pill(-252, 160, n + ' guests: ' + (n * (n - 1) / 2) + ' handshakes', 'plain', 1);
      over += cp(0, '10 guests: 45 handshakes', 'plain', inA(lt, L[1] + .2));
      over += cp(1, '20 guests: 190 handshakes', 'plain', inA(lt, f(1, .35)));
      over += cp(2, 'twice the guests: about 4 times', 'danger', inA(lt, f(1, .7)));
      over += fade(P({ x: 70, y: 112, text: 'Who greeted whom', tone: 'plain' }), inA(lt, L[2] + .2));
      var MAP = [['a guest = a token', f(2, .15)], ['a handshake = one comparison', f(2, .35)], ['the order of arrival = the causal mask', f(2, .6)]];
      MAP.forEach(function (m, i) { over += cp(3 + i, m[0], 'violet', inA(lt, m[1]), null, 10); });
      over += rail('The picture breaks at memory', 'sand', inA(lt, L[3]));
      over += rail('A model keeps something from every earlier token', 'mint', inA(lt, f(3, .5)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    cache: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var T = G.budget(0, 0, 16), MD = G.model(-224, 112);   // the model -(V, 16 cells)-> the cache tray
      var n = Math.min(8, 1 + Math.floor(Math.max(0, lt - L[0] - .4) / 2)), parts = [];
      for (var i = 0; i < n; i++) parts.push({ n: 1, mat: 'blue' }, { n: 1, mat: 'green' });
      var a = D.Connect(MD, T, { heads: 'end' }), hot = lt >= L[2] && lt < L[3];
      var ents = D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] }) + D.Budget({ x: T.x, y: T.y, cap: 16, parts: parts, highlight: hot });
      var over = name(MD, 'The model, writing', 'zap') + P({ x: -84, y: 92, text: 'KV cache', tone: hot ? 'mint' : 'plain' });
      over += cp(0, 'blue: keys, green: values', 'plain', inA(lt, L[0] + 1));
      over += cp(1, 'each new token: only its own', 'mint', inA(lt, f(0, .7)));
      over += cp(2, 'earlier keys never change', 'mint', inA(lt, L[1] + .3), 'check');
      over += cp(3, 'each step: cheaper', 'mint', inA(lt, L[2] + .2));
      over += cp(4, 'memory: grows with every token', 'sand', inA(lt, f(2, .55)));
      over += cp(6, 'prompt caching: saved work', 'violet', inA(lt, L[3] + .3));
      over += cp(7, 'for a shared prompt start', 'plain', inA(lt, f(3, .6)));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 1.1, 'mine');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    thin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var focused = lt >= L[2], ents;
      if (!focused) {
        var ps = [.14, .11, .09, .08, .07, .06, .03, .07, .08, .09, .08, .10], bars = ps.map(function (p, i) { return { label: i === 6 ? 'rule' : '', p: p, t: '' }; });
        ents = D.Odds({ x: -84, y: 56, bars: bars, gap: 2, max: 300, pick: 6, mat: 'purple' });
      } else {
        ents = D.Odds({ x: -84, y: 56, bars: [{ label: 'rule', p: .4 }, { label: '', p: .25, t: '' }, { label: '', p: .2, t: '' }, { label: 'question', p: .15, t: '' }], gap: 4, max: 300, pick: 0, mat: 'purple' });
      }
      var over = P({ x: -84, y: 140, text: focused ? 'A focused prompt' : 'A long, noisy prompt', tone: focused ? 'mint' : 'plain' }) + pill(-84, 172, 'illustrative weights', 'plain', 1);
      over += rail('Weight spreads thin over a long prompt', 'ink', inA(lt, L[0] + .3) * (focused ? 0 : 1));
      over += cp(1, 'the rule in the middle: little weight', 'danger', inA(lt, f(0, .6)) * (focused ? 0 : 1));
      over += cp(2, 'as if it never saw the rule', 'sand', inA(lt, f(1, .7)) * (focused ? 0 : 1));
      over += rail('Keep prompts focused', 'mint', inA(lt, L[2] + .2));
      over += cp(1, 'critical rules: near the start', 'mint', inA(lt, f(2, .5)), 'check');
      over += cp(2, 'or right before the question', 'mint', inA(lt, f(2, .8)), 'check');
      over += cp(4, 'remove a rule: does the answer change?', 'violet', inA(lt, L[3] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },

    weights: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var W = [[1, 0, 0, 0, 0, 0], [.6, .4, 0, 0, 0, 0], [.2, .7, .1, 0, 0, 0], [.5, .1, .1, .3, 0, 0], [.1, .3, .2, .1, .3, 0], [.3, .1, .4, .05, .05, .1]];
      var gp = G.pairGrid(-140, 42, 6, 16), LN = G.lens(28, -42);
      var ents = grid(gp.x, gp.y, 6, 16, { w: W }) + D.Lens({ x: LN.x, y: LN.y, highlight: lt < L[1] });
      var over = name(gp, 'Attention weights of one head') + P({ x: LN.x + 20, y: LN.y + 66, text: 'What did it focus on?', tone: 'plain' });
      over += rail('Tempting to read as focus', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += cp(1, 'learned weighted averages', 'plain', inA(lt, L[1] + .3));
      over += cp(2, 'most heads: hard to interpret', 'sand', inA(lt, f(1, .35)));
      over += cp(3, 'not an explanation of an answer', 'danger', inA(lt, f(1, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g4 = G.pairGrid(-196, 70, 4, 14), g8 = G.pairGrid(0, -28, 8, 14);
      var ents = grid(g4.x, g4.y, 4, 14) + grid(g8.x, g8.y, 8, 14, { hi: true });
      var over = name(g4, 'Twice the tokens...') + P({ x: g8.x + 40, y: G.under(g8) + 6, text: '...about 4 times the work', tone: 'sand' });
      over += rail('Every token looks back at every earlier token', 'ink', inA(lt, L[1] + .2));
      over += cp(1, 'the power of attention', 'mint', inA(lt, f(1, .5)), 'check');
      over += cp(2, 'why long prompts cost more', 'sand', inA(lt, f(1, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
