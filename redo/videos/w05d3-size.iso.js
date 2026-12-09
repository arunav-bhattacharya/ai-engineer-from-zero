/* House 3D frames for "Sizing an index: price, storage, limits" (w05d3-size).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the colour codes in a paint shop: a longer code names finer shades, and takes more room on every label. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Fifty thousand chunks', price: 'Count the tokens first', paint: 'Codes in a paint shop', storage: 'Storage follows dimensions', limit: 'The index limit', doll: 'Nesting dolls', decide: 'How to decide', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the chunks -(U)-> the embedder -(V)-> the index
  var Ak = { docs: G.docs(-252, -14), emb: G.embedder(-112, 56), vdb: G.vdb(28, -14), coins: G.coins(28, 126, 3), hg: G.hourglass(-252, 126) };
  // a customer -(U)-> the clerk -(V)-> a can of paint
  var Pt = { cust: G.person(-252, -14), clerk: G.person(-112, 56), can: G.bucket(28, -14) };
  // three tables on one floor line along V; heights in proportion to the dimensions
  var CY = [{ x: -252, f: 112, h: 14, d: '768', mb: '154 MB' }, { x: -140, f: 56, h: 28, d: '1,536', mb: '308 MB' }, { x: -28, f: 0, h: 56, d: '3,072', mb: '615 MB' }];
  // Nomic -(U)-> the index limit; the large model -(V)-> the limit; the limit -(V)-> the pgvector index
  var Lm = { nom: G.embedder(-252, -14), big: G.embedder(-252, 126), gate: G.gate(-112, 56), vdb: G.vdb(28, -14) };
  // the embedder -(V)-> one vector as a strip of cells -(V)-> a can of paint
  var Dl = { emb: G.embedder(-280, 98), vec: { x: -112, y: 14 }, can: G.bucket(56, -70) };
  // you -(U)-> local or hosted -(V)-> your own test questions
  var Dc = { you: G.person(-252, -14), sign: G.signpost(-112, 56), tab: G.table(28, -14, 6, 2) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.docs, Ak.emb, {}), b = D.Connect(Ak.emb, Ak.vdb, {});
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: '50K', highlight: lt < f(0, .5) }) + D.Embedder({ x: Ak.emb.x, y: Ak.emb.y, mat: 'blue', highlight: lt >= f(0, .5) }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y });
      var over = name(Ak.docs, 'The help center', 'file', 'plain', -14) + name(Ak.emb, 'A hosted model') + name(Ak.vdb, 'The index', 'database');
      over += col(0, 'one model on both sides', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, '50,000 chunks', 'plain', inA(lt, f(0, .65)));
      over += col(2, 'about 300 tokens each', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'the price, or something else?', 'sand', inA(lt, f(1, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    price: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, re = inA(lt, L[4]);
      var a = D.Connect(Ak.docs, Ak.emb, { busy: lt >= L[4] }), b = D.Connect(Ak.emb, Ak.vdb, {});
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: '15M', highlight: lt < L[1] }) + D.Embedder({ x: Ak.emb.x, y: Ak.emb.y, mat: 'blue' }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y }) +
        fade(D.Coins({ x: Ak.coins.x, y: Ak.coins.y, stacks: [1, 2, 4], highlight: lt >= L[2] && lt < L[4] }), inA(lt, L[2])) + fade(D.Hourglass({ x: Ak.hg.x, y: Ak.hg.y, fill: .7, highlight: true }), re);
      var over = name(Ak.docs, '15 million tokens', 'file', 'plain', -14) + name(Ak.emb, 'A hosted model') + name(Ak.vdb, 'The index', 'database') +
        fade(name(Ak.coins, '30¢, 90¢, $1.95'), inA(lt, L[2])) + fade(name(Ak.hg, 'Embed it all again'), re);
      over += col(0, '50,000 × 300 = 15 million', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'OpenAI small: 2¢ per million', 'plain', inA(lt, f(1, .35)));
      over += col(3, 'Voyage 4: 6¢ per million', 'plain', inA(lt, f(1, .6)));
      over += col(4, 'OpenAI large: 13¢ per million', 'plain', inA(lt, f(1, .85)));
      over += col(6, 'the priciest, 20¢: about $3', 'sand', inA(lt, f(3, .4)));
      over += col(7, 'the price does not decide', 'mint', inA(lt, f(3, .8)), 'check');
      over += col(9, 'a new model: re-embed, rebuild', 'violet', inA(lt, f(4, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    paint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= L[5];
      var a = D.Connect(Pt.cust, Pt.clerk, {}), b = D.Connect(Pt.clerk, Pt.can, {});
      var ents = D.Person({ x: Pt.cust.x, y: Pt.cust.y, role: 'customer', face: 'right', highlight: lt >= f(2, .6) && lt < L[3] }) + D.Person({ x: Pt.clerk.x, y: Pt.clerk.y, role: 'person', face: 'right', highlight: lt < L[2] }) +
        D.Bucket({ x: Pt.can.x, y: Pt.can.y, fill: .7, mat: 'blue', highlight: lt >= L[3] && lt < L[5] });
      var over = name(Pt.cust, 'A customer', 'user') + name(Pt.clerk, 'The paint shop', 'user') + name(Pt.can, 'Blue');
      over += col(0, 'short code: a few hundred', 'plain', win(lt, f(1, .2), L[3]));
      over += col(1, 'long code: millions of shades', 'plain', win(lt, f(1, .6), L[3]));
      over += col(2, 'more room, a slower compare', 'sand', win(lt, f(2, .3), L[3]));
      over += col(3, 'they only ask for blue', 'sand', win(lt, f(2, .75), L[3]));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3]));
      over += col(0, 'the code = the vector', 'violet', inA(lt, f(3, .3)));
      over += col(1, 'its length = dimensions', 'violet', inA(lt, f(3, .7)));
      over += col(2, 'room on a label = storage', 'violet', inA(lt, f(4, .3)));
      over += col(3, 'compare time = search time', 'violet', inA(lt, f(4, .7)));
      over += col(5, 'nobody reads 768 numbers', 'danger', inA(lt, f(5, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    storage: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, half = lt >= L[4];
      var shown = [inA(lt, f(2, .2)), inA(lt, f(2, .6)), inA(lt, f(3, .2))];
      var ents = '', over = '';
      CY.forEach(function (c, i) {
        var a = Math.max(.25, shown[i]);
        ents += fade(D.Cylinder({ x: c.x, y: c.f - c.h, rx: 30, h: c.h, icon: c.h >= 28 ? 'database' : false, mat: half ? 'green' : 'purple', highlight: lt >= L[2] && shown[i] >= 1 && (i === 2 ? lt < L[4] : lt < L[3]) }), a);
        over += fade(P({ x: c.x, y: c.f + 30, text: c.d + ' dims: ' + c.mb, tone: 'plain' }), shown[i]);
      });
      over += col(0, 'finer shades, more cost', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'more is not always better', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'pgvector: 4 bytes a number', 'plain', inA(lt, f(1, .35)));
      over += col(4, 'a row: 4 × dims + 8 bytes', 'plain', inA(lt, f(1, .75)));
      over += col(6, 'grows in direct proportion', 'violet', inA(lt, f(3, .6)));
      over += col(8, 'halfvec: half the storage', 'mint', inA(lt, f(4, .4)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    limit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= f(1, .45), fix = lt >= L[2];
      var a = D.Connect(Lm.nom, Lm.gate, {}), c = D.Connect(Lm.big, Lm.gate, { variant: big ? 'solid' : 'dashed' }), b = D.Connect(Lm.gate, Lm.vdb, {});
      var open = !big || fix;
      var ents = D.Embedder({ x: Lm.nom.x, y: Lm.nom.y, values: [7, 12, 5, 9], highlight: lt >= L[1] && !big }) + fade(D.Embedder({ x: Lm.big.x, y: Lm.big.y, mat: 'blue', values: [7, 14, 5, 11, 16, 9], highlight: big && lt < L[3] }), .4 + .6 * inA(lt, f(1, .4))) +
        D.Gate({ x: Lm.gate.x, y: Lm.gate.y, state: open ? 'open' : 'closed', highlight: lt < L[1] }) + D.VectorDB({ x: Lm.vdb.x, y: Lm.vdb.y });
      var over = name(Lm.nom, 'Nomic: 768', null, 'plain', -14) + fade(name(Lm.big, fix ? 'Large, cut to 1,536' : 'OpenAI large: 3,072'), .4 + .6 * inA(lt, f(1, .4))) + name(Lm.gate, 'Up to 2,000') + name(Lm.vdb, 'The pgvector index', 'database');
      over += col(0, 'pgvector: up to 2,000 dims', 'violet', inA(lt, f(0, .4)));
      over += col(2, 'Nomic, OpenAI small: under', 'mint', inA(lt, f(1, .2)), 'check');
      over += col(3, 'OpenAI large: 3,072, over', 'danger', inA(lt, f(1, .6)));
      over += col(5, 'the dimensions setting: 1,536', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(6, 'a halfvec copy: up to 4,000', 'mint', inA(lt, f(3, .3)), 'check');
      over += col(8, 'Oracle: no limit below 65,535', 'plain', inA(lt, f(3, .75)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (big ? loop(c.pts, lt, f(1, .5), 99, 1.3, fix ? 'msg' : 'poison', false, 'rect') : '') + (open ? loop(b.pts, lt, 1, 99, 1.3, 'mine') : '');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    doll: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cut = lt >= L[2], fam = inA(lt, L[3]);
      var bv = G.budget(Dl.vec.x, Dl.vec.y, 12);
      var a = D.Connect(Dl.emb, bv, {}), b = D.Connect(bv, Dl.can, {});
      var parts = [{ n: 1, label: '64', mat: 'green' }, { n: 1, label: '128', mat: 'blue' }, { n: 10, label: cut ? 'cut off' : 'the rest of 768', mat: 'purple', dim: cut }];
      var ents = D.Embedder({ x: Dl.emb.x, y: Dl.emb.y, highlight: lt < L[1] }) + D.Budget({ x: Dl.vec.x, y: Dl.vec.y, cap: 12, parts: parts, highlight: lt >= L[1] && lt < L[3] }) +
        fade(D.Bucket({ x: Dl.can.x, y: Dl.can.y, fill: .7, mat: 'blue', highlight: true }), fam);
      var over = name(Dl.emb, 'A Matryoshka model') + P({ x: bv.x - 70, y: bv.y - 42, text: 'One vector, most useful first', tone: 'plain' }) + fade(name(Dl.can, 'The color family'), fam);
      over += col(0, 'named after nesting dolls', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'the first part works alone', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'scored at 64, 128, and full', 'violet', inA(lt, f(1, .45)));
      over += col(5, 'Nomic: as short as 64', 'plain', inA(lt, f(2, .3)));
      over += col(6, 'cheaper, a little less precise', 'sand', inA(lt, f(2, .75)));
      over += col(8, 'first digits: the family', 'violet', inA(lt, f(3, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + (fam >= 1 ? loop(b.pts, lt, L[3] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, fam), ents: ents, packets: pk, over: over };
    },

    decide: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, host = lt >= L[1], test = lt >= L[2];
      var a = D.Connect(Dc.you, Dc.sign, {}), b = D.Connect(Dc.sign, Dc.tab, { variant: test ? 'solid' : 'dashed' });
      var ents = D.Person({ x: Dc.you.x, y: Dc.you.y, role: 'engineer', face: 'right' }) +
        D.Signpost({ x: Dc.sign.x, y: Dc.sign.y, arms: [{ dir: 'V', label: 'local', on: !host }, { dir: 'U', label: 'hosted', on: host }] }) +
        fade(D.Table({ x: Dc.tab.x, y: Dc.tab.y, rows: 6, cols: 2, status: test ? ['ok', 'ok', 'bad', 'ok', 'ok', 'ok'] : [], highlight: test }), .4 + .6 * inA(lt, L[2]));
      var over = name(Dc.you, 'You', 'user') + name(Dc.sign, host ? 'Hosted: small first' : 'A laptop: Nomic') + fade(name(Dc.tab, 'Your own questions', 'file'), .4 + .6 * inA(lt, L[2]));
      over += col(0, 'Nomic: free, and it fits', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'hosted: the small model first', 'plain', inA(lt, f(1, .3)));
      over += col(3, 'move up only for a real gain', 'sand', inA(lt, f(1, .7)));
      over += col(5, '20 to 50 of your questions', 'violet', inA(lt, f(2, .3)));
      over += col(6, 'the right chunk in the top 5?', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (test ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.docs, Ak.emb, {}), b = D.Connect(Ak.emb, Ak.vdb, {});
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: '50K' }) + D.Embedder({ x: Ak.emb.x, y: Ak.emb.y, highlight: lt >= L[1] && lt < L[2] }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt >= f(1, .5) && lt < L[2] }) +
        D.Coins({ x: Ak.coins.x, y: Ak.coins.y, stacks: [1, 1, 2], highlight: lt < L[1] });
      var over = name(Ak.docs, 'Fifty thousand chunks', 'file', 'plain', -14) + name(Ak.emb, 'The model') + name(Ak.vdb, 'The index', 'database') + name(Ak.coins, 'Cents');
      over += col(0, 'the price: cents', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'storage follows dimensions', 'violet', inA(lt, f(1, .2)));
      over += col(3, 'check the index limit first', 'violet', inA(lt, f(1, .6)));
      over += rail('Next: what a cut does to a vector', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
