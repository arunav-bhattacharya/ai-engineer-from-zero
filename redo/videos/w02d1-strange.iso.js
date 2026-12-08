/* House 3D frames for "Why tokens explain strange answers" (w02d1-strange).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Tokens are Bricks along V (one stud is one byte), as in "How a tokenizer learns its pieces". The analogy is a phone
   number that you keep in three chunks: to find the seventh digit, you unpack a chunk; a model cannot open a token. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say, B = D.Brick;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A question for a child', pieces: 'Pieces, not letters', phone: 'A phone number in chunks', guess: 'Make a guess', numbers: 'Numbers split unevenly', two: 'One word, two meanings', mask: 'A token protects nothing', moral: 'The moral' };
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
  // A row of tokens as bricks along V. toks = [[label, studs, mat, highlight]], from the left end (x0, y0), a grid node.
  function row(x0, y0, toks, a) {
    var s = '', p = 0;
    toks.forEach(function (t) { var c = G.move(x0, y0, 'V', 2 * p + t[1]); s += B({ x: c[0], y: c[1], n: t[1], label: t[0], mat: t[2] || 'yellow', highlight: t[3] }); p += t[1]; });
    return fade(s, a == null ? 1 : a);
  }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };                       // customer -U(10)-> bot -V(10)-> model
  var LET = 'idempotency'.split('');
  var TOK = [[' id', 3, 'purple'], ['empot', 5, 'purple'], ['ency', 4, 'purple']];                           // 12 bytes, 3 pieces
  var Pc = { let: [-364, 28], tok: [-252, 84], llm: G.model(196, 0) };                                         // tok starts 5 cells along U from let
  var Ph = { you: G.person(-294, 21), row: [-196, 70] };
  var Gs = { llm: G.model(-84, 28), f1: G.form(-224, -42), f2: G.form(-224, 98), f3: G.form(56, -42) };      // each task -> the model, 10 cells
  var N = { r1: [-336, -28], r2: [-336, 56], card: G.card(-28, 70), app: G.app(112, 0) };                    // card -V(10)-> your code
  var Tw = { card: G.card(-280, 14), vault: G.vault(-168, -42), stand: G.key(-168, 70), doc: G.docs(28, 0), tok: G.chunker(140, -56), out: G.brick(252, 0, 2) };
  var Mk = { card: G.card(-280, 0), tok: G.chunker(-168, -56), log: G.ledger(-56, 0) };                     // card -V(8)-> tokenizer -U(8)-> logs

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.cust, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' }) + D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.llm.x, y: A.llm.y, highlight: on(1) && !on(2) });
      var over = name(A.cust, 'Customer', 'user') + name(A.app, 'PayRiver bot', 'server') + name(A.llm, 'The model', 'zap');
      over += fade(Say({ x: -230, y: -118, text: 'How many times does e appear in idempotency?', from: 'person', tail: 'bl', max: 260 }), inA(lt, L[0] + .4));
      over += fade(Say({ x: 196, y: 70, text: '3 times.', from: 'bot', verdict: 'wrong', tail: 'tl', max: 200 }), inA(lt, L[1] + .6));
      over += fade(Say({ x: 196, y: 120, text: '2 times.', from: 'bot', verdict: 'right', tail: 'tl', max: 200 }), inA(lt, L[1] + 3));
      over += pill(196, 166, 'two runs, two answers, both sure', 'sand', inA(lt, L[1] + 4.2));
      over += rail('Paragraphs about late fees, but a miss on a question for a child. Why?', 'ink', inA(lt, L[2] + .3));
      var pk = ride(a.pts, lt, L[0] + 1, 1.1, 'req') + ride(b.pts, lt, L[0] + 2.2, 1.1, 'req') + ride(b.pts, lt, L[1] + .2, 1, 'back', true);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pieces: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var es = on(2);
      var lets = LET.map(function (c) { return [c, 1, 'yellow', es && c === 'e']; });
      var ents = row(Pc.let[0], Pc.let[1], lets, inA(lt, L[1])) + row(Pc.tok[0], Pc.tok[1], TOK, inA(lt, L[1] + 2.4)) + D.Model({ x: Pc.llm.x, y: Pc.llm.y, mat: on(2) ? 'orange' : 'blue' });
      var over = name(Pc.llm, 'The model', 'zap');
      over += rail('The model sees pieces, never single letters', 'ink', inA(lt, L[0] + .6));
      over += pill(-320, -96, 'you: 11 letters', 'mint', inA(lt, L[1] + .4));
      over += pill(-150, 112, 'the model: 3 pieces', 'violet', inA(lt, L[1] + 2.6));
      over += pill(250, 96, 'one line of Python: 2, every time', 'mint', inA(lt, L[2] + 3), 'check');
      over += pill(250, 130, 'the model: a guess', 'sand', inA(lt, L[2] + 5.4));
      return { links: '', ents: ents, packets: '', over: over };
    },

    phone: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var open = on(1) && lt >= L[1] + 2.4 && !on(3);
      var digs = open ? [['555', 3, 'green'], ['123', 3, 'green'], ['4', 1, 'yellow', true], ['5', 1, 'yellow'], ['6', 1, 'yellow'], ['7', 1, 'yellow']]
        : [['555', 3, 'green'], ['123', 3, 'green'], ['4567', 4, 'green', on(1) && !open && !on(3)]];
      var ents = D.Person({ x: Ph.you.x, y: Ph.you.y, role: 'person', face: 'right', hold: 'phone', highlight: on(1) && !on(2) }) + row(Ph.row[0], Ph.row[1], digs, inA(lt, L[0] + 1.6));
      var over = name(Ph.you, 'You', 'user');
      over += rail('A phone number: three chunks, not ten digits', 'ink', inA(lt, L[0] + .4) * (on(2) ? 0 : 1));
      over += fade(Say({ x: -250, y: -100, text: 'What is the seventh digit?', from: 'none', tail: 'bl', max: 220 }), inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(160, 120, 'unpack the chunk, count along: 4', 'mint', inA(lt, L[1] + 3) * (on(3) ? 0 : 1));
      over += rail('Map it', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1));
      over += pill(236, -100, 'a chunk = a token', 'violet', inA(lt, L[2] + 1));
      over += pill(236, -66, 'a digit inside = a letter inside a token', 'violet', inA(lt, L[2] + 2.6));
      over += rail('Where the picture breaks', 'ink', inA(lt, L[3]));
      over += pill(160, 120, 'you can unpack a chunk', 'mint', inA(lt, L[3] + 1.4), 'check');
      over += pill(160, 154, 'a model cannot open a token', 'danger', inA(lt, L[3] + 3.4), 'x');
      return { links: '', ents: ents, packets: '', over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Gs.f1, Gs.llm, {}), b = D.Connect(Gs.f2, Gs.llm, {}), c = D.Connect(Gs.f3, Gs.llm, {});
      var ans = on(1);
      var ents = D.Model({ x: Gs.llm.x, y: Gs.llm.y, mat: ans ? 'orange' : 'blue' }) +
        D.Form({ x: Gs.f1.x, y: Gs.f1.y, rows: [{ label: 'count', mark: ans ? 'bad' : undefined }, {}], highlight: !ans && lt < L[0] + 4 }) +
        D.Form({ x: Gs.f2.x, y: Gs.f2.y, rows: [{ label: 'reverse', mark: ans ? 'bad' : undefined }, {}], highlight: !ans && lt >= L[0] + 4 && lt < L[0] + 6 }) +
        D.Form({ x: Gs.f3.x, y: Gs.f3.y, rows: [{ label: 'backward', mark: ans ? 'bad' : undefined }, {}], highlight: !ans && lt >= L[0] + 6 && lt < L[0] + 8 });
      var over = name(Gs.llm, 'The model', 'zap') + name(Gs.f1, 'Count the letters', 'file') + name(Gs.f2, 'Reverse a string', 'file') + name(Gs.f3, 'Spell a word backward', 'file');
      over += rail('Which go wrong for the same reason?', 'ink', inA(lt, L[0] + .4));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, L[0] + 9) * (ans ? 0 : 1), 1);
      over += rail('All three: each needs single letters', 'danger', inA(lt, L[1] + .3), 1);
      var pk = ride(a.pts, lt, L[0] + 2, 1, 'msg') + ride(b.pts, lt, L[0] + 4.4, 1, 'msg') + ride(c.pts, lt, L[0] + 6.4, 1, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    numbers: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(N.card, N.app, {});
      var ents = row(N.r1[0], N.r1[1], [['127', 3, 'purple', on(0) && !on(1)]], inA(lt, L[0] + 1)) +
        row(N.r2[0], N.r2[1], [[' 6', 2, 'purple', on(1) && !on(2)], ['77', 2, 'purple', on(1) && !on(2)]], inA(lt, L[1])) +
        fade(D.Card({ x: N.card.x, y: N.card.y, mask: false, highlight: on(2) && !on(3) }) + D.App({ x: N.app.x, y: N.app.y, highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = rail('In GPT-2', 'plain', inA(lt, L[0] + .3));
      over += pill(-200, -90, '"127": 1 token', 'mint', inA(lt, L[0] + 1.4));
      over += pill(-240, 100, '"677": " 6" + "77", 2 tokens', 'danger', inA(lt, L[1] + 1));
      over += fade(name(N.card, 'A test card number') + name(N.app, 'Your code: check digits', 'server'), inA(lt, L[2]));
      over += pill(236, -100, 'digit math, checksums: in code', 'mint', inA(lt, L[2] + 2.4), 'check');
      over += pill(236, -66, 'never in the model', 'danger', inA(lt, L[2] + 4.4), 'x');
      over += pill(-240, 160, '" Payment": ID 26873', 'plain', inA(lt, L[3] + 1.4));
      over += pill(-240, 194, '" payment": ID 9277', 'sand', inA(lt, L[3] + 2.4));
      over += pill(236, 150, 'a capital or a space: a different piece', 'violet', inA(lt, L[3] + 4));
      var pk = ride(a.pts, lt, L[2] + 1.2, 1.2, 'msg');
      return { links: on(2) ? a.svg : '', ents: ents, packets: pk, over: over };
    },

    two: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Tw.card, Tw.vault, {}), b = D.Connect(Tw.card, Tw.stand, {}), c = D.Connect(Tw.doc, Tw.tok, {}), d = D.Connect(Tw.tok, Tw.out, {});
      var pay = inA(lt, L[1]), llm = inA(lt, L[2]);
      var ents = fade(D.Card({ x: Tw.card.x, y: Tw.card.y, mask: false }) + D.Vault({ x: Tw.vault.x, y: Tw.vault.y, highlight: on(1) && lt >= L[1] + 3 && !on(2) }) +
          D.Key({ x: Tw.stand.x, y: Tw.stand.y, highlight: on(1) && lt < L[1] + 3 }), pay) +
        fade(D.Docs({ x: Tw.doc.x, y: Tw.doc.y }) + D.Chunker({ x: Tw.tok.x, y: Tw.tok.y, highlight: on(2) }) + B({ x: Tw.out.x, y: Tw.out.y, n: 2, label: 'pieces', mat: 'purple' }), llm);
      var over = rail('One word, two meanings: tokenization', 'ink', inA(lt, L[0] + .3));
      over += fade(name(Tw.card, 'A card number') + P({ x: -110, y: -100, text: 'A secure vault: the real number', icon: 'lock' }) + name(Tw.stand, 'A stand-in value'), pay);
      over += pill(-290, -130, 'In payments', 'sand', pay);
      over += fade(name(Tw.doc, 'Text', 'file') + name(Tw.tok, 'Tokenizer') + P({ x: Tw.out.x + 14, y: Tw.out.y + 44, text: 'Pieces' }), llm);
      over += pill(160, -130, 'In LLMs', 'violet', llm);
      over += pill(0, 190, 'two unrelated ideas', 'danger', inA(lt, L[2] + 3));
      var pk = ride(a.pts, lt, L[1] + 2.4, 1, 'mine') + ride(b.pts, lt, L[1] + .6, 1, 'msg') + ride(c.pts, lt, L[2] + .6, 1, 'msg') + ride(d.pts, lt, L[2] + 1.8, 1, 'mine');
      return { links: fade(a.svg + b.svg, pay) + fade(c.svg + d.svg, llm), ents: ents, packets: pk, over: over };
    },

    mask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var masked = on(2) && lt >= L[2] + 3.4;
      var a = D.Connect(Mk.card, Mk.tok, {}), b = D.Connect(Mk.tok, Mk.log, {});
      var ents = D.Card({ x: Mk.card.x, y: Mk.card.y, mask: masked, last4: '1111', highlight: masked }) + D.Chunker({ x: Mk.tok.x, y: Mk.tok.y }) +
        fade(D.Ledger({ x: Mk.log.x, y: Mk.log.y, highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(Mk.card, masked ? 'Masked first' : 'A test card number', null, masked ? 'mint' : 'plain') + name(Mk.tok, 'Tokenizer') + fade(name(Mk.log, 'Logs of the provider', 'file'), inA(lt, L[1]));
      over += rail('An LLM token gives no protection', 'ink', inA(lt, L[0] + .3));
      over += pill(-200, -130, '12 pieces, up to 3 digits each', 'plain', inA(lt, L[0] + 2.4));
      over += pill(220, -40, 'still a card number', 'danger', inA(lt, L[0] + 4.4), 'x');
      over += pill(220, 30, 'OpenAI, for example:', 'plain', inA(lt, L[1] + 2));
      over += pill(220, 60, 'abuse-monitoring logs, up to 30 days', 'sand', inA(lt, L[1] + 2));
      over += pill(220, 140, 'mask card numbers before any model call', 'mint', inA(lt, L[2] + 3), 'check');
      var pk = loop(a.pts, lt, L[0] + 1, masked ? -1 : 99, 1.1, masked ? 'msg' : 'poison') + loop(b.pts, lt, L[1] + .4, masked ? -1 : 99, 1.1, 'poison') +
        (masked ? loop(a.pts, lt, L[2] + 3.6, 99, 1.1, 'msg') + loop(b.pts, lt, L[2] + 4.2, 99, 1.1, 'msg') : '');
      return { links: a.svg + (on(1) ? b.svg : ''), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = row(-350, 63, TOK, 1) + fade(D.App({ x: 98, y: 21, highlight: on(1) && !on(2) }), inA(lt, L[1])) + fade(D.Card({ x: 238, y: 105, mask: true, last4: '1111', highlight: on(2) }), inA(lt, L[2]));
      var over = P({ x: -250, y: 120, text: 'Pieces, not letters', tone: 'violet' });
      over += rail('A model that writes essays misses a question for a child: it sees pieces', 'ink', inA(lt, L[0] + .3));
      over += fade(P({ x: 98, y: 80, text: 'Exact work in code', icon: 'server' }), inA(lt, L[1]));
      over += pill(98, -40, 'letter counts, digits, checksums', 'mint', inA(lt, L[1] + 1.4), 'check');
      over += fade(P({ x: 238, y: 158, text: 'Mask before you send', tone: 'mint' }), inA(lt, L[2]));
      over += pill(220, -110, 'an LLM token protects nothing', 'danger', inA(lt, L[2] + 2.4), 'x');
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
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
