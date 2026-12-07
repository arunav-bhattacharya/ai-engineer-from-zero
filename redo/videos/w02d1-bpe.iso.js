/* House 3D frames for "How a tokenizer learns its pieces" (w02d1-bpe).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Tokens are Bricks laid end to end along V: one stud is one byte, so a merged token is a longer brick and the row keeps its length. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say, B = D.Brick;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', size: 'How big is one unit?', words: 'The obvious fix', bricks: 'A box of toy bricks', merge: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // A row of tokens as bricks along V. toks = [[label, studs, mat, highlight]], from the left end (x0, y0), a grid node.
  function row(x0, y0, toks, a) {
    var s = '', p = 0;
    toks.forEach(function (t) { var c = G.move(x0, y0, 'V', 2 * p + t[1]); s += B({ x: c[0], y: c[1], n: t[1], label: t[0], mat: t[2] || 'yellow', highlight: t[3] }); p += t[1]; });
    return fade(s, a == null ? 1 : a);
  }
  // the centre of the brick that starts at stud p and has n studs
  function at(x0, y0, p, n) { return G.move(x0, y0, 'V', 2 * p + n); }

  // layouts (top-face centres on grid nodes)
  var A = { app: G.app(-252, 14), tok: G.chunker(-140, -42), llm: G.model(-28, 14) };
  var W = { shelf: G.shelf(-196, -14), llm: G.model(-56, 56), cust: G.person(56, 0) };
  var Bx = { docs: G.docs(-294, -7) };
  var Lm = { globe: G.globe(-294, -35), tok: G.chunker(-182, 21), gate: G.gate(-98, -21), voc: G.shelf(14, -77) };
  var BYTES = 'aaabdaaabac'.split('');
  var ROUNDS = [
    BYTES.map(function (c) { return [c, 1]; }),
    [['aa', 2, 'purple'], ['a', 1], ['b', 1], ['d', 1], ['aa', 2, 'purple'], ['a', 1], ['b', 1], ['a', 1], ['c', 1]],
    [['aaa', 3, 'purple'], ['b', 1], ['d', 1], ['aaa', 3, 'purple'], ['b', 1], ['a', 1], ['c', 1]],
    [['aaab', 4, 'purple'], ['d', 1], ['aaab', 4, 'purple'], ['a', 1], ['c', 1]]
  ];
  var IDS = ['256 = aa', '257 = aaa', '258 = aaab'];

  var S = {
    ask: function (lt, L) {
      var l1 = D.Connect(A.app, A.tok, { heads: 'end', variant: lt >= L[0] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.tok, A.llm, { heads: 'end', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.App({ x: A.app.x, y: A.app.y, highlight: lt < L[1] }) + D.Chunker({ x: A.tok.x, y: A.tok.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: A.llm.x, y: A.llm.y, glow: lt >= L[1] && lt < L[3], highlight: lt >= L[1] && lt < L[2] });
      var over = name(A.app, 'Your bot', 'server') + name(A.tok, 'Tokenizer') + name(A.llm, 'The model', 'zap');
      over += pill(A.app.x, A.app.y - 58, 'Pay your bill', 'sand', inA(lt, L[0]));
      ['"Pay"', '" your"', '" bill"'].forEach(function (w, i) { over += pill(140 + i * 84, -100, w, 'plain', inA(lt, L[1] + i * .35)); });
      ['19197', '701', '4121'].forEach(function (w, i) { over += pill(140 + i * 84, -66, w, 'violet', inA(lt, L[1] + 1.2 + i * .35)); });
      over += pill(224, -34, 'IDs made up for this example', 'ink', inA(lt, L[1] + 2.4));
      over += pill(224, 40, '" bill": 1 piece', 'mint', inA(lt, L[2]));
      over += pill(224, 74, '" idempotency": " id" · "empot" · "ency"', 'sand', inA(lt, L[2] + 1.2));
      over += rail('Who decided the pieces?', 'ink', inA(lt, L[3]));
      var pk = ride(l1.pts, lt, L[0] + .4, 1.3, 'req') + loop(l2.pts, lt, L[1] + .3, L[2], 1.2, 'mine');
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    size: function (lt, L) {
      var x0 = -350, y0 = 105, letters = 'Pay your bill'.split('').map(function (c) { return c === ' ' ? '␣' : c; });
      var reading = lt >= L[2] && lt < L[3], k = reading ? Math.floor(((lt - L[2]) / .45) % letters.length) : -1;
      var toks = letters.map(function (c, i) { return [c, 1, 'yellow', i === k]; });
      var ents = row(x0, y0, toks, inA(lt, L[1])) +
        D.Model({ x: 168, y: 84, glow: reading, highlight: reading }) + fade(D.Hourglass({ x: 280, y: 28 }), inA(lt, L[2] + .8));
      var over = name(G.model(168, 84), 'The model', 'zap') + fade(name(G.hourglass(280, 28), 'slow and expensive', 'clock', 'sand'), inA(lt, L[2] + .8));
      over += rail('How big is one unit?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += pill(-250, -110, 'one letter = one unit', 'sand', inA(lt, L[1]));
      over += pill(-250, -76, 'vocabulary: tiny', 'mint', inA(lt, L[1] + .8));
      over += pill(168, -60, '13 tokens for 3 words', 'danger', inA(lt, L[2]));
      over += rail('the wish: short text, and a short list', 'violet', inA(lt, L[3]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    words: function (lt, L) {
      var m = D.Connect(W.shelf, W.llm, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed', busy: lt >= L[2] && lt < L[3] });
      var c = D.Connect(W.cust, W.llm, { heads: 'end', variant: lt >= L[4] ? 'solid' : 'dashed' });
      var ents = D.Shelf({ x: W.shelf.x, y: W.shelf.y, highlight: lt >= L[1] && lt < L[3] }) + D.Model({ x: W.llm.x, y: W.llm.y, glow: lt >= L[2] && lt < L[3], mat: lt >= L[4] ? 'orange' : 'blue' }) +
        fade(D.Person({ x: W.cust.x, y: W.cust.y, role: 'customer', face: 'left' }), inA(lt, L[4]));
      var over = name(W.shelf, 'Word list', 'file') + name(W.llm, 'The model', 'zap') + fade(name(W.cust, 'Customer', 'user'), inA(lt, L[4]));
      over += rail('every whole word = one unit', 'sand', inA(lt, L[0]) * (lt < L[5] ? 1 : 0));
      over += pill(W.shelf.x, G.under(W.shelf) + 32, 'vocabulary: huge', 'danger', inA(lt, L[2]));
      over += pill(210, 120, 'score every entry, at every step', 'sand', inA(lt, L[2] + .6));
      over += pill(-250, -150, 'rare word: seen too seldom', 'sand', inA(lt, L[3]));
      over += fade(Say({ x: 190, y: -96, text: 'Is Billora down today?', from: 'person', tail: 'bl', max: 300 }), inA(lt, L[4]));
      over += pill(210, -40, '"Billora": no entry', 'danger', inA(lt, L[4] + 1.2));
      over += rail('Well. Not much of a dictionary.', 'ink', inA(lt, L[5]), 1);
      var pk = loop(m.pts, lt, L[2], L[3], 1.1, 'mine') + ride(c.pts, lt, L[4] + .5, 1.2, 'req');
      return { links: m.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    bricks: function (lt, L) {
      var x0 = -126, y0 = 63, joined = lt >= L[2] + 1.4;
      // two small bricks slide together, then show as one molded brick
      var s1 = at(x0, y0, 0, 1), s2 = at(x0, y0, 1, 1), gap = joined ? 0 : (1 - ease((lt - L[2]) / 1.4)) * 20;
      var pair = joined ? B({ x: at(x0, y0, 0, 2)[0], y: at(x0, y0, 0, 2)[1], n: 2, label: 'aa', mat: 'purple', highlight: lt >= L[2] + 1.4 && lt < L[3] + .5 })
        : B({ x: s1[0] - gap, y: s1[1] + gap / 2, n: 1, label: 'a' }) + B({ x: s2[0], y: s2[1], n: 1, label: 'a' });
      var rare = row(-210, 175, [['i', 1], ['d', 1], ['e', 1], ['m', 1]], inA(lt, L[3]));
      var big = fade(B({ x: at(-14, 21, 0, 4)[0], y: at(-14, 21, 0, 4)[1], n: 4, label: ' bill', mat: 'purple' }), inA(lt, L[2] + .3));
      var ents = fade(D.Docs({ x: Bx.docs.x, y: Bx.docs.y, count: 9, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) + fade(pair, inA(lt, L[0])) + big + rare;
      var over = fade(name(Bx.docs, 'Finished models', 'file'), inA(lt, L[1]));
      over += pill(-200, 248 - 30, 'rare shapes: small bricks', 'sand', inA(lt, L[3]));
      var MAP = [['finished models = training text', 5], ['small bricks = 256 byte values', 6], ['big brick = merged token', 7], ['the whole box = vocabulary', 8]];
      MAP.forEach(function (m, i) { over += pill(236, -150 + i * 36, m[0], 'violet', inA(lt, L[m[1]])); });
      over += rail('Map it, part by part', 'ink', inA(lt, L[4]) * (lt < L[5] ? 1 : 0), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    merge: function (lt, L) {
      var x0 = -196, y0 = 112, r = lt >= L[5] ? 3 : lt >= L[4] ? 2 : lt >= L[3] + 1.6 ? 1 : 0;
      var toks = ROUNDS[r].map(function (t) { return [t[0], t[1], t[2], t[2] && r > 0 && (lt < (r === 1 ? L[4] : r === 2 ? L[5] : L[6]))]; });
      // before merge 1: light the four (a, a) pairs, one after another
      var pairs = [0, 1, 5, 6], pick = lt >= L[3] && lt < L[3] + 1.6 ? pairs[Math.min(3, Math.floor((lt - L[3]) / .4))] : -1;
      if (r === 0) toks = toks.map(function (t, i) { return [t[0], 1, 'yellow', i === pick || i === pick + 1]; });
      var ents = row(x0, y0, toks, inA(lt, L[0]));
      var over = rail('toy string: aaabdaaabac', 'sand', inA(lt, L[0]));
      over += pill(-150, -60, 'ids: 97 97 97 98 100 97 97 97 98 97 99', 'violet', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += pill(150, 60, 'Which pair shows up most often?', 'ink', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += pill(150, 60, '(a, a): 4 times', 'mint', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      IDS.forEach(function (t, i) { over += pill(-250, -60 + i * 34, 'merge ' + (i + 1) + ': ' + t, 'violet', inA(lt, [L[3] + 1.6, L[4], L[5]][i])); });
      over += pill(150, 60, '11 bytes → 5 tokens', 'mint', inA(lt, L[6]));
      over += pill(150, 94, 'decoded: aaabdaaabac · round trip ok', 'mint', inA(lt, L[6] + 1.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var ents = row(-196, 154, ROUNDS[3], 1) + fade(D.Globe({ x: 196, y: 0 }), inA(lt, L[4]));
      var over = '';
      var STEPS = [['1  start from the 256 bytes', 1], ['2  count every pair of neighbors', 2], ['3  merge the most common pair', 2], ['4  repeat, tens of thousands of times', 3]];
      STEPS.forEach(function (s, i) { over += pill(-200, -96 + i * 36, s[0], i === 0 ? 'sand' : 'violet', inA(lt, L[s[1]] + (i === 2 ? 1 : 0))); });
      over += fade(name(G.globe(196, 0), 'training text', 'globe'), inA(lt, L[4]));
      over += pill(196, 106, 'GPT-2: 50,257 tokens', 'mint', inA(lt, L[4] + .6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var shut = lt >= L[2];
      var g = D.Connect(Lm.globe, Lm.tok, { heads: 'end', variant: 'solid' });
      var t1, t2;
      if (shut) { t1 = D.Connect(Lm.tok, Lm.gate, {}); t2 = D.Connect(Lm.gate, Lm.voc, { variant: 'dashed' }); }
      else t1 = D.Connect(Lm.tok, Lm.voc, { heads: 'end' });
      var ents = D.Globe({ x: Lm.globe.x, y: Lm.globe.y }) + D.Chunker({ x: Lm.tok.x, y: Lm.tok.y, highlight: lt >= L[1] && lt < L[2] }) +
        (shut ? D.Gate({ x: Lm.gate.x, y: Lm.gate.y, state: 'closed', highlight: lt < L[3] }) : '') + D.Shelf({ x: Lm.voc.x, y: Lm.voc.y });
      var over = name(Lm.globe, 'Training text', 'globe', lt >= L[4] ? 'sand' : 'plain') + name(Lm.tok, 'Tokenizer') + name(Lm.voc, 'Vocabulary', 'file') +
        (shut ? P({ x: -140, y: Lm.gate.y - 56, text: 'Fixed before training', icon: 'lock', tone: 'danger' }) : '');
      over += rail('Where does the box of bricks break?', 'ink', inA(lt, L[0]));
      over += pill(220, -96, 'each family molds its own box', 'violet', inA(lt, L[1]));
      over += pill(220, -62, 'same sentence, different counts', 'sand', inA(lt, L[1] + 1.2));
      over += pill(220, -28, '"Billora": no new ID', 'danger', inA(lt, L[2] + .6));
      // the pattern split: a word and its space never merge
      var px = 126, py = 105, cut = inA(lt, L[3]);
      over += fade(B({ x: at(px, py, 0, 3)[0], y: at(px, py, 0, 3)[1], n: 3, label: 'pay', mat: 'purple' }) + B({ x: at(px, py, 4, 1)[0], y: at(px, py, 4, 1)[1], n: 1, label: '␣' }), cut);
      over += pill(220, 150, 'no merge across a word boundary', 'violet', inA(lt, L[3] + .8));
      over += pill(Lm.globe.x, G.under(Lm.globe) + 32, 'mostly English', 'sand', inA(lt, L[4]));
      var pk = loop(g.pts, lt, L[4], 99, 1.2, 'write', false, 'rect') + (shut ? ride(t1.pts, lt, L[2] + .2, 1.0, 'poison', false, 'rect') : '');
      return { links: g.svg + t1.svg + (t2 ? t2.svg : ''), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var cyc = Math.floor(Math.max(0, lt - L[2]) / 1.3) % 4, r = lt < L[2] ? 3 : cyc;
      var ents = row(-196, 140, ROUNDS[r], 1);
      var over = rail('Who decided that bill is one piece?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += pill(-170, -70, 'a counter, on a big pile of text', 'violet', inA(lt, L[1]));
      over += pill(-170, -36, 'the common pair joins first', 'sand', inA(lt, L[2]));
      over += rail('Common things: one piece. Rare things: parts.', 'violet', inA(lt, L[3]));
      over += pill(200, -36, 'next: what pieces cost, per language', 'sand', inA(lt, L[4]));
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
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Byte', 'pair', 'encoding'].map(function (w, i) {
      var lit = lt >= L[0] + i * .4; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
