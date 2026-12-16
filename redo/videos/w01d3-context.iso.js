/* House 3D frames for "The 4k context trap" (w01d3-context).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a small whiteboard in a meeting room: when it is full, someone wipes the oldest notes, and nobody
   says a word. The board is drawn here: an upright panel with its face along U, on two legs, notes written on its face. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Where did page 1 go?', window: 'The context window', board: 'A small whiteboard', test: 'Make a guess', raise: 'Raise the limit', cost: 'Why not huge?', moral: 'The moral' };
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
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  /* ---------- the whiteboard ----------
     (x, y) is the floor point under the middle of the board (a grid node). The face runs along U, 150 px wide and 92 px
     tall, on legs 30 px long. notes: [{text, gone (0 to 1: how far the wipe has gone)}] from the top line down. */
  var INK = '#211e1b';
  function board(x, y, notes, hi) {
    var L = 30, W = 150, H = 92, by = y - L, s = '', M = 'matrix(1 .5 0 1 ' + x + ' ' + by + ')';
    s += '<g transform="matrix(1 .5 1 -.5 ' + x + ' ' + (y + 2) + ')"><ellipse cx="0" cy="0" rx="' + (W / 2 + 6) + '" ry="9" fill="#6b5236" opacity=".16"/></g>';
    [-W / 2 + 12, W / 2 - 12].forEach(function (a) { s += '<path d="M' + (x + a) + ',' + (by + a / 2) + ' V' + (y + a / 2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; });
    if (hi) s += '<g transform="' + M + '"><rect x="' + (-W / 2 - 7) + '" y="' + (-H - 7) + '" width="' + (W + 14) + '" height="' + (H + 14) + '" rx="8" fill="#e2f2d7" stroke="#9fca7f" stroke-width="1.6"/></g>';
    // the thickness: the same panel 4 px back along V, darker
    s += '<g transform="translate(4 -2)"><g transform="' + M + '"><rect x="' + (-W / 2) + '" y="' + (-H) + '" width="' + W + '" height="' + H + '" rx="3" fill="#c9c1b4" stroke="' + INK + '" stroke-width="1.4"/></g></g>';
    var g = '<rect x="' + (-W / 2) + '" y="' + (-H) + '" width="' + W + '" height="' + H + '" rx="3" fill="#fdfaf5" stroke="' + INK + '" stroke-width="1.6"/>';
    g += '<rect x="' + (-W / 2 + 6) + '" y="-5" width="' + (W - 12) + '" height="5" rx="1.5" fill="#d6ab72" stroke="' + INK + '" stroke-width="1"/>';
    notes.forEach(function (nt, i) {
      var ty = -H + 16 + i * 13, gone = nt.gone || 0;
      if (gone < 1) g += '<text x="' + (-W / 2 + 10) + '" y="' + ty + '" font-size="9.5" font-weight="700" fill="' + (nt.tone || '#2c4a7a') + '" opacity="' + (1 - gone).toFixed(2) + '">' + nt.text + '</text>';
      if (gone > 0 && gone < 1) g += '<rect x="' + (-W / 2 + 6 + gone * (W - 40)) + '" y="' + (ty - 10) + '" width="26" height="13" rx="2" fill="#5d5466" stroke="' + INK + '" stroke-width="1"/>';
    });
    s += '<g transform="' + M + '">' + g + '</g>';
    return s;
  }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), doc: G.docs(-252, 126) };          // you -U(10)-> script -V(10)-> Ollama; the document -V(10)-> script
  var Wn = { doc: G.docs(-252, 84), win: G.budget(-56, -14, 8), llm: G.model(140, -112), gpu: G.gpu(196, 70) };      // document -V(14)-> window (4k) -V(14)-> Ollama
  var Bd = { o: { x: -84, y: 56 }, you: G.person(-280, 0), wiper: G.person(56, 14) };
  var Ts = { cards: G.chunks(-140, 14, 6), llm: G.model(126, -119) };                                                // the document as cards -V(19)-> Ollama
  var Rz = { doc: G.docs(-252, 84), win: G.budget(-56, -14, 16), llm: G.model(140, -112) };                          // document -V(14)-> window (32k) -V(14)-> Ollama
  var CARD = function (cut, fact) {
    var cs = [];
    for (var i = 0; i < 6; i++) cs.push({ c: i === 0 ? 'green' : 'blue', n: i + 1, lit: i === 0 && fact, dim: i === 0 && cut, mark: i === 0 && cut ? 'bad' : (i === 0 && fact ? 'ok' : undefined) });
    return cs;
  };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' }), d = D.Connect(A.doc, A.app, {});
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right' }) + D.App({ x: A.app.x, y: A.app.y }) +
        D.Model({ x: A.llm.x, y: A.llm.y, mat: on(1) ? 'orange' : 'blue', highlight: on(1) && !on(2) }) + D.Docs({ x: A.doc.x, y: A.doc.y, count: 30, highlight: on(0) && !on(1) });
      var over = name(A.you, 'You', 'user') + name(A.app, 'Your script') + name(A.llm, 'Ollama', 'zap') + name(A.doc, 'Fee schedule: 30 pages', 'file');
      over += chat(-290, -110, 'What is the fee on page 1?', 'ask', inA(lt, L[0] + 2));
      over += chat(150, -120, 'A sure answer about page 1.', 'bad', inA(lt, L[1] + .4));
      over += pill(150, -72, 'sure, and wrong', 'danger', inA(lt, L[1] + 3), 'x');
      over += rail('So where did page 1 go?', 'ink', inA(lt, L[2]));
      var pk = ride(d.pts, lt, L[0] + .4, 1.2, 'msg') + ride(b.pts, lt, L[0] + 2.6, 1.2, 'req') + ride(b.pts, lt, L[1], 1.1, 'back', true);
      return { links: a.svg + b.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    window: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Wn.doc, Wn.win, {}), b = D.Connect(Wn.win, Wn.llm, {});
      var full = on(3);
      var parts = full ? [{ n: 6, label: 'the last pages', mat: 'blue' }, { n: 2, label: 'question', mat: 'green' }] : [{ n: 3, label: 'text', mat: 'blue' }];
      var ents = D.Docs({ x: Wn.doc.x, y: Wn.doc.y, count: 30, highlight: on(3) }) + D.Budget({ x: Wn.win.x, y: Wn.win.y, cap: 8, parts: parts, highlight: on(0) && !on(2) }) +
        D.Model({ x: Wn.llm.x, y: Wn.llm.y }) + fade(D.Gpu({ x: Wn.gpu.x, y: Wn.gpu.y, memory: [{ f: .6, mat: 'purple' }], highlight: on(2) && !on(3) }), on(2) ? 1 : 0);
      var over = name(Wn.doc, '30 pages', 'file') + P({ x: 44, y: 42, text: on(1) ? 'Context window: 4k tokens' : 'Context window', icon: 'file', tone: on(1) ? 'sand' : 'plain' }) + name(Wn.llm, 'Ollama', 'zap');
      over += pill(-200, -150, 'all the text that one call can hold', 'plain', inA(lt, L[0] + .4));
      over += pill(-200, -118, 'its size: the context length, in tokens', 'violet', inA(lt, L[0] + 3.4));
      over += pill(250, -10, 'below 24 GB of GPU memory: 4k (4,096)', 'sand', inA(lt, L[1] + 1));
      over += fade(name(Wn.gpu, 'From 24 GB: 32k (the 32 GB test Mac)', 'zap'), inA(lt, L[2] + .6));
      over += pill(-150, 170, '30 pages do not fit in 4,096 tokens', 'danger', inA(lt, L[3] + .3), 'x');
      var pk = loop(a.pts, lt, L[3], 99, 1.2, 'msg') + loop(b.pts, lt, L[3] + .8, 99, 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    board: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var w = cl((lt - L[0] - 3.2) / 1.6), w2 = cl((lt - L[0] - 4.6) / 1.6);
      var notes = [{ text: 'page 1: late fees', gone: w, tone: '#2f7a3b' }, { text: 'page 2', gone: w2 }, { text: 'page 3' }, { text: 'page 4' }, { text: 'page 5' }];
      if (lt >= L[0] + 6.4) notes = [{ text: 'page 3' }, { text: 'page 4' }, { text: 'page 5' }, { text: 'page 6' }, { text: 'question', tone: '#c0392b' }];
      var ents = D.Person({ x: Bd.you.x, y: Bd.you.y, role: 'person', face: 'right', highlight: on(1) && !on(2) }) + board(Bd.o.x, Bd.o.y, notes, on(2) && !on(3)) +
        D.Person({ x: Bd.wiper.x, y: Bd.wiper.y, role: 'person', shirt: 'yellow', face: 'left', highlight: on(0) && lt >= L[0] + 3 && !on(1) });
      var over = name(Bd.you, 'The meeting', 'user') + name(Bd.wiper, 'Someone wipes', 'user') + P({ x: Bd.o.x, y: Bd.o.y + 70, text: 'A small whiteboard', tone: 'plain' });
      over += pill(-200, -150, 'full? wipe the oldest notes', 'sand', inA(lt, L[0] + 3));
      over += pill(-200, -118, 'nobody says a word', 'danger', inA(lt, L[1] + .3), 'x');
      over += pill(250, -60, 'the board = the context window', 'violet', inA(lt, L[2] + .8));
      over += pill(250, -28, 'the oldest notes = page 1', 'violet', inA(lt, L[2] + 2.6));
      over += pill(250, 4, 'the silent wipe = the cut by Ollama', 'violet', inA(lt, L[2] + 4.2));
      over += pill(220, 150, 'answers from what is left, just as sure', 'sand', inA(lt, L[3] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    test: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cut = on(2), b = D.Connect(Ts.cards, Ts.llm, {});
      var ents = D.Chunks({ x: Ts.cards.x, y: Ts.cards.y, cards: CARD(cut, true), highlight: on(0) && !on(1) }) + D.Model({ x: Ts.llm.x, y: Ts.llm.y, mat: cut ? 'orange' : 'blue' });
      var over = name(Ts.cards, 'A long document, top first', 'file') + name(Ts.llm, 'Ollama, at 4k', 'zap');
      over += pill(-300, -40, 'the fact: at the very top', 'mint', inA(lt, L[0] + 1.4));
      over += pill(160, 60, 'the question: at the end', 'plain', inA(lt, L[0] + 3.6));
      over += rail('On the default 4k, what does the model say? Pause, and make a guess.', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(-276, -8, 'llamacpp runner: cut, with no error', 'danger', inA(lt, L[2] + .6), 'x');
      over += chat(220, -170, 'A sure answer, without the fact.', 'bad', inA(lt, L[2] + 1.8));
      over += pill(160, 110, 'tokens sent: far more than 4k', 'sand', inA(lt, L[3] + 1.6));
      over += pill(160, 142, 'tokens the model read: 4k', 'danger', inA(lt, L[3] + 3.6));
      var pk = loop(b.pts, lt, L[0] + 3.6, 99, 1.3, 'msg');
      return { links: b.svg, ents: ents, packets: pk, over: over };
    },
    raise: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var big = on(4), lay = big ? Rz : Wn, cap = big ? 16 : 8;
      var a = D.Connect(lay.doc, lay.win, {}), b = D.Connect(lay.win, lay.llm, {});
      var parts = big ? [{ n: 2, label: 'page 1', mat: 'green' }, { n: 10, label: 'pages 2 to 30', mat: 'blue' }, { n: 2, label: 'question', mat: 'green' }] : [{ n: 6, label: 'the last pages', mat: 'blue' }, { n: 2, label: 'question', mat: 'green' }];
      var ents = D.Docs({ x: lay.doc.x, y: lay.doc.y, count: 30 }) + D.Budget({ x: lay.win.x, y: lay.win.y, cap: cap, parts: parts, highlight: big }) + D.Model({ x: lay.llm.x, y: lay.llm.y, glow: big });
      var over = name(lay.doc, '30 pages', 'file') + P({ x: -56, y: big ? 70 : 42, text: big ? 'Context window: 32k' : 'Context window: 4k', icon: 'file', tone: big ? 'mint' : 'sand' }) + name(lay.llm, 'Ollama', 'zap');
      over += rail('Raise the limit, best first', 'ink', inA(lt, L[0]));
      over += pill(-200, -150, '1  Ollama app: Settings, the context length slider', 'plain', inA(lt, L[1] + .3));
      over += pill(-200, -118, '2  OLLAMA_CONTEXT_LENGTH=32768, then restart Ollama', 'plain', inA(lt, L[2] + .3));
      over += pill(-200, -86, '3  /api/chat: "options": {"num_ctx": 32768}', 'plain', inA(lt, L[3] + .3));
      over += pill(250, 60, 'the OpenAI-style API: no such field', 'danger', inA(lt, L[3] + 4), 'x');
      over += chat(260, -10, 'Found it: the fact from page 1.', 'good', inA(lt, L[4] + 2));
      var pk = big ? loop(a.pts, lt, L[4], 99, 1.2, 'msg') + loop(b.pts, lt, L[4] + .8, 99, 1.2, 'msg') : '';
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    cost: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Rz.doc, Rz.win, {}), b = D.Connect(Rz.win, Rz.llm, {});
      var f = .2 + .25 * cl((lt - L[0] - 1) / 2);
      var ents = D.Docs({ x: Rz.doc.x, y: Rz.doc.y, count: 30 }) + D.Budget({ x: Rz.win.x, y: Rz.win.y, cap: 16, parts: [{ n: 14, label: 'the whole prompt', mat: 'blue' }] }) +
        D.Model({ x: Rz.llm.x, y: Rz.llm.y }) + D.Gpu({ x: 252, y: 0, memory: [{ f: .45, mat: 'purple' }, { f: f, mat: 'orange' }], highlight: on(0) && !on(1) });
      var over = name(Rz.doc, '30 pages', 'file') + P({ x: -56, y: 70, text: 'Context window: 32k', icon: 'file', tone: 'mint' }) + name(Rz.llm, 'Ollama', 'zap') +
        name(G.gpu(252, 0), 'GPU memory: weights + window data', 'zap');
      over += rail('So why not set it huge?', 'ink', inA(lt, L[0]));
      over += pill(-200, -150, 'a bigger window uses more memory', 'sand', inA(lt, L[0] + 1.6));
      over += pill(-200, -118, '32k: this course', 'mint', inA(lt, L[1] + .3));
      over += pill(-200, -86, 'agents, coding tools: at least 64k', 'violet', inA(lt, L[1] + 2.6));
      over += pill(250, 110, 'check: the CONTEXT column of ollama ps', 'plain', inA(lt, L[2] + .3), 'eye');
      over += pill(-112, 190, 'Check the context size before you trust an answer about long text.', 'ink', inA(lt, L[3] + .4));
      return { links: a.svg + b.svg, ents: ents, packets: loop(b.pts, lt, 0, 99, 1.3, 'msg'), over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Rz.doc, Rz.win, {}), b = D.Connect(Rz.win, Rz.llm, {});
      var ents = D.Docs({ x: Rz.doc.x, y: Rz.doc.y, count: 30 }) + D.Budget({ x: Rz.win.x, y: Rz.win.y, cap: 16, parts: [{ n: 2, label: 'page 1', mat: 'green' }, { n: 10, label: 'pages 2 to 30', mat: 'blue' }, { n: 2, label: 'question', mat: 'green' }], highlight: on(1) && !on(2) }) +
        D.Model({ x: Rz.llm.x, y: Rz.llm.y });
      var over = name(Rz.doc, '30 pages', 'file') + P({ x: -56, y: 70, text: 'Context window: 32k', icon: 'file', tone: 'mint' }) + name(Rz.llm, 'Ollama', 'zap');
      over += rail('Page 1: cut in silence, to fit 4k tokens', 'ink', inA(lt, L[0] + 1.4));
      over += pill(250, 4, 'check: ollama ps, CONTEXT', 'plain', inA(lt, L[1] + .3), 'eye');
      over += pill(250, 36, 'raise it before long text', 'mint', inA(lt, L[1] + 2.4));
      over += pill(100, 150, 'print: input tokens next to the context size', 'violet', inA(lt, L[2] + .4));
      over += pill(100, 182, 'next: Prompts and context in one picture', 'sand', inA(lt, L[3] + .4));
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'msg') + loop(b.pts, lt, L[1] + .8, 99, 1.2, 'msg');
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
