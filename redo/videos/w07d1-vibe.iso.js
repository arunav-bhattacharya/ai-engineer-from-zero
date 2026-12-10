/* House 3D frames for "The vibe check, and what it hides" (w07d1-vibe).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', hides: 'What it hides', teammate: 'The obvious fix', route: 'A test payment', trials: 'Make a guess', name: 'Name it', guard: 'Where an eval fools you', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: 'bl', max: max || 220 }), a); }
  function you(o, face, hi) { return D.Person({ x: o.x, y: o.y, role: 'engineer', face: face || 'right', highlight: hi }); }
  function bot(o, hi) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'left', highlight: hi }); }
  var OK7 = ['ok', 'ok', 'bad', 'ok', 'ok', 'bad', 'ok', 'ok', 'bad', 'ok'];

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-224, 14), bot: G.person(0, 126), ship: G.container(224, 14) };
  var B = { you: G.person(224, -70), bot: G.person(56, 14), set: G.table(-84, -56, 10, 3), old: G.table(-84, 84, 6, 3) };
  var C = { you: G.person(-196, -42), mate: G.person(196, -42), bot: G.person(0, 56), scale: G.scales(0, -98) };
  var E = { acct: G.dot(-224, -42, 34), payee: G.dot(0, 70, 34), recon: G.table(224, -42, 10, 3) };
  var T = { you: G.person(-224, -28), bot: G.person(0, 84), dice: G.dice(224, 70) };
  var N = { set: G.table(-224, -42, 6, 3), bot: G.person(0, 70), form: G.form(224, -42), rev: G.person(112, -98) };

  var S = {
    ask: function (lt, L) {
      var a = D.Connect(A.you, A.bot, { heads: 'both', variant: lt >= L[1] && lt < L[2] ? 'solid' : 'dashed' });
      var b = D.Connect(A.bot, A.ship, { variant: lt >= L[2] ? 'solid' : 'off' });
      var ents = you(A.you, 'right', lt >= L[1] && lt < L[2]) + bot(A.bot, lt < L[1] || (lt >= L[2] && lt < L[3])) +
        fade(D.Container({ x: A.ship.x, y: A.ship.y }), inA(lt, L[2]));
      var over = name(A.you, 'You', 'user') + name(A.bot, 'Bill-pay bot', 'zap') + fade(name(A.ship, 'Shipped', 'check', 'mint'), inA(lt, L[2]));
      over += fade(P({ x: 110, y: 150, text: 'prompt: changed', tone: 'sand' }), span(lt, L[0], L[3]));
      var qs = ['When does AutoPay run?', 'How much is the late fee?', 'Can I pay with my other credit card?'];
      qs.forEach(function (q, i) { over += bub(-196, -150 + 34 * i, q, 'person', null, span(lt, L[1] + .8 * i, L[3])); });
      over += bub(0, 40, 'AutoPay runs 2 days before the due date.', 'bot', 'right', span(lt, L[1] + 2.4, L[3]), 200);
      over += rail('Three good answers. What did you really test?', 'ink', inA(lt, L[3]), 1);
      var pk = ride(a.pts, lt, L[1], 1.1, 'req') + ride(a.pts, lt, L[1] + .8, 1.1, 'req') + ride(a.pts, lt, L[1] + 1.6, 1.1, 'req') +
        ride(a.pts, lt, L[1] + 2.4, 1.1, 'back', true) + loop(b.pts, lt, L[2], L[3], 1.2, 'write', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    hides: function (lt, L) {
      var a = D.Connect(B.you, B.bot, { heads: 'both', variant: 'dashed' });
      var s = D.Connect(B.set, B.bot, { variant: lt >= L[1] ? 'dashed' : 'off' });
      var o = D.Connect(B.old, B.bot, { variant: 'off' });
      var ents = fade(D.Table({ x: B.set.x, y: B.set.y, rows: 10, cols: 3, hl: [1, 4, 7], highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Table({ x: B.old.x, y: B.old.y, rows: 6, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'ok', 'ok'], highlight: lt >= L[3] && lt < L[4] }), inA(lt, L[3])) +
        bot(B.bot, lt < L[1]) + you(B.you, 'left', lt >= L[0] && lt < L[1]);
      var over = name(B.you, 'You', 'user') + name(B.bot, 'Bill-pay bot', 'zap') +
        fade(name(B.set, 'Real questions', 'file'), inA(lt, L[1])) + fade(name(B.old, 'Earlier set: not run again', 'clock', 'danger'), inA(lt, L[3]));
      over += fade(P({ x: 56, y: -66, text: 'the answers read well', tone: 'mint' }), span(lt, L[0], L[1]));
      over += fade(P({ x: -84, y: -150, text: 'you tried 3: your own assumptions', tone: 'violet' }), inA(lt, L[1]));
      var forget = lt >= L[2] + 2 ? .25 : 1;
      over += bub(268, 60, 'AutoPay runs 2 days before.', 'bot', 'right', span(lt, L[2], L[4]), 170);
      over += bub(268, 94, 'The late fee is $30.', 'bot', 'right', span(lt, L[2] + .5, L[4]), 170);
      over += bub(268, 128, 'Yes, any card works.', 'bot', 'wrong', span(lt, L[2] + 1, L[4]) * forget, 170);
      over += fade(P({ x: 268, y: 164, text: 'the odd third one: forgotten', tone: 'sand' }), span(lt, L[2] + 2, L[4]));
      over += rail('Next month: better or worse? No data.', 'danger', inA(lt, L[4]), 1);
      var pk = loop(o.pts, lt, L[3] + .5, L[4], 1.3, 'poison', false, 'rect');
      return { links: a.svg + s.svg + o.svg, ents: ents, packets: pk, over: over };
    },
    teammate: function (lt, L) {
      var a = D.Connect(C.you, C.bot, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var m = D.Connect(C.mate, C.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var sway = lt >= L[2] ? Math.round(Math.sin((lt - L[2]) * 2.2)) : 0;
      var ents = you(C.you, 'right', lt >= L[2] && lt < L[3]) + fade(D.Person({ x: C.mate.x, y: C.mate.y, role: 'person', face: 'left', highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[0])) +
        bot(C.bot) + fade(D.Scales({ x: C.scale.x, y: C.scale.y, tilt: sway }), inA(lt, L[2]));
      var over = name(C.you, 'You', 'user') + fade(name(C.mate, 'Teammate', 'user'), inA(lt, L[0])) + name(C.bot, 'Bill-pay bot', 'zap');
      over += bub(-150, -150, 'It got better.', 'person', null, inA(lt, L[2]), 160);
      over += bub(236, -150, 'It got worse.', 'person', null, inA(lt, L[1] + 1), 160);
      over += fade(P({ x: C.you.x, y: G.under(C.you) + 30, text: '3 questions', tone: 'sand' }), inA(lt, L[2]));
      over += fade(P({ x: C.mate.x, y: G.under(C.mate) + 30, text: '3 other questions', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: 0, y: G.under(C.scale) + 6, text: 'no data settles it', tone: 'danger' }), inA(lt, L[2] + 1.2));
      over += fade(P({ x: 0, y: 190, text: 'That is not a test. That is a debate.', tone: 'ink' }), inA(lt, L[3]));
      var pk = loop(m.pts, lt, L[1], L[2], 1.2, 'req') + loop(a.pts, lt, L[2], L[3], 1.2, 'req');
      return { links: a.svg + m.svg, ents: ents, packets: pk, over: over };
    },
    route: function (lt, L) {
      var r = D.Connect(E.acct, E.payee, { variant: lt >= L[1] ? 'solid' : 'dashed', busy: lt >= L[2] && lt < L[3] });
      var c = D.Connect(E.payee, E.recon, { variant: lt >= L[2] ? 'solid' : 'off' });
      var ents = D.Cylinder({ x: E.acct.x, y: E.acct.y, mat: 'purple', icon: 'database' }) + D.Cylinder({ x: E.payee.x, y: E.payee.y, mat: 'green', icon: 'database' }) +
        fade(D.Table({ x: E.recon.x, y: E.recon.y, rows: 10, cols: 3, status: OK7, hl: lt >= L[4] ? [2, 5, 8] : null, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(E.acct, 'Your account', 'database') + name(E.payee, 'Payee', 'database') + fade(name(E.recon, 'End-of-day reconciliation', 'file', 'mint'), inA(lt, L[2]));
      over += rail('A new payment route', 'sand', span(lt, L[0], L[2]));
      over += fade(P({ x: -224, y: 100, text: 'one $10 test payment: it works', tone: 'mint' }), inA(lt, L[1] + 1.2));
      over += fade(P({ x: 224, y: -120, text: 'every payment · its status · the exceptions', tone: 'violet' }), inA(lt, L[2] + .6));
      over += fade(P({ x: -224, y: 134, text: '= your 3 questions', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: 224, y: G.under(E.recon) + 30, text: '= the test set · exceptions = failures to read', tone: 'violet' }), inA(lt, L[4]));
      over += rail('A row has one right value. A bot has many right answers.', 'danger', inA(lt, L[5]));
      var pk = ride(r.pts, lt, L[1], 1.6, 'msg', false, 'rect') + loop(r.pts, lt, L[2], L[3], .9, 'msg', false, 'rect') + loop(c.pts, lt, L[2] + .5, L[3], 1.1, 'mine');
      return { links: r.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    trials: function (lt, L) {
      var a = D.Connect(T.you, T.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = you(T.you, 'right', lt >= L[1] && lt < L[2]) + bot(T.bot, lt >= L[3] && lt < L[4]) + fade(D.Dice({ x: T.dice.x, y: T.dice.y, value: 4, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(T.you, 'You', 'user') + name(T.bot, 'Bill-pay bot', 'zap') + fade(name(T.dice, '4 trials', 'eye'), inA(lt, L[2]));
      over += rail('One more thing a vibe check hides', 'sand', span(lt, L[0], L[1]));
      over += bub(-224, -120, 'Can I cancel a payment that says Processing?', 'person', null, inA(lt, L[1]), 200);
      var R = [['No. It cannot be changed.', 'right', L[1] + 1.5], ['No, Processing cannot change.', 'right', L[3]], ['Yes. Cancel it in Activity.', 'wrong', L[3] + .9], ['No. It cannot be changed.', 'right', L[3] + 1.8]];
      R.forEach(function (r, i) { over += bub(240, -160 + 36 * i, r[0], 'bot', r[1], inA(lt, r[2]), 200); });
      over += fade(P({ x: T.bot.x, y: T.bot.y - 52, text: 'the same answer, 4 times?', tone: 'ink' }), span(lt, L[2], L[3]));
      over += rail('One good answer proved very little.', 'ink', inA(lt, L[4]), 1);
      var pk = ride(a.pts, lt, L[1], 1.2, 'req') + ride(a.pts, lt, L[1] + 1.2, 1.0, 'back', true) +
        [0, .9, 1.8].map(function (d) { return ride(a.pts, lt, L[3] + d - .6, .7, 'back', true); }).join('');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) { return evalLoop(lt, L, 'name'); },
    guard: function (lt, L) { return evalLoop(lt, L, 'guard'); },
    moral: function (lt, L) { return evalLoop(lt, L, 'moral'); }
  };
  // the eval loop, reused by the last three scenes: test set -U-> bot -V-> scorecard
  function evalLoop(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var show = k !== 'name' || on(2);
    var a = D.Connect(N.set, N.bot, { variant: show ? 'solid' : 'off' }), b = D.Connect(N.bot, N.form, { variant: show ? 'solid' : 'off' });
    var rv = k === 'guard' && on(4) ? D.Connect(N.rev, N.form, { variant: 'off' }) : null;
    var scored = (k === 'name' && on(3)) || k !== 'name';
    var ents = fade(D.Table({ x: N.set.x, y: N.set.y, rows: 6, cols: 3, status: scored ? ['ok', 'ok', 'bad', 'ok', 'ok', 'bad'] : null, highlight: (k === 'guard' && during(3, 4)) || (k === 'moral' && during(2, 3)) }), show ? 1 : .3) +
      D.Person({ x: N.bot.x, y: N.bot.y, role: 'bot', face: 'right', highlight: k === 'guard' && during(1, 2) }) +
      fade(D.Form({ x: N.form.x, y: N.form.y, rows: [{ mark: scored ? 'ok' : null }, { mark: scored ? 'ok' : null }, { mark: scored ? 'bad' : null }, { mark: scored ? 'ok' : null }], highlight: (k === 'guard' && during(2, 3)) || (k === 'moral' && on(3)) }), show ? 1 : .3) +
      (rv ? fade(D.Person({ x: N.rev.x, y: N.rev.y, role: 'person', face: 'right' }), inA(lt, L[4])) : '');
    var over = fade(name(N.set, 'Fixed questions', 'file') + name(N.form, 'Scorecard', 'check'), show ? 1 : .3) + name(N.bot, 'Bill-pay bot', 'zap') +
      (rv ? fade(name(N.rev, 'A person: never asked', 'user', 'danger'), inA(lt, L[4])) : '');
    var pk = '', links = a.svg + b.svg + (rv ? rv.svg : '');
    if (k === 'name') {
      over += fade(P({ x: 0, y: -120, text: 'a check by feel', tone: 'sand' }), span(lt, L[0], L[2]));
      over += fade(P({ x: 0, y: -88, text: 'OpenAI: vibe-based evals are an anti-pattern', tone: 'danger' }), span(lt, L[1], L[2]));
      over += fade(P({ x: N.form.x, y: G.under(N.form) + 30, text: 'a score for each answer · a pass rate', tone: 'mint' }), inA(lt, L[3]));
      pk = loop(a.pts, lt, L[2], 99, 1.2, 'mine') + loop(b.pts, lt, L[2] + .7, 99, 1.2, 'msg', false, 'rect');
    }
    if (k === 'guard') {
      over += rail('An eval can fool you too: four ways', 'ink', inA(lt, L[0]));
      over += fade(P({ x: -120, y: -118, text: '1 · impressions, or evals after launch', tone: 'danger' }), inA(lt, L[1]));
      over += fade(P({ x: N.form.x, y: G.under(N.form) + 30, text: '2 · generic scores', tone: 'danger' }), inA(lt, L[2]));
      over += fade(P({ x: N.set.x, y: G.under(N.set) + 30, text: '3 · test data unlike real traffic', tone: 'danger' }), inA(lt, L[3]));
      pk = loop(a.pts, lt, L[0], 99, 1.3, 'mine') + loop(b.pts, lt, L[0] + .7, 99, 1.3, 'msg', false, 'rect');
    }
    if (k === 'moral') {
      over += rail('Three good answers. What did you really test?', 'ink', span(lt, L[0], L[3]));
      over += fade(P({ x: 0, y: -118, text: 'only those 3 answers, once', tone: 'sand' }), span(lt, L[1], L[3]));
      over += fade(P({ x: N.set.x, y: G.under(N.set) + 30, text: 'other questions, asked more than once', tone: 'violet' }), inA(lt, L[2]));
      over += rail('Fixed questions · every change · read the failures', 'mint', inA(lt, L[3]));
      over += fade(P({ x: N.form.x, y: G.under(N.form) + 30, text: 'next: several trials', tone: 'sand' }), inA(lt, L[4]));
      pk = loop(a.pts, lt, L[2], 99, 1.2, 'mine') + loop(b.pts, lt, L[2] + .7, 99, 1.2, 'msg', false, 'rect');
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
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Vibe check', 'Eval'].map(function (w, i) {
      var lit = i === 0 ? (lt >= L[0] && lt < L[2]) : lt >= L[2]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
