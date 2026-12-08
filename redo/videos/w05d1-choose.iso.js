/* House 3D frames for "Picking an approach with a size rule" (w05d1-choose).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the open-book exam from the first video: one desk, and four questions in order. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A Friday meeting', data: 'No silver bullet', desk: 'One desk, four questions', size: 'Size first', change: 'Then, how often it changes',
    sources: 'Sources, then style', record: 'Write the reason down', try: 'Measure your own folders', moral: 'The moral' };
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
  function say(x, y, text, a) { return fade(Say({ x: x, y: y, text: text, tone: 'ask', tail: 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the whole folder -(U)-> the bot; a vector store -(V)-> the bot; two people at the meeting
  var Ak = { docs: G.docs(-252, -14), llm: G.model(-112, 56), vdb: G.vdb(-252, 126), p1: G.person(28, -14), p2: G.person(140, 56) };
  // the benchmark table -(U)-> a balanced scale -(V)-> a signpost
  var Da = { tab: G.table(-252, -14, 6, 2), sc: G.scales(-112, 56), sign: G.signpost(28, -14) };
  // the book -(V)-> the desk -(V)-> the student; the teacher -(-U)-> the student
  var Dk = { shelf: G.shelf(-280, 84), desk: { x: -140, y: 14 }, stu: G.person(0, -56), tch: G.person(112, 0), coins: G.coins(0, 84, 2) };
  // the pages -(V)-> the line of two hundred thousand tokens -(V)-> the bot
  var Sz = { docs: G.docs(-280, 84), bud: { x: -140, y: 14 }, llm: G.model(0, -56) };
  // the FAQ -(U)-> the bot; the dispute rules -(V)-> the vector store -(V)-> the bot
  var Ch = { faq: G.docs(-112, -84), llm: G.model(28, -14), dis: G.docs(-252, 126), vdb: G.vdb(-112, 56) };
  // the vector store -(U)-> the bot -(V)-> an answer with its source; the style request -(V)-> the bot
  var So = { vdb: G.vdb(-252, -14), llm: G.model(-112, 56), ans: G.receipt(28, -14), sty: G.form(-252, 126) };
  // a decision log; the docs -(V)-> a training run -(V)-> a tuned model
  var Rc = { log: G.ledger(-252, -14), docs: G.docs(-252, 126), train: G.hourglass(-112, 56), llm: G.model(28, -14) };
  // a folder -(U)-> the size script -(V)-> a signpost
  var Tr = { docs: G.docs(-252, -14), app: G.app(-112, 56), sign: G.signpost(28, -14) };
  // the docs -(U)-> the four questions -(V)-> the bot; the vector store -(U)-> the bot
  var Mo = { docs: G.docs(-252, -14), sign: G.signpost(-112, 56), llm: G.model(28, -14), vdb: G.vdb(-112, -84) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = inA(lt, L[1]);
      var a = D.Connect(Ak.docs, Ak.llm, { busy: true }), b = D.Connect(Ak.vdb, Ak.llm, {});
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: 9, highlight: lt < L[1] }) + D.Model({ x: Ak.llm.x, y: Ak.llm.y, glow: true }) +
        D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt >= L[1] }) +
        D.Person({ x: Ak.p1.x, y: Ak.p1.y, role: 'engineer', face: 'left', highlight: lt < L[1] }) + fade(D.Person({ x: Ak.p2.x, y: Ak.p2.y, role: 'engineer', face: 'left', highlight: lt >= L[1] }), two);
      var over = name(Ak.docs, 'Long context', 'file', 'plain', -14) + name(Ak.llm, 'The bot') + name(Ak.vdb, 'RAG', 'database') + name(Ak.p1, 'One person', 'user') + fade(name(Ak.p2, 'Another person', 'user'), two);
      over += say(96, -98, 'Long context won. RAG is old news.', inA(lt, f(0, .6)));
      over += say(222, -28, 'RAG is still the answer.', inA(lt, L[1] + .2));
      over += rail('A size rule helps the team pick', 'violet', inA(lt, f(1, .55)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (two >= 1 ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    data: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, dep = lt >= L[2];
      var a = D.Connect(Da.tab, Da.sc, {}), b = D.Connect(Da.sc, Da.sign, { variant: dep ? 'solid' : 'dashed' });
      var ents = D.Table({ x: Da.tab.x, y: Da.tab.y, rows: 6, cols: 2, status: ['ok', 'bad', 'ok', 'ok', 'bad', 'ok'], highlight: lt < L[1] }) +
        D.Scales({ x: Da.sc.x, y: Da.sc.y, tilt: 0, left: 'blue', right: 'green', highlight: lt >= L[1] && lt < L[2] }) +
        D.Signpost({ x: Da.sign.x, y: Da.sign.y, arms: [{ dir: 'V', label: 'RAG' }, { dir: 'U', label: 'long' }], highlight: dep });
      var over = name(Da.tab, 'LaRA: 11 models', 'file', 'plain', -14) + name(Da.sc, 'No silver bullet') + name(Da.sign, 'It depends');
      over += pill(COL(0).x, COL(0).y, 'long context and RAG, tested', 'plain', inA(lt, f(0, .5)), 'file');
      over += pill(COL(1).x, COL(1).y, 'no single option wins', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'what the model can do', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(4).x, COL(4).y, 'how long the context is', 'violet', inA(lt, f(2, .4)));
      over += pill(COL(5).x, COL(5).y, 'the type of task', 'violet', inA(lt, f(2, .6)));
      over += pill(COL(6).x, COL(6).y, 'how the retrieval works', 'violet', inA(lt, f(2, .8)));
      over += rail('A useful it depends: the questions, in order', 'mint', inA(lt, f(3, .4)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (dep ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    desk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tc = inA(lt, L[2]), brk = lt >= L[5];
      var dk = G.budget(Dk.desk.x, Dk.desk.y, 6);
      var a = D.Connect(Dk.shelf, dk, {}), b = D.Connect(dk, Dk.stu, {}), c = D.Connect(Dk.tch, Dk.stu, {});
      var ents = D.Shelf({ x: Dk.shelf.x, y: Dk.shelf.y, highlight: lt >= f(1, .3) && lt < L[2] }) +
        D.Budget({ x: Dk.desk.x, y: Dk.desk.y, cap: 6, parts: [{ n: 5, label: 'pages', mat: 'purple' }], highlight: lt < L[1] || (lt >= L[3] && lt < f(3, .5)) }) +
        D.Person({ x: Dk.stu.x, y: Dk.stu.y, role: 'student', face: 'right', highlight: lt < f(0, .4) }) +
        fade(D.Person({ x: Dk.tch.x, y: Dk.tch.y, role: 'teacher', face: 'left', highlight: lt >= L[2] && lt < L[3] }), tc) +
        fade(D.Coins({ x: Dk.coins.x, y: Dk.coins.y, stacks: [4, 8] }), inA(lt, f(5, .3)));
      var over = name(Dk.shelf, 'The book', 'file') + P({ x: dk.x - 56, y: dk.y - 42, text: 'One desk', tone: 'plain' }) + name(Dk.stu, 'The student', 'user') + fade(name(Dk.tch, 'The teacher', 'user'), tc) +
        fade(name(Dk.coins, 'Every token, every call', null, 'danger'), inA(lt, f(5, .3)));
      var q = function (k, text, t) { return pill(COL(k).x, COL(k).y, text, 'sand', win(lt, t, L[3])); };
      over += q(0, 'fits on the desk?', f(1, .3)) + q(1, 'a new edition every week?', f(1, .75)) + q(2, 'page numbers?', f(2, .25)) + q(3, 'facts, or handwriting?', f(2, .7));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3]));
      over += pill(COL(0).x, COL(0).y, 'desk = 200K tokens', 'violet', inA(lt, f(3, .3)));
      over += pill(COL(1).x, COL(1).y, 'new edition = a doc change', 'violet', inA(lt, f(3, .75)));
      over += pill(COL(2).x, COL(2).y, 'page numbers = citations', 'violet', inA(lt, f(4, .2)));
      over += pill(COL(3).x, COL(3).y, 'handwriting = style, format', 'violet', inA(lt, f(4, .6)));
      over += pill(COL(5).x, COL(5).y, 'a long prompt: used less well', 'danger', inA(lt, f(5, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + (tc >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'req') : '');
      return { links: a.svg + b.svg + fade(c.svg, tc), ents: ents, packets: pk, over: over };
    },

    size: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= L[3];
      var bd = G.budget(Sz.bud.x, Sz.bud.y, 8);
      var a = D.Connect(Sz.docs, bd, { busy: big }), b = D.Connect(bd, Sz.llm, {});
      var parts = lt < f(1, .5) ? [] : (big ? [{ n: 14, label: 'dispute rules', mat: 'orange' }] : [{ n: 2, label: 'FAQ', mat: 'green' }]);
      var ents = D.Docs({ x: Sz.docs.x, y: Sz.docs.y, count: lt < f(1, .5) ? '' : (big ? '10,000' : 60), highlight: lt < L[1] }) +
        D.Budget({ x: Sz.bud.x, y: Sz.bud.y, cap: 8, parts: parts, highlight: lt >= L[2] && lt < f(3, .8) }) + D.Model({ x: Sz.llm.x, y: Sz.llm.y, glow: true });
      var over = name(Sz.docs, big ? 'Dispute rules' : 'Pages', 'file') + P({ x: bd.x - 70, y: bd.y - 42, text: 'The line: 200K tokens', tone: 'violet' }) + name(Sz.llm, 'The bot');
      over += pill(COL(0).x, COL(0).y, 'pages × 800 tokens', 'plain', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, 'a safe high guess', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, '60-page FAQ: 48,000', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, '10,000 pages: 8 million', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(5).x, COL(5).y, '40 times the line', 'danger', inA(lt, f(3, .6)));
      over += pill(COL(7).x, COL(7).y, 'rough is fine: far apart', 'sand', inA(lt, L[4] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1.3, big ? 'poison' : 'msg', false, 'rect') + (big ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    change: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rg = inA(lt, L[2]);
      var a = D.Connect(Ch.faq, Ch.llm, { busy: lt >= L[1] && lt < L[2] }), b = D.Connect(Ch.dis, Ch.vdb, {}), c = D.Connect(Ch.vdb, Ch.llm, {});
      var ents = D.Docs({ x: Ch.faq.x, y: Ch.faq.y, count: 60, highlight: lt < L[2] }) + D.Model({ x: Ch.llm.x, y: Ch.llm.y, glow: true, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Docs({ x: Ch.dis.x, y: Ch.dis.y, count: '10,000', highlight: lt >= L[2] && lt < f(2, .5) }) + D.VectorDB({ x: Ch.vdb.x, y: Ch.vdb.y, highlight: lt >= f(2, .5) }), .3 + .7 * rg);
      var over = name(Ch.faq, 'FAQ: changes monthly', 'file', 'plain', -14) + name(Ch.llm, lt >= L[1] ? 'A cached prompt' : 'The bot') +
        fade(name(Ch.dis, 'Dispute rules: weekly', 'file', 'plain', -14) + name(Ch.vdb, 'RAG', 'database'), .3 + .7 * rg);
      over += pill(COL(0).x, COL(0).y, 'once a month, and it fits', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(1).x, COL(1).y, 'all of it, in a cached prompt', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(2).x, COL(2).y, 'no chunks, no vector store', 'plain', inA(lt, f(1, .5)));
      over += pill(COL(4).x, COL(4).y, 'weekly, and 40 times too big', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(5).x, COL(5).y, 'RAG: re-index changed files', 'mint', inA(lt, f(2, .65)), 'check');
      var pk = loop(a.pts, lt, .3, L[2], 1.3, 'msg', false, 'rect') + (rg >= 1 ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, L[2] + 1, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg + c.svg, .3 + .7 * rg), ents: ents, packets: pk, over: over };
    },

    sources: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, st = inA(lt, L[2]);
      var a = D.Connect(So.vdb, So.llm, {}), b = D.Connect(So.llm, So.ans, {}), c = D.Connect(So.sty, So.llm, {});
      var ents = D.VectorDB({ x: So.vdb.x, y: So.vdb.y, hit: ['#9fd28f'], highlight: lt >= L[1] && lt < L[2] }) + D.Model({ x: So.llm.x, y: So.llm.y, glow: true, highlight: lt >= L[3] }) +
        D.Receipt({ x: So.ans.x, y: So.ans.y, lines: 3, total: 'source', highlight: lt < L[1] }) +
        fade(D.Form({ x: So.sty.x, y: So.sty.y, title: 'Style', rows: [{ label: 'house tone' }, { label: 'three lines' }], mat: 'orange', highlight: lt >= L[2] && lt < L[3] }), st);
      var over = name(So.vdb, 'RAG', 'database') + name(So.llm, 'The bot') + name(So.ans, 'An answer, with its rule', 'file') + fade(name(So.sty, 'A style request', 'file'), st);
      over += pill(COL(0).x, COL(0).y, 'every answer cites its rule', 'mint', inA(lt, f(0, .45)), 'check');
      over += pill(COL(1).x, COL(1).y, 'you control each prompt', 'mint', inA(lt, L[1] + .2), 'lock');
      over += pill(COL(3).x, COL(3).y, 'house tone, three-line format', 'sand', inA(lt, f(2, .5)));
      over += pill(COL(4).x, COL(4).y, 'behavior, not facts', 'violet', inA(lt, L[3] + .2));
      over += pill(COL(5).x, COL(5).y, 'a clear prompt with examples', 'mint', inA(lt, f(3, .5)), 'check');
      over += pill(COL(6).x, COL(6).y, 'fine-tune only if that fails', 'sand', inA(lt, f(3, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (st >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, st), ents: ents, packets: pk, over: over };
    },

    record: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, mk = inA(lt, L[2]), blur = lt >= L[3], two = lt >= L[4];
      var a = D.Connect(Rc.docs, Rc.train, {}), b = D.Connect(Rc.train, Rc.llm, {});
      var ents = D.Ledger({ x: Rc.log.x, y: Rc.log.y, rows: 3, highlight: lt < L[2] }) +
        fade(D.Docs({ x: Rc.docs.x, y: Rc.docs.y, count: 7 }) + D.Hourglass({ x: Rc.train.x, y: Rc.train.y, fill: .3 + .5 * cl((lt - L[2]) / 6), highlight: lt >= f(3, .3) && lt < f(3, .7) }) +
          D.Model({ x: Rc.llm.x, y: Rc.llm.y, mat: blur ? 'orange' : 'blue', highlight: lt >= L[3] && lt < f(3, .3) }), two ? .45 : mk);
      var over = name(Rc.log, 'The decision log', 'file') + fade(name(Rc.docs, 'The docs', 'file') + name(Rc.train, 'A training run') + name(Rc.llm, blur ? 'Blurry facts' : 'A tuned model', null, blur ? 'danger' : 'plain'), two ? .45 : mk);
      over += pill(COL(0).x, COL(0).y, 'RAG: 8M, weekly, citations', 'mint', win(lt, f(0, .5), L[4]), 'check');
      over += pill(COL(1).x, COL(1).y, 'numbers change: still true?', 'plain', win(lt, L[1] + .2, L[4]));
      over += pill(COL(3).x, COL(3).y, 'fine-tune to teach the docs', 'danger', win(lt, f(2, .5), L[4]));
      over += pill(COL(4).x, COL(4).y, 'the facts come out blurry', 'danger', win(lt, f(3, .1), L[4]));
      over += pill(COL(5).x, COL(5).y, 'each doc change: a new run', 'danger', win(lt, f(3, .4), L[4]));
      over += pill(COL(6).x, COL(6).y, 'no source for an answer', 'danger', win(lt, f(3, .75), L[4]));
      over += rail('Long context and RAG: what it reads', 'violet', inA(lt, f(4, .4)));
      over += rail('Fine-tuning: how it behaves', 'violet', inA(lt, f(4, .75)), 1);
      var pk = mk >= 1 && !two ? loop(a.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + 1, 99, 1.3, 'poison') : '';
      return { links: fade(a.svg + b.svg, two ? .45 : mk), ents: ents, packets: pk, over: over };
    },

    try: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, lib = lt >= L[2], wk = lt >= L[1] && !lib;
      var a = D.Connect(Tr.docs, Tr.app, {}), b = D.Connect(Tr.app, Tr.sign, {});
      var ents = D.Docs({ x: Tr.docs.x, y: Tr.docs.y, count: lib ? '13M' : '', highlight: lt >= L[1] }) + D.App({ x: Tr.app.x, y: Tr.app.y, highlight: lt < L[1] }) +
        D.Signpost({ x: Tr.sign.x, y: Tr.sign.y, arms: [{ dir: 'V', label: 'long', on: wk }, { dir: 'U', label: 'RAG', on: lib }] });
      var over = name(Tr.docs, lib ? 'Installed libraries' : (wk ? 'Your week folder' : 'A folder'), 'file', 'plain', -14) + name(Tr.app, 'A size script') + name(Tr.sign, 'Which approach?');
      over += pill(COL(0).x, COL(0).y, 'characters ÷ 4 = tokens', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'a rough rule: English, code', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'a few thousand: long context', 'mint', inA(lt, f(1, .5)), 'check');
      over += pill(COL(4).x, COL(4).y, '13 million: RAG', 'violet', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, mix = inA(lt, L[2]);
      var a = D.Connect(Mo.docs, Mo.sign, {}), b = D.Connect(Mo.sign, Mo.llm, {}), c = D.Connect(Mo.vdb, Mo.llm, {});
      var ents = D.Docs({ x: Mo.docs.x, y: Mo.docs.y, count: 9 }) + D.Signpost({ x: Mo.sign.x, y: Mo.sign.y, arms: [{ dir: 'V', label: 'RAG', on: true }, { dir: 'U', label: 'long' }], highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: Mo.llm.x, y: Mo.llm.y, glow: true, highlight: lt >= L[2] && lt < L[3] }) + fade(D.VectorDB({ x: Mo.vdb.x, y: Mo.vdb.y, hit: ['#9fd28f'] }), mix);
      var over = name(Mo.docs, 'Your docs', 'file') + name(Mo.sign, 'Four questions') + name(Mo.llm, 'A well-prompted model') + fade(name(Mo.vdb, 'RAG', 'database'), mix);
      over += pill(COL(0).x, COL(0).y, 'both are half right', 'sand', inA(lt, f(0, .4)));
      over += pill(COL(2).x, COL(2).y, '1. size', 'violet', inA(lt, f(1, .1)));
      over += pill(COL(3).x, COL(3).y, '2. change', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(4).x, COL(4).y, '3. sources', 'violet', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, '4. style', 'violet', inA(lt, f(1, .7)));
      over += pill(COL(7).x, COL(7).y, 'the options combine', 'mint', inA(lt, f(2, .3)), 'check');
      over += rail('Next: look at the docs before you cut', 'violet', inA(lt, L[3] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (mix >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, mix), ents: ents, packets: pk, over: over };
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
