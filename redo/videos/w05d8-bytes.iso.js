/* House 3D frames for "Outgrowing RAM, and one byte per number" (w05d8-bytes).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a kitchen scale with a dial of 256 marks: you write down the nearest mark, not the exact weight. One stud of a brick is one byte. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A billion support tickets', math: 'Redo the memory math', four: 'Four ways to shrink a vector', range: 'Four bytes for a narrow range', scale: 'A dial of 256 marks', steps: 'Three steps of int8', trace: 'Follow one value', test: 'What int8 costs', cousins: 'Two cousins, one first try', moral: 'The moral' };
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


  // the manager -(U)-> the help bot -(V)-> the index; ten years of tickets -(V)-> the help bot
  var Ak = { pm: G.person(-252, -14), bot: G.app(-112, 56), vdb: G.vdb(28, -14), shelf: G.shelf(-252, 126) };
  // the vectors -(U)-> the bill for one vector -(V)-> the RAM tray
  var Mt = { vec: G.table(-252, -14, 5, 3), bill: G.receipt(-112, 56), ram: G.budget(56, -28, 8) };
  // float32 in the middle; int8 -(V), binary -(U), PQ -(-V), Matryoshka -(-U)
  var Fr = { hub: G.brick(-112, 56, 4), i8: G.brick(28, -14, 1), bin: G.brick(28, 126, 1), pq: G.brick(-252, 126, 1), mat: G.brick(-252, -14, 2) };
  // one number across the chunks -(U)-> four bytes -(V)-> one byte
  var Rg = { tab: G.table(-252, -14, 5, 3), f32: G.brick(-112, 56, 4), b1: G.brick(28, -14, 1) };
  // the cook -(U)-> the scale -(V)-> the note
  var Sc = { cook: G.person(-252, -14), dial: G.gauge(-112, 56), note: G.form(28, -14) };
  // the calibration set -(U)-> three steps -(V)-> one byte per value
  var St = { cal: G.docs(-252, -14), form: G.form(-112, 56), b1: G.brick(28, -14, 1) };
  // the value -(U)-> its step -(V)-> the decoded value
  var Tr = { v: G.brick(-252, -14, 4), s: G.brick(-112, 56, 1), d: G.brick(28, -14, 4) };
  // the float32 index -(U)-> the int8 index -(V)-> the top results
  var Ts = { f32: G.brick(-252, -14, 4), i8: G.brick(-112, 56, 1), top: G.table(28, -14, 12, 2) };
  // pgvector -(U)-> halfvec; Oracle -(U)-> INT8
  var Cz = { pg: G.vdb(-252, -14), half: G.brick(-112, 56, 2), ora: G.vdb(-112, -84), i8: G.brick(28, -14, 1) };
  // the tickets -(V)-> the RAM tray -(V)-> the help bot
  var Mo = { shelf: G.shelf(-266, 119), ram: G.budget(-98, 35, 10), bot: G.app(70, -49) };

  function brick(o, n, mat, hl, a) { return fade(D.Brick({ x: o.x, y: o.y, n: n, mat: mat, highlight: hl }), a == null ? 1 : a); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.pm, Ak.bot, {}), b = D.Connect(Ak.bot, Ak.vdb, {}), c = D.Connect(Ak.shelf, Ak.bot, {});
      var ents = D.Person({ x: Ak.pm.x, y: Ak.pm.y, role: 'person', face: 'right', highlight: lt < L[1] }) + D.App({ x: Ak.bot.x, y: Ak.bot.y }) +
        D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt >= L[2] }) + fade(D.Shelf({ x: Ak.shelf.x, y: Ak.shelf.y, highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, f(0, .6)));
      var over = name(Ak.pm, 'A product manager', 'user', 'plain', -20) + name(Ak.bot, 'The help bot') + name(Ak.vdb, 'The index', 'database') +
        fade(name(Ak.shelf, 'Ten years of tickets', 'file'), inA(lt, f(0, .6)));
      over += say(-170, -96, 'Search every ticket, ten years back.', inA(lt, f(0, .35)));
      over += col(1, 'about 1 billion chunks', 'danger', inA(lt, f(1, .2)));
      over += col(2, 'before: 50,000 chunks', 'plain', inA(lt, f(1, .65)));
      over += col(4, 'does it still fit in memory?', 'violet', inA(lt, f(2, .1)));
      over += rail('Does it fit? Pause, and make a guess.', 'violet', inA(lt, f(2, .45)));
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'req') + loop(b.pts, lt, 1, 99, 1.4, 'msg', false, 'rect') + (lt >= f(0, .7) ? loop(c.pts, lt, f(0, .7), 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    math: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, links = lt >= L[1];
      var a = D.Connect(Mt.vec, Mt.bill, {}), b = D.Connect(Mt.bill, Mt.ram, {});
      var parts = [{ n: 9, label: 'vectors', mat: 'purple' }].concat(links ? [{ n: 1, label: 'links', mat: 'orange' }] : []);
      var ents = D.Table({ x: Mt.vec.x, y: Mt.vec.y, rows: 5, cols: 3, highlight: lt < L[1] }) +
        D.Receipt({ x: Mt.bill.x, y: Mt.bill.y, lines: links ? 3 : 2, total: links ? '3,328 B' : '3,072 B', highlight: links && lt < L[2] }) +
        D.Budget({ x: Mt.ram.x, y: Mt.ram.y, cap: 8, parts: parts, highlight: lt >= L[2] });
      var over = name(Mt.vec, 'A billion vectors', 'database') + name(Mt.bill, 'Bytes per vector', null, 'plain', -10) + P({ x: Mt.ram.x + 34, y: Mt.ram.y + 46, text: 'RAM', icon: 'server', tone: 'plain' });
      over += col(0, '768 numbers × 4 bytes', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'a billion: about 3.07 TB', 'danger', inA(lt, f(0, .7)));
      over += col(3, 'HNSW links: M × 2 × 4 bytes', 'sand', inA(lt, f(1, .45)), 'file');
      over += col(5, 'M = 32: 3,328 bytes a vector', 'sand', inA(lt, f(2, .2)));
      over += col(6, 'about 3.3 TB of RAM', 'danger', inA(lt, f(2, .55)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    four: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var on = [lt >= f(1, .1), lt >= f(1, .55), lt >= f(2, .1), lt >= f(2, .6)];
      var ks = [['i8', 'int8: 4× smaller', 'green'], ['bin', 'binary: 32× smaller', 'orange'], ['pq', 'PQ: 32× smaller', 'blue'], ['mat', 'Matryoshka: fewer numbers', 'purple']];
      var links = '', ents = brick(Fr.hub, 4, 'purple', lt < L[1]), over = P({ x: Fr.hub.x, y: 116, text: 'float32: 4 bytes', tone: 'plain' }), pk = '';
      ks.forEach(function (k, i) {
        var o = Fr[k[0]], c = D.Connect(Fr.hub, o, { variant: on[i] ? undefined : 'dashed' });
        links += c.svg; ents += brick(o, k[0] === 'mat' ? 2 : 1, k[2], on[i] && lt < L[3], on[i] ? 1 : .3);
        over += fade(k[0] === 'mat' ? P({ x: o.x, y: o.y - 44, text: k[1], tone: 'plain' }) : name(o, k[1]), on[i] ? 1 : .3);
        if (on[i]) pk += loop(c.pts, lt, .3 + .3 * i, 99, 1.3, 'msg', false, 'rect');
      });
      over += col(0, 'quantize: fewer bits a number', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'a test index: 20,000 vectors', 'plain', inA(lt, f(0, .6)));
      over += col(6, 'each loses some recall@10', 'danger', inA(lt, f(3, .2)));
      over += col(7, 'start with the gentlest cut', 'mint', inA(lt, f(3, .7)), 'check');
      return { links: links, ents: ents, packets: pk, over: over };
    },

    range: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, wish = lt >= L[1];
      var a = D.Connect(Rg.tab, Rg.f32, {}), b = D.Connect(Rg.f32, Rg.b1, { variant: wish ? undefined : 'dashed' });
      var ents = D.Table({ x: Rg.tab.x, y: Rg.tab.y, rows: 5, cols: 3, hl: [2], highlight: lt < L[1] }) + brick(Rg.f32, 4, 'purple', lt >= f(0, .5) && lt < f(1, .4)) +
        brick(Rg.b1, 1, 'green', wish && lt >= f(1, .4), wish ? 1 : .3);
      var over = name(Rg.tab, 'Number 3, every chunk', 'database', 'plain', -44) + name(Rg.f32, 'float32: 4 bytes') + fade(name(Rg.b1, '256 levels: 1 byte'), wish ? 1 : .3);
      over += col(0, 'from −0.12 to 0.12', 'violet', inA(lt, f(0, .45)));
      over += col(2, '4 bytes for a narrow range', 'danger', inA(lt, f(1, .1)));
      over += col(4, 'give it 256 levels', 'mint', inA(lt, f(1, .45)), 'check');
      over += col(5, 'store the level in 1 byte', 'mint', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (wish ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    scale: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .15), brk = lt >= L[2];
      var a = D.Connect(Sc.cook, Sc.dial, {}), b = D.Connect(Sc.dial, Sc.note, {});
      var v = .35 + .25 * Math.sin(lt * .9);
      var ents = D.Person({ x: Sc.cook.x, y: Sc.cook.y, role: 'person', face: 'right', highlight: lt < L[1] }) + D.Gauge({ x: Sc.dial.x, y: Sc.dial.y, value: v, mat: 'yellow', highlight: map && lt < L[2] }) +
        D.Form({ x: Sc.note.x, y: Sc.note.y, title: 'Marks', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: brk && lt >= f(2, .6) ? 'bad' : 'ok' }], mat: 'green', highlight: lt >= f(1, .7) && lt < L[2] });
      var over = name(Sc.cook, 'A cook', 'user') + name(Sc.dial, map ? 'The range of a number' : 'A dial of 256 marks') + name(Sc.note, map ? 'A level, in 1 byte' : 'The nearest mark');
      over += col(0, 'note the nearest mark', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'dial: the range of a number', 'violet', inA(lt, f(1, .25)));
      over += col(3, 'mark: a level in 1 byte', 'violet', inA(lt, f(1, .5)));
      over += col(4, 'off by under half a mark', 'sand', inA(lt, f(1, .8)));
      over += col(6, 'one misread weight: small', 'plain', inA(lt, f(2, .3)));
      over += col(7, '768 small errors add up', 'danger', inA(lt, f(2, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.5, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.5, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    steps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(St.cal, St.form, {}), b = D.Connect(St.form, St.b1, {});
      var rows = [{ label: 'range', mark: lt >= f(0, .5) ? 'ok' : undefined }, { label: '255 steps', mark: lt >= f(1, .3) ? 'ok' : undefined }, { label: 'store', mark: lt >= f(1, .75) ? 'ok' : undefined }];
      var ents = D.Docs({ x: St.cal.x, y: St.cal.y, highlight: lt < f(0, .8) || lt >= L[2] }) + D.Form({ x: St.form.x, y: St.form.y, title: 'int8', rows: rows, mat: 'purple', highlight: lt >= f(0, .4) && lt < L[2] }) +
        brick(St.b1, 1, 'green', lt >= f(1, .75) && lt < L[2]);
      var over = name(St.cal, 'The calibration set', 'file', 'plain', -30) + name(St.form, 'Scalar quantization') + name(St.b1, 'One byte a value');
      over += col(0, '1: measure each range', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'on a sample of vectors', 'violet', inA(lt, f(0, .7)));
      over += col(3, '2: cut it into 255 steps', 'plain', inA(lt, f(1, .2)));
      over += col(4, '3: store a step, 0 to 255', 'plain', inA(lt, f(1, .65)));
      over += col(6, 'Hugging Face: it matters', 'sand', inA(lt, f(2, .2)), 'file');
      over += col(7, 'too few vectors: clipping', 'danger', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .3, 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    trace: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tr.v, Tr.s, {}), b = D.Connect(Tr.s, Tr.d, { variant: lt >= L[2] ? undefined : 'dashed' });
      var ents = brick(Tr.v, 4, 'purple', lt < L[2]) + brick(Tr.s, 1, 'green', lt >= L[1] && lt < L[2]) + brick(Tr.d, 4, 'blue', lt >= L[2], .3 + .7 * inA(lt, L[2]));
      var over = name(Tr.v, 'The value: 0.031') + fade(name(Tr.s, 'Step 160'), inA(lt, L[1])) + fade(name(Tr.d, 'Decoded: 0.0306'), inA(lt, L[2]));
      over += col(0, 'one step: 0.24 ÷ 255', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'about 0.00094', 'violet', inA(lt, f(0, .75)));
      over += col(3, '0.031 → step 160', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'step 160 → 0.0306', 'sand', inA(lt, f(2, .3)));
      over += col(6, 'error: under half a step', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + (lt >= L[2] ? loop(b.pts, lt, L[2] + .3, 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    test: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shown = lt >= L[1];
      var a = D.Connect(Ts.f32, Ts.i8, {}), b = D.Connect(Ts.i8, Ts.top, {});
      var st = []; for (var i = 0; i < 12; i++) st.push(shown ? (i === 9 && lt >= f(2, .2) ? 'bad' : 'ok') : '');
      var ents = brick(Ts.f32, 4, 'purple', lt < L[1]) + brick(Ts.i8, 1, 'green', lt >= L[1] && lt < f(1, .5)) +
        D.Table({ x: Ts.top.x, y: Ts.top.y, rows: 12, cols: 2, status: st, hl: lt >= f(2, .2) ? [9] : [], highlight: lt >= f(1, .5) });
      var over = name(Ts.f32, 'float32: 61.4 MB') + name(Ts.i8, 'int8: 15.4 MB') + name(Ts.top, 'True neighbors');
      over += col(0, 'each error is tiny', 'plain', inA(lt, f(0, .2)));
      over += col(2, '61.4 MB → 15.4 MB', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(3, 'recall@10: 0.915', 'danger', inA(lt, f(1, .7)));
      over += col(5, '1 true neighbor in 12 lost', 'danger', inA(lt, f(2, .25)));
      over += col(7, 'close neighbors trade places', 'sand', inA(lt, f(3, .2)));
      over += col(8, 'synthetic test vectors', 'plain', inA(lt, f(3, .65)));
      over += rail('How much recall is lost? Pause, and make a guess.', 'violet', win(lt, f(0, .5), L[1]));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cousins: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Cz.pg, Cz.half, {}), b = D.Connect(Cz.ora, Cz.i8, {});
      var ents = D.VectorDB({ x: Cz.pg.x, y: Cz.pg.y, highlight: lt < f(0, .5) }) + brick(Cz.half, 2, 'blue', lt < f(0, .5)) +
        D.VectorDB({ x: Cz.ora.x, y: Cz.ora.y, highlight: lt >= f(0, .5) && lt < L[1] }) + brick(Cz.i8, 1, 'green', lt >= f(0, .5));
      var over = name(Cz.pg, 'pgvector', 'database') + name(Cz.half, 'halfvec: 2 bytes', null, 'plain', -24) + name(Cz.ora, 'Oracle', 'database') + name(Cz.i8, 'INT8: 1 byte');
      over += col(0, 'pgvector halfvec: 2 bytes', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'Oracle VECTOR INT8: 1 byte', 'violet', inA(lt, f(0, .75)));
      over += col(3, 'Qdrant: 4× smaller, small loss', 'sand', inA(lt, f(1, .25)), 'file');
      over += col(4, 'RAM is the limit? int8 first', 'mint', inA(lt, f(1, .7)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, small = lt >= f(0, .45);
      var a = D.Connect(Mo.shelf, Mo.ram, {}), b = D.Connect(Mo.ram, Mo.bot, {});
      var parts = small ? [{ n: 3, label: 'int8', mat: 'green' }] : [{ n: 12, label: 'float32', mat: 'purple' }];
      var ents = D.Shelf({ x: Mo.shelf.x, y: Mo.shelf.y }) + D.Budget({ x: Mo.ram.x, y: Mo.ram.y, cap: 10, parts: parts, highlight: small && lt < L[1] }) + D.App({ x: Mo.bot.x, y: Mo.bot.y, highlight: lt >= f(1, .5) });
      var over = name(Mo.shelf, 'The tickets', 'file') + P({ x: Mo.ram.x + 34, y: Mo.ram.y + 46, text: 'RAM', icon: 'server', tone: 'plain' }) + name(Mo.bot, 'The help bot');
      over += col(0, 'int8: 4× smaller', 'mint', inA(lt, f(0, .45)), 'check');
      over += col(1, 'a little recall lost', 'sand', inA(lt, f(0, .8)));
      over += col(3, 'measure it on your vectors', 'violet', inA(lt, f(1, .15)));
      over += col(5, 'next: 1 bit, and a rescore', 'plain', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, small ? 'msg' : 'poison', false, 'rect');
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
