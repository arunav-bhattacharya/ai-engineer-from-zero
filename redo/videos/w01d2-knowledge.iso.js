/* House 3D frames for "Where the model's knowledge lives" (w01d2-knowledge).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a closed-book exam: the memory is the weights, the exam question is the prompt, the answer is the reply.
   The fix turns it into an open-book exam: the page on the desk is the fact in the prompt. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A fee from nowhere', weights: 'In the weights', train: 'Pre-training', exam: 'A closed-book exam', frozen: 'Two more limits', guess: 'Make a guess', book: 'An open-book exam', moral: 'The moral' };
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

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), page: G.docs(0, 112) };          // customer -U(10)-> bot -V(10)-> model; the page -(-U)(8)-> bot
  var Wt = { web: G.globe(-252, -14), llm: G.model(-112, 56), prompt: G.docs(28, -14) };                            // web -U(10)-x model <-(-V)(10)- prompt
  var Tr = { web: G.globe(-252, -14), train: G.hourglass(-112, 56), llm: G.model(28, -14), prompt: G.docs(168, 56) }; // web -U(10)-> training -V(10)-> weights <-(-U)(10)- prompt
  var E = { teach: G.person(-252, -14), kid: G.person(-112, 56), sheet: G.form(28, -14), books: G.shelf(-224, 112) };  // teacher -U(10)-> student -V(10)-> answer; books -V(8)-> student
  var C = { app: G.app(-252, 84), win: G.budget(-56, -14, 12), llm: G.model(140, -112) };                           // chat app -V(14)-> context window -V(14)-> model
  var LATE = 'The late fee is $25.', FEE = 'Policy: a $7 late fee after a 3-day grace period';

  function shop(lt, L, opt) {
    // the PayRiver assistant: customer -> assistant -> model, with an optional page (the policy) on the desk of the bot
    var a = D.Connect(A.cust, A.app, { heads: 'both' }), b = D.Connect(A.app, A.llm, { heads: 'both' }), c = opt.page ? D.Connect(A.page, A.app, {}) : null;
    var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: !!opt.custHi }) + D.App({ x: A.app.x, y: A.app.y, highlight: !!opt.appHi }) +
      D.Model({ x: A.llm.x, y: A.llm.y, mat: opt.guess ? 'orange' : 'blue', glow: !!opt.glow, highlight: !!opt.llmHi }) +
      (opt.page ? fade(D.Docs({ x: A.page.x, y: A.page.y, highlight: !!opt.pageHi }), opt.page) : '');
    var over = name(A.cust, 'Customer', 'user') + name(A.app, 'PayRiver assistant') + name(A.llm, 'The model', 'zap') + (opt.page ? fade(name(A.page, 'The policy, in the prompt', 'file', 'mint'), opt.page) : '');
    return { a: a, b: b, c: c, links: a.svg + b.svg + (c ? fade(c.svg, opt.page) : ''), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = shop(lt, L, { custHi: on(0) && !on(1), guess: on(1), llmHi: on(2) });
      var over = r.over + chat(-300, -100, 'What is the late fee?', 'ask', inA(lt, L[0] + .3));
      over += chat(150, -110, LATE, 'bad', inA(lt, L[1] + .6));
      over += pill(150, -60, 'PayRiver never published a fee', 'danger', inA(lt, L[1] + 2.6));
      over += rail('So where did the number come from?', 'ink', inA(lt, L[2]));
      var pk = ride(r.a.pts, lt, L[0] + .4, 1.1, 'req') + ride(r.b.pts, lt, L[0] + 1.5, 1.1, 'req') + ride(r.b.pts, lt, L[1], 1, 'back', true);
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    weights: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var w = D.Connect(Wt.web, Wt.llm, { variant: on(1) ? 'cut' : 'dashed' }), p = D.Connect(Wt.prompt, Wt.llm, {});
      var ents = fade(D.Globe({ x: Wt.web.x, y: Wt.web.y }), on(1) ? 1 : .35) + D.Model({ x: Wt.llm.x, y: Wt.llm.y, label: 'weights', highlight: on(0) && !on(1) || on(2), glow: on(0) }) +
        fade(D.Docs({ x: Wt.prompt.x, y: Wt.prompt.y, highlight: on(1) && lt >= L[1] + 2.4 && !on(2) }), on(1) ? 1 : .35);
      var over = fade(name(Wt.web, 'The web', 'globe'), on(1) ? 1 : .35) + name(Wt.llm, 'The model', 'zap') + fade(name(Wt.prompt, 'The prompt', 'file'), on(1) ? 1 : .35);
      over += pill(-112, 160, 'weights: billions of numbers, set in training', 'violet', inA(lt, L[0] + .6));
      over += pill(-250, -110, 'no lookup at answer time', 'danger', inA(lt, L[1] + .3), 'x');
      over += pill(150, -110, 'the one exception: the prompt', 'mint', inA(lt, L[1] + 2.4), 'check');
      over += rail('How do facts get into those numbers?', 'ink', inA(lt, L[2] + .3));
      var pk = loop(p.pts, lt, L[1] + 2.4, 99, 1.2, 'msg');
      return { links: fade(w.svg, on(1) ? 1 : .35) + fade(p.svg, on(1) ? 1 : .35), ents: ents, packets: pk, over: over };
    },
    train: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Tr.web, Tr.train, { busy: on(0) && !on(3) }), b = D.Connect(Tr.train, Tr.llm, {});
      var ents = D.Globe({ x: Tr.web.x, y: Tr.web.y, highlight: on(1) && !on(2) }) + D.Hourglass({ x: Tr.train.x, y: Tr.train.y, highlight: on(0) && !on(1) }) +
        D.Model({ x: Tr.llm.x, y: Tr.llm.y, label: 'weights', highlight: on(2) && !on(3), glow: on(0) });
      var over = name(Tr.web, 'Huge amounts of text', 'globe') + name(Tr.train, 'Pre-training', 'clock') + name(Tr.llm, 'The weights', 'zap');
      over += pill(-170, -150, 'guess the next token', 'plain', inA(lt, L[0] + .4));
      over += pill(-170, -118, 'check the real one', 'plain', inA(lt, L[0] + 1.8));
      over += pill(-170, -86, 'move the weights a tiny bit', 'plain', inA(lt, L[0] + 3.2));
      over += pill(-290, 80, 'trillions of tokens', 'sand', inA(lt, L[1]));
      over += pill(200, -150, '"The capital of France is" → Paris', 'mint', inA(lt, L[2] + .4));
      over += pill(200, -118, 'facts: a side effect of good guesses', 'violet', inA(lt, L[2] + 3.6));
      over += pill(160, 120, 'Karpathy: a lossy zip file of the internet', 'sand', inA(lt, L[3] + .4));
      over += pill(160, 152, 'lossy: the details are lost', 'danger', inA(lt, L[3] + 3.4));
      var pk = loop(a.pts, lt, L[0] + .2, 99, .9, 'msg') + loop(b.pts, lt, L[0] + 1, 99, 1.4, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    exam: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var q = D.Connect(E.teach, E.kid, {}), w = D.Connect(E.kid, E.sheet, {}), m = D.Connect(E.books, E.kid, { variant: 'dashed' });
      var ents = D.Person({ x: E.teach.x, y: E.teach.y, role: 'teacher', face: 'right', highlight: on(2) && lt >= L[2] + 2 && lt < L[2] + 4 }) +
        D.Person({ x: E.kid.x, y: E.kid.y, role: 'student', face: 'right', highlight: on(0) && !on(1) || on(2) && lt < L[2] + 2 }) +
        D.Form({ x: E.sheet.x, y: E.sheet.y, title: 'Exam', rows: [{ label: 'gist', mark: on(1) ? 'ok' : null }, { label: 'details', mark: on(1) ? 'bad' : null }, {}], highlight: on(2) && lt >= L[2] + 4 }) +
        fade(D.Shelf({ x: E.books.x, y: E.books.y }), .5);
      var over = name(E.teach, 'Teacher', 'user') + name(E.kid, 'Student', 'user') + name(E.sheet, 'The answer', 'file') + fade(name(E.books, 'Books read months ago'), .7);
      over += pill(-112, -150, 'a closed-book exam: written from memory', 'plain', inA(lt, L[0] + .3));
      over += pill(-112, -118, 'the gist stays, the details blur', 'sand', inA(lt, L[1] + .3));
      over += pill(250, 70, 'memory = the weights', 'violet', inA(lt, L[2] + .8));
      over += pill(250, 102, 'exam question = the prompt', 'violet', inA(lt, L[2] + 2.2));
      over += pill(250, 134, 'the answer = the reply', 'violet', inA(lt, L[2] + 4.2));
      over += pill(196, 190, 'the model rebuilds likely text, one token at a time', 'mint', inA(lt, L[3] + .3));
      var pk = ride(q.pts, lt, L[0] + .5, 1.2, 'req') + loop(w.pts, lt, L[0] + 2, 99, 1.3, 'write');
      return { links: q.svg + w.svg + fade(m.svg, .5), ents: ents, packets: pk, over: over };
    },
    frozen: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.app, C.win, {}), b = D.Connect(C.win, C.llm, {});
      var parts = [];
      if (on(2)) parts.push({ n: 3, label: 'turn 1', mat: 'blue' }, { n: 3, label: 'turn 2', mat: 'blue' });
      if (on(2) && lt >= L[2] + 1.6) parts.push({ n: 2, label: 'question', mat: 'green' });
      if (on(3) && lt >= L[3] + 2.4) parts.push({ n: 2, label: 'reply', mat: 'orange' });
      var ents = fade(D.App({ x: C.app.x, y: C.app.y, highlight: on(2) && !on(3) }), on(2) ? 1 : .35) +
        fade(D.Budget({ x: C.win.x, y: C.win.y, cap: 12, parts: parts, highlight: on(3) }), on(2) ? 1 : .35) +
        D.Model({ x: C.llm.x, y: C.llm.y, label: 'weights', highlight: on(0) && !on(2) });
      var over = fade(name(C.app, 'Chat app'), on(2) ? 1 : .35) + name(C.llm, 'The model', 'zap') + fade(P({ x: -56, y: 50, text: 'Context window', icon: 'file', tone: on(3) ? 'mint' : 'plain' }), on(2) ? 1 : .35);
      over += pill(250, -20, 'knowledge cutoff: the training data stops', 'sand', inA(lt, L[0] + 2.4), 'clock');
      over += pill(250, 12, 'no change while you chat', 'violet', inA(lt, L[1] + .3), 'lock');
      over += pill(250, 44, 'a conversation teaches it nothing', 'danger', inA(lt, L[1] + 2.6));
      over += pill(-210, -150, 'the whole conversation, again, on every call', 'plain', inA(lt, L[2] + 2.4));
      over += pill(60, 150, 'one call: the text sent, plus the reply so far', 'mint', inA(lt, L[3] + 1));
      var pk = on(2) ? loop(a.pts, lt, L[2] + .4, 99, 1.2, 'msg') + loop(b.pts, lt, L[2] + 1.4, 99, 1.2, 'msg') : '';
      return { links: fade(a.svg + b.svg, on(2) ? 1 : .35), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = shop(lt, L, { guess: on(2), glow: on(2) && !on(4), llmHi: on(3) && !on(4) });
      var over = r.over + chat(-300, -100, 'What is the late fee?', 'ask', 1);
      over += pill(150, -150, 'the fee: not in the weights', 'danger', inA(lt, L[0] + .6), 'x');
      over += pill(150, -118, 'the fee: not in the prompt', 'danger', inA(lt, L[0] + 2.4), 'x');
      over += rail('So what does the model do?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += chat(150, -60, LATE, 'bad', inA(lt, L[2] + .3));
      over += pill(-112, 150, 'the loop still picks likely tokens', 'sand', inA(lt, L[2] + 2.4));
      over += pill(-112, 182, 'no built-in "I am not sure" check', 'danger', inA(lt, L[3] + 2));
      over += pill(200, 120, 'a confident answer that is false', 'danger', inA(lt, L[4] + 1.6));
      var pk = ride(r.b.pts, lt, L[2], 1, 'back', true) + ride(r.a.pts, lt, L[2] + 1, 1, 'back', true);
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    book: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = shop(lt, L, { page: inA(lt, L[0] + .4), pageHi: on(1) && !on(2), glow: on(2), llmHi: on(3) && !on(4) });
      var over = r.over + rail('An open-book exam: the page on the desk', 'ink', inA(lt, L[0] + .2));
      over += pill(200, 100, FEE, 'mint', inA(lt, L[1] + .3));
      over += chat(-300, -100, 'What is the late fee?', 'ask', inA(lt, L[2] - 1));
      over += chat(150, -110, 'The late fee is $7, after a 3-day grace period.', 'good', inA(lt, L[2] + .6));
      over += pill(-250, 110, 'context window: sharp', 'mint', inA(lt, L[3] + .2));
      over += pill(-250, 142, 'weights: blurry', 'sand', inA(lt, L[3] + 1.6));
      over += pill(150, -60, 'RAG in one picture: your documents in the prompt', 'violet', inA(lt, L[4] + .4));
      var pk = (r.c ? loop(r.c.pts, lt, L[1] + .3, 99, 1.2, 'msg') : '') + ride(r.b.pts, lt, L[2] - .2, 1, 'req') + ride(r.b.pts, lt, L[2] + .8, 1, 'back', true);
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Tr.web, Tr.train, {}), b = D.Connect(Tr.train, Tr.llm, {}), c = D.Connect(Tr.prompt, Tr.llm, {});
      var ents = D.Globe({ x: Tr.web.x, y: Tr.web.y }) + D.Hourglass({ x: Tr.train.x, y: Tr.train.y }) +
        D.Model({ x: Tr.llm.x, y: Tr.llm.y, label: 'weights', mat: on(0) && !on(1) ? 'orange' : 'blue', highlight: on(1) && !on(2) }) + D.Docs({ x: Tr.prompt.x, y: Tr.prompt.y, highlight: on(1) && lt >= L[1] + 2.6 && !on(3) || on(2) });
      var over = name(Tr.web, 'Training text', 'globe') + name(Tr.train, 'Training') + name(Tr.llm, 'The weights', 'zap') + name(Tr.prompt, 'The prompt', 'file');
      over += pill(-170, -150, 'the late fee: a blurry memory + a loop that always writes', 'sand', inA(lt, L[0] + 1.6));
      over += pill(120, -118, 'the weights: frozen and blurry', 'violet', inA(lt, L[1] + .3));
      over += pill(260, 20, 'the prompt: the one sharp source', 'mint', inA(lt, L[1] + 2.6));
      over += pill(-112, 160, 'If a fact is not in the prompt, the model guesses. Put it in the prompt.', 'ink', inA(lt, L[2] + .3));
      over += pill(-112, 192, 'next: Calling a model from code', 'sand', inA(lt, L[3] + .3));
      var pk = loop(c.pts, lt, L[1] + 2.6, 99, 1.2, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = s.id === 'guess' && lt >= L[4] ? '<div class="big" style="top:30px;font-size:34px;opacity:' + cl((lt - L[4]) / .4).toFixed(2) + '">Hallucination</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
