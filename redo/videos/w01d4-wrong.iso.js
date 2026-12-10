/* House 3D frames for "Where RAG goes wrong, and how to debug it" (w01d4-wrong).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a restaurant: when a dish comes out wrong, read the ticket that the cook got before you blame the cook.
   The ticket is the library's Receipt; the waiter and the cook are Person figures. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'I do not know', ticket: 'Read the ticket', miss: 'A retrieval miss', five: 'Five faults', guess: 'Make a guess', order: 'The debug order', fixes: 'Measured fixes', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), db: G.vdb(-224, 112) };           // customer -U(10)-> bot -V(10)-> model; database -V(8)-> bot
  var Tk = { diner: G.person(-308, -42), waiter: G.person(-168, 28), slip: G.receipt(-28, -42), cook: G.person(112, 28) };  // U, V, U
  var Ms = { cards: G.chunks(-224, 56, 4), fun: G.funnel(-84, -14), llm: G.model(56, 56) };                         // ranked chunks -V(10)-> top-k -U(10)-> model
  var Fv = { docs: G.docs(-308, -28), db: G.vdb(-168, 42), form: G.form(-28, -28), llm: G.model(112, 42) };        // U, V, U
  var Gq = { cust: G.person(-280, 0), db: G.vdb(-140, 70), lens: G.lens(-140, -70), doc: G.docs(0, 0) };            // a diamond: meaning below, keywords above
  var Od = { lens: G.lens(-280, 0), sign: G.signpost(-140, 70), db: G.vdb(0, 0), form: G.form(0, 140) };          // print -U-> the check -V-> search, -U-> prompt
  var Fx = { cards: G.chunks(-210, 35, 3), odds: G.odds(140, 14, 3, 4, 'U') };   // the failures: a falling row, along U

  function shop(lt, L, o) {
    var a = D.Connect(A.cust, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' }), d = D.Connect(A.db, A.app, {});
    var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiA }) +
      D.Model({ x: A.llm.x, y: A.llm.y, highlight: o.hiM }) + D.VectorDB({ x: A.db.x, y: A.db.y, highlight: o.hiD, hit: o.hit ? ['#9fd28f'] : null });
    var over = name(A.cust, 'A customer', 'user') + name(A.app, 'Support assistant') + name(A.llm, 'The model', 'zap') + name(A.db, 'Vector database', 'server');
    return { a: a, b: b, d: d, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var s = shop(lt, L, { hiD: on(1) && lt < L[1] + 3, hiA: on(2) && !on(3), hit: on(1) });
      var over = s.over;
      over += chat(-210, -112, 'I was charged twice. When do I get my money back?', 'ask', inA(lt, L[0] + .3));
      over += chat(170, -120, 'I do not know.', 'bad', inA(lt, L[1] + .3));
      over += pill(120, 170, 'the refund doc is in the database', 'mint', inA(lt, L[1] + 2.6), 'check');
      over += pill(210, 40, 'prompt: + “Be accurate.”', 'sand', inA(lt, L[2] + 2));
      over += pill(210, 72, 'nothing changes', 'danger', inA(lt, L[2] + 4), 'x');
      over += rail('So where is the fault?', 'ink', inA(lt, L[3]));
      var pk = ride(s.a.pts, lt, L[0] + 1.6, 1.1, 'req') + ride(s.b.pts, lt, L[0] + 3, 1.1, 'req') + ride(s.b.pts, lt, L[1], 1, 'back', true);
      return { links: s.a.svg + s.b.svg + s.d.svg, ents: s.ents, packets: pk, over: over };
    },

    ticket: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Tk.diner, Tk.waiter, {}), b = D.Connect(Tk.waiter, Tk.slip, {}), c = D.Connect(Tk.slip, Tk.cook, {});
      var ents = D.Person({ x: Tk.diner.x, y: Tk.diner.y, role: 'person', face: 'right' }) +
        D.Person({ x: Tk.waiter.x, y: Tk.waiter.y, role: 'person', shirt: 'green', face: 'right', highlight: on(3) && lt < L[3] + 3 }) +
        D.Receipt({ x: Tk.slip.x, y: Tk.slip.y, lines: 3, total: 'soup', highlight: on(1) && !on(3) || lt >= L[3] + 3 && !on(4) }) +
        D.Person({ x: Tk.cook.x, y: Tk.cook.y, role: 'person', shirt: 'orange', face: 'left', highlight: on(4) });
      var over = name(Tk.diner, 'A diner', 'user') + name(Tk.waiter, 'The waiter', 'user') + name(Tk.slip, 'The ticket', 'file') + name(Tk.cook, 'The cook', 'user');
      over += chat(-250, -150, 'This is the wrong dish.', 'ask', inA(lt, L[0] + .6));
      over += pill(240, -150, 'first, read the ticket', 'mint', inA(lt, L[1] + .3), 'eye');
      over += pill(240, -118, 'ticket wrong: the waiter', 'sand', inA(lt, L[2] + .3));
      over += pill(240, -86, 'ticket right: look at the cook', 'sand', inA(lt, L[2] + 2.6));
      over += pill(-200, 150, 'the ticket = the chunks in the prompt', 'violet', inA(lt, L[3] + .6));
      over += pill(-200, 182, 'the waiter = the search', 'violet', inA(lt, L[3] + 2.6));
      over += pill(-200, 214, 'the cook = the model', 'violet', inA(lt, L[3] + 4.2));
      over += pill(240, 150, 'A perfect cook cannot fix a wrong ticket.', 'ink', inA(lt, L[4] + .3));
      var pk = ride(a.pts, lt, L[0] + 1.4, 1, 'req') + ride(b.pts, lt, L[0] + 2.6, 1, 'msg') + ride(c.pts, lt, L[0] + 3.8, 1, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    miss: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Ms.cards, Ms.fun, {}), b = D.Connect(Ms.fun, Ms.llm, {});
      var cut = lt >= L[0] + 3.2;
      var cards = [{ c: 'orange', n: 1, lit: cut }, { c: 'blue', n: 2, lit: cut }, { c: 'green', n: 3, mark: cut ? 'bad' : undefined, dim: cut }, { c: 'blue', n: 4, dim: cut }];
      var ents = D.Chunks({ x: Ms.cards.x, y: Ms.cards.y, cards: cards, highlight: on(0) && !cut }) + D.Funnel({ x: Ms.fun.x, y: Ms.fun.y, in: 4, out: 2, highlight: cut && !on(1) }) +
        D.Model({ x: Ms.llm.x, y: Ms.llm.y, highlight: on(1) && !on(2) });
      var over = name(Ms.cards, 'Ranked: the refund doc is 3rd', 'file') + name(Ms.fun, 'top-k = 2') + name(Ms.llm, 'The model', 'zap');
      over += pill(-210, -150, 'the code drops the 3rd chunk', 'danger', inA(lt, L[1] + .3), 'x');
      over += pill(-210, -118, 'the model reads: late fee, cutoff', 'plain', inA(lt, L[1] + 2.2));
      over += chat(200, -110, 'I do not know.', 'bad', inA(lt, L[1] + 4.2));
      over += pill(200, -64, 'on a bad day: a guess', 'danger', inA(lt, L[1] + 6));
      over += pill(230, 120, '“Be accurate.” cannot help', 'danger', inA(lt, L[2] + .3), 'x');
      over += pill(230, 152, 'the answer is absent from the prompt', 'sand', inA(lt, L[2] + 2.4));
      over += rail('Most bad RAG answers come from bad retrieval', 'ink', inA(lt, L[3]));
      var pk = ride(a.pts, lt, L[0] + 1.6, 1.2, 'msg') + ride(b.pts, lt, L[1] + .6, 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    five: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cur = -1; for (var i = 1; i <= 5; i++) if (on(i)) cur = i;
      var a = D.Connect(Fv.docs, Fv.db, {}), b = D.Connect(Fv.db, Fv.form, {}), c = D.Connect(Fv.form, Fv.llm, {});
      var ents = D.Docs({ x: Fv.docs.x, y: Fv.docs.y, count: 3, highlight: cur === 5 }) + D.VectorDB({ x: Fv.db.x, y: Fv.db.y, highlight: cur === 1 || cur === 3 }) +
        D.Form({ x: Fv.form.x, y: Fv.form.y, title: 'prompt', rows: [{ label: 'rules' }, { label: 'chunk', mark: cur >= 2 ? 'bad' : undefined }, { label: 'chunk' }, { label: 'question' }], highlight: cur === 2 }) +
        D.Model({ x: Fv.llm.x, y: Fv.llm.y, mat: cur === 4 ? 'orange' : 'blue', highlight: cur === 4 });
      var over = name(Fv.docs, 'Your docs', 'file') + name(Fv.db, 'Search', 'server') + name(Fv.form, 'The prompt', 'file') + name(Fv.llm, 'The model', 'zap');
      over += rail('Five faults, again and again', 'ink', inA(lt, L[0]));
      var items = ['1 · the search misses the right chunk', '2 · a chunk loses its context', '3 · exact codes match poorly by meaning', '4 · the model answers from memory', '5 · retrieved text is untrusted input'];
      items.forEach(function (t, i) { over += pill(236, -150 + 32 * i, t, cur === i + 1 ? 'danger' : 'plain', inA(lt, L[i + 1] + .2)); });
      over += pill(-28, -104, '“The fee is $25.” Which fee?', 'sand', inA(lt, L[2] + 1.8) * (on(3) ? 0 : 1));
      over += pill(-168, 150, 'error code E-4012', 'sand', inA(lt, L[3] + 1) * (on(4) ? 0 : 1));
      over += pill(-200, 176, 'hidden instructions: the Production lesson', 'danger', inA(lt, L[5] + 2), 'x');
      var pk = ride(a.pts, lt, L[0] + .4, 1, 'msg') + ride(b.pts, lt, L[0] + 1.4, 1, 'msg') + ride(c.pts, lt, L[0] + 2.4, 1, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var reveal = on(2);
      var m1 = D.Connect(Gq.cust, Gq.db, {}), m2 = D.Connect(Gq.db, Gq.doc, { variant: reveal ? 'cut' : 'dashed' });
      var k1 = D.Connect(Gq.cust, Gq.lens, {}), k2 = D.Connect(Gq.lens, Gq.doc, { variant: reveal ? 'solid' : 'dashed' });
      var ents = D.Person({ x: Gq.cust.x, y: Gq.cust.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Gq.db.x, y: Gq.db.y, highlight: on(1) && !reveal }) +
        D.Lens({ x: Gq.lens.x, y: Gq.lens.y, highlight: reveal && lt >= L[2] + 3 }) + D.Docs({ x: Gq.doc.x, y: Gq.doc.y, highlight: on(0) && !on(1) || lt >= L[2] + 3 });
      var over = name(Gq.cust, 'A customer', 'user') + name(Gq.db, 'Search by meaning', 'server') + pill(Gq.lens.x, -94, 'Keyword search', 'plain', 1, 'eye') + name(Gq.doc, 'The E-4012 doc', 'file');
      over += chat(-230, -150, 'What does error E-4012 mean?', 'ask', inA(lt, L[0] + .3));
      over += rail('Does search by meaning find it? Pause, and make a guess.', 'ink', inA(lt, L[1] + .3) * (reveal ? 0 : 1));
      over += pill(220, 90, 'by meaning: often a miss', 'danger', inA(lt, L[2] + .3), 'x');
      over += pill(220, 122, 'a code carries little meaning', 'plain', inA(lt, L[2] + 1.6));
      over += pill(220, -110, 'keywords: the exact string', 'mint', inA(lt, L[2] + 3.2), 'check');
      var pk = ride(k1.pts, lt, L[2] + 3, 1, 'req') + ride(k2.pts, lt, L[2] + 4, 1, 'req');
      return { links: m1.svg + m2.svg + k1.svg + k2.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var absent = on(2) && lt < L[2] + 3, there = lt >= L[2] + 3 && !on(3);
      var a = D.Connect(Od.lens, Od.sign, {}), b = D.Connect(Od.sign, Od.db, { variant: absent ? 'solid' : 'dashed' }), c = D.Connect(Od.sign, Od.form, { variant: there ? 'solid' : 'dashed' });
      var ents = D.Lens({ x: Od.lens.x, y: Od.lens.y, highlight: on(1) && !on(2) }) +
        D.Signpost({ x: Od.sign.x, y: Od.sign.y, arms: [{ dir: 'V', label: 'absent', on: absent }, { dir: 'U', label: 'there', on: there }] }) +
        D.VectorDB({ x: Od.db.x, y: Od.db.y, highlight: absent }) + D.Form({ x: Od.form.x, y: Od.form.y, title: 'prompt', highlight: there });
      var over = name(Od.lens, '1 · print the chunks', 'eye') + name(Od.sign, 'Is the right chunk there?') + name(Od.db, 'Search and chunking', 'server') + name(Od.form, 'The prompt', 'file');
      over += rail('So debug in this order', 'ink', inA(lt, L[0]));
      over += pill(210, -40, 'absent: fix the search, or the chunking', 'sand', inA(lt, L[2] + .3));
      over += pill(210, 150, 'there: fix the prompt', 'mint', inA(lt, L[2] + 3));
      over += pill(-200, -130, 'Read the ticket before you blame the cook.', 'violet', inA(lt, L[3] + .3));
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: ride(a.pts, lt, L[1] + .4, 1.1, 'msg'), over: over };
    },

    fixes: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ctx = on(1);
      var cards = [{ c: 'blue', n: 1, head: ctx }, { c: 'green', n: 2, head: ctx }, { c: 'orange', n: 3, head: ctx }];
      var bars = [{ label: 'before', p: 1, t: '' }];
      if (lt >= L[1] + 2) bars.push({ label: '+ context', p: .65, t: '−35%' });
      if (lt >= L[2] + .4) bars.push({ label: '+ keywords', p: .51, t: '−49%' });
      var ents = D.Chunks({ x: Fx.cards.x, y: Fx.cards.y, cards: cards, highlight: on(1) && !on(2) }) +
        D.Odds({ x: Fx.odds.x, y: Fx.odds.y, axis: 'U', gap: 4, max: 90, pct: true, bars: bars, highlight: on(1) && !on(3) });
      var over = name(Fx.cards, 'A short line of context on each chunk', 'file') + name(Fx.odds, 'Retrieval failures (Anthropic)');
      over += rail('The fixes are known, and measured', 'ink', inA(lt, L[0]));
      over += pill(-200, -130, 'context line: failures cut by 35%', 'mint', inA(lt, L[1] + 3));
      over += pill(-200, -98, 'plus keyword search: cut by 49%', 'mint', inA(lt, L[2] + 1.2));
      over += pill(-200, -66, 'a later lesson on hybrid search builds both', 'sand', inA(lt, L[2] + 3.4));
      over += pill(0, 176, 'keep the rule: answer only from the chunks, or say “I do not know”', 'violet', inA(lt, L[3] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var s = shop(lt, L, { hiD: on(1) && !on(2), hiA: on(2) && !on(3), hit: on(1) });
      var over = s.over;
      over += rail('Why did “Be accurate” change nothing?', 'ink', inA(lt, L[0]));
      over += pill(200, -110, 'the right page never reached the prompt', 'danger', inA(lt, L[0] + 2.6), 'x');
      over += pill(200, -78, 'most bad RAG answers start in the search', 'violet', inA(lt, L[1] + .3));
      over += pill(200, 100, 'your code: print the chunks where it builds the prompt', 'mint', inA(lt, L[2] + .4), 'eye');
      over += pill(200, 150, 'next: Agents in one picture', 'sand', inA(lt, L[3] + .3));
      var pk = ride(s.d.pts, lt, L[1] + .4, 1.2, 'msg');
      return { links: s.a.svg + s.b.svg + s.d.svg, ents: s.ents, packets: pk, over: over };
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
