/* House 3D frames for "Query, key and value: the soft lookup" (w02d5-qkv).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Sentences stand as rows of bricks along V, 4 cells apart. Weight bars stand on the bricks. A Budget tray, along U
   from the last brick, holds a blend of values; its link uses a narrow outline, since the tray is long along V.
   The walk uses the worked example of the lesson: query(creature) = [2.0, 0.0], keys a [0.0, 0.5], fluffy and blue
   [1.5, 0.0], creature [0.0, 1.0]; weights 5.4%, 44.6%, 44.6%, 5.4%; blend [0.45, 0.45]. The card row uses the weights
   of toy_attention.py (card 47.6%, it 20.0%). The hash map weights, the hands in the room and the unscaled bars are
   illustrative. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', lookup: 'A lookup you already know', rule: 'Why not a fixed rule?', room: 'A question for the room',
    score: 'Score, scale, softmax', mix: 'Mix the values', name: 'Query, key and value', limits: 'Where the picture stops', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function say(x, y, text, from, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: 'bl', max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var lerp = function (a, b, f) { return a + (b - a) * f; };
  var COL = function (k) { return { x: 270, y: -12 + 34 * k }; };

  // a row of bricks along V: words[k] at start + k * (56, -28); o: {it, hi: [k], dim: [k], mats: {k: mat}}
  function row(x0, y0, words, o) {
    o = o || {}; var s = '';
    for (var k = words.length - 1; k >= 0; k--) {
      var p = at(x0, y0, k);
      s += D.Brick({ x: p.x, y: p.y, n: 2, label: words[k], mat: (o.mats && o.mats[k]) || 'purple', highlight: (o.hi || []).indexOf(k) >= 0, dim: (o.dim || []).indexOf(k) >= 0 });
      if (o.bars && o.bars[k] != null) {
        var h = Math.max(2, o.bars[k]);
        s += D.prism(p.x, p.y - 2 - h, 6, 6, h, k === o.top ? { top: '#b79ce6', side: '#9c7fd6' } : 'purple', { sw: 1.1 });
      }
    }
    return s;
  }
  function at(x0, y0, k) { return { x: x0 + 56 * k, y: y0 - 28 * k }; }
  // a narrow outline for a link along U into a brick or a tray (both are long along V)
  var thin = function (p, a) { return { x: p.x, y: p.y, a: a || 26, t: 15 }; };

  // the card sentence (6 tokens; 'it' at 4) and its weights from toy_attention.py
  var CARD = ['card', 'was', 'declined', 'because', 'it', 'expired'], C0 = { x: -280, y: 126 }, IT = 4;
  var WT = [47.6, 8.6, 15.0, 8.8, 20.0];
  var cardMats = { 4: 'orange' };
  // the long sentence (9 tokens)
  var PAY = ['the', 'payment', 'that', 'the', 'customer', 'scheduled', 'last', 'week', 'failed'], P0 = { x: -336, y: 126 };
  // the walk: a fluffy blue creature
  var FB = ['a', 'fluffy', 'blue', 'creature'], F0 = { x: -224, y: 98 }, CR = 3;
  var KEY = ['[0.0, 0.5]', '[1.5, 0.0]', '[1.5, 0.0]', '[0.0, 1.0]'], SCORE = ['0', '3', '3', '0'], SCALED = ['0', '2.12', '2.12', '0'];
  var FW = [5.4, 44.6, 44.6, 5.4], VAL = ['[0, 0]', '[1, 0]', '[0, 1]', '[0.1, 0.1]'];
  var fbMats = { 3: 'orange' };
  var TRAY = { x: F0.x + 56 * CR + 112, y: F0.y - 28 * CR + 56 };  // along U from the creature, 8 cells
  var BLEND = [{ n: 4.46, label: 'fluffy', mat: 'blue' }, { n: 4.46, label: 'blue', mat: 'green' }, { n: .54, label: '', mat: 'purple' }];
  // the hash map: four keys along V, the code along U from the first one
  var K0 = { x: -196, y: 84 }, HK = ['key 1', 'key 2', 'key 3', 'key 4'], HARD = [1, 0, 0, 0], SOFT = [.5, .25, .15, .1];
  var APP = { x: -308, y: 28 }, HTRAY = { x: K0.x + 56 * 3 + 140, y: K0.y - 28 * 3 + 70 };
  var HBLEND = [{ n: 4, label: 'value 1', mat: 'blue' }, { n: 2, label: '', mat: 'green' }, { n: 1.2, label: '', mat: 'yellow' }, { n: .8, label: '', mat: 'purple' }];
  // the room: you on the left, four colleagues along V, a tray for the blend along U from you
  var YOU = { x: -322, y: 7 }, MATES = [{ x: -84, y: 84 }, { x: -14, y: 49 }, { x: 56, y: 14 }, { x: 126, y: -21 }];
  var BADGE = ['billing', 'cards', 'design', 'travel'], HAND = [.3, .55, .1, .05];
  var RTRAY = { x: -238, y: 49 };
  var RBLEND = [{ n: 1.8, label: '', mat: 'blue' }, { n: 3.3, label: 'cards', mat: 'green' }, { n: .6, label: '', mat: 'yellow' }, { n: .3, label: '', mat: 'purple' }];
  // the names: three lines along U (vector, grid, result), stacked along V
  var NR = function (k) { return { vec: { x: -280 + 84 * k, y: -14 - 42 * k }, grid: { x: -168 + 84 * k, y: 42 - 42 * k }, out: { x: -56 + 84 * k, y: 98 - 42 * k } }; };
  var NAMES = [['query', 'orange', 'grid for queries'], ['key', 'blue', 'grid for keys'], ['value', 'green', 'grid for values']];
  var GW = [[.7, .3, .5, .2], [.4, .8, .3, .6], [.2, .5, .9, .4], [.6, .3, .4, .7]];

  // weight bars on the card row: f blends from the true weights to an unscaled 'one takes all' shape
  var SPIKE = [97, .6, 1.4, .5, .5];
  function cardBars(g, f) { return WT.map(function (w, k) { return lerp(w, SPIKE[k], f || 0) * 1.6 * g; }).concat([null]); }

  var S = {
    ask: function (lt, L) {
      var it = lt >= L[1];
      var ents = fade(row(C0.x, C0.y, CARD, { mats: it ? cardMats : {}, hi: it ? [IT] : [] }), inA(lt, .2));
      var over = say(-250, -60, 'The card was declined because it expired.', 'person', inA(lt, L[0]), 260);
      var p = at(C0.x, C0.y, IT);
      over += pill(COL(0).x, COL(0).y, 'a person sees: it = the card', 'mint', inA(lt, L[0] + 2.2));
      over += pill(p.x, p.y - 36, 'it = ?', 'danger', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'one fixed vector for it', 'violet', inA(lt, L[1] + 1.4));
      over += pill(COL(2).x, COL(2).y, 'the same in every sentence', 'plain', inA(lt, L[1] + 3.0));
      over += rail('How does it find the card?', 'violet', inA(lt, L[2]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    lookup: function (lt, L) {
      var soft = ease((lt - L[2]) / 1.4), blend = lt >= L[3];
      var w = HARD.map(function (h, k) { return lerp(h, SOFT[k], soft); });
      var l0 = D.Connect(G.app(APP.x, APP.y), thin(K0), { heads: 'end', variant: 'solid' });
      var last = at(K0.x, K0.y, 3), l1 = blend ? D.Connect(thin(last), thin(HTRAY, 30), { heads: 'end', variant: 'solid' }) : null;
      var ents = D.App({ x: APP.x, y: APP.y }) + row(K0.x, K0.y, HK, { bars: w.map(function (v) { return v * 80 * cl(lt / 1); }), top: 0, mats: { 0: lt >= L[1] && lt < L[2] ? 'green' : 'purple' } });
      if (blend) ents = D.Budget({ x: HTRAY.x, y: HTRAY.y, cap: 8, parts: HBLEND, enter: false }) + ents;
      var over = P({ x: APP.x, y: G.under(G.app(APP.x, APP.y)), text: 'your code', tone: 'plain' });
      HK.forEach(function (k, i) {
        var p = at(K0.x, K0.y, i), h = w[i] * 80;
        var txt = lt < L[2] ? (i === 0 ? 'weight 1' : '0') : Math.round(w[i] * 100) + '%';
        over += pill(p.x, p.y - 24 - h, txt, i === 0 ? 'mint' : 'plain', inA(lt, L[1] + .4));
      });
      over += pill(COL(0).x + 22, COL(0).y, 'hash map: one key, one value', 'plain', inA(lt, L[0] + .6));
      over += pill(COL(1).x + 22, COL(1).y, 'hard: weight 1 or 0', 'danger', inA(lt, L[1]));
      over += pill(COL(2).x + 22, COL(2).y, 'soft: weights add up to 1', 'violet', inA(lt, L[2] + .4));
      if (blend) over += pill(HTRAY.x + 40, HTRAY.y + 52, 'a blend of all values', 'sand', inA(lt, L[3]));
      over += rail('A database query: fuzzy and trainable', 'ink', inA(lt, L[4]));
      var pk = ride(l0.pts, lt, L[0] + 1.2, 1.1, 'msg') + (l1 ? ride(l1.pts, lt, L[3] + .2, 1.2, 'mine') : '');
      return { links: l0.svg + (l1 ? l1.svg : ''), ents: ents, packets: pk, over: over };
    },
    rule: function (lt, L) {
      var second = lt >= L[2], over = '', ents;
      if (!second) {
        var hi = lt >= L[1] ? [0, IT] : [];
        ents = row(C0.x, C0.y, CARD, { mats: cardMats, hi: hi });
        var c = at(C0.x, C0.y, 0);
        over += pill(c.x - 20, c.y + 46, 'nearest noun: card ✓', 'mint', inA(lt, L[1]));
      } else {
        var wk = lt >= L[3], py = lt >= L[4];
        ents = fade(row(P0.x, P0.y, PAY, { mats: { 8: 'orange' }, hi: (wk ? [8] : []).concat(wk && !py ? [7] : []).concat(py ? [1] : []) }), inA(lt, L[2]));
        var w7 = at(P0.x, P0.y, 7), p1 = at(P0.x, P0.y, 1), f8 = at(P0.x, P0.y, 8);
        over += pill(f8.x + 20, f8.y - 34, 'failed: whose?', 'sand', inA(lt, L[3]));
        over += pill(w7.x - 30, w7.y - 34, 'nearest noun: week ✗', 'danger', inA(lt, L[3] + 1.4));
        over += pill(p1.x + 50, p1.y + 46, 'the right word: payment', 'mint', inA(lt, L[4] + 1.6));
      }
      over += rail('A fixed rule: the nearest noun before it', 'ink', inA(lt, L[0] + 1.4) * (lt < L[5] ? 1 : 0));
      over += rail('Hand-written rules break', 'danger', inA(lt, L[5]));
      over += rail('We need a lookup that the model can learn', 'violet', inA(lt, L[5] + 2.2), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    room: function (lt, L) {
      var hands = ease((lt - L[1] - 1.6) / 1.2), blend = lt >= L[2];
      var items = [{ y: YOU.y + 30, svg: D.Person({ x: YOU.x, y: YOU.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) }];
      MATES.forEach(function (m, k) {
        var h = HAND[k] * 110 * hands, s = D.Person({ x: m.x, y: m.y, role: 'person', face: 'left' });
        if (h > 0) s += D.prism(m.x + 24, m.y + 12 - h, 5, 5, h, k === 1 ? { top: '#b79ce6', side: '#9c7fd6' } : 'purple', { sw: 1.1 });
        items.push({ y: m.y + 30, svg: s });
      });
      var l = blend ? D.Connect(G.person(YOU.x, YOU.y), thin(RTRAY, 34), { heads: 'end', variant: 'solid' }) : null;
      if (blend) items.push({ y: RTRAY.y, svg: D.Budget({ x: RTRAY.x, y: RTRAY.y, cap: 8, parts: RBLEND, enter: false }) });
      items.sort(function (a, b) { return a.y - b.y; });
      var ents = items.map(function (it) { return it.svg; }).join('');
      var over = say(-300, -96, 'Who knows this one?', 'person', inA(lt, L[0] + .4), 170);
      MATES.forEach(function (m, k) { over += pill(m.x, G.under(G.person(m.x, m.y)), 'badge: ' + BADGE[k], 'sand', inA(lt, L[1] + .3 * k)); });
      if (blend) over += pill(RTRAY.x - 10, RTRAY.y + 54, 'your answer: a blend', 'sand', inA(lt, L[2] + .6));
      over += pill(COL(0).x, COL(0).y, 'question = query', 'plain', inA(lt, L[3] + .6));
      over += pill(COL(1).x, COL(1).y, 'badge = key', 'violet', inA(lt, L[3] + 2.0));
      over += pill(COL(2).x, COL(2).y, 'answer = value', 'mint', inA(lt, L[3] + 3.2));
      over += pill(COL(3).x, COL(3).y, 'hand height = weight', 'sand', inA(lt, L[3] + 4.4));
      over += rail('It breaks: badges stay fixed', 'danger', inA(lt, L[4]));
      over += rail('the model makes fresh queries and keys', 'violet', inA(lt, L[4] + 2.0), 1);
      var pk = l ? ride(l.pts, lt, L[2] + .3, 1.2, 'mine') : '';
      return { links: l ? l.svg : '', ents: ents, packets: pk, over: over };
    },
    score: function (lt, L) {
      var bars = lt >= L[5], g = ease((lt - L[5]) / 1.2);
      var ents = row(F0.x, F0.y, FB, { mats: fbMats, hi: lt >= L[1] && lt < L[2] ? [CR] : (lt >= L[2] && lt < L[5] ? [1, 2] : []),
        bars: bars ? FW.map(function (w) { return w * 1.8 * g; }) : null, top: 1 });
      var over = '', c = at(F0.x, F0.y, CR);
      over += pill(COL(0).x, COL(0).y, 'creature knows nothing yet', 'plain', inA(lt, L[0] + 2.4) * (lt < L[2] ? 1 : 0));
      if (lt >= L[1] && lt < L[5]) over += pill(c.x + 10, c.y - 66, 'query [2.0, 0.0]: describe me?', 'sand', inA(lt, L[1]));
      FB.forEach(function (w, k) {
        var p = at(F0.x, F0.y, k);
        if (lt < L[5]) {
          var txt = lt < L[2] ? 'key ' + KEY[k] : lt < L[3] ? 'score ' + SCORE[k] : 'scaled ' + SCALED[k];
          var tone = lt < L[2] ? 'violet' : (SCORE[k] === '3' ? 'mint' : 'plain');
          over += pill(p.x - 18, p.y - 30, txt, tone, inA(lt, L[1] + 1.8));
        } else over += pill(p.x, p.y - 24 - FW[k] * 1.8 * g, FW[k].toFixed(1) + '%', k === 1 || k === 2 ? 'mint' : 'plain', inA(lt, L[5] + .8));
      });
      over += pill(COL(0).x, COL(0).y, '1  score: query · key', 'plain', inA(lt, L[2]));
      over += pill(COL(1).x, COL(1).y, '2  scale: divide by √2', 'violet', inA(lt, L[3]));
      over += pill(COL(2).x, COL(2).y, '3  softmax: weights add up to 1', 'sand', inA(lt, L[4]));
      over += rail('Pause and guess: fluffy + blue together?', 'ink', inA(lt, L[4] + 1.0) * (lt < L[5] ? 1 : 0));
      over += pill(COL(3).x, COL(3).y, 'fluffy + blue: almost 90%', 'mint', inA(lt, L[5] + .6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    mix: function (lt, L) {
      var tray = lt >= L[1], done = lt >= L[3];
      var ents = row(F0.x, F0.y, FB, { mats: done ? { 3: 'blue' } : fbMats, hi: done ? [CR] : [], bars: FW.map(function (w) { return w * 1.8; }), top: 1 });
      var c = at(F0.x, F0.y, CR), l = tray ? D.Connect(thin(TRAY, 30), thin(c), { heads: 'end', variant: 'solid' }) : null;
      if (tray) ents = D.Budget({ x: TRAY.x, y: TRAY.y, cap: 10, parts: BLEND, enter: false }) + ents;
      var over = '';
      over += pill(COL(0).x, COL(0).y - 34, 'values (texture, color): made up', 'violet', inA(lt, L[0] + 2.6));
      FB.forEach(function (w, k) { over += pill(COL(k).x, COL(k).y, w + ': ' + VAL[k], k === 1 || k === 2 ? 'mint' : 'plain', inA(lt, L[0] + 3.2 + .3 * k)); });
      over += rail('4  Mix: blend the values by the weights', 'ink', inA(lt, L[0]));
      if (tray) over += pill(TRAY.x + 30, TRAY.y + 58, 'blend: [0.45, 0.45]', 'sand', inA(lt, L[1] + .8));
      over += rail('some fluffiness, some blueness', 'mint', inA(lt, L[2]), 1);
      if (done) over += pill(c.x + 74, c.y - 40, 'creature: fluffy and blue', 'mint', inA(lt, L[3]));
      var pk = l ? ride(l.pts, lt, L[2] + 1.6, 1.3, 'mine') : '';
      return { links: l ? l.svg : '', ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var links = '', ents = '', over = '', pk = '', all = lt >= L[3];
      var items = [];
      for (var k = 2; k >= 0; k--) {
        var r = NR(k), on = lt >= L[Math.min(k, 2)], hi = !all && lt >= L[k] && (k === 2 || lt < L[k + 1]);
        var a = D.Connect(thin(r.vec), G.pairGrid(r.grid.x, r.grid.y, 4, 10), { heads: 'end', variant: on ? 'solid' : 'dashed' });
        var b = D.Connect(G.pairGrid(r.grid.x, r.grid.y, 4, 10), thin(r.out), { heads: 'end', variant: on ? 'solid' : 'dashed' });
        links += a.svg + b.svg;
        ents += D.Brick({ x: r.out.x, y: r.out.y, n: 2, label: NAMES[k][0], mat: on ? NAMES[k][1] : 'purple', highlight: hi, dim: !on }) +
          D.PairGrid({ x: r.grid.x, y: r.grid.y, n: 4, c: 10, w: GW, highlight: all && lt < L[4] }) +
          D.Brick({ x: r.vec.x, y: r.vec.y, n: 2, label: 'creature', mat: 'orange' });
        if (all) pk += ride(a.pts, lt, L[3] + .4, 1.0, 'mine') + ride(b.pts, lt, L[3] + 1.3, 1.0, 'mine');
      }
      over += pill(COL(0).x, COL(0).y, 'query: what this token looks for', 'sand', inA(lt, L[0] + .6));
      over += pill(COL(1).x, COL(1).y, 'key: what a token offers', 'violet', inA(lt, L[1] + .4));
      over += pill(COL(2).x, COL(2).y, 'value: what it passes on', 'mint', inA(lt, L[2] + .4));
      over += pill(COL(3).x, COL(3).y, 'three grids of learned numbers', 'plain', inA(lt, L[3] + .4));
      over += rail('Training sets the grids. Nobody writes them.', 'ink', inA(lt, L[4]));
      over += rail('real queries and keys: no readable meaning', 'danger', inA(lt, L[4] + 2.6), 1);
      return { links: links, ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var f = ease((lt - L[1] - .6) / 1.2) * (1 - ease((lt - L[2]) / 1.2));
      var ents = row(C0.x, C0.y, CARD, { mats: cardMats, bars: cardBars(1, f), top: 0, dim: [5] });
      var over = rail('Step two matters', 'ink', inA(lt, L[0]));
      WT.forEach(function (w, k) {
        var p = at(C0.x, C0.y, k), v = lerp(w, SPIKE[k], f);
        over += pill(p.x, p.y - 24 - v * 1.6, (f < .05 ? v.toFixed(1) : Math.round(v)) + '%', k === 0 ? (f > .5 ? 'danger' : 'mint') : 'plain', 1);
      });
      over += pill(COL(0).x, COL(0).y, 'no scaling: one token takes all', 'danger', inA(lt, L[1] + .6));
      over += pill(COL(0).x, COL(0).y + 30, '(illustrative)', 'plain', inA(lt, L[1] + .6) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y + 10, '64 numbers per head: divide by 8', 'sand', inA(lt, L[2]));
      over += pill(COL(2).x, COL(2).y + 10, 'real: thousands of numbers', 'plain', inA(lt, L[3]));
      over += pill(COL(3).x, COL(3).y + 10, 'links rarely this tidy', 'plain', inA(lt, L[3] + 2.6));
      over += rail('Weights do not explain an answer', 'danger', inA(lt, L[4]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var ents = row(C0.x, C0.y, CARD, { mats: cardMats, hi: [0, IT], bars: cardBars(1, 0), top: 0, dim: [5] });
      var over = '';
      WT.forEach(function (w, k) { var p = at(C0.x, C0.y, k); over += pill(p.x, p.y - 24 - w * 1.6, w.toFixed(1) + '%', k === 0 ? 'mint' : 'plain', 1); });
      over += pill(COL(0).x, COL(0).y, 'the question: a query', 'sand', inA(lt, L[0] + .8));
      over += pill(COL(1).x, COL(1).y, 'every badge: a key', 'violet', inA(lt, L[0] + 2.2));
      over += pill(COL(2).x, COL(2).y, 'the answers blend: values', 'mint', inA(lt, L[0] + 3.6));
      over += rail('Score, scale, softmax, mix', 'ink', inA(lt, L[1]));
      over += rail('a soft lookup that every token runs at once', 'violet', inA(lt, L[1] + 2.0), 1);
      return { links: '', ents: ents, packets: '', over: over };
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
    document.getElementById('big').innerHTML = s.id === 'room' && lt < L[3] ? '<div class="big" style="top:22px;font-size:30px">A question for the room</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
