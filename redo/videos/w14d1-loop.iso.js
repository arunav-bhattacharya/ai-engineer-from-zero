/* House 3D frames for "How an AI interview loop runs" (w14d1-loop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Two companies: a candidate -V-> the coding round of Company A -V-> its AI assistant; the candidate -U-> the coding
   round of Company B. The loop: candidate -V-> screen -U-> take-home -V-> live coding -U-> system design -V-> deep dive
   -U-> values -(-V)-> debrief, as on the lesson stage. The analogy: a card -V-> three merchant tills in a zigzag.
   Numbers: Karat, 400 leaders, 62% of organizations ban AI in technical interviews (vendor data). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'One rule for all?', analogy: 'Settings per merchant', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // A: two companies: candidate -V-> coding round A -V-> its assistant; candidate -U-> coding round B
  var A = { cand: G.person(-280, 56), appA: G.app(-168, 0), bot: G.person(-56, -56), appB: G.app(-168, 112) };
  // R: the loop, as on the lesson stage
  var R = { cand: G.person(-336, 28), screen: G.person(-224, -28), take: G.docs(-112, 28), code: G.app(0, -28),
    design: G.server(112, 28), deep: G.lens(224, -28), values: G.person(336, 28), debrief: G.scales(224, 84), bot: G.person(-112, -84) };
  var UP = { screen: 1, code: 1, deep: 1 };
  var RN = { cand: 'candidate', screen: 'screen', take: 'take-home', code: 'live coding', design: 'system design', deep: 'deep dive', values: 'values', debrief: 'debrief' };
  var CHAIN = [['cand', 'screen'], ['screen', 'take'], ['take', 'code'], ['code', 'design'], ['design', 'deep'], ['deep', 'values'], ['values', 'debrief']];
  // F: a release pipeline: build -U-> tests -V-> review -U-> deploy
  var F = { build: G.app(-280, -14), tests: G.form(-168, 42), review: G.person(-56, -14), deploy: G.container(56, 42) };
  // M: a payment pipeline: a card -V-> till 1 -U-> till 2 -V-> till 3
  var M = { card: G.card(-280, 56), t1: G.receipt(-168, 0), t2: G.receipt(-56, 56), t3: G.receipt(56, 0) };
  // S: the survey: a table of leaders -U-> a gauge; Meta: round 1 -U-> round 2, an assistant -V- of round 1, a gate -V- of round 2
  var Q = { tbl: G.table(-280, -28, 4, 3), gauge: G.gauge(-168, 28), m1: G.app(-280, 84), m2: G.app(-168, 140), mbot: G.person(-168, 28), mgate: G.gate(-56, 84) };
  // E: the email: candidate -V-> the email -U-> the recruiter
  var E = { cand: G.person(-336, 56), form: G.form(-224, 0), rec: G.person(-112, 56) };

  function rname(k, tone, a) {  // the name of a round of the loop: above a top-row round, below the others
    var o = R[k], y = k === 'debrief' ? o.y + 40 : UP[k] ? o.y - 40 : G.under(o), x = k === 'debrief' ? o.x + 74 : o.x;
    return fade(P({ x: x, y: y, text: RN[k], tone: tone || 'plain' }), a == null ? 1 : a);
  }
  function rtag(k, text, tone, a) {  // a second pill on a round, past its name
    var o = R[k], y = UP[k] ? o.y - 66 : G.under(o) + 26;
    return fade(P({ x: o.x, y: y, text: text, tone: tone }), a);
  }
  function theLoop(lt, o) {  // the interview loop; o.hi, o.dim: maps of round keys; o.a: a fade per round key
    o = o || {}; var hi = o.hi || {}, dim = o.dim || {}, a = o.a || {};
    var L = {};
    CHAIN.forEach(function (c) { L[c[0] + c[1]] = D.Connect(R[c[0]], R[c[1]], { variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' }); });
    var f = function (k) { return a[k] == null ? 1 : a[k]; };
    var ents = fade(D.Person({ x: R.cand.x, y: R.cand.y, role: 'student', face: 'right', highlight: hi.cand, dim: dim.cand }), f('cand')) +
      fade(D.Person({ x: R.screen.x, y: R.screen.y, role: 'person', face: 'left', hold: 'phone', highlight: hi.screen, dim: dim.screen }), f('screen')) +
      fade(D.Docs({ x: R.take.x, y: R.take.y, highlight: hi.take, dim: dim.take }), f('take')) +
      fade(D.App({ x: R.code.x, y: R.code.y, highlight: hi.code, dim: dim.code }), f('code')) +
      fade(D.Server({ x: R.design.x, y: R.design.y, highlight: hi.design, dim: dim.design }), f('design')) +
      fade(D.Lens({ x: R.deep.x, y: R.deep.y, highlight: hi.deep, dim: dim.deep }), f('deep')) +
      fade(D.Person({ x: R.values.x, y: R.values.y, role: 'teacher', face: 'left', highlight: hi.values, dim: dim.values }), f('values')) +
      fade(D.Scales({ x: R.debrief.x, y: R.debrief.y, tilt: o.tilt || 0, highlight: hi.debrief, dim: dim.debrief }), f('debrief'));
    var over = Object.keys(RN).map(function (k) { return dim[k] ? '' : rname(k, hi[k] ? 'mint' : 'plain', f(k)); }).join('');
    var lk = '';
    CHAIN.forEach(function (c) { lk += fade(L[c[0] + c[1]].svg, Math.min(f(c[0]), f(c[1]))); });
    return { L: L, links: lk, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {
        ca: D.Connect(A.cand, A.appA, { variant: 'solid' }),
        ab: D.Connect(A.appA, A.bot, { heads: 'both', variant: 'solid' }),
        cb: D.Connect(A.cand, A.appB, { variant: 'dashed' })
      };
      var ents = D.Person({ x: A.cand.x, y: A.cand.y, role: 'student', face: 'right', highlight: lt < L[1] }) +
        D.App({ x: A.appA.x, y: A.appA.y, highlight: on(1) && lt < L[1] + 3 }) +
        fade(D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'left', highlight: on(1) && lt < L[1] + 3 }), inA(lt, L[1] + .4)) +
        D.App({ x: A.appB.x, y: A.appB.y, highlight: on(1) && lt >= L[1] + 3 });
      var over = name(A.cand, 'you') + P({ x: A.appA.x, y: A.appA.y - 40, text: 'Company A: coding', tone: 'plain' }) +
        name(A.appB, 'Company B: coding');
      over += fade(name(A.bot, 'an AI assistant', 'mint'), inA(lt, L[1] + .6));
      over += rail('Two invites in one month', 'ink', inA(lt, .3));
      over += col([['Company A: AI allowed', 'mint']], 250, -64, lt, L[1] + .3);
      over += col([['Company B: the same?', 'sand']], 250, -30, lt, L[1] + 3.2);
      over += rail('Is that a safe plan?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.ca.pts, lt, .6, L[1], 1.2, 'req', false, .6) + loop(Lk.ab.pts, lt, L[1] + 1, L[1] + 3, 1.1, 'msg', false, .4) +
        loop(Lk.cb.pts, lt, L[1] + 3.2, 99, 1.2, 'req', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var fa = span(lt, 0, L[2]), lo = inA(lt, L[2] + .2);
      var Lk = { bt: D.Connect(F.build, F.tests, { variant: 'solid' }), tr: D.Connect(F.tests, F.review, { variant: 'solid' }), rd: D.Connect(F.review, F.deploy, { variant: 'solid' }) };
      var ents = '', over = '', lk = '', pk = '';
      if (fa > 0) {
        lk += fade(links(Lk), fa);
        ents += fade(D.App({ x: F.build.x, y: F.build.y, highlight: on(1) && lt < L[1] + 1.4 }) +
          D.Form({ x: F.tests.x, y: F.tests.y, title: 'tests', rows: [{ label: 'unit' }, { label: 'e2e' }], highlight: lt >= L[1] + 1.4 && lt < L[1] + 2.6 }) +
          D.Person({ x: F.review.x, y: F.review.y, role: 'engineer', face: 'left', highlight: lt >= L[1] + 2.6 && lt < L[1] + 3.6 }) +
          D.Container({ x: F.deploy.x, y: F.deploy.y, label: 'v2', highlight: lt >= L[1] + 3.6 }), fa);
        over += fade(P({ x: F.build.x, y: F.build.y - 40, text: 'build', tone: 'plain' }) + name(F.tests, 'tests') +
          P({ x: F.review.x, y: F.review.y - 40, text: 'review', tone: 'plain' }) + name(F.deploy, 'deploy'), fa);
        over += fade(rail('What you know: a release pipeline', 'ink', inA(lt, .3)), fa);
        over += fade(col([['each stage checks one thing', 'sand']], 250, -64, lt, L[1] + 2), fa);
        pk += loop(Lk.bt.pts, lt, L[1] + .4, L[2], 1, 'req', false, .2) + loop(Lk.tr.pts, lt, L[1] + 1.6, L[2], 1, 'req', false, .2) + loop(Lk.rd.pts, lt, L[1] + 2.8, L[2], 1, 'req', false, .2);
      }
      if (lo > 0) {
        var order = ['cand', 'screen', 'take', 'code', 'design', 'deep', 'values', 'debrief'], a = {};
        order.forEach(function (k, i) { a[k] = inA(lt, L[2] + .2 + (k === 'debrief' ? L[3] - L[2] : i * .55)); });
        var c = theLoop(lt, { a: a, hi: on(3) ? { debrief: true } : {} });
        lk += c.links; ents += c.ents; over += c.over;
        over += rail('An interview loop has the same shape', 'ink', inA(lt, L[2] + .3));
        if (on(3)) over += rail('The debrief decides', 'violet', inA(lt, L[3] + .3), 1);
        pk += loop(c.L.valuesdebrief.pts, lt, L[3] + .6, 99, 1.2, 'mine', false, .6);
      }
      return { links: lk, ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var stop = on(2);
      var c = theLoop(lt, { hi: { take: on(1) && lt < L[1] + 2, code: on(1) }, dim: {} });
      var lk = c.links + (on(1) ? fade(D.Connect(R.code, R.bot, { heads: 'both', variant: stop ? 'cut' : 'solid' }).svg, inA(lt, L[1] + 1.6)) : '');
      var ents = c.ents + (on(1) ? fade(D.Person({ x: R.bot.x, y: R.bot.y, role: 'bot', face: 'right', dim: stop }), inA(lt, L[1] + 1.6)) : '');
      var over = rail('The obvious plan: one rule for the whole loop', 'sand', inA(lt, .3)) + c.over;
      over += rtag('take', 'AI tools welcome', 'mint', inA(lt, L[1] + .3));
      if (on(1)) over += fade(name(R.bot, 'the assistant', stop ? 'danger' : 'mint'), inA(lt, L[1] + 1.8));
      over += rtag('code', 'this round: no AI', 'danger', inA(lt, L[2] + .3));
      over += chat(240, -112, 'Stop. This round bans AI.', 'person', inA(lt, L[2] + .6));
      over += rail('The round now tests a broken rule', 'danger', inA(lt, L[3] + .3), 1);
      var pk = loop(c.L.candscreen.pts, lt, .6, L[1], 1, 'req', false, .2) + loop(c.L.takecode.pts, lt, L[1] + .4, L[1] + 1.6, 1, 'req', false, .3);
      return { links: lk, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { c1: D.Connect(M.card, M.t1, { variant: 'solid' }), 12: D.Connect(M.t1, M.t2, { variant: 'solid' }), 23: D.Connect(M.t2, M.t3, { variant: 'solid' }) };
      var fail = on(2) && lt < L[3];
      var ents = D.Card({ x: M.card.x, y: M.card.y, last4: '4242', highlight: lt < L[1] }) +
        D.Receipt({ x: M.t1.x, y: M.t1.y, lines: 3, total: 'ok', highlight: on(1) && lt < L[1] + 2 }) +
        D.Receipt({ x: M.t2.x, y: M.t2.y, lines: 3, total: fail ? 'declined' : 'ok', mat: fail ? 'orange' : null, highlight: fail }) +
        D.Receipt({ x: M.t3.x, y: M.t3.y, lines: 3, total: 'ok' });
      var over = rail('A payment pipeline with several merchants', 'ink', inA(lt, .3));
      over += name(M.card, 'a payment') + P({ x: M.t1.x, y: M.t1.y - 26, text: 'merchant 1', tone: 'plain' }) + name(M.t2, 'merchant 2') + P({ x: M.t3.x, y: M.t3.y - 26, text: 'merchant 3', tone: 'plain' });
      over += col([['merchant 1: limit 500', 'plain'], ['merchant 2: limit 50', 'plain'], ['merchant 3: 3-D Secure on', 'plain']], 250, -64, lt, L[1] + .3, .9);
      over += fade(P({ x: M.t2.x, y: G.under(M.t2) + 28, text: 'copied limit: declined', tone: 'danger' }), span(lt, L[2] + .8, L[3]));
      over += col([['the loop = the pipeline', 'violet'], ['a round = a merchant', 'violet'], ['the AI rule = a merchant setting', 'mint']], 250, 50, lt, L[3] + .3, 1.6);
      over += rail('Where it breaks: an AI rule is not always written down', 'danger', inA(lt, L[4] + .3), 1);
      var pk = loop(Lk.c1.pts, lt, .6, L[2], 1.1, 'req', false, .3) + loop(Lk[12].pts, lt, L[1] + .4, L[2], 1.1, 'req', false, .3) +
        loop(Lk[23].pts, lt, L[1] + .8, L[2], 1.1, 'req', false, .3) + loop(Lk[12].pts, lt, L[2] + .2, L[2] + 1.4, 1.1, 'poison', false, 9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var sv = span(lt, 0, L[3]), mt = inA(lt, L[3] + .3);
      var lk = '', ents = '', over = '', pk = '';
      if (sv > 0) {
        var tg = D.Connect(Q.tbl, Q.gauge, { variant: 'solid' });
        lk += fade(tg.svg, sv);
        ents += fade(D.Table({ x: Q.tbl.x, y: Q.tbl.y, rows: 4, cols: 3, highlight: lt < L[1] }) +
          D.Gauge({ x: Q.gauge.x, y: Q.gauge.y, value: on(2) ? .62 * cl((lt - L[2]) / 1.2) : 0, highlight: on(2) }), sv);
        over += fade(name(Q.tbl, '400 engineering leaders') + P({ x: Q.gauge.x + 96, y: Q.gauge.y + 18, text: 'ban AI: ?', tone: on(2) ? 'danger' : 'sand' }), sv);
        over += fade(rail('A survey by Karat', 'ink', inA(lt, .3)), sv);
        over += fade(rail('Pause and guess', 'sand', span(lt, L[1] + .3, L[2]), 1), sv);
        over += fade(col([['62% of organizations ban AI', 'danger'], ['vendor data: Karat sells interviews', 'sand']], 250, -64, lt, L[2] + .3, 1.6), sv);
        pk += loop(tg.pts, lt, .8, L[3], 1.2, 'mine', false, .6);
      }
      if (mt > 0) {
        var Lk = { m12: D.Connect(Q.m1, Q.m2, { variant: 'solid' }), mb: D.Connect(Q.m1, Q.mbot, { heads: 'both', variant: 'solid' }), mg: D.Connect(Q.m2, Q.mgate, { variant: 'solid' }) };
        lk += fade(links(Lk), mt);
        ents += fade(D.App({ x: Q.m1.x, y: Q.m1.y, highlight: true }) + D.Person({ x: Q.mbot.x, y: Q.mbot.y, role: 'bot', face: 'left' }) +
          D.App({ x: Q.m2.x, y: Q.m2.y, highlight: true }) + D.Gate({ x: Q.mgate.x, y: Q.mgate.y, state: 'closed' }), mt);
        over += fade(name(Q.m1, 'Meta: coding round 1', 'mint') + name(Q.m2, 'Meta: coding round 2', 'mint') +
          P({ x: Q.mbot.x, y: Q.mbot.y - 52, text: 'an AI assistant', tone: 'plain' }) + name(Q.mgate, 'no AI', 'danger'), mt);
        over += rail('One loop, two coding rounds, two rules', 'violet', mt);
      }
      return { links: lk, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = theLoop(lt, { hi: on(1) && !on(2) ? { take: true, code: true, design: true } : {} });
      var over = rail('The interview loop: all the rounds for one job', 'ink', inA(lt, .3)) + c.over;
      over += rtag('take', 'AI: welcome', 'mint', inA(lt, L[1] + .3)) + rtag('code', 'AI: ?', 'danger', inA(lt, L[1] + .8)) + rtag('design', 'AI: ?', 'danger', inA(lt, L[1] + 1.3));
      over += rail('Anthropic: no AI unless told · Canva: AI required', 'sand', span(lt, L[1] + 2, L[2]), 1);
      over += rail('One round, one rule, in writing', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(c.L.candscreen.pts, lt, .6, L[1], 1, 'req', false, .2) + loop(c.L.valuesdebrief.pts, lt, 2.2, L[1], 1.1, 'mine', false, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cf: D.Connect(E.cand, E.form, { variant: 'solid' }), fr: D.Connect(E.form, E.rec, { variant: 'solid' }) };
      var ents = D.Person({ x: E.cand.x, y: E.cand.y, role: 'student', face: 'right' }) +
        D.Form({ x: E.form.x, y: E.form.y, title: 'email', rows: [{ label: 'AI?' }, { label: 'lang' }, { label: 'setup' }], highlight: on(1) && lt < L[2] }) +
        D.Person({ x: E.rec.x, y: E.rec.y, role: 'person', face: 'left', hold: 'phone', highlight: on(2) && lt < L[3] });
      var over = rail('Do you ask about everything?', 'sand', inA(lt, .3));
      over += name(E.cand, 'you') + P({ x: E.form.x, y: E.form.y - 34, text: 'one email', tone: 'plain' }) + name(E.rec, 'recruiter');
      over += col([['1. cut what the company pages answer', 'sand']], 220, -64, lt, L[1] + .3);
      over += col([['2. ask who knows · follow the newest rule', 'sand']], 220, -30, lt, L[2] + .3);
      over += col([['3. never invent experience with AI', 'danger']], 220, 4, lt, L[3] + .3);
      var pk = loop(Lk.cf.pts, lt, L[1] + .4, 99, 1.1, 'req', false, .6) + loop(Lk.fr.pts, lt, L[1] + 1.2, 99, 1.1, 'req', false, .6) +
        loop(Lk.fr.pts, lt, L[2] + 1, 99, 1.1, 'back', true, 1.2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {
        ca: D.Connect(A.cand, A.appA, { variant: 'dashed' }),
        cb: D.Connect(A.cand, A.appB, { variant: 'solid' })
      };
      var ents = D.Person({ x: A.cand.x, y: A.cand.y, role: 'student', face: 'right', highlight: on(1) && lt < L[2] }) +
        D.App({ x: A.appA.x, y: A.appA.y, dim: true }) + D.App({ x: A.appB.x, y: A.appB.y, highlight: true });
      var over = name(A.cand, 'you') + name(A.appB, 'Company B: coding', 'mint');
      over += rail('Do you use the assistant at Company B?', 'violet', inA(lt, .3));
      over += chat(-150, -40, 'Is an AI assistant allowed in this round?', 'person', span(lt, L[1] + .2, L[2] + 2));
      over += chat(40, 112, 'No AI in this round.', 'person', inA(lt, L[1] + 2.4));
      over += col([['ask, in writing', 'mint'], ['confirm when the round starts', 'mint']], 250, -64, lt, L[1] + .6, 1.4);
      over += rail('Map the loop. Carry no rule to the next round', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: System design: RAG chatbot at scale', 'sand']], 200, 72, lt, L[3] + .3);
      var pk = loop(Lk.cb.pts, lt, .6, 99, 1.2, 'req', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
