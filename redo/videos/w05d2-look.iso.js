/* House 3D frames for "Look at your docs before you cut" (w05d2-look).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', text: 'First, plain text', pack: 'Moving house', guess: 'Make a guess', copies: 'Two pages, one word apart', rest: 'Three more problems', name: 'Name it', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f';
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { dev: G.person(-252, -28), docs: G.docs(-140, 28), cut: G.chunker(-14, -35) }, A_CH = { x: 98, y: -91 };
  var T = { photo: G.photo(-140, -14), parser: G.tool(-28, -70), txt: G.docs(84, -14), md: G.docs(-42, 49), lens: G.lens(196, -70) };
  var Pk = { cup: G.shelf(-224, -14), you: G.person(-98, 49), box: G.container(28, -14) };
  var Gs = [G.docs(-252, -28), G.docs(-140, -84), G.docs(-28, -28), G.docs(84, -84), G.docs(196, -28)], G_LENS = G.lens(-28, 70);
  var GN = ['autopay.md', 'autopay-faq.md', 'fees.md', 'fees-2024.md', 'disputes.md'];
  var C = { a: G.docs(-196, -42), b: G.docs(-196, 84), vdb: G.vdb(-70, 21), bot: G.model(56, -42) };
  var R = { foot: G.docs(-266, -42), old: G.docs(-56, -84), cur: G.docs(-56, 28), tab: G.table(56, 84, 3, 2), img: G.photo(224, -42) };
  var N = { docs: G.docs(-224, -14), lens: G.lens(-98, -77), cut: G.chunker(28, -14) }, N_CH = { x: 140, y: -70 };
  var CARDS_BAD = [{ c: [BLUE, BLUE, BLUE, GREEN], mark: 'bad' }, { c: BLUE }, { c: [GREEN, GREEN, ORANGE, ORANGE], mark: 'bad' }];
  var CARDS_OK = [{ c: BLUE, head: true, mark: 'ok' }, { c: GREEN, head: true, mark: 'ok' }, { c: ORANGE, head: true, mark: 'ok' }];

  var S = {
    ask: function (lt, L) {
      var ch = G.chunks(A_CH.x, A_CH.y, 3);
      var l1 = D.Connect(A.dev, A.docs, { variant: lt < L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.docs, A.cut, { variant: lt >= L[3] && lt < L[4] ? 'off' : (lt >= L[2] ? 'solid' : 'dashed') });
      var l3 = D.Connect(A.cut, ch, { variant: lt >= L[4] ? 'solid' : 'off' });
      var ents = D.Person({ x: A.dev.x, y: A.dev.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Docs({ x: A.docs.x, y: A.docs.y, count: 5, highlight: lt >= L[1] && lt < L[2] }) +
        D.Chunker({ x: A.cut.x, y: A.cut.y, highlight: lt >= L[2] && lt < L[3], dim: lt >= L[3] && lt < L[4] }) +
        fade(D.Chunks({ x: A_CH.x, y: A_CH.y, cards: CARDS_BAD }), inA(lt, L[4]));
      var over = name(A.dev, 'You', 'user') + name(A.docs, 'Help docs', 'file') + name(A.cut, 'The cutter', 'zap') + fade(P({ x: A_CH.x + 30, y: A_CH.y + 46, text: 'Chunks', tone: 'plain' }), inA(lt, L[4]));
      over += rail('Where do you start?', 'ink', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += note(A.cut.x + 120, A.cut.y + 40, 'the fun part', 'sand', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += rail('wait: a cutter cannot fix a bad folder', 'ink', inA(lt, L[3]));
      over += note(A.cut.x + 160, A.cut.y + 90, 'bad folder in → bad chunks out → bad answers', 'danger', inA(lt, L[4]));
      var pk = ride(l1.pts, lt, L[0] + .4, 1.4, 'msg', false, 'rect') + (lt >= L[2] && lt < L[3] ? loop(l2.pts, lt, L[2], L[3], 1.2, 'msg', false, 'rect') : '') +
        (lt >= L[4] ? loop(l2.pts, lt, L[4], 99, 1.1, 'poison', false, 'rect') + loop(l3.pts, lt, L[4] + .6, 99, 1.1, 'poison', false, 'rect') : '');
      return { links: l1.svg + l2.svg + l3.svg, ents: ents, packets: pk, over: over };
    },
    text: function (lt, L) {
      var a = D.Connect(T.md, T.txt, { variant: lt >= L[1] && lt < L[2] ? 'solid' : 'dashed' });
      var b = D.Connect(T.photo, T.parser, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var c = D.Connect(T.parser, T.txt, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var d = D.Connect(T.txt, T.lens, { variant: lt >= L[6] ? 'solid' : 'off' });
      var ents = D.Docs({ x: T.md.x, y: T.md.y, highlight: lt >= L[1] && lt < L[2] }) + D.Photo({ x: T.photo.x, y: T.photo.y, highlight: lt >= L[2] && lt < L[3] }) +
        D.Tool({ x: T.parser.x, y: T.parser.y, highlight: lt >= L[2] && lt < L[4], mat: lt >= L[3] && lt < L[6] ? 'orange' : 'green' }) +
        D.Docs({ x: T.txt.x, y: T.txt.y, highlight: lt >= L[0] && lt < L[1] }) + fade(D.Lens({ x: T.lens.x, y: T.lens.y, highlight: lt >= L[6] }), lt >= L[6] ? 1 : .3);
      var over = name(T.md, 'Markdown, HTML', 'file') + name(T.photo, 'PDF, Word', 'file') + name(T.parser, 'Parser', 'zap') + name(T.txt, 'Plain text', 'file') + fade(P({ x: T.lens.x + 8, y: T.lens.y + 70, text: 'You read it', icon: 'eye', tone: lt >= L[6] ? 'mint' : 'plain' }), lt >= L[6] ? 1 : .3);
      over += rail('first, you need plain text', 'sand', inA(lt, L[0]) * (lt < L[5] ? 1 : 0));
      over += note(T.md.x - 20, G.under(T.md) + 30, 'easy', 'mint', inA(lt, L[1]));
      over += note(240, 40, 'Debitcard$3perpayment', 'danger', inA(lt, L[3]));
      over += note(240, 76, 'a table: cells in a scramble', 'danger', inA(lt, L[4]));
      over += rail('Quarkus Easy RAG → Apache Tika: most office formats', 'violet', inA(lt, L[5]));
      over += rail('read the extracted text yourself', 'ink', inA(lt, L[6]), 1);
      var pk = loop(a.pts, lt, L[1], L[2], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[2], L[5], 1.1, 'msg', false, 'rect') + loop(c.pts, lt, L[2] + .7, L[5], 1.1, lt >= L[3] ? 'poison' : 'msg', false, 'rect') +
        loop(d.pts, lt, L[6], 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    pack: function (lt, L) {
      var a = D.Connect(Pk.cup, Pk.you, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var b = D.Connect(Pk.you, Pk.box, { variant: lt >= L[1] && lt < L[2] ? 'cut' : (lt >= L[4] ? 'solid' : 'dashed') });
      var ents = D.Shelf({ x: Pk.cup.x, y: Pk.cup.y, highlight: lt >= L[0] && lt < L[2] }) + D.Person({ x: Pk.you.x, y: Pk.you.y, role: 'person', face: 'right', highlight: lt >= L[2] && lt < L[4] }) +
        D.Container({ x: Pk.box.x, y: Pk.box.y, label: 'boxes' });
      var over = name(Pk.cup, lt >= L[4] ? 'Cupboard = your folder' : 'Cupboard', 'file', lt >= L[4] ? 'violet' : 'plain') + name(Pk.you, 'You, sorting', 'user') + name(Pk.box, lt >= L[4] ? 'Boxes = your chunks' : 'Moving boxes', 'file', lt >= L[4] ? 'violet' : 'plain');
      over += rail('moving house', 'sand', inA(lt, L[0]) * (lt < L[4] ? 1 : 0));
      over += note(Pk.box.x + 150, Pk.box.y - 70, 'tip the whole cupboard in?', 'danger', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += note(240, 20, 'two copies of one shirt: keep one', 'sand', inA(lt, L[2]));
      over += note(240, 56, 'old bills: out', 'sand', inA(lt, L[3]));
      over += note(240, 92, 'shop tags: cut them off', 'sand', inA(lt, L[3] + 1.2));
      over += rail('the sort = a look at the whole folder, before the cutter', 'violet', inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[2], 99, 1.2, 'write', false, 'rect') + (lt >= L[4] ? loop(b.pts, lt, L[4], 99, 1.2, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var found = lt >= L[4], ents = '', over = '';
      Gs.forEach(function (o, i) {
        var bad = found && i < 4;
        ents += fade(D.Docs({ x: o.x, y: o.y, highlight: bad }), inA(lt, L[0] + i * .25));
        over += fade(P({ x: o.x, y: G.under(o), text: GN[i], icon: 'file', tone: bad ? 'danger' : 'plain' }), inA(lt, L[0] + i * .25));
      });
      ents += fade(D.Lens({ x: G_LENS.x, y: G_LENS.y, highlight: lt >= L[3] }), inA(lt, L[3]));
      over += fade(P({ x: G_LENS.x + 8, y: G_LENS.y + 70, text: 'corpus_stats.py: no model', tone: lt >= L[3] ? 'mint' : 'plain' }), inA(lt, L[3]));
      over += rail('a sample folder: five small, made-up help docs', 'sand', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += rail('How many problems hide in here?', 'ink', inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      if (lt >= L[2] && lt < L[3]) { var left = Math.max(0, Math.ceil(L[3] - lt)); over += P({ x: 300, y: -152, text: 'pause and guess · ' + left, tone: 'sand' }); }
      over += rail('four problems', 'danger', inA(lt, L[4]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    copies: function (lt, L) {
      var a = D.Connect(C.a, C.vdb, { variant: lt >= L[4] ? 'solid' : 'dashed' }), b = D.Connect(C.b, C.vdb, { variant: lt >= L[4] ? 'solid' : 'dashed' });
      var c = D.Connect(C.vdb, C.bot, { variant: lt >= L[6] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: C.a.x, y: C.a.y, highlight: lt >= L[1] && lt < L[4] }) + D.Docs({ x: C.b.x, y: C.b.y, highlight: lt >= L[1] && lt < L[4] }) +
        D.VectorDB({ x: C.vdb.x, y: C.vdb.y }) + D.Model({ x: C.bot.x, y: C.bot.y, mat: lt >= L[6] && lt < L[7] ? 'orange' : 'blue', glow: lt >= L[6] && lt < L[7] });
      var over = name(C.a, 'autopay.md', 'file') + name(C.b, 'autopay-faq.md', 'file') + name(C.vdb, 'Search', 'database') + name(C.bot, 'The bot', 'zap');
      over += note(-10, 116, '89% of the text: the same', 'sand', inA(lt, L[1]));
      over += note(C.a.x, C.a.y - 40, '2 days before the due date', 'mint', inA(lt, L[3]));
      over += note(C.b.x, G.under(C.b) + 30, '3 days before the due date', 'danger', inA(lt, L[3]));
      over += note(200, 60, 'top 5: only a few slots', 'sand', inA(lt, L[4]));
      over += note(200, 96, '3 copies in the top 5: 2 slots wasted', 'danger', inA(lt, L[5]));
      over += chat(C.bot.x + 140, C.bot.y - 96, '2 days? 3 days? Whichever came first.', 'bad', inA(lt, L[6]));
      over += rail('keep one copy', 'mint', inA(lt, L[7]), 1);
      var pk = loop(a.pts, lt, L[4], L[6], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[4] + .5, L[6], 1.1, 'msg', false, 'rect') + loop(c.pts, lt, L[6], L[7], 1.1, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    rest: function (lt, L) {
      var t = D.Connect(R.cur, R.tab, { variant: lt >= L[4] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: R.foot.x, y: R.foot.y, count: 4, highlight: lt >= L[0] && lt < L[2] }) +
        fade(D.Docs({ x: R.old.x, y: R.old.y, highlight: lt >= L[2] && lt < L[4] }), lt >= L[3] ? .4 : 1) + D.Docs({ x: R.cur.x, y: R.cur.y, highlight: lt >= L[3] && lt < L[4] }) +
        D.Table({ x: R.tab.x, y: R.tab.y, rows: 3, cols: 2, hl: lt >= L[5] ? 1 : null, highlight: lt >= L[4] && lt < L[6] }) +
        fade(D.Photo({ x: R.img.x, y: R.img.y, highlight: lt >= L[6] }), inA(lt, L[6]));
      var over = name(R.foot, 'Footer in 4 docs', 'file', lt >= L[0] && lt < L[2] ? 'danger' : 'plain') + fade(name(R.old, 'fees-2024.md', 'file', lt >= L[2] ? 'danger' : 'plain'), lt >= L[3] ? .55 : 1) +
        name(R.cur, 'fees.md', 'file', lt >= L[3] && lt < L[4] ? 'mint' : 'plain') + P({ x: R.tab.x, y: G.under(R.tab), text: 'Fee table', tone: 'plain' }) + fade(name(R.img, 'Text in an image', 'file'), inA(lt, L[6]));
      over += note(R.foot.x + 10, R.foot.y - 44, 'strip it', 'mint', inA(lt, L[1]));
      over += note(R.old.x + 150, R.old.y - 34, 'an old version', 'danger', inA(lt, L[2]));
      over += note(R.old.x + 150, R.old.y + 2, 'keep the current one, or tag a date', 'mint', inA(lt, L[3]));
      over += note(R.tab.x + 30, G.under(R.tab) + 34, 'Debit card: $3 per payment', 'mint', inA(lt, L[5]));
      over += note(R.img.x, G.under(R.img) + 30, 'needs a tool that reads it', 'sand', inA(lt, L[6]));
      var pk = loop(t.pts, lt, L[4], 99, 1.2, 'msg', false, 'rect');
      return { links: t.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) { return chain(lt, L, 'name'); },
    moral: function (lt, L) { return chain(lt, L, 'moral'); }
  };
  // name and moral share one line: Docs -(V)-> Lens -(U)-> Chunker -(V)-> Chunks
  function chain(lt, L, k) {
    var moral = k === 'moral', on = function (i) { return lt >= L[i]; };
    var ch = G.chunks(N_CH.x, N_CH.y, 3);
    var a = D.Connect(N.docs, N.lens, { variant: 'solid' }), b = D.Connect(N.lens, N.cut, { variant: moral && on(3) ? 'solid' : 'dashed' });
    var c = moral && on(3) ? D.Connect(N.cut, ch, { variant: 'solid' }) : null;
    var ents = D.Docs({ x: N.docs.x, y: N.docs.y, count: 5 }) + D.Lens({ x: N.lens.x, y: N.lens.y, highlight: !moral || (on(1) && !on(3)) }) +
      D.Chunker({ x: N.cut.x, y: N.cut.y, dim: !(moral && on(3)), highlight: moral && on(3) }) + (c ? fade(D.Chunks({ x: N_CH.x, y: N_CH.y, cards: CARDS_OK }), inA(lt, L[3])) : '');
    var over = name(N.docs, 'Help docs: the corpus', 'file') + P({ x: N.lens.x + 8, y: N.lens.y + 70, text: 'Look first', icon: 'eye', tone: 'mint' }) + name(N.cut, 'The cutter', 'zap');
    if (c) over += fade(P({ x: N_CH.x + 30, y: N_CH.y + 46, text: 'Chunks', tone: 'plain' }), inA(lt, L[3]));
    var pk = loop(a.pts, lt, L[0], 99, 1.2, 'msg', false, 'rect');
    if (!moral) {
      over += rail('look at the corpus before you chunk it', 'ink', inA(lt, L[1]));
      over += note(240, 40, 'keep the headings: where a topic ends', 'mint', inA(lt, L[2]));
      over += note(240, 76, 'keep the file name + last-updated date', 'violet', inA(lt, L[3]));
      over += note(240, 112, 'real projects: more time here', 'sand', inA(lt, L[4]));
    } else {
      over += rail('Where do you start?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('clean the text, then look at the whole folder', 'mint', inA(lt, L[1]));
      over += note(-120, 140, 'copies and old versions hurt search', 'danger', inA(lt, L[2]));
      over += note(N_CH.x + 60, N_CH.y + 90, 'then the cutter', 'mint', inA(lt, L[3]));
      over += rail('next: why we cut at all', 'sand', inA(lt, L[4]), 1);
      if (c) pk += loop(b.pts, lt, L[3], 99, 1.1, 'msg', false, 'rect') + loop(c.pts, lt, L[3] + .6, 99, 1.1, 'msg', false, 'rect');
    }
    return { links: a.svg + b.svg + (c ? c.svg : ''), ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">the corpus</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
