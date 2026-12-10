/* House 3D frames for "How a model reads an image, and what it costs" (w11d6-patches).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The file sizes (3 MB, 300 KB) are made up; the token counts follow the rule in the Claude vision docs
   (one token per 28×28 patch, after the high-resolution limit of 2,576 px and 4,784 tokens). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Compress it?', analogy: 'A print shop scanner', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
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
  function bub(x, y, text, from, a, tail, verdict) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail || 'bl', verdict: verdict, max: 200 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // A: the customer -V-> the photo -U-> the model -V-> the coins; the teammate stands apart
  var AL = { cust: G.person(-308, 28), photo: G.photo(-196, -28), model: G.model(-84, 28), coins: G.coins(28, -28, 2), mate: G.person(196, 56) };
  // F: the text -U-> the tokens (bricks) -V-> the model; the photo -V-> the tokens (dashed: how?)
  var FL = { docs: G.docs(-252, -28), tok: G.brick(-140, 28, 3), model: G.model(-28, -28), photo: G.photo(-252, 84) };
  // B: the big file -U-> the model <-V- the small file; the model -V-> coins, -U-> coins
  var BL = { a: G.photo(-252, -56), b: G.photo(-252, 56), model: G.model(-140, 0), ca: G.coins(-28, -56, 2), cb: G.coins(-28, 56, 2) };
  // N: the page (a grid of tiles) -U-> the scanner -V-> the coins
  var NL = { page: G.table(-252, -28, 4, 4), scan: G.embedder(-140, 28), coins: G.coins(-28, -28, 2) };
  // P: the small image -U-> its grid of patches -V-> the coins
  var PL = { photo: G.photo(-252, -28), grid: G.table(-140, 28, 5, 5), coins: G.coins(-28, -28, 2) };
  // M: the photo -U-> the vision encoder -V-> the model <-U- the question
  var ML = { photo: G.photo(-252, -28), enc: G.embedder(-140, 28), model: G.model(-28, -28), q: G.docs(-140, -84) };
  // R: the full photo -U-> a tall stack; the full photo -V-> the crop -U-> a short stack
  var RL = { full: G.photo(-280, 14), big: G.coins(-168, 70, 2), crop: G.photo(-168, -42), small: G.coins(-56, 14, 1) };

  function shop(lt, o) {  // the customer, the photo, the model and the bill (scenes ask and moral)
    o = o || {};
    var Lk = { cp: D.Connect(AL.cust, AL.photo, { variant: 'solid' }), pm: D.Connect(AL.photo, AL.model, { variant: 'solid' }),
      mc: D.Connect(AL.model, AL.coins, { variant: o.paid ? 'solid' : 'dashed' }) };
    var ents = D.Person({ x: AL.cust.x, y: AL.cust.y, role: 'customer', face: 'right', hold: 'phone' }) +
      D.Photo({ x: AL.photo.x, y: AL.photo.y, highlight: o.hiP }) +
      D.Model({ x: AL.model.x, y: AL.model.y }) +
      fade(D.Coins({ x: AL.coins.x, y: AL.coins.y, stacks: [8, 10], highlight: o.hiC }), o.coins == null ? 1 : o.coins) +
      fade(D.Person({ x: AL.mate.x, y: AL.mate.y, role: 'engineer', face: 'left' }), o.mate == null ? 1 : o.mate);
    var over = name(AL.cust, 'customer', 'user') + P({ x: AL.photo.x - 4, y: AL.photo.y - 26, text: 'phone photo: 3 MB', icon: 'file', tone: 'plain' }) +
      name(AL.model, 'the model') + fade(name(AL.mate, 'teammate', 'user'), o.mate == null ? 1 : o.mate);
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }
  function trip(lt, Lk, t0) { return loop(Lk.cp.pts, lt, t0, 99, 1.3, 'mine') + loop(Lk.pm.pts, lt, t0 + .7, 99, 1.3, 'mine'); }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = shop(lt, { hiP: lt < L[1], coins: inA(lt, L[1]), mate: inA(lt, L[1]) });
      var over = c.over;
      over += bub(268, -26, 'What does one photo cost?', 'person', inA(lt, L[1] + .2), 'bl');
      over += fade(P({ x: AL.coins.x + 4, y: AL.coins.y - 26, text: 'bigger file, bigger bill?', tone: 'sand' }), inA(lt, L[2] + .3));
      over += rail('What does the model really count?', 'violet', inA(lt, L[3]));
      var pk = trip(lt, c.L, 0.4) + (on(2) ? loop(c.L.mc.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dt: D.Connect(FL.docs, FL.tok, { variant: on(2) ? 'solid' : 'dashed' }), tm: D.Connect(FL.tok, FL.model, { variant: 'solid' }),
        pt: on(3) ? D.Connect(FL.photo, FL.tok, { variant: 'dashed' }) : null };
      var ents = D.Docs({ x: FL.docs.x, y: FL.docs.y, count: 3, highlight: on(2) && lt < L[3] }) +
        D.Brick({ x: FL.tok.x, y: FL.tok.y, n: 3, mat: 'purple', label: 'tokens', highlight: on(1) && lt < L[2] }) +
        D.Model({ x: FL.model.x, y: FL.model.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Photo({ x: FL.photo.x, y: FL.photo.y, highlight: on(3) }), inA(lt, L[3]));
      var over = rail('What you know: tokens', 'ink', inA(lt, 0.3)) + name(FL.docs, 'text') + name(FL.model, 'the model');
      over += fade(P({ x: FL.model.x + 140, y: FL.model.y + 10, text: 'you pay per token, in and out', tone: 'sand' }), inA(lt, L[1] + .3));
      over += fade(P({ x: FL.docs.x - 4, y: FL.docs.y - 40, text: 'a few characters per token', tone: 'plain' }), inA(lt, L[2] + .3));
      over += fade(name(FL.photo, 'a photo'), inA(lt, L[3])) + fade(P({ x: -86, y: 98, text: 'pixels to tokens: how?', tone: 'violet' }), inA(lt, L[3] + .6));
      var pk = loop(Lk.tm.pts, lt, 0.4, 99, 1.3, 'mine') + (on(2) ? loop(Lk.dt.pts, lt, L[2] + .3, 99, 1.3, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { am: D.Connect(BL.a, BL.model, { variant: 'solid' }), bm: on(1) ? D.Connect(BL.b, BL.model, { variant: 'solid' }) : null,
        ma: on(3) ? D.Connect(BL.model, BL.ca, { variant: 'solid' }) : null, mb: on(3) ? D.Connect(BL.model, BL.cb, { variant: 'solid' }) : null };
      var ents = D.Photo({ x: BL.a.x, y: BL.a.y, highlight: lt < L[1] }) +
        fade(D.Photo({ x: BL.b.x, y: BL.b.y, highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        D.Model({ x: BL.model.x, y: BL.model.y, highlight: on(2) && lt < L[3] }) +
        fade(D.Coins({ x: BL.ca.x, y: BL.ca.y, stacks: [8, 10], highlight: on(3) }) + D.Coins({ x: BL.cb.x, y: BL.cb.y, stacks: [8, 10], highlight: on(3) }), inA(lt, L[3] + .3));
      var over = rail('The obvious fix: compress the photo', 'sand', inA(lt, 0.3)) + name(BL.a, '3 MB') + name(BL.model, 'the model');
      over += fade(name(BL.b, '300 KB: ten times smaller', null, 'mint'), inA(lt, L[1] + .3));
      over += fade(P({ x: 170, y: 0, text: 'made-up sizes, real rule', tone: 'sand' }), inA(lt, L[2] + 1.2));
      over += fade(P({ x: BL.ca.x + 116, y: BL.ca.y + 20, text: 'about 4,740 tokens', tone: 'danger' }) + P({ x: BL.cb.x + 116, y: BL.cb.y + 20, text: 'about 4,740 tokens', tone: 'danger' }), inA(lt, L[3] + .4));
      over += rail('So much for compression', 'ink', inA(lt, L[3] + 1.2), 1);
      var pk = (on(2) ? loop(Lk.am.pts, lt, L[2] + .2, L[3] + .2, 1.3, 'mine') + loop(Lk.bm.pts, lt, L[2] + .5, L[3] + .2, 1.3, 'mine') : '') +
        (Lk.ma ? loop(Lk.ma.pts, lt, L[3] + .3, 99, 1.3, 'msg', false, 'rect') + loop(Lk.mb.pts, lt, L[3] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ps: D.Connect(NL.page, NL.scan, { variant: 'solid' }), sc: D.Connect(NL.scan, NL.coins, { variant: on(1) ? 'solid' : 'dashed' }) };
      var hl = on(1) && lt < L[3] ? [Math.floor(lt * 2) % 4] : null;
      var ents = D.Table({ x: NL.page.x, y: NL.page.y, rows: 4, cols: 4, header: false, hl: hl, highlight: lt < L[1] }) +
        D.Embedder({ x: NL.scan.x, y: NL.scan.y, mat: 'blue', highlight: on(1) && lt < L[3] }) +
        fade(D.Coins({ x: NL.coins.x, y: NL.coins.y, stacks: [5, 7], highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = rail('A print shop scanner, billing by the tile', 'ink', inA(lt, 0.3)) + name(NL.page, 'your page') + name(NL.scan, 'the scanner') +
        fade(name(NL.coins, 'one coin per tile'), inA(lt, L[1] + .3));
      over += col([['same size, same cost', 'mint'], ['too big: shrinks first', 'sand']], 230, -64, lt, L[2] + .2, 1.6);
      over += fade(col([['page = the image', 'plain'], ['tile = 28×28 pixels', 'violet']], 230, 20, lt, L[3] + .2, .9) +
        col([['coin = one token', 'sand'], ['glass = the size limit', 'plain']], 230, 88, lt, L[4] + .1, .9), 1);
      over += rail('Where it breaks: the model makes a guess', 'danger', inA(lt, L[5] + .3), 1);
      var pk = loop(Lk.ps.pts, lt, 0.4, 99, 1.3, 'mine') + (on(1) ? loop(Lk.sc.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pg: on(2) ? D.Connect(PL.photo, PL.grid, { variant: 'solid' }) : null, gc: on(3) ? D.Connect(PL.grid, PL.coins, { variant: 'solid' }) : null };
      var ents = D.Photo({ x: PL.photo.x, y: PL.photo.y, highlight: lt < L[2] }) +
        fade(D.Table({ x: PL.grid.x, y: PL.grid.y, rows: 5, cols: 5, header: false, highlight: on(2) && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Coins({ x: PL.coins.x, y: PL.coins.y, stacks: [4, 6], highlight: on(3) }), inA(lt, L[3]));
      var over = P({ x: PL.photo.x - 6, y: PL.photo.y - 28, text: '1000 × 1000 pixels', icon: 'file', tone: 'plain' });
      over += rail('Pause and guess: how many tokens?', 'violet', span(lt, L[1], L[2] + 1.5));
      over += fade(name(PL.grid, '36 across × 36 down'), inA(lt, L[2] + .4));
      over += col([['1000 ÷ 28 = 35.7', 'plain'], ['round up: 36', 'violet']], 250, -80, lt, L[2] + .6, 1.2);
      over += fade(P({ x: PL.coins.x + 124, y: PL.coins.y + 22, text: '36 × 36 = 1,296 tokens', tone: 'mint' }), inA(lt, L[3] + .3));
      over += fade(P({ x: 250, y: 50, text: 'the script prints 1,296', tone: 'mint' }), inA(lt, L[3] + 3));
      var pk = (Lk.pg ? loop(Lk.pg.pts, lt, L[2] + .3, 99, 1.3, 'mine') : '') + (Lk.gc ? loop(Lk.gc.pts, lt, L[3] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pe: D.Connect(ML.photo, ML.enc, { variant: 'solid' }), em: D.Connect(ML.enc, ML.model, { variant: on(2) ? 'solid' : 'dashed' }),
        qm: on(2) ? D.Connect(ML.q, ML.model, { variant: 'solid' }) : null };
      var ents = D.Photo({ x: ML.photo.x, y: ML.photo.y }) +
        D.Embedder({ x: ML.enc.x, y: ML.enc.y, mat: 'blue', highlight: lt < L[2] }) +
        D.Model({ x: ML.model.x, y: ML.model.y, highlight: on(2) && lt < L[3] }) +
        fade(D.Docs({ x: ML.q.x, y: ML.q.y, count: 1 }), inA(lt, L[2]));
      var over = rail('The scanner has a name: the vision encoder', 'ink', inA(lt, 0.3)) + name(ML.photo, 'bill photo') + name(ML.enc, 'vision encoder', null, lt < L[2] ? 'violet' : 'plain');
      over += fade(P({ x: ML.photo.x - 6, y: ML.photo.y - 28, text: 'patch → vector', tone: 'violet' }), inA(lt, L[1] + .3));
      over += fade(name(ML.q, 'your question') + P({ x: ML.model.x + 122, y: ML.model.y + 14, text: 'one patch = one token', tone: 'mint' }), inA(lt, L[2] + .3));
      over += col([['file size: not in the math', 'sand'], ['width × height: all that counts', 'mint']], 230, 50, lt, L[3] + .3, 1.4);
      var pk = (on(1) ? loop(Lk.pe.pts, lt, L[1] + .2, 99, 1.2, 'mine') : '') + (on(2) ? loop(Lk.em.pts, lt, L[2] + .2, 99, 1.2, 'mine') + loop(Lk.qm.pts, lt, L[2] + .6, 99, 1.3, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { fb: D.Connect(RL.full, RL.big, { variant: on(1) ? 'solid' : 'dashed' }), fc: on(2) ? D.Connect(RL.full, RL.crop, { variant: 'solid' }) : null,
        cs: on(2) ? D.Connect(RL.crop, RL.small, { variant: 'solid' }) : null };
      var ents = D.Photo({ x: RL.full.x, y: RL.full.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Coins({ x: RL.big.x, y: RL.big.y, stacks: [8, 10], highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Photo({ x: RL.crop.x, y: RL.crop.y, highlight: on(2) && lt < L[3] }) + D.Coins({ x: RL.small.x, y: RL.small.y, stacks: [2], highlight: on(2) && lt < L[3] }), inA(lt, L[2]));
      var over = rail('Width times height, and three limits', 'ink', inA(lt, 0.3)) + name(RL.full, 'full phone photo');
      over += fade(name(RL.big, 'stops at 4,784 tokens', null, 'sand'), inA(lt, L[1] + .5));
      over += fade(P({ x: RL.crop.x - 110, y: RL.crop.y - 8, text: 'crop: the amount box', tone: 'plain' }) + name(RL.small, '645 tokens: 86% less', null, 'mint'), inA(lt, L[2] + .4));
      over += fade(P({ x: RL.small.x + 150, y: RL.small.y - 50, text: 'the card number stays out', tone: 'mint' }), inA(lt, L[2] + 2.4));
      over += bub(196, 70, 'Amount due: $8.42', 'bot', inA(lt, L[3] + .3), 'bl', 'wrong');
      over += fade(P({ x: 214, y: 128, text: 'under about 200 px: misreads', tone: 'danger' }), inA(lt, L[3] + 1));
      var pk = (on(1) ? loop(Lk.fb.pts, lt, L[1] + .3, on(2) ? L[2] : 99, 1.3, 'mine') : '') + (Lk.cs ? loop(Lk.fc.pts, lt, L[2] + .2, 99, 1.2, 'mine') + loop(Lk.cs.pts, lt, L[2] + .9, 99, 1.2, 'mine') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = shop(lt, { paid: true, hiC: on(1) });
      var over = c.over;
      over += fade(P({ x: AL.coins.x + 4, y: AL.coins.y - 26, text: 'about 4,740 tokens, any file size', tone: 'mint' }), inA(lt, L[1] + .3));
      over += rail('The model pays for squares', 'violet', span(lt, L[2] + .3, L[4]));
      over += rail('Crop to what it needs. Check every number.', 'ink', span(lt, L[3] + .3, L[4]), 1);
      over += rail('Next: send the image, and check the reply', 'sand', inA(lt, L[4]));
      var pk = trip(lt, c.L, 0.4) + loop(c.L.mc.pts, lt, 1.1, 99, 1.3, 'msg', false, 'rect');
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
