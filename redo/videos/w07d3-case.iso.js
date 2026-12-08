/* House 3D frames for "What a test case holds" (w07d3-case).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'The obvious test', break: 'Loosen it', analogy: 'Test accounts', predict: 'Make a guess', name: 'Name it', guard: 'One rule', moral: 'The moral' };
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
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function you(o, face, hi) { return D.Person({ x: o.x, y: o.y, role: 'engineer', face: face || 'right', highlight: hi }); }
  function bot(o, hi) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'left', highlight: hi }); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-224, 56), bot: G.person(0, -56), docs: G.docs(224, 56) };          // you -V-> bot, docs -(-U)-> bot
  var B = { form: G.form(-224, -28), bot: G.person(-28, 70) };                                // test -U-> bot (pain, break, predict)
  var C = { c1: G.card(-308, -42), c2: G.card(-224, 0), c3: G.card(-140, 42), c4: G.card(-56, 84), dice: G.dice(224, 84) };
  // the test-set chain, reused by the last three scenes: fail notes -U-> test set -V-> bot; docs -U-> you -V-> test set
  var F = { log: G.ledger(-224, -56), set: G.table(-28, 42, 6, 3), bot: G.person(140, -42), you: G.person(-168, 112), docs: G.docs(-280, 56) };

  var S = {
    ask: function (lt, L) {
      var a = D.Connect(A.you, A.bot, { variant: lt >= L[1] && lt < L[2] ? 'solid' : 'dashed' });
      var b = D.Connect(A.docs, A.bot, { variant: lt < L[1] ? 'solid' : 'dashed' });
      var ents = you(A.you, 'right', lt >= L[1] && lt < L[2]) + bot(A.bot, lt < L[1]) + D.Docs({ x: A.docs.x, y: A.docs.y, count: 5, highlight: lt < L[1] });
      var over = name(A.you, 'You', 'user') + name(A.bot, 'Bill-pay bot', 'zap') + name(A.docs, 'late-fees.md: $30', 'file');
      over += bub(-160, -150, 'The late fee is $25.', 'bot', 'wrong', span(lt, 0.4, L[1]), 180, 'br');
      over += bub(-160, -150, 'The late fee is $30.', 'bot', 'right', span(lt, L[1] + 1, L[2]), 180, 'br');
      over += rail('How do you keep $25 away for good?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: 224, y: -56, text: 'the answer: in 2 minutes', tone: 'violet' }), inA(lt, L[3]));
      var pk = loop(b.pts, lt, 0.4, L[1], 1.2, 'msg', false, 'rect') + loop(a.pts, lt, L[1], L[2], 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    pain: function (lt, L) { return test(lt, L, 'pain'); },
    break: function (lt, L) { return test(lt, L, 'break'); },
    predict: function (lt, L) { return test(lt, L, 'predict'); },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cards = [['c1', 'AutoPay', '4021'], ['c2', 'past due', '7730'], ['c3', 'returned', '5512']];
      var ents = '', over = '';
      cards.forEach(function (c, i) {
        var o = C[c[0]], a = inA(lt, L[1] + .5 * i - (i === 0 ? 1 : 0));
        ents += fade(D.Card({ x: o.x, y: o.y, last4: c[2], highlight: on(3) && lt < L[4] }), i === 0 ? inA(lt, 0.4) : a);
        over += fade(P({ x: o.x, y: G.under(o), text: c[1], tone: 'plain' }), i === 0 ? inA(lt, L[1]) : a);
      });
      ents += fade(D.Card({ x: C.c4.x, y: C.c4.y, last4: '9087', mat: 'orange', highlight: on(2) && lt < L[3] }), inA(lt, L[2] + .6));
      over += fade(P({ x: C.c4.x, y: G.under(C.c4), text: 'a new bug', tone: 'sand' }), inA(lt, L[2] + .6));
      over += rail('Test accounts for a payments system', 'sand', span(lt, 0.3, L[2]));
      over += rail('Every release runs against all of them', 'ink', span(lt, L[2] + 1.4, L[4]));
      [['account = test case', 0], ['its details = the facts that must hold', 1], ['all accounts = the test set', 2]].forEach(function (m) {
        over += fade(P({ x: 210, y: -84 + 36 * m[1], text: m[0], tone: 'violet' }), inA(lt, L[3] + .9 * m[1]));
      });
      if (on(4)) {
        ents += fade(D.Dice({ x: C.dice.x, y: C.dice.y, highlight: true }), inA(lt, L[4]));
        over += fade(P({ x: C.dice.x, y: G.under(C.dice), text: 'the bot varies', tone: 'danger' }), inA(lt, L[4]));
        over += rail('So run each case more than once', 'mint', inA(lt, L[4] + 1.2), 1);
      }
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) { return chain(lt, L, 'name'); },
    guard: function (lt, L) { return chain(lt, L, 'guard'); },
    moral: function (lt, L) { return chain(lt, L, 'moral'); }
  };

  // one test against the bot: pain (exact match), break (loose match), predict (a fact list)
  function test(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var run = k === 'pain' ? during(2, 4) : k === 'break' ? during(1, 3) : during(2, 4);
    var a = D.Connect(B.form, B.bot, { variant: run ? 'solid' : 'dashed' });
    var rows, title, tag;
    if (k === 'pain') { title = 'late-fee'; tag = 'assertEquals: the full answer'; rows = [{ label: 'exact' }, { label: 'answer', mark: on(3) ? 'bad' : null }]; }
    if (k === 'break') { title = 'late-fee'; tag = 'contains "fee"'; rows = [{ label: 'fee', mark: on(1) ? 'ok' : null }]; }
    if (k === 'predict') { title = 'autopay'; tag = 'must include: 2 days | two days'; rows = [{ label: 'question' }, { label: '2 days', mark: on(3) ? 'ok' : null }]; }
    var ents = D.Form({ x: B.form.x, y: B.form.y, title: title, rows: rows, highlight: k === 'predict' ? during(0, 2) : during(0, 1) }) + bot(B.bot, run);
    var over = name(B.form, k === 'pain' ? 'A unit test' : k === 'break' ? 'A looser test' : 'A fact list', 'check') + name(B.bot, 'Bill-pay bot', 'zap');
    over += fade(P({ x: -224, y: k === 'predict' ? -112 : -90, text: tag, tone: 'sand' }), inA(lt, k === 'predict' ? L[1] : k === 'pain' ? L[1] : L[0]));
    var pk = run ? loop(a.pts, lt, 0, 99, 1.2, 'mine') : '';
    if (k === 'pain') {
      over += rail('A bug becomes a test. The test runs on every change.', 'ink', span(lt, 0.3, L[1]));
      over += fade(P({ x: 196, y: -84, text: 'expects: "A $30 late fee applies."', tone: 'violet' }), inA(lt, L[1] + .6));
      over += bub(120, -10, 'The late fee is $30.', 'bot', 'right', inA(lt, L[2] + .8), 200);
      over += rail('Red: a right answer fails', 'danger', inA(lt, L[3]));
      over += rail('Wish: every right wording passes, nothing else', 'mint', inA(lt, L[4]), 1);
    }
    if (k === 'break') {
      over += bub(120, -10, 'The fee is $25.', 'bot', 'wrong', inA(lt, L[1] + .6), 200);
      over += fade(P({ x: 196, y: -84, text: 'test: green', tone: 'mint' }), inA(lt, L[1] + 1.4));
      over += rail('A wrong answer passes', 'danger', span(lt, L[2], L[3]));
      over += rail('Too strict: right answers fail', 'sand', inA(lt, L[3]));
      over += rail('Too loose: wrong answers pass', 'danger', inA(lt, L[3] + 1.6), 1);
    }
    if (k === 'predict') {
      over += rail('Keep the question. List the facts.', 'ink', span(lt, 0.3, L[2]));
      over += fade(P({ x: -224, y: -80, text: 'the bar: either one passes', tone: 'violet' }), inA(lt, L[1] + 1.4));
      over += bub(150, -46, 'AutoPay runs two days before your due date.', 'bot', on(3) ? 'right' : null, inA(lt, L[2] + .6), 210);
      over += rail('Pass or fail?', 'ink', span(lt, L[2] + 1, L[3]));
      over += bub(150, 40, 'AutoPay runs on your due date.', 'bot', lt >= L[3] + 2.6 ? 'wrong' : null, inA(lt, L[3] + 1.2), 210);
      over += rail('One fact list. Many right wordings pass.', 'mint', inA(lt, L[4]));
    }
    return { links: a.svg, ents: ents, packets: pk, over: over };
  }

  // the test set: fail notes and your facts fill a table that the bot runs
  function chain(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var a = D.Connect(F.log, F.set, { variant: 'solid' }), b = D.Connect(F.set, F.bot, { variant: 'solid' });
    var withYou = k !== 'name';
    var c = withYou ? D.Connect(F.docs, F.you, { variant: 'solid' }) : null, d = withYou ? D.Connect(F.you, F.set, { variant: 'solid' }) : null;
    var hl = k === 'name' ? (during(0, 1) ? 0 : during(1, 2) ? [0, 1, 2] : null) : k === 'guard' && on(3) ? 4 : null;
    var status = k === 'guard' && on(3) ? ['ok', 'ok', 'ok', 'ok', 'bad', 'ok'] : null;
    var ents = D.Ledger({ x: F.log.x, y: F.log.y, rows: 12 }) +
      D.Table({ x: F.set.x, y: F.set.y, rows: 6, cols: 3, hl: hl, status: status, highlight: (k === 'name' && during(2, 99)) || (k === 'guard' && on(3)) }) + bot(F.bot, k === 'moral' && on(2));
    if (withYou) ents += D.Docs({ x: F.docs.x, y: F.docs.y, count: 5, highlight: k === 'guard' && during(1, 2) }) + you(F.you, 'right', k === 'guard' && during(1, 3));
    var over = name(F.log, 'fail notes', 'file') + name(F.set, 'testset.jsonl', 'file') + name(F.bot, 'Bill-pay bot', 'zap');
    if (withYou) over += name(F.docs, 'Acme docs', 'file') + name(F.you, 'You', 'user');
    var links = a.svg + b.svg + (c ? c.svg + d.svg : ''), pk = '';
    if (k === 'name') {
      over += fade(P({ x: 210, y: 70, text: 'one input + what a good output must hold', tone: 'violet' }), inA(lt, L[0] + .6));
      over += fade(P({ x: 210, y: 104, text: 'a golden case fails: the release waits', tone: 'danger' }), inA(lt, L[1] + .6));
      over += fade(P({ x: 210, y: 138, text: 'one JSON record per line', tone: 'violet' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 0, y: 196, text: 'testset.jsonl', tone: 'ink' }), inA(lt, L[3]));
      pk = loop(a.pts, lt, 0, L[2], 1.2, 'mine') + loop(b.pts, lt, L[2], 99, 1.2, 'mine');
    }
    if (k === 'guard') {
      over += rail('One rule before you write a hundred', 'ink', span(lt, 0.3, L[1]));
      over += rail('Copy each fact from the docs yourself', 'mint', inA(lt, L[1]));
      over += fade(P({ x: 210, y: 70, text: 'a model writes the answers: it agrees with itself', tone: 'danger' }), inA(lt, L[1] + 2.2));
      over += fade(P({ x: 210, y: 112, text: 'doc: $5,000 · case: $5000', tone: 'danger' }), inA(lt, L[2] + 1));
      over += fade(P({ x: 210, y: 146, text: 'a right answer fails', tone: 'sand' }), inA(lt, L[2] + 2.4));
      over += rail('Fails on every run? Suspect the case first.', 'sand', inA(lt, L[3]), 1);
      pk = loop(c.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(d.pts, lt, L[1] + .6, L[3], 1.2, 'mine');
    }
    if (k === 'moral') {
      over += rail('How do you keep $25 away for good?', 'ink', span(lt, 0.3, L[3]));
      over += fade(P({ x: 210, y: 70, text: 'a case: the question + facts from the docs', tone: 'violet' }), inA(lt, L[1] + .4));
      over += bub(268, -150, 'The late fee is $30.', 'bot', 'right', inA(lt, L[2] + .3), 170, 'bl');
      over += bub(268, -96, 'You pay a $30 fee.', 'bot', 'right', inA(lt, L[2] + 1.3), 170, 'bl');
      over += rail('Test the facts. Let the words vary.', 'ink', inA(lt, L[3]));
      over += fade(P({ x: 210, y: 112, text: 'next: code checks score every answer', tone: 'sand' }), inA(lt, L[4]));
      pk = loop(a.pts, lt, L[1], 99, 1.2, 'mine') + loop(c.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect') + loop(d.pts, lt, L[1] + .6, 99, 1.2, 'mine') + loop(b.pts, lt, L[2], 99, 1.2, 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over };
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
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Test case', 'Golden question', 'JSON Lines'].map(function (w, i) {
      var lit = i === 0 ? (lt >= L[0] && lt < L[1]) : i === 1 ? (lt >= L[1] && lt < L[2]) : lt >= L[2];
      return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
