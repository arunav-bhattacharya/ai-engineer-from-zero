/* House 3D frames for "Why RAG: the open-book exam" (w01d4-why).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'Why it guesses', tune: 'The obvious fix', exam: 'An open-book exam', guess: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  // Chat: a person speaks from just above and right of the head (tail bottom-left)
  var bw = function (t) { return (D.measure ? D.measure(t) : t.length * 6.3) * 1.04 + 22; };
  function says(p, text, tone, a) { return fade(Say({ x: p.x + 8 + bw(text) / 2, y: p.y - 50, text: text, tone: tone || 'ask', tail: 'bl' }), a); }

  // shared layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), bot: G.model(0, 70), docs: G.docs(224, -42) };
  var B = { web: G.globe(-224, -84), bot: G.model(0, 28), docs: G.docs(224, -84) };
  var C = { docs: G.docs(-224, -28), mid: G.vdb(-84, 42), bot: G.model(56, -28), cust: G.person(196, 42) };
  var E = { shelf: G.shelf(-224, -28), lib: G.person(-84, 42), stu: G.person(56, -28) };  // the open-book exam
  var F = { docs: C.docs, mid: G.hourglass(-84, 42), bot: C.bot, cust: C.cust };          // fine-tuning
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements sit on a rail at the top

  var S = {
    ask: function (lt, L) {
      var l1 = D.Connect(A.cust, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.bot, A.docs, { heads: 'none', variant: 'off' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt < L[2] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: lt >= L[2] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[3], highlight: lt >= L[2] && lt < L[3] }) +
        fade(D.Docs({ x: A.docs.x, y: A.docs.y, highlight: lt >= L[3] }), lt >= L[3] ? 1 : .35);
      var over = name(A.cust, 'Customer', 'user') + name(A.bot, 'Support assistant', 'zap') + fade(name(A.docs, 'Fee schedule', 'file', lt >= L[3] ? 'mint' : 'plain'), lt >= L[3] ? 1 : .35);
      over += says(A.cust, 'What is the late fee?', 'ask', cl((lt - L[1]) / .4));
      over += fade(Say({ x: 0, y: 28, text: 'Usually $35.', tone: 'bad', tail: 'bl' }), cl((lt - L[2] - .6) / .4));
      over += fade(P({ x: 224, y: -126, text: 'Late fee: $25', tone: 'mint' }), cl((lt - L[3]) / .4));
      over += fade(P({ x: 0, y: -26, text: 'Where did 35 come from?', tone: 'ink' }), cl((lt - L[4]) / .4));
      var pk = ride(l1.pts, lt, L[1], 1.4, 'req') + ride(l1.pts, lt, L[2], 1.3, 'back', true);
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var t = D.Connect(B.web, B.bot, { variant: lt < L[1] ? 'dashed' : 'solid' });
      var w = D.Connect(B.docs, B.bot, { variant: lt >= L[5] ? 'dashed' : (lt >= L[2] ? 'cut' : 'off') });
      var ents = D.Globe({ x: B.web.x, y: B.web.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: lt >= L[3] && lt < L[5] ? 'orange' : 'blue', glow: lt >= L[3] && lt < L[5], highlight: lt >= L[3] && lt < L[5] }) +
        D.Docs({ x: B.docs.x, y: B.docs.y, highlight: lt >= L[5] });
      var over = name(B.web, 'Public web text', 'globe') + name(B.bot, 'The model', 'zap') + name(B.docs, 'Your fee schedule', 'file');
      over += rail('it learned from public text, up to a cutoff date', 'sand', cl((lt - L[1]) / .4));
      over += rail('your fee schedule was never in that text', 'danger', cl((lt - L[2]) / .4) * (lt < L[5] ? 1 : 0), 1);
      over += fade(P({ x: 0, y: G.under(B.bot) + 30, text: 'most likely next words → $35', tone: 'sand' }), cl((lt - L[3]) / .4));
      over += rail('the wish: read the rule first, then answer', 'violet', cl((lt - L[5]) / .4), 1);
      var pk = loop(t.pts, lt, L[1], L[3], 1.5, 'write', false, 'rect') + loop(w.pts, lt, L[5] + .5, 99, 1.6, 'msg');
      return { links: t.svg + w.svg, ents: ents, packets: pk, over: over };
    },
    tune: function (lt, L) {
      var a = D.Connect(F.docs, F.mid, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(F.mid, F.bot, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var c = D.Connect(F.cust, F.bot, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'off' });
      var ents = D.Docs({ x: F.docs.x, y: F.docs.y, highlight: lt >= L[2] && lt < L[3] }) +
        D.Hourglass({ x: F.mid.x, y: F.mid.y, fill: cl((lt - L[1]) / Math.max(1, L[3] - L[1])), highlight: lt >= L[1] && lt < L[3] }) +
        D.Model({ x: F.bot.x, y: F.bot.y, highlight: lt >= L[4] }) +
        D.Person({ x: F.cust.x, y: F.cust.y, role: 'customer', face: 'left', highlight: lt >= L[3] && lt < L[4] });
      var over = name(F.docs, lt >= L[2] ? 'Fee schedule · v2' : 'Fee schedule', 'file', lt >= L[2] && lt < L[3] ? 'mint' : 'plain') + name(F.mid, 'Fine-tune', 'clock') + name(F.bot, 'The model', 'zap') + name(F.cust, 'Customer', 'user');
      over += rail('train again · it takes hours', 'sand', cl((lt - L[2]) / .4), 1);
      over += says(F.cust, 'Which page says that?', 'ask', cl((lt - L[3]) / .4));
      over += rail('no page to point to', 'danger', cl((lt - L[4]) / .4));
      var pk = loop(a.pts, lt, L[1], L[3], 2.4, 'slow', false, 'rect') + loop(b.pts, lt, L[1] + 1.2, L[3], 2.4, 'slow', false, 'rect') + ride(c.pts, lt, L[3], 1.3, 'req');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    exam: function (lt, L) {
      var a = D.Connect(E.shelf, E.lib, { variant: lt >= L[2] ? 'solid' : 'dashed' }), b = D.Connect(E.lib, E.stu, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var ents = D.Shelf({ x: E.shelf.x, y: E.shelf.y, highlight: lt >= L[6] && lt < L[7] }) +
        D.Person({ x: E.lib.x, y: E.lib.y, role: 'librarian', face: 'right', highlight: (lt >= L[2] && lt < L[3]) || (lt >= L[7] && lt < L[8]) }) +
        D.Person({ x: E.stu.x, y: E.stu.y, role: 'student', face: 'left', highlight: (lt >= L[1] && lt < L[2]) || (lt >= L[3] && lt < L[4]) || (lt >= L[5] && lt < L[6]) });
      var over = name(E.shelf, 'Handbook shelf', 'file') + name(E.lib, 'Librarian', 'eye') + name(E.stu, 'Student', 'user');
      over += rail('the student answers from the two pages', 'mint', cl((lt - L[3]) / .4) * (lt < L[5] ? 1 : 0));
      over += fade(P({ x: E.stu.x, y: G.under(E.stu) + 30, text: 'student = the model', tone: 'violet' }), cl((lt - L[5]) / .4));
      over += fade(P({ x: E.shelf.x, y: G.under(E.shelf) + 30, text: 'handbook = your documents', tone: 'violet' }), cl((lt - L[6]) / .4));
      over += fade(P({ x: E.lib.x, y: G.under(E.lib) + 30, text: 'librarian = the search step', tone: 'violet' }), cl((lt - L[7]) / .4));
      over += rail('pages on the desk = chunks in the prompt', 'violet', cl((lt - L[8]) / .4));
      var pk = loop(a.pts, lt, L[2], L[4], 1.4, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + .8, L[4], 1.4, 'msg', false, 'rect') + loop(b.pts, lt, L[8], 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) { return sys(lt, L, 'guess'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real system, reused by the last four scenes: docs -U-> search -V-> model <-V- customer
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var a = D.Connect(C.docs, C.mid, { variant: k === 'limits' && on(4) ? 'off' : 'solid' }), b = D.Connect(C.mid, C.bot, { variant: 'solid', busy: k === 'name' && during(2, 3) });
    var c = D.Connect(C.cust, C.bot, { heads: 'both' });
    var hiS = (k === 'name' && during(1, 2)) || (k === 'moral' && on(4)), hiB = (k === 'name' && during(3, 4)) || (k === 'guess' && during(3)) || (k === 'limits' && during(2, 3));
    var fetch = (k === 'name' && during(1, 3)) || (k === 'guess' && during(0, 1)) || (k === 'moral' && on(2));
    var ents = D.Docs({ x: C.docs.x, y: C.docs.y, count: 5, highlight: k === 'guess' && during(0, 1) }) +
      D.VectorDB({ x: C.mid.x, y: C.mid.y, highlight: hiS, hit: fetch ? ['#9fd28f', '#f3b47f'] : (k === 'limits' && on(3) ? ['#e5534b'] : null) }) +
      D.Model({ x: C.bot.x, y: C.bot.y, highlight: hiB, glow: hiB }) +
      D.Person({ x: C.cust.x, y: C.cust.y, role: 'customer', face: 'left', highlight: (k === 'guess' && during(2, 3)) });
    var over = name(C.docs, 'Your docs', 'file') + name(C.mid, 'Search', 'eye') + name(C.bot, 'The model', 'zap') + name(C.cust, 'Customer', 'user');
    var pk = '';
    if (k === 'guess') {
      over += fade(P({ x: 0, y: -152, text: 'prompt = late-fee rule + question', tone: 'sand' }), cl((lt - L[0]) / .4) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: C.cust.x, y: C.cust.y - 92, text: 'What does it say now?', tone: 'ink' }), cl((lt - L[1]) / .4) * (lt < L[2] ? 1 : 0));
      over += fade(Say({ x: 140, y: -92, text: '$25 · source: Late fee policy', tone: 'good', tail: 'bl' }), cl((lt - L[2]) / .4));
      over += fade(P({ x: 0, y: -118, text: 'same model · new pages', tone: 'violet' }), cl((lt - L[3]) / .4));
      pk = loop(a.pts, lt, L[0], L[1], 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[0] + .7, L[1], 1.3, 'msg', false, 'rect') + ride(c.pts, lt, L[2], 1.3, 'back', true);
    }
    if (k === 'name') {
      over += fade(P({ x: C.mid.x, y: G.under(C.mid) + 30, text: 'fetches the pages', tone: 'violet' }), cl((lt - L[1]) / .4));
      over += fade(P({ x: 0, y: -152, text: 'pages go into the prompt', tone: 'violet' }), cl((lt - L[2]) / .4));
      over += fade(P({ x: C.bot.x + 60, y: -92, text: 'writes the answer', tone: 'violet' }), cl((lt - L[3]) / .4));
      pk = loop(b.pts, lt, L[2], L[3], 1.3, 'msg', false, 'rect');
    }
    if (k === 'limits') {
      over += fade(P({ x: 0, y: -152, text: 'tell it: say “I do not know”', tone: 'violet' }), cl((lt - L[2]) / .4) * (lt < L[4] ? 1 : 0));
      over += fade(P({ x: 0, y: -118, text: 'wrong pages → wrong answer', tone: 'danger' }), cl((lt - L[3]) / .4));
      over += fade(P({ x: 0, y: -152, text: 'all docs fit in the prompt? skip the search', tone: 'sand' }), cl((lt - L[4]) / .4));
      pk = loop(b.pts, lt, L[3], L[4], 1.3, 'poison', false, 'rect');
    }
    if (k === 'moral') {
      over += fade(P({ x: 0, y: -152, text: '$35 came from memory: blurry, old', tone: 'danger' }), cl((lt - L[1]) / .4) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: 0, y: -152, text: '$25 came from the page: sharp', tone: 'mint' }), cl((lt - L[2]) / .4));
      over += fade(P({ x: 0, y: -118, text: 'same model · only the pages change', tone: 'violet' }), cl((lt - L[3]) / .4));
      over += fade(P({ x: C.mid.x, y: G.under(C.mid) + 30, text: 'next: inside the librarian', tone: 'sand' }), cl((lt - L[4]) / .4));
      pk = loop(a.pts, lt, L[2], 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + .7, 99, 1.3, 'msg', false, 'rect');
    }
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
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
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Retrieval', 'Augmented', 'Generation'].map(function (w, i) {
      var lit = lt >= L[i + 1]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') +
      (lt >= L[4] ? ' <span style="padding:2px 6px">= RAG</span>' : '') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
