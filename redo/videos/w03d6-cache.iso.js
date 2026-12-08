/* House 3D frames for "Prompt caching, priced on a chat of twenty turns" (w03d6-cache).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the prep station of a cook: the prep is the processed prefix, and every later dish reads it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The same history, again', prep: 'The prep station of a cook', name: 'Prompt caching', modes: 'What to cache on Claude', prices: 'The prices',
    priced: 'The chat, cached', order: 'An exact prefix', silent: 'Changes that break it quietly', guard: 'Check before you promise', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the core: the chat history -(V, 10)-> your code -(V, 10)-> the model -(U, 10)-> the cache; the bill on its own spot
  var C = { hist: G.ledger(-308, 84), app: G.app(-196, 28), model: G.model(-56, -42), cache: { x: 84, y: 28, a: 34, t: 30 }, bill: G.coins(-84, 112, 2) };
  function core(o) {
    var h = D.Connect(C.hist, C.app, {}), m = D.Connect(C.app, C.model, { heads: 'both' }), c = o.cache ? D.Connect(C.model, C.cache, { heads: 'both', variant: o.miss ? 'cut' : 'solid' }) : null;
    var ents = D.Ledger({ x: C.hist.x, y: C.hist.y, rows: o.rows || 8, fresh: false, highlight: o.hiHist }) + D.App({ x: C.app.x, y: C.app.y, highlight: o.hiApp }) +
      D.Model({ x: C.model.x, y: C.model.y, glow: true, highlight: o.hiModel }) +
      (o.cache ? D.Cylinder({ x: C.cache.x, y: C.cache.y, rx: 34, h: 30, mat: 'yellow', highlight: o.hiCache }) : '') +
      (o.bill ? D.Coins({ x: C.bill.x, y: C.bill.y, stacks: o.bill, highlight: o.hiBill }) : '');
    var over = name(C.hist, 'System prompt + history', 'file') + name(C.app, 'Your code') + name(C.model, 'Sonnet 5.5') + (o.cache ? name(C.cache, 'The cache') : '') +
      (o.bill ? name(C.bill, o.billName || 'Input · output') : '');
    return { h: h, m: m, c: c, links: h.svg + m.svg + (c ? c.svg : ''), ents: ents, over: over };
  }
  // the kitchen: the cook -(V, 10)-> the prepared bowls; the cook -(U, 10)-> the dishes
  var KI = { cook: G.person(-196, 28), bowls: G.trays(-56, -42), dishes: G.conveyor(-56, 98, 6, 'U') };
  function kitchen(o) {
    var b = D.Connect(KI.cook, KI.bowls, { heads: 'both' }), d = D.Connect(KI.cook, KI.dishes, {});
    var bins = []; for (var i = 0; i < 6; i++) bins.push({ n: i < o.prep ? 3 : 0, hit: o.hit === i });
    var dish = []; for (var k = 0; k < o.dishes; k++) dish.push('green');
    var ents = D.Person({ x: KI.cook.x, y: KI.cook.y, role: 'person', face: 'right', highlight: o.hiCook }) + D.Trays({ x: KI.bowls.x, y: KI.bowls.y, bins: bins, mat: 'yellow', highlight: o.hiBowls }) +
      D.Conveyor({ x: KI.dishes.x, y: KI.dishes.y, cells: 6, axis: 'U', items: dish, highlight: o.hiDish });
    var over = name(KI.cook, 'The cook', 'user') + name(KI.bowls, 'Prepared bowls') + name(KI.dishes, 'Dishes');
    return { b: b, d: d, links: b.svg + d.svg, ents: ents, over: over };
  }
  // the prompt as a tray of parts (one cell = a block of tokens), with nothing linked to it
  var BU = { x: -112, y: 56 };
  function tray(parts, hi) { return D.Budget({ x: BU.x, y: BU.y, cap: 12, parts: parts, highlight: hi }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ rows: Math.min(12, 3 + Math.floor(lt / .6)), bill: [9, 2], hiHist: lt < L[1], hiBill: lt >= f(0, .5) });
      var over = c.over + rail('A support chat of twenty turns', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, 'input: 28 cents', 'danger', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'output: 6 cents', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(3).x, COL(3).y, 'most of it: the same history', 'sand', inA(lt, f(0, .75)));
      over += rail('Can you pay less for that repeat? Pause, and make a guess.', 'violet', inA(lt, f(1, .3)), 1);
      var pk = loop(c.h.pts, lt, .3, 99, 1, 'heavy', false, 'rect') + loop(c.m.pts, lt, .9, 99, 1, 'heavy', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    prep: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[2];
      var prep = lt < L[1] ? Math.min(6, Math.floor((lt - L[0]) / ((E[0] - L[0]) / 6)) + 1) : 6, dishes = lt < L[1] ? (lt > f(0, .9) ? 1 : 0) : Math.min(3, 1 + Math.floor((lt - L[1]) / 1.2));
      var k = kitchen({ prep: prep, dishes: dishes, hit: lt >= L[1] ? Math.floor(lt * 1.4) % 6 : null, hiCook: lt < L[1], hiBowls: lt >= L[1] && !map });
      var over = k.over + rail('The prep station of a cook', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += pill(-196, -40, 'dish 1: chop, make the stock: slow', 'danger', inA(lt, f(0, .4)) * (lt < L[1] ? 1 : 0));
      over += pill(-196, -40, 'every later dish: from the bowls', 'mint', inA(lt, L[1] + .2) * (map ? 0 : 1));
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(1).x, COL(1).y, 'the prep = the processed prefix', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(2).x, COL(2).y, 'dish 1 = the cache write', 'violet', inA(lt, f(2, .55)));
      over += pill(COL(3).x, COL(3).y, 'later dishes = cache reads', 'violet', inA(lt, f(2, .8)));
      over += pill(COL(5).x, COL(5).y, 'each dish: cooked fresh', 'mint', inA(lt, L[3] + .2));
      over += pill(COL(6).x, COL(6).y, 'each answer: written fresh', 'mint', inA(lt, f(3, .55)));
      var pk = (lt < L[1] ? loop(k.b.pts, lt, L[0] + .4, 99, 1.6, 'write', false, 'rect') : loop(k.b.pts, lt, L[1] + .2, 99, .8, 'back', true, 'rect')) +
        (lt >= L[1] ? loop(k.d.pts, lt, L[1] + .7, 99, 1, 'msg', false, 'rect') : ride(k.d.pts, lt, f(0, .85), 1.2, 'msg', false, 'rect'));
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },

    name: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rep = lt >= L[1];
      var c = core({ cache: rep, hiCache: rep && lt < L[2], hiHist: lt < L[1] });
      var over = c.over + rail('Prompt caching', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(0).x, COL(0).y, 'the same long prefix', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'kept for a few minutes', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(2).x, COL(2).y, 'a repeat skips the work', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(3).x, COL(3).y, 'cheaper and faster', 'mint', inA(lt, f(1, .75)), 'check');
      over += pill(COL(5).x, COL(5).y, 'only the prompt is cached', 'violet', inA(lt, L[2] + .2));
      over += pill(COL(6).x, COL(6).y, 'the output costs the same', 'plain', inA(lt, f(2, .55)));
      var pk = loop(c.m.pts, lt, .3, 99, 1.2, 'heavy', false, 'rect') + (rep ? ride(c.c.pts, lt, L[1] + .2, 1, 'write', false, 'rect') + loop(c.c.pts, lt, L[1] + 1.6, 99, .9, 'back', true, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    modes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ex = lt >= L[2], g = lt < L[1] ? 2 : 2 + Math.min(4, Math.floor((lt - L[1]) / 1.2));
      var parts = ex ? [{ n: 6, label: 'long system block', mat: 'purple' }, { n: 3, label: 'history', mat: 'orange' }, { n: 2, label: 'question', mat: 'blue' }] :
        [{ n: 3, label: 'system', mat: 'purple' }, { n: g, label: 'history', mat: 'orange' }, { n: 2, label: 'question', mat: 'blue' }];
      var ents = tray(parts, true);
      var over = rail('On Claude, you choose what to cache', 'ink', inA(lt, L[0] + .2) * (ex ? 0 : 1));
      over += pill(-112, -70, 'cache_control={"type": "ephemeral"}', 'violet', inA(lt, f(0, .5)) * (ex ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'automatic: one top-level setting', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'the cache point moves forward', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'that suits chats', 'mint', inA(lt, f(1, .6)), 'check');
      over += rail('Or explicit breakpoints', 'ink', inA(lt, L[2] + .2));
      over += pill(-112, -70, '"cache_control" on up to 4 blocks', 'violet', inA(lt, f(2, .35)));
      over += pill(COL(5).x, COL(5).y, 'e.g. the end of a system block', 'plain', inA(lt, f(2, .65)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    prices: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var c = core({ cache: true, hiCache: k < 3, hiApp: k === 3 });
      var over = c.over + rail('As multiples of the input price', 'ink', inA(lt, L[0] + .2) * (k < 3 ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'write: 1.25 ×', 'sand', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, '1-hour cache: 2 ×', 'sand', inA(lt, f(0, .75)));
      over += pill(COL(2).x, COL(2).y, 'read: 0.1 ×', 'mint', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'Opus, Sonnet 5.5: 0.05 ×', 'mint', inA(lt, f(1, .5)));
      over += pill(COL(4).x, COL(4).y, 'lives 5 minutes', 'plain', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, 'each read refreshes it', 'plain', inA(lt, f(2, .25)));
      over += pill(COL(6).x, COL(6).y, 'under 512 tokens: not cached', 'danger', inA(lt, f(2, .55)));
      over += pill(COL(7).x, COL(7).y, 'no error tells you', 'danger', inA(lt, f(2, .85)));
      over += rail('usage.input_tokens: only the uncached part', 'violet', inA(lt, L[3] + .2));
      over += rail('total = input + cache_creation + cache_read', 'ink', inA(lt, f(3, .5)), 1);
      var pk = loop(c.m.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + loop(c.c.pts, lt, .8, 99, 1.1, 'back', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    priced: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var c = core({ cache: k >= 1, bill: k === 3 ? [2, 2] : [9, 2], billName: k === 3 ? 'input 4.5 cents · output 6' : 'input 28 cents · output 6', hiBill: k === 3 || k === 0, hiCache: k === 1 || k === 2 });
      var over = c.over + rail('How much of the 28 cents is left? Make a guess.', 'violet', inA(lt, L[0] + .4) * (k ? 0 : 1), 1);
      over += pill(COL(0).x, COL(0).y, 'read what the last turn stored', 'mint', inA(lt, L[1] + .2));
      over += pill(COL(1).x, COL(1).y, 'write only the new 600 tokens', 'sand', inA(lt, f(1, .45)));
      over += pill(COL(2).x, COL(2).y, 'turn 1: writes all 1,300', 'plain', inA(lt, f(1, .75)));
      over += pill(COL(4).x, COL(4).y, 'writes: 12,700 · about 3 cents', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, 'reads: 127,300 · about 1 cent', 'mint', inA(lt, f(2, .55)));
      over += rail('Input: about 4.5 cents, down from 28', 'mint', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'about 84% less', 'mint', inA(lt, f(3, .6)), 'check');
      var pk = loop(c.m.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + (k >= 1 ? loop(c.c.pts, lt, L[1] + .2, 99, .9, 'back', true, 'rect') + loop(c.c.pts, lt, L[1] + .8, 99, 1.4, 'write', false, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, good = lt >= L[3], stamp = lt >= L[1];
      var parts = good ? [{ n: 2, label: 'tools', mat: 'slab' }, { n: 4, label: 'system', mat: 'purple' }, { n: 3, label: 'history', mat: 'orange' }, { n: 2, label: 'question', mat: 'blue' }] :
        stamp ? [{ n: 2, label: 'time', mat: 'orange' }, { n: 4, label: 'system', mat: 'purple' }, { n: 3, label: 'history', mat: 'blue' }, { n: 2, label: 'question', mat: 'blue' }] :
          [{ n: 4, label: 'system', mat: 'purple' }, { n: 3, label: 'history', mat: 'blue' }, { n: 2, label: 'question', mat: 'blue' }];
      var ents = tray(parts, !good);
      var over = rail('An exact prefix, byte for byte', 'ink', inA(lt, L[0] + .2) * (stamp ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'one early change: all misses', 'danger', inA(lt, f(0, .55)) * (good ? 0 : 1));
      over += pill(-112, -70, 'system prompt: "Now: 14:02:37 ..."', 'danger', inA(lt, L[1] + .2) * (good ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'the prefix never matches', 'danger', inA(lt, f(1, .4)) * (good ? 0 : 1));
      over += pill(COL(3).x, COL(3).y, 'full price, and caching "on"', 'sand', inA(lt, f(1, .7)) * (good ? 0 : 1));
      over += rail('The cook: change the base recipe, and the prep is useless', 'sand', inA(lt, L[2] + .2) * (good ? 0 : 1), 1);
      over += rail('Claude: tools, then system, then messages', 'ink', inA(lt, L[3] + .2));
      over += pill(COL(1).x, COL(1).y, 'stable content first', 'mint', inA(lt, f(3, .55)), 'check');
      over += pill(COL(2).x, COL(2).y, 'changing content last', 'mint', inA(lt, f(3, .75)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    silent: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, oa = lt >= L[2];
      var c = core({ cache: true, miss: lt < L[1], hiCache: lt >= L[1] && !oa });
      var over = c.over + rail('No warning', 'danger', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'Claude: a new format or schema', 'danger', inA(lt, f(0, .3)) * (oa ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'OpenAI: edited tools or effort', 'danger', inA(lt, f(0, .6)) * (oa ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'old history, shortened', 'danger', inA(lt, f(0, .85)) * (oa ? 0 : 1));
      over += rail('Watch cache_read_input_tokens', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'still 0? the prefix changes', 'sand', inA(lt, f(1, .5)) * (oa ? 0 : 1));
      over += pill(COL(5).x, COL(5).y, 'or the prompt is too short', 'sand', inA(lt, f(1, .75)) * (oa ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'OpenAI: automatic caching', 'plain', inA(lt, L[2] + .2));
      over += pill(COL(2).x, COL(2).y, 'from 1,024 tokens', 'plain', inA(lt, f(2, .45)));
      over += pill(COL(3).x, COL(3).y, 'newest models: writes billed', 'sand', inA(lt, f(2, .75)));
      var pk = loop(c.m.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + (lt >= L[1] ? loop(c.c.pts, lt, L[1] + .3, 99, .9, 'back', true, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0, w;
      if (k === 0) {
        w = kitchen({ prep: 6, dishes: 2, hiBowls: true });
        w.ents += D.Stopwatch({ x: 84, y: -70, value: .15 + .8 * cl((lt - L[0]) / (E[0] - L[0])) });
        w.over += rail('The picture breaks on time', 'sand', inA(lt, L[0] + .2)) + pill(COL(1).x, COL(1).y, 'prep: keeps all evening', 'mint', inA(lt, f(0, .3)));
        w.over += pill(COL(2).x, COL(2).y, 'a cache entry: minutes', 'danger', inA(lt, f(0, .6))) + pill(COL(3).x, COL(3).y, 'unless another call reads it', 'plain', inA(lt, f(0, .8)));
        return { links: w.links, ents: w.ents, packets: loop(w.b.pts, lt, .3, 99, 1.4, 'back', true, 'rect'), over: w.over };
      }
      var c = core({ cache: true, miss: k === 1 && lt >= f(1, .8), bill: k >= 2 ? [2, 2] : null, billName: 'about $1,050 a day', hiBill: k >= 2 });
      var over = c.over + rail('Check the conditions first', 'ink', inA(lt, L[1] + .1) * (k === 1 ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'the same prefix every turn', 'mint', inA(lt, f(1, .1)) * (k === 1 ? 1 : 0), 'check');
      over += pill(COL(2).x, COL(2).y, 'a prompt over 512 tokens', 'mint', inA(lt, f(1, .3)) * (k === 1 ? 1 : 0), 'check');
      over += pill(COL(3).x, COL(3).y, 'next turn within 5 minutes', 'mint', inA(lt, f(1, .5)) * (k === 1 ? 1 : 0), 'check');
      over += pill(COL(4).x, COL(4).y, 'a 10-minute pause: write again', 'danger', inA(lt, f(1, .78)) * (k === 1 ? 1 : 0));
      over += rail('10,000 chats a day', 'ink', inA(lt, L[2] + .1));
      over += pill(COL(1).x, COL(1).y, 'plain: about $3,400 a day', 'danger', inA(lt, f(2, .35)));
      over += pill(COL(2).x, COL(2).y, 'cached: about $1,050 a day', 'mint', inA(lt, f(2, .7)), 'check');
      over += pill(COL(4).x, COL(4).y, 'output: now the biggest part', 'sand', inA(lt, L[3] + .2));
      over += pill(COL(5).x, COL(5).y, 'next lever: shorter answers', 'violet', inA(lt, f(3, .5)));
      var pk = loop(c.m.pts, lt, L[1], 99, 1.1, 'msg', false, 'rect') + loop(c.c.pts, lt, L[1] + .5, 99, .9, 'back', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ cache: true, hiCache: true });
      var over = c.over + rail('Stable content first, changing content last', 'ink', inA(lt, L[0] + .2));
      over += rail('Check that cache reads rise above zero', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(COL(2).x, COL(2).y, 'cache_read_input_tokens > 0', 'mint', inA(lt, f(1, .5)), 'check');
      var pk = loop(c.m.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + loop(c.c.pts, lt, .8, 99, .9, 'back', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
