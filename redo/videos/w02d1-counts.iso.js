/* House 3D frames for "Token counts, and what they cost" (w02d1-counts).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Tokens are Bricks along V, as in "How a tokenizer learns its pieces". The analogy is a taxi meter: the trip is your
   text, the meter is the tokenizer, a tick is a token and the price per tick is the price per token. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say, B = D.Brick;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'One reply, two languages', split: 'A few long pieces, many short ones', family: 'A token is a token?', meter: 'A taxi meter', count: 'Count with the model you ship', four: 'Tokens set four things', math: 'Make a guess', moral: 'The moral' };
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
  function row(x0, y0, toks, a, k) {
    var s = '', p = 0;
    toks.forEach(function (t, i) {
      if (k != null && i >= k) return;
      var c = G.move(x0, y0, 'V', 2 * p + t[1]); s += B({ x: c[0], y: c[1], n: t[1], label: t[0], mat: t[2] || 'yellow', highlight: t[3] }); p += t[1];
    });
    return fade(s, a == null ? 1 : a);
  }
  // how many bricks of a row show at time lt, one every dt seconds from t0
  function upto(lt, t0, n, dt) { return lt < t0 ? 0 : Math.min(n, 1 + Math.floor((lt - t0) / dt)); }

  // layouts (top-face centres on grid nodes)
  var A = { en: G.person(-238, -63), bn: G.person(-238, 91), app: G.app(-84, 14), llm: G.model(56, -56) };   // en -U(11)-> app <-V(11)- bn; app -V(10)-> model
  var EN = [['Your', 2], [' bill', 2], [' is due', 2], [' on', 1], [' Friday.', 3]];                         // 10 studs, 5 pieces
  var BN = []; for (var i = 0; i < 12; i++) BN.push(['', 1, 'orange']);                                       // 12 studs, 12 pieces
  var Rw = { en: [-336, 28], bn: [-266, 63] };                                                                // bn starts 5 cells along U from en
  var F = { doc: G.docs(-266, 7), old: G.chunker(-154, -49), nw: G.chunker(-154, 63), coins: G.coins(-42, 7, 2) }; // doc -V(8)-> old -U(8)-> coins; doc -U(8)-> new -V(8)-> coins
  var M = { doc: G.docs(-266, -7), meter: G.gauge(-154, 49), fare: G.coins(-42, -7, 1) };                   // trip -U(8)-> meter -V(8)-> fare
  var C = { app: G.app(-112, 14), ol: G.model(-252, -56), cl: G.tool(28, -56), tk: G.tool(28, 84), gpt: G.model(-252, 84) }; // a diamond, 10 cells each
  var T4 = { tok: G.brick(-112, 14, 3), coins: G.coins(-252, -56, 2), watch: G.stopwatch(28, -56), gate: G.gate(28, 84), win: G.budget(-252, 84, 8) };
  var Mt = { app: G.app(-266, 21), llm: G.model(-140, -42), rc: G.receipt(-14, 21) };                         // app -V(9)-> model -U(9)-> receipt

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.app, A.en, {}), b = D.Connect(A.app, A.bn, {}), c = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.Person({ x: A.en.x, y: A.en.y, role: 'customer', face: 'right' }) + D.Person({ x: A.bn.x, y: A.bn.y, role: 'customer', face: 'right', shirt: 'yellow' }) +
        D.App({ x: A.app.x, y: A.app.y, highlight: on(0) && !on(1) }) + D.Model({ x: A.llm.x, y: A.llm.y });
      var over = name(A.en, 'Customer, English', 'user') + name(A.bn, 'Customer, Bengali', 'user') + name(A.app, 'PayRiver bot', 'server') + name(A.llm, 'The model', 'zap');
      over += fade(Say({ x: -238, y: -132, text: 'Your bill is due on Friday.', from: 'bot', tail: 'bl', max: 260 }), inA(lt, L[0] + 2.2));
      over += pill(-90, 150, 'the same reply, in Bengali', 'sand', inA(lt, L[0] + 4.6));
      over += rail('Same meaning. Same model. Same cost?', 'ink', inA(lt, L[1]));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, L[1] + 3.4), 1);
      var pk = ride(c.pts, lt, L[0] + .4, 1.1, 'req') + ride(c.pts, lt, L[0] + 1.6, 1.1, 'back', true) + ride(a.pts, lt, L[0] + 2.4, 1.1, 'back') + ride(b.pts, lt, L[0] + 4.4, 1.1, 'back');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    split: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var nE = upto(lt, L[0] + .6, EN.length, .35), nB = upto(lt, L[0] + 3, BN.length, .2);
      var ents = row(Rw.en[0], Rw.en[1], EN, 1, nE) + row(Rw.bn[0], Rw.bn[1], BN, 1, nB);
      var over = pill(-300, -66, 'English: 5 long pieces', 'mint', inA(lt, L[0] + 1.4)) + pill(-150, 120, 'Bengali: 12 short pieces', 'sand', inA(lt, L[0] + 4.6));
      over += pill(-150, 154, 'pieces drawn as an example', 'plain', inA(lt, L[0] + 5.4));
      over += rail('Tokenizers learn from mostly English text', 'ink', inA(lt, L[1] + .4));
      over += pill(236, -90, '2026 preprint, not yet peer reviewed', 'plain', inA(lt, L[2] + .3));
      over += pill(236, -56, 'Indian languages, older OpenAI tokenizer', 'plain', inA(lt, L[2] + 2.4));
      over += pill(236, -22, '8 times the tokens of English', 'danger', inA(lt, L[2] + 5.4));
      over += pill(236, 24, '100 English tokens: about 800', 'sand', inA(lt, L[3] + .3));
      over += pill(236, 58, 'newer multilingual tokenizers:', 'mint', inA(lt, L[3] + 3.4));
      over += pill(236, 88, 'about 3/4 of the extra cost gone', 'mint', inA(lt, L[3] + 3.4));
      over += pill(236, 140, 'Hindi or Bengali users? Measure first.', 'violet', inA(lt, L[4] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },

    family: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(F.doc, F.old, {}), b = D.Connect(F.doc, F.nw, {}), c = D.Connect(F.old, F.coins, {}), d = D.Connect(F.nw, F.coins, {});
      var big = on(4);
      var ents = D.Docs({ x: F.doc.x, y: F.doc.y }) + D.Chunker({ x: F.old.x, y: F.old.y, highlight: on(2) && !on(3) }) +
        fade(D.Chunker({ x: F.nw.x, y: F.nw.y, highlight: on(2) && !on(4) }), inA(lt, L[1])) +
        D.Coins({ x: F.coins.x, y: F.coins.y, stacks: big ? [4, 6] : [4, 4], highlight: big });
      var over = name(F.doc, 'The same text', 'file') + name(F.old, 'Older Claude tokenizer') + fade(name(F.nw, 'Opus 4.7 and later'), inA(lt, L[1])) + P({ x: F.coins.x + 84, y: F.coins.y + 28, text: big ? 'A bigger bill' : 'The bill', icon: 'chart', tone: big ? 'danger' : 'plain' });
      over += rail('A token is a token? Count once, use it everywhere?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      over += rail('Each family counts differently, and so can two versions', 'ink', inA(lt, L[1] + .3));
      over += pill(240, -60, 'about 30% more tokens (Anthropic)', 'sand', inA(lt, L[2] + 3));
      over += pill(240, -26, 'one long text: 1.46 times (Simon Willison)', 'sand', inA(lt, L[3] + .3));
      over += pill(240, 8, 'the same list price', 'plain', inA(lt, L[3] + 4));
      over += pill(240, 60, 'same price per token, more tokens', 'danger', inA(lt, L[4] + .3));
      var pk = ride(a.pts, lt, L[2] + .4, 1, 'msg') + ride(b.pts, lt, L[2] + 1.4, 1, 'msg') + loop(c.pts, lt, L[3], L[4] + 6, 1.2, 'mine') + loop(d.pts, lt, L[3] + .4, L[4] + 6, .8, 'mine');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])) + c.svg + fade(d.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    meter: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.doc, M.meter, {}), b = D.Connect(M.meter, M.fare, {});
      var nw = on(1), tick = nw ? .4 : .7, v = cl((lt - L[0]) / 14) * (nw ? .78 : .55);
      var ents = D.Docs({ x: M.doc.x, y: M.doc.y, highlight: on(2) && lt < L[2] + 2 }) + D.Gauge({ x: M.meter.x, y: M.meter.y, value: v, highlight: (on(1) && !on(2)) || (on(3)) }) +
        D.Coins({ x: M.fare.x, y: M.fare.y, stacks: [nw ? 7 : 4] });
      var over = name(M.doc, 'The trip', 'file') + name(M.meter, nw ? 'A new meter' : 'The meter', 'clock', nw ? 'sand' : 'plain') + name(M.fare, nw ? 'A bigger fare' : 'The fare', 'chart', nw ? 'danger' : 'plain');
      over += rail('A taxi meter: a fixed price for each tick', 'ink', inA(lt, L[0] + .4) * (on(1) ? 0 : 1));
      over += rail('Same trip, more ticks, same price per tick', 'sand', inA(lt, L[1] + .3) * (on(2) ? 0 : 1));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]));
      var MAP = [['the trip = your text', L[2] + 1.6], ['the meter = the tokenizer', L[2] + 3.4], ['a tick = a token', L[2] + 5], ['price per tick = price per token', L[2] + 6.4], ['new meter = newer tokenizer', L[3] + .3]];
      MAP.forEach(function (m, i) { over += pill(236, -96 + i * 36, m[0], 'violet', inA(lt, m[1])); });
      var pk = loop(a.pts, lt, L[0] + .8, 99, tick * 3, 'msg') + loop(b.pts, lt, L[0] + 1.4, 99, tick * 3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    count: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.app, C.ol, { heads: 'both' }), b = D.Connect(C.app, C.cl, { heads: 'both' }), c = D.Connect(C.app, C.tk, { heads: 'both' }), d = D.Connect(C.app, C.gpt, { heads: 'both' });
      var s2 = on(2), s3 = on(3);
      var ents = D.App({ x: C.app.x, y: C.app.y, highlight: on(1) && !on(2) }) + fade(D.Model({ x: C.ol.x, y: C.ol.y, highlight: s2 && lt < L[2] + 4 }), inA(lt, L[2])) +
        fade(D.Tool({ x: C.cl.x, y: C.cl.y, mat: 'blue', highlight: s2 && lt >= L[2] + 4 && !s3 }), inA(lt, L[2] + 4)) +
        fade(D.Tool({ x: C.tk.x, y: C.tk.y, highlight: s3 && lt < L[3] + 3.4 }), inA(lt, L[3])) + fade(D.Model({ x: C.gpt.x, y: C.gpt.y, highlight: s3 && lt >= L[3] + 3.4 && !on(4) }), inA(lt, L[3] + 3.4));
      var over = name(C.app, 'Your code', 'server') + fade(name(C.ol, 'Ollama: usage in each response', 'zap'), inA(lt, L[2])) +
        fade(name(C.cl, 'Claude: count_tokens, free'), inA(lt, L[2] + 4)) + fade(name(C.tk, 'older OpenAI: tiktoken, offline'), inA(lt, L[3])) +
        fade(name(C.gpt, 'GPT-6: usage after each call', 'zap'), inA(lt, L[3] + 3.4));
      over += rail('Rule of thumb, English: about 4 characters per token', 'plain', inA(lt, L[0] + .4) * (on(1) ? 0 : 1));
      over += rail('For a budget or a limit: count with the model you ship', 'ink', inA(lt, L[1]));
      over += pill(250, 30, 'hidden tokens: role markers', 'sand', inA(lt, L[4] + .3));
      over += pill(250, 64, 'like the fixed charge of a fare', 'violet', inA(lt, L[4] + 5.4));
      over += pill(250, 116, 'two tools, two counts', 'danger', inA(lt, L[5] + .3));
      over += pill(250, 150, 'compare counts from one tool only', 'mint', inA(lt, L[5] + 3), 'check');
      var pk = ride(a.pts, lt, L[2] + .6, 1, 'req') + ride(b.pts, lt, L[2] + 4.4, 1, 'req') + ride(c.pts, lt, L[3] + .4, 1, 'req') + ride(d.pts, lt, L[3] + 3.8, 1, 'req');
      return { links: fade(a.svg, inA(lt, L[2])) + fade(b.svg, inA(lt, L[2] + 4)) + fade(c.svg, inA(lt, L[3])) + fade(d.svg, inA(lt, L[3] + 3.4)), ents: ents, packets: pk, over: over };
    },

    four: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T4.tok, T4.coins, {}), b = D.Connect(T4.tok, T4.watch, {}), c = D.Connect(T4.tok, T4.gate, {}), d = D.Connect(T4.tok, T4.win, {});
      var hi = on(4) ? 4 : on(3) ? 3 : on(2) ? 2 : on(1) ? 1 : 0;
      var ents = B({ x: T4.tok.x, y: T4.tok.y, n: 3, label: 'tokens', mat: 'yellow', highlight: hi === 0 }) +
        fade(D.Coins({ x: T4.coins.x, y: T4.coins.y, stacks: [2, 7], highlight: hi === 1 }), inA(lt, L[1])) +
        fade(D.Budget({ x: T4.win.x, y: T4.win.y, cap: 8, parts: [{ n: 5, label: 'input', mat: 'blue' }, { n: 2, label: 'output', mat: 'green' }], highlight: hi === 2 }), inA(lt, L[2])) +
        fade(D.Gate({ x: T4.gate.x, y: T4.gate.y, state: 'closed', highlight: hi === 3 }), inA(lt, L[3])) +
        fade(D.Stopwatch({ x: T4.watch.x, y: T4.watch.y, highlight: hi === 4 }), inA(lt, L[4]));
      var over = rail('Tokens set four things', 'ink', inA(lt, L[0] + .4));
      over += fade(name(T4.coins, 'Price: per million, in and out', 'chart'), inA(lt, L[1]));
      over += pill(-252, -130, 'output: about 5 times input', 'sand', inA(lt, L[1] + 4.4));
      over += fade(name(T4.win, 'Context window: input + output'), inA(lt, L[2]));
      over += fade(name(T4.gate, 'max_tokens: caps the output', 'check'), inA(lt, L[3]));
      over += pill(28, 182, 'hidden thinking counts too', 'sand', inA(lt, L[3] + 3.4));
      over += pill(T4.watch.x + 118, T4.watch.y + 4, 'Speed: one token at a time', 'plain', inA(lt, L[4]), 'clock');
      var pk = (on(1) ? ride(a.pts, lt, L[1] + .2, 1, 'mine') : '') + ride(d.pts, lt, L[2] + .2, 1, 'mine') + ride(c.pts, lt, L[3] + .2, 1, 'mine') + loop(b.pts, lt, L[4] + .2, 99, .9, 'mine');
      return { links: fade(a.svg, inA(lt, L[1])) + fade(b.svg, inA(lt, L[4])) + fade(c.svg, inA(lt, L[3])) + fade(d.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },

    math: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Mt.app, Mt.llm, {}), b = D.Connect(Mt.llm, Mt.rc, {});
      var ents = D.App({ x: Mt.app.x, y: Mt.app.y, highlight: on(4) }) + D.Model({ x: Mt.llm.x, y: Mt.llm.y }) +
        fade(D.Receipt({ x: Mt.rc.x, y: Mt.rc.y, lines: 3, total: on(3) ? '$0.0035' : '', highlight: on(2) && !on(4) }), inA(lt, L[2]));
      var over = name(Mt.app, 'Your bot', 'server') + name(Mt.llm, 'The model', 'zap') + fade(name(Mt.rc, 'One request'), inA(lt, L[2]));
      over += rail('Example prices: $1 per million in, $5 per million out', 'plain', inA(lt, L[0] + .6));
      over += pill(236, -110, '2,000 tokens in', 'plain', inA(lt, L[1] + .3));
      over += pill(236, -76, '300 tokens out', 'plain', inA(lt, L[1] + 2.4));
      over += rail('Which side costs more? Pause, and make a guess.', 'violet', inA(lt, L[1] + 4.4) * (on(2) ? 0 : 1), 1);
      over += pill(236, -30, 'input: $0.002', 'plain', inA(lt, L[2] + .6));
      over += pill(236, 4, 'output: $0.0015', 'sand', inA(lt, L[2] + 2.6));
      over += pill(236, 38, '300 tokens, almost the cost of 2,000', 'sand', inA(lt, L[2] + 5));
      over += pill(236, 90, 'per request: $0.0035', 'ink', inA(lt, L[3] + .4));
      over += pill(236, 124, '100,000 a day: $350 a day', 'danger', inA(lt, L[3] + 4));
      over += pill(-252, 130, 'long system prompt: paid on every call', 'violet', inA(lt, L[4] + 2.4));
      var pk = ride(a.pts, lt, L[1] + .3, 1.2, 'req') + ride(b.pts, lt, L[1] + 2.4, 1.2, 'back') + loop(a.pts, lt, L[4] + 2, 99, .9, 'msg');
      return { links: a.svg + fade(b.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.doc, M.meter, {}), b = D.Connect(M.meter, M.fare, {});
      var ents = D.Docs({ x: M.doc.x, y: M.doc.y }) + D.Gauge({ x: M.meter.x, y: M.meter.y, value: .7, highlight: on(2) }) + D.Coins({ x: M.fare.x, y: M.fare.y, stacks: [7] });
      var over = name(M.doc, 'Your text', 'file') + name(M.meter, 'The tokenizer', 'clock') + name(M.fare, 'The bill', 'chart');
      over += rail('Same reply, every language, every model: the same cost? No.', 'ink', inA(lt, L[0] + .4));
      over += pill(236, -40, 'think in tokens, not words', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(236, -6, 'count with the model you ship', 'mint', inA(lt, L[1] + 2.4), 'check');
      over += pill(236, 28, 'compare counts from one tool', 'mint', inA(lt, L[1] + 4.4), 'check');
      over += pill(236, 90, 'same price per tick, more ticks, a bigger fare', 'violet', inA(lt, L[2] + .4));
      var pk = loop(a.pts, lt, .6, 99, 1.2, 'msg') + loop(b.pts, lt, 1.2, 99, 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
