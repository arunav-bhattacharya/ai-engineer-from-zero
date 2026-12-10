/* House 3D frames for "Who holds the weights, and what the license allows" (w11d1-weights).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Two kinds of model', break: 'Download it, do anything?', analogy: 'A cake from a bakery', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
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
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // K: model hub -U-> a laptop -V-> your paid product -U-> coins; a gate halfway along the V link (moral)
  var KL = { hub: G.globe(-266, -35), dev: G.device(-126, 35), prod: G.app(14, -35), coins: G.coins(112, 14, 2), gate: G.gate(-56, 0), mate: G.person(-336, 42), cake: G.cake(280, -84) };
  // A: your app -V-> the vendor's server; your app -U-> your laptop; model hub -(-V)-> your laptop
  var AL = { app: G.app(-196, 0), srv: G.server(-56, -70), dev: G.device(-28, 84), hub: G.globe(112, 14) };
  // B: open model -U-> license gate -V-> your paid product -U-> coins; the license form -V-> the gate
  var BL = { model: G.model(-210, -35), gate: G.gate(-112, 14), prod: G.app(-14, -35), coins: G.coins(84, 14, 2), lic: G.form(-210, 63) };
  // C: the cake, its recipe and its list of ingredients (no links: an analogy)
  var CL = { cake: G.cake(-14, -21), recipe: G.form(-196, -63), ingr: G.docs(-196, 49), copy: G.cake(126, 77) };
  // P: model hub -U-> your laptop -V-> the license form -U-> a lens (the script that scans it)
  var PL = { hub: G.globe(-266, -35), dev: G.device(-126, 35), lic: G.form(14, -35), lens: G.lens(112, 14) };
  // N: the three parts as a stack, and the four freedoms on a form
  var NL = { form: G.form(126, -63) };
  // R: you -U-> the license form -U-> a lens (a script)
  var RL = { you: G.person(-210, -63), lic: G.form(-126, -21), lens: G.lens(-28, 28) };

  function kchain(lt, o) {  // the ask and moral layout
    var L = { hd: D.Connect(KL.hub, KL.dev, { variant: 'solid' }) };
    if (o.gate) { L.dg = D.Connect(KL.dev, KL.gate, { variant: 'solid' }); L.gp = D.Connect(KL.gate, KL.prod, { variant: 'solid' }); }
    else if (o.prod) L.dp = D.Connect(KL.dev, KL.prod, { variant: 'solid' });
    if (o.prod) L.pc = D.Connect(KL.prod, KL.coins, { variant: 'solid' });
    var ents = D.Globe({ x: KL.hub.x, y: KL.hub.y, highlight: o.hiH }) + D.Device({ x: KL.dev.x, y: KL.dev.y, screen: 'green', highlight: o.hiD }) +
      (o.prod ? fade(D.App({ x: KL.prod.x, y: KL.prod.y, highlight: o.hiP }) + D.Coins({ x: KL.coins.x, y: KL.coins.y, stacks: [4, 7] }), o.prod) : '') +
      (o.gate ? fade(D.Gate({ x: KL.gate.x, y: KL.gate.y, state: 'open', highlight: true }), o.gate) : '') +
      D.Person({ x: KL.mate.x, y: KL.mate.y, role: 'engineer', face: 'right' });
    var over = name(KL.hub, 'model hub', 'globe') + name(KL.dev, 'the laptop of a teammate', 'user') + name(KL.mate, 'teammate', 'user');
    if (o.prod) over += fade(P({ x: KL.prod.x, y: -96, text: 'your paid product', icon: 'zap' }) + name(KL.coins, 'revenue'), o.prod);
    if (o.gate) over += fade(P({ x: KL.gate.x - 20, y: 62, text: 'the license', icon: 'lock', tone: 'violet' }), o.gate);
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = kchain(lt, { prod: inA(lt, L[1]), hiH: lt < L[1], hiP: on(1) && lt < L[2] });
      var over = k.over;
      over += fade(P({ x: -150, y: -110, text: 'free to download', tone: 'mint' }), inA(lt, 0.8));
      over += fade(P({ x: 200, y: -110, text: 'the plan: inside a paid product', tone: 'sand' }), inA(lt, L[1] + .3));
      over += rail('Is it open source? May you sell a product built on it?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: -150, y: -70, text: 'open source? yes, surely', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: 200, y: -70, text: 'may you sell? yes, surely', tone: 'violet' }), inA(lt, L[3] + .8));
      over += fade(P({ x: 0, y: 190, text: 'we check both answers', tone: 'mint' }), inA(lt, L[3] + 1.8));
      var pk = loop(k.L.hd.pts, lt, 0.4, L[1], 1.6, 'write') + (k.L.dp ? loop(k.L.dp.pts, lt, L[1] + .5, 99, 1.4, 'write') + loop(k.L.pc.pts, lt, L[1] + 1.2, 99, 1.2, 'slow') : '');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var as = D.Connect(AL.app, AL.srv, { variant: 'solid' }), ad = D.Connect(AL.app, AL.dev, { variant: on(2) ? 'solid' : 'dashed' }), hd = D.Connect(AL.hub, AL.dev, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Server({ x: AL.srv.x, y: AL.srv.y, units: 2, mat: 'blue', highlight: lt < L[2] }) + D.Device({ x: AL.dev.x, y: AL.dev.y, screen: on(2) ? 'green' : 'violet', highlight: on(2) }) +
        D.Globe({ x: AL.hub.x, y: AL.hub.y, highlight: on(2) && lt < L[3] }) + D.App({ x: AL.app.x, y: AL.app.y });
      var over = name(AL.app, 'your app', 'file') + P({ x: 70, y: -104, text: 'vendor: Claude, behind an API', icon: 'server' }) + name(AL.dev, 'your laptop: Qwen', 'user') + name(AL.hub, 'model hub', 'globe');
      over += fade(P({ x: -56, y: -152, text: 'you never see the model: only the vendor holds it', icon: 'lock', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: 260, y: 64, text: 'one file of numbers', tone: 'violet' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 260, y: 98, text: 'the weights: about 4 billion of them', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: -250, y: 125, text: 'whoever holds the weights can run the model', tone: 'mint' }), inA(lt, L[3] + 1.4));
      over += fade(P({ x: 270, y: -40, text: 'the download feels like ownership', tone: 'sand' }), inA(lt, L[4]));
      over += fade(P({ x: 270, y: -6, text: '"open" feels like permission', tone: 'sand' }), inA(lt, L[4] + 1.2));
      var pk = loop(as.pts, lt, 0.3, L[2], 1.2, 'req') + loop(as.pts, lt, 0.9, L[2], 1.2, 'back', true) +
        loop(hd.pts, lt, L[2] + .3, L[4], 1.6, 'write') + loop(ad.pts, lt, L[3] + .4, 99, 1.2, 'req');
      return { links: as.svg + ad.svg + hd.svg, ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var closed = on(3);
      var mg = D.Connect(BL.model, BL.gate, { variant: 'solid' }), lg = D.Connect(BL.lic, BL.gate, { variant: on(1) ? 'solid' : 'dashed' }),
        gp = D.Connect(BL.gate, BL.prod, { variant: closed ? 'cut' : 'solid' }), pc = D.Connect(BL.prod, BL.coins, { variant: closed ? 'off' : 'solid' });
      var rows = !on(1) ? [{}, {}, { short: true }] : !on(3) ? [{ label: 'use', mark: 'ok' }, { label: 'sell', mark: 'ok' }, { label: 'name', mark: on(2) ? 'bad' : null }]
        : [{ label: 'use', mark: 'ok' }, { label: 'change', mark: 'ok' }, { label: 'sell', mark: 'bad' }];
      var ents = D.Model({ x: BL.model.x, y: BL.model.y, mat: 'green' }) + D.Form({ x: BL.lic.x, y: BL.lic.y, title: 'license', rows: rows, highlight: on(1) }) +
        D.Gate({ x: BL.gate.x, y: BL.gate.y, state: closed ? 'closed' : 'open', highlight: closed }) +
        D.App({ x: BL.prod.x, y: BL.prod.y, dim: closed }) + D.Coins({ x: BL.coins.x, y: BL.coins.y, stacks: [4, 7], dim: closed });
      var over = name(BL.model, 'open-weights model', 'zap') + name(BL.gate, 'license check', 'lock', closed ? 'danger' : 'plain') + P({ x: BL.prod.x, y: -96, text: 'your paid product' }) + name(BL.coins, 'revenue') +
        name(BL.lic, !on(1) ? 'license' : !on(3) ? 'Llama 4 Community License' : 'non-commercial', 'file', on(3) ? 'danger' : on(1) ? 'violet' : 'plain');
      over += rail('The rule: download it, then do anything with it', 'ink', span(lt, 0.3, L[4]));
      over += col([['above 700 million monthly users: ask Meta', 'sand']], 250, -100, lt, L[1] + .6);
      over += col([['show "Built with Llama"', 'sand'], ['model names start with "Llama"', 'sand']], 250, -66, lt, L[2] + .3, 1.2);
      over += fade(P({ x: 250, y: 18, text: 'tagged non-commercial: no paid product', tone: 'danger' }), inA(lt, L[3] + .4));
      over += rail('The download worked. The rule broke.', 'mint', inA(lt, L[4]));
      var pk = loop(mg.pts, lt, 0.4, 99, 1.2, 'write') + (closed ? '' : loop(gp.pts, lt, 1.0, L[3], 1.2, 'write') + loop(pc.pts, lt, 1.6, L[3], 1.2, 'slow'));
      return { links: mg.svg + lg.svg + gp.svg + pc.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Cake({ x: CL.cake.x, y: CL.cake.y, highlight: lt < L[1] || (on(3) && lt < L[4]), frosting: on(5) }) +
        fade(D.Form({ x: CL.recipe.x, y: CL.recipe.y, title: 'recipe', rows: [{}, {}, { short: true }], dim: true }), inA(lt, L[1])) +
        fade(D.Docs({ x: CL.ingr.x, y: CL.ingr.y, count: 9, dim: true }), inA(lt, L[1] + .6)) +
        fade(D.Cake({ x: CL.copy.x, y: CL.copy.y }), inA(lt, L[5] + .3));
      var over = name(CL.cake, 'a cake from a bakery');
      over += fade(P({ x: -14, y: -122, text: 'eat it, share it, put it on your table', tone: 'mint' }), inA(lt, 0.8));
      over += fade(name(CL.recipe, 'recipe: not in the box', 'x', 'danger') + name(CL.ingr, 'ingredients: not in the box', 'x', 'danger'), inA(lt, L[1] + .3));
      over += fade(P({ x: -14, y: -86, text: 'label: home use only, not for resale', tone: 'violet' }), inA(lt, L[2] + .2));
      var spots = [[CL.cake.x - 40, CL.cake.y - 20, 1], [CL.recipe.x - 28, CL.recipe.y - 20, 2], [CL.ingr.x + 40, CL.ingr.y - 10, 3], [-14 - 132, -86, 4]];
      spots.forEach(function (s, i) { over += fade(D.Spot({ x: s[0], y: s[1], n: s[2], hot: i < 3 ? on(3) && lt < L[4] : on(4) && lt < L[5] }), inA(lt, i < 3 ? L[3] + .5 * i : L[4])); });
      over += col([['1 · the cake = the weights', 'mint'], ['2 · the recipe = the training code', 'mint'], ['3 · the ingredients = the data information', 'mint']], 270, -110, lt, L[3] + .4, 1.4);
      over += col([['4 · the label = the license', 'violet']], 270, -8, lt, L[4] + .3);
      over += fade(name(CL.copy, 'a perfect copy: files, yes; cakes, no', null, 'sand'), inA(lt, L[5] + .5));
      over += fade(P({ x: -150, y: 190, text: 'your own frosting: more training on your examples', tone: 'mint' }), inA(lt, L[5] + 2.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var off = on(4);
      var hd = D.Connect(PL.hub, PL.dev, { variant: off ? 'cut' : 'dashed' }), dl = D.Connect(PL.dev, PL.lic, { variant: on(1) && !off ? 'solid' : 'dashed' }), ll = D.Connect(PL.lic, PL.lens, { variant: on(3) && !off ? 'solid' : 'dashed' });
      var rows = on(2) ? [{ label: 'use', mark: 'ok' }, { label: 'change', mark: 'ok' }, { label: 'sell', mark: 'ok' }] : [{ label: '?' }, { label: '?' }, { label: '?' }];
      var ents = D.Globe({ x: PL.hub.x, y: PL.hub.y, dim: off }) + D.Device({ x: PL.dev.x, y: PL.dev.y, screen: 'green', highlight: lt < L[1] || off }) +
        fade(D.Form({ x: PL.lic.x, y: PL.lic.y, title: on(2) ? 'Apache 2.0' : 'license', rows: rows, highlight: on(1) && lt < L[3] }), inA(lt, L[1])) +
        fade(D.Lens({ x: PL.lens.x, y: PL.lens.y, highlight: on(3) && !off }), inA(lt, L[3]));
      var over = name(PL.hub, off ? 'Wi-Fi off' : 'model hub', 'globe', off ? 'danger' : 'plain') + name(PL.dev, 'Qwen 3.5, 4B, on your laptop', 'user');
      over += fade(name(PL.lic, 'its license'), inA(lt, L[1]));
      over += rail('Pause and guess: which license does it use?', 'ink', span(lt, L[1] + .3, L[2]));
      over += fade(P({ x: 200, y: -110, text: 'Apache License, Version 2.0: permissive', tone: 'mint' }), inA(lt, L[2] + .4));
      over += fade(name(PL.lens, 'a script scans it'), inA(lt, L[3]));
      over += col([['"monthly active users": not found', 'mint'], ['"built with": not found', 'mint']], 280, -40, lt, L[3] + 1.2, 1.2);
      if (off) {
        over += bub(-250, -110, 'Say hi in five words.', 'person', null, inA(lt, L[4] + .6), 180);
        over += rail('The reply still arrives: the weights are a file on your Mac', 'mint', inA(lt, L[4] + 2.0));
      }
      var pk = (on(1) && !off ? loop(dl.pts, lt, L[1] + .2, L[3], 1.2, 'req') : '') + (on(3) && !off ? loop(ll.pts, lt, L[3] + .3, L[4], 1.2, 'mine') : '');
      return { links: hd.svg + dl.svg + ll.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var gone = on(3);
      var layers = [
        { name: gone ? 'weights (parameters): shipped' : 'weights (parameters)', mat: 'blue', tone: gone ? 'mint' : 'plain' },
        { name: gone ? 'code: not shipped' : 'code: training and running', mat: gone ? 'slab' : 'green', tone: gone ? 'danger' : 'plain' },
        { name: gone ? 'data information: not shipped' : 'data information', mat: gone ? 'slab' : 'purple', tone: gone ? 'danger' : 'plain' }
      ];
      var ents = fade(D.Stack({ x: -230, y: -104, hu: 40, hv: 40, t: 10, gap: 24, layers: layers, hot: !on(2) || gone ? 0 : null, side: 'right' }), 1) +
        fade(D.Form({ x: NL.form.x, y: NL.form.y, title: 'OSI 1.0', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = rail('Open weights: published weights that you run yourself', 'ink', span(lt, 0.3, L[1]));
      over += fade(name(NL.form, 'Open Source AI Definition 1.0'), inA(lt, L[1]));
      over += col([['use it', 'mint'], ['study it', 'mint'], ['change it', 'mint'], ['share it', 'mint']], 300, -110, lt, L[1] + 1.4, .7);
      over += fade(P({ x: -180, y: 126, text: 'open source AI: all three parts', tone: 'sand' }), inA(lt, L[2] + .4));
      over += fade(P({ x: 120, y: 150, text: 'weights alone: "open weights"', tone: 'mint' }), inA(lt, L[3] + .4));
      over += fade(P({ x: 0, y: 192, text: 'permissive: Apache 2.0 or MIT · use, change and sell · keep the notices', tone: 'mint' }), inA(lt, L[4]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var yl = D.Connect(RL.you, RL.lic, { variant: on(1) ? 'solid' : 'dashed' }), ls = D.Connect(RL.lic, RL.lens, { variant: 'solid' });
      var ents = D.Person({ x: RL.you.x, y: RL.you.y, role: 'engineer', face: 'right', highlight: on(1) && lt < L[3] }) +
        D.Form({ x: RL.lic.x, y: RL.lic.y, title: 'license', rows: [{}, {}, {}, { short: true }], highlight: on(2) && lt < L[3] }) + D.Lens({ x: RL.lens.x, y: RL.lens.y });
      var over = name(RL.you, 'you read it', 'user') + name(RL.lic, 'the license', 'file') + name(RL.lens, 'the script: spots words', 'eye');
      over += rail('Now the limits of this check', 'ink', span(lt, 0.3, L[1]));
      over += fade(P({ x: 120, y: -100, text: 'a script spots words; it does not understand them', tone: 'sand' }), inA(lt, L[1] + .3));
      over += fade(P({ x: 120, y: -66, text: 'every model: licenses differ a lot', tone: 'sand' }), inA(lt, L[2] + .3));
      over += fade(P({ x: 120, y: -32, text: 'before the first line of code: a change is still cheap', tone: 'mint' }), inA(lt, L[3] + .3));
      over += rail('A license answers one question: what may you do?', 'violet', inA(lt, L[4]));
      over += col([['quality: your own eval', 'plain'], ['data: where it goes', 'plain'], ['cost: per token or per hour', 'plain']], 250, 60, lt, L[4] + 1.6, .9);
      var pk = loop(ls.pts, lt, 0.4, L[1] + 2, 1.2, 'mine') + (on(1) ? loop(yl.pts, lt, L[1] + .4, 99, 1.2, 'req') : '');
      return { links: yl.svg + ls.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = kchain(lt, { prod: 1, gate: inA(lt, L[1]), hiD: lt < L[1] });
      var ents = k.ents + fade(D.Cake({ x: KL.cake.x, y: KL.cake.y, highlight: on(3) }), inA(lt, L[3]));
      var over = k.over;
      over += fade(P({ x: -120, y: 178, text: 'open source? only with data information and code', tone: 'sand' }), inA(lt, 0.6));
      over += fade(P({ x: 210, y: 140, text: 'may you sell? the license decides', tone: 'violet' }), inA(lt, L[1] + .3));
      over += rail('Whoever holds the weights can run the model.', 'ink', span(lt, L[2], L[4]));
      over += rail('The license says what you may do with it.', 'mint', span(lt, L[2] + 1.8, L[4]), 1);
      over += rail('Next: how far open models trail closed ones', 'sand', inA(lt, L[4]));
      over += fade(P({ x: 290, y: G.under(KL.cake), text: 'the download: the cake', tone: 'mint' }) + P({ x: 290, y: G.under(KL.cake) + 32, text: 'the label: what you may do', tone: 'violet' }), inA(lt, L[3] + .4));
      var pk = loop(k.L.hd.pts, lt, 0.3, 99, 1.6, 'write') + (k.L.dg ? loop(k.L.dg.pts, lt, L[1] + .4, 99, 1.2, 'write') + loop(k.L.gp.pts, lt, L[1] + 1.0, 99, 1.2, 'write') : (k.L.dp ? loop(k.L.dp.pts, lt, 0.6, 99, 1.4, 'write') : '')) +
        loop(k.L.pc.pts, lt, 1.2, 99, 1.2, 'slow');
      return { links: k.links, ents: ents, packets: pk, over: over };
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
