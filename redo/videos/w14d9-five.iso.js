/* House 3D frames for "Design cases: five parts in twenty minutes, then say the numbers" (w14d9-five).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The design check (parts, score, weak, strong, zero, moral): the checker on the centre line at (0, -56); the design
     (-140, 14) and the score (140, 14) are a mirror pair; the 20-minute timer is the lone object at (0, 84).
   - A hub with a mirror pair (ask, recital, split, credit): the hub at (0, -56), the pair at (-140, 14) and (140, 14), and a
     lone object at (0, 84).
   - A chain of four (trap): x = -210, -70, 70, 210, at y = 35 and -35 in turn.
   - The talk: the podium at (0, -56); three timed parts run (-140, 14) -> (0, 84) -> (140, 14), a V on the iso axes.
   Notes go in two columns at x = -250 and 250 (equal rows), or in one centred column. Rails are centred at the top.
   Facts (w14d9, labs/cases): five cases at 20 min and a 10-min talk; parts scored 0, 1 or 2; pass at 7 of 10 with no
   part at 0; code-review-weak.md: 2/10 FAIL (assumptions 0, flow 1, tests 0, failures 1, cost 0); code-review.md:
   10/10 (60 pull requests per day, median diff 180 lines, linters and tests first, at most 5 comments, a human approves
   each; 20 old pull requests with a known bug seeded back in, must find 15; about $0.03 per review, $1.80 per day);
   without its Cost section: 8/10 FAIL, cost 0; credits: incident (Roll back a bad release), docs (Write the README),
   110 min -> 70 min; talk.md: 2 min, 5 min, 3 min, 120,000 statements per month. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'Boxes and arrows', recital: 'Five short pieces', parts: 'Five parts',
    score: 'Zero, one or two', weak: 'A first attempt', strong: 'The strong design', zero: 'One part at zero',
    split: 'Model and code', credit: 'Two earlier cases', talk: 'A ten-minute talk', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function chain(segs, lt, t0, dur, kind) { return segs.map(function (s, k) { return ride(s && s.pts, lt, t0 + k * dur, dur, kind); }).join(''); }
  function loop(segs, lt, t0, t1, dur, kind, gap) {
    if (lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, per = dur * segs.length + g, k = (lt - t0) % per;
    return k > per - g ? '' : chain(segs, k, 0, dur, kind);
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var ROWY = [150, 184];
  function note(text, tone, a, side, row) { return fade(P({ x: side * 250, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, row) { return fade(P({ x: 0, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function links(L, al) { return Object.keys(L).map(function (k) { return !L[k] ? '' : (al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg); }).join(''); }

  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];
  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];
  var PARTS = ['Assumptions', 'Flow', 'Tests', 'Failures', 'Cost'];

  // ---- the design check: the lesson stage ---------------------------------------------------------------------------
  var O = { des: G.form(PAIR[0][0], PAIR[0][1]), chk: G.lens(HUB[0], HUB[1]), sc: G.receipt(PAIR[1][0], PAIR[1][1]), tm: G.hourglass(LONE[0], LONE[1]) };
  // st: sc (array of 5 scores or null), shown (rows visible), total, fill (timer), names, tones, hi
  function check(st) {
    var hi = st.hi || {}, sc = st.sc, n = st.shown == null ? 5 : st.shown;
    var Lk = { dc: D.Connect(O.des, O.chk, {}), cs: D.Connect(O.chk, O.sc, {}) };
    var rows = PARTS.map(function (p, i) {
      if (i >= n) return { label: '' };
      var v = sc ? sc[i] : null;
      return { label: v == null ? p : p + ' ' + v, mark: v == null ? null : (v === 0 ? 'bad' : v === 2 ? 'ok' : null) };
    });
    var ents = D.Form({ x: O.des.x, y: O.des.y, rows: rows, highlight: hi.des }) +
      D.Lens({ x: O.chk.x, y: O.chk.y, highlight: hi.chk }) +
      D.Receipt({ x: O.sc.x, y: O.sc.y, lines: 2, total: st.total || '?/10', highlight: hi.sc }) +
      D.Hourglass({ x: O.tm.x, y: O.tm.y, fill: st.fill == null ? 1 : st.fill, highlight: hi.tm });
    var N = Object.assign({ des: 'The design: five headings', chk: 'The checker', sc: 'The score', tm: 'A 20-minute timer' }, st.names || {});
    var T = st.tones || {};
    var over = name(O.des, N.des, T.des) + above(O.chk, N.chk, T.chk, 40) + name(O.sc, N.sc, T.sc) + name(O.tm, N.tm, T.tm);
    return { Lk: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var IV = G.person(PAIR[0][0], PAIR[0][1]), PR = G.form(HUB[0], HUB[1]), YU = G.person(PAIR[1][0], PAIR[1][1]), TM = G.hourglass(LONE[0], LONE[1]);
      var Lk = { ip: D.Connect(IV, PR, {}), yp: D.Connect(YU, PR, {}) };
      var ents = D.Person({ x: IV.x, y: IV.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: PR.x, y: PR.y, title: 'The prompt', rows: [{ label: 'review pull requests' }, { label: 'payments repo' }, { label: 'a human approves' }], highlight: lt >= L[1] && lt < L[2] }) +
        D.Person({ x: YU.x, y: YU.y, role: 'person', face: 'left', highlight: lt >= L[2] && lt < L[3] }) +
        D.Hourglass({ x: TM.x, y: TM.y, fill: 1 - cl(lt / 40), highlight: lt < L[1] });
      var over = name(IV, 'The interviewer') + above(PR, 'A code-review assistant', 'plain', 64) + name(YU, 'You') + name(TM, '20 minutes');
      over += rail('A prompt and a 20-minute timer', 'ink', span(lt, .3, L[2]));
      over += rail('Which part do most candidates leave out?', 'violet', inA(lt, L[2] + .3));
      over += note('The model name', 'plain', inA(lt, L[3] + .3), -1, 0) + note('The drawing', 'plain', inA(lt, L[3] + .6), -1, 1) +
        note('The tests', 'plain', inA(lt, L[3] + .9), 1, 0) + note('The cost', 'plain', inA(lt, L[3] + 1.2), 1, 1);
      var pk = loop([Lk.ip], lt, .5, 99, .9, 'msg', .7) + (lt >= L[2] ? loop([Lk.yp], lt, L[2] + .3, 99, .9, 'msg', .7) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var B = C4.map(function (c) { return G.box(c[0], c[1], 40, 30); });
      var Lk = { a: D.Connect(B[0], B[1], {}), b: D.Connect(B[1], B[2], {}), c: D.Connect(B[2], B[3], {}) };
      var NM = ['Get the diff', 'The model', 'Comments', 'A reviewer'], MAT = ['blue', 'purple', 'blue', 'green'];
      var up = lt >= L[1] + 1.4;
      var ents = B.map(function (b, i) { return fade(D.Block({ x: b.x, y: b.y, a: 40, t: 30, mat: MAT[i], icon: 'file', label: '', highlight: !up && lt >= i * .8 && lt < (i + 1) * .8 + .4 }), inA(lt, i * .8)); }).join('');
      var over = B.map(function (b, i) { return fade(i % 2 ? above(b, NM[i], 'plain', 44) : name(b, NM[i], 'plain'), inA(lt, i * .8 + .3)); }).join('');
      over += rail('Fifteen minutes of boxes and arrows', 'ink', span(lt, .3, L[1] + 1.2));
      over += rail('Time is up', 'danger', span(lt, L[1] + 1.4, L[2]));
      over += note('Tests: never said', 'danger', inA(lt, L[1] + 2.2), -1) + note('Cost: never said', 'danger', inA(lt, L[1] + 2.8), 1);
      over += rail('The answer: tests and cost', 'mint', inA(lt, L[2] + .3));
      over += rail('A reviewer looks for them first', 'violet', inA(lt, L[2] + 2.6), 1);
      var pk = up ? '' : chain([Lk.a, Lk.b, Lk.c], lt, 1.6, .8, 'msg') + loop([Lk.a, Lk.b, Lk.c], lt, 4.2, L[1] + 1.4, .8, 'msg', .6);
      return { links: links(Lk, { a: inA(lt, .8), b: inA(lt, 1.6), c: inA(lt, 2.4) }), ents: ents, packets: pk, over: over };
    },
    recital: function (lt, L) {
      var PN = G.person(PAIR[0][0], PAIR[0][1]), PC = G.docs(HUB[0], HUB[1]), TC = G.person(PAIR[1][0], PAIR[1][1]), PD = G.podium(LONE[0], LONE[1]);
      var Lk = { pp: D.Connect(PN, PC, {}), tp: D.Connect(TC, PC, {}) };
      var ents = D.Person({ x: PN.x, y: PN.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        D.Docs({ x: PC.x, y: PC.y, count: 5, highlight: lt < L[2] }) +
        D.Person({ x: TC.x, y: TC.y, role: 'teacher', face: 'left', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Podium({ x: PD.x, y: PD.y, highlight: lt >= L[2] + 3 && lt < L[3] }), inA(lt, L[2] + 2.6));
      var over = name(PN, 'A pianist') + above(PC, 'Five short pieces', 'plain', 44) + name(TC, 'The teacher: same five marks') +
        fade(name(PD, 'The recital'), inA(lt, L[2] + 2.9));
      over += rail('Each piece trains one hard passage', 'ink', span(lt, .3, L[2]));
      over += note('Piece = a design case', 'violet', inA(lt, L[2] + .6), -1, 0) + note('Length = 20 minutes', 'violet', inA(lt, L[2] + 2), -1, 1) +
        note('Recital = a 10-minute talk', 'violet', inA(lt, L[2] + 3.6), 1, 0) + note('Five marks = five parts', 'violet', inA(lt, L[2] + 1.2), 1, 1);
      over += rail('Where it breaks: you choose your own numbers', 'danger', inA(lt, L[3] + .3));
      var pk = loop([Lk.pp], lt, .5, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.tp], lt, L[1] + .3, 99, .9, 'back', .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    parts: function (lt, L) {
      var n = lt < L[1] ? 0 : lt < L[2] ? 1 + Math.min(2, Math.floor((lt - L[1]) / 2.4)) : 3 + Math.min(2, 1 + Math.floor((lt - L[2]) / 3));
      n = lt < L[1] ? 0 : Math.min(5, n);
      var p = check({ shown: n, names: { des: 'Same headings, same order' }, hi: { des: true } });
      var over = p.over;
      over += rail('Every design: the same five headings', 'ink', span(lt, .3, L[1]));
      over += note('Assumptions: numbers you choose', 'violet', inA(lt, L[1] + .3), -1, 0) + note('Flow: the steps in order', 'violet', inA(lt, L[1] + 2.4), -1, 1);
      over += note('Tests: proof it works', 'violet', inA(lt, L[1] + 4.6), 1, 0);
      over += note('Failures: what breaks, then what', 'violet', inA(lt, L[2] + .3), 1, 1);
      over += rail('Cost: a number per unit, such as $ per review', 'sand', inA(lt, L[2] + 3.2));
      var pk = loop([p.Lk.dc], lt, .5, 99, .9, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    score: function (lt, L) {
      var one = lt >= L[1], two = lt >= L[2] + .4;
      var sc = !one ? null : two ? [2, 2, 2, 2, 2] : [1, 1, 1, 1, 1];
      var p = check({ sc: sc, total: !one ? '?/10' : two ? '10/10' : '5/10', names: { sc: lt >= L[3] ? 'Pass: 7 of 10, no 0' : 'The score' },
        tones: { sc: lt >= L[3] ? 'mint' : 'plain' }, hi: { chk: lt < L[1], des: one && lt < L[3], sc: lt >= L[3] } });
      var over = p.over;
      over += rail('Each part: 0, 1 or 2', 'ink', span(lt, .3, L[2]));
      over += note('1: the general signal', 'plain', inA(lt, L[1] + .3), -1) + note('2: the point this case needs', 'mint', inA(lt, L[2] + .3), 1);
      over += mid('Code review: a seeded bug in the tests', 'sand', inA(lt, L[2] + 3.4), 1);
      over += rail('A pass: 7 of 10, with no part at 0', 'mint', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.dc, p.Lk.cs], lt, .5, 99, .8, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    weak: function (lt, L) {
      var scored = lt >= L[2];
      var p = check({ shown: 5, sc: scored ? [0, 1, 0, 1, 0] : null, total: scored ? '2/10' : '?/10',
        names: { des: 'A first attempt', chk: scored ? '2 of 10: FAIL' : 'Predict the score', sc: scored ? 'Three parts at 0' : 'The score' },
        tones: { des: 'sand', chk: scored ? 'danger' : 'violet', sc: scored ? 'danger' : 'plain' }, hi: { des: lt < L[2], sc: scored } });
      var over = p.over;
      over += note('"Reads the code, writes comments"', 'sand', span(lt, L[0] + .6, L[2]), -1) + note('"A strong model"', 'sand', span(lt, L[0] + 3.2, L[2]), 1);
      over += rail('"If it fails, we retry." Two headings.', 'sand', span(lt, L[1] + .3, L[2]));
      over += note('No numbers, no tests, no cost', 'danger', inA(lt, L[2] + .6), -1) + note('Flow 1, failures 1: only general', 'sand', inA(lt, L[3] + .3), 1);
      var pk = loop([p.Lk.dc], lt, .5, 99, .9, scored ? 'poison' : 'msg', .6) + (scored ? loop([p.Lk.cs], lt, L[2] + .3, 99, .9, 'poison', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    strong: function (lt, L) {
      var sc = [lt >= L[0] + .6 ? 2 : null, lt >= L[1] + .4 ? 2 : null, lt >= L[2] + .4 ? 2 : null, lt >= L[2] + 1.6 ? 2 : null, lt >= L[3] + .4 ? 2 : null];
      var done = lt >= L[3] + 4;
      var p = check({ shown: 5, sc: sc, total: done ? '10/10' : '?/10', names: { des: 'The strong design', chk: done ? '10 of 10: PASS' : 'The checker', sc: done ? 'Every part at 2' : 'The score' },
        tones: { des: 'mint', chk: done ? 'mint' : 'plain', sc: done ? 'mint' : 'plain' }, hi: { des: !done, sc: done } });
      var over = p.over;
      over += rail('60 pull requests per day · a median diff of 180 lines', 'ink', span(lt, .3, L[1]));
      over += rail('Linters and tests first · at most 5 comments · a human approves', 'ink', span(lt, L[1] + .3, L[2]));
      over += note('20 old pull requests, a bug seeded back in', 'mint', inA(lt, L[2] + .3), -1) + note('Must find 15', 'mint', inA(lt, L[2] + 3.2), 1);
      over += mid('About $0.03 per review · $1.80 per day', 'mint', inA(lt, L[3] + .3), 1);
      var pk = loop([p.Lk.dc, p.Lk.cs], lt, .5, 99, .8, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    zero: function (lt, L) {
      var cut = lt >= L[1];
      var p = check({ shown: 5, sc: [2, 2, 2, 2, cut ? 0 : 2], total: cut ? '8/10' : '10/10',
        names: { chk: cut ? 'Cost at 0: FAIL' : 'Still a pass?', sc: cut ? '8 of 10: above 7' : 'The score' },
        tones: { chk: cut ? 'danger' : 'violet', sc: cut ? 'sand' : 'plain' }, hi: { des: lt < L[1], chk: cut } });
      var over = p.over;
      over += rail('Delete the Cost section', 'sand', span(lt, .3, L[1]));
      over += note('8 of 10: above 7', 'sand', inA(lt, L[1] + .4), -1) + note('Cost at 0: FAIL', 'danger', inA(lt, L[1] + 2.4), 1);
      over += rail('One part at zero fails the whole design', 'danger', inA(lt, L[2] + .3));
      var pk = loop([p.Lk.dc], lt, .5, 99, .9, 'msg', .6) + (cut ? loop([p.Lk.cs], lt, L[1] + .3, 99, .9, 'poison', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    split: function (lt, L) {
      var MD = G.person(PAIR[0][0], PAIR[0][1]), FT = G.table(HUB[0], HUB[1], 5, 3), CD = G.app(PAIR[1][0], PAIR[1][1]), RC = G.receipt(LONE[0], LONE[1]);
      var wf = lt >= L[2];
      var Lk = { mf: D.Connect(MD, FT, {}), cf: D.Connect(CD, FT, {}) };
      var ents = D.Person({ x: MD.x, y: MD.y, role: 'bot', face: 'right', highlight: lt >= L[3] && lt < L[3] + 2.4 }) +
        D.Table({ x: FT.x, y: FT.y, rows: 5, cols: 3, hl: lt >= L[1] && !wf ? [Math.floor(lt * 2) % 5] : [], highlight: lt >= L[1] && !wf }) +
        D.App({ x: CD.x, y: CD.y, highlight: lt >= L[1] && lt < L[3] || lt >= L[3] + 2.4 }) +
        fade(D.Receipt({ x: RC.x, y: RC.y, lines: 2, total: 'totals ok', highlight: wf && lt < L[3] }), inA(lt, L[2]));
      var over = name(MD, 'Model: the language') + above(FT, 'The fee table', 'plain', 60) + name(CD, 'Code: the exact part') +
        fade(name(RC, 'Statement: code checks the totals'), inA(lt, L[2] + .3));
      over += rail('Three new cases, one shared point', 'ink', span(lt, .3, L[1]));
      over += note('No source row: unresolved', 'sand', inA(lt, L[1] + 3), -1) + note('Never a guessed fee', 'danger', inA(lt, L[1] + 4.4), 1);
      over += rail('An idempotency key stops a second send', 'violet', span(lt, L[2] + 3.6, L[3]));
      over += rail('Language: the model. Exact: code. Say it first.', 'mint', inA(lt, L[3] + .3));
      var pk = loop([Lk.mf], lt, .5, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.cf], lt, L[1] + .3, 99, .9, 'msg', .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    credit: function (lt, L) {
      var IN = G.docs(PAIR[0][0], PAIR[0][1]), LN = G.lens(HUB[0], HUB[1]), DC = G.docs(PAIR[1][0], PAIR[1][1]), TM = G.hourglass(LONE[0], LONE[1]);
      var both = lt >= L[2] + 1.2;
      var Lk = { il: D.Connect(IN, LN, {}), dl: D.Connect(DC, LN, {}) };
      var ents = D.Docs({ x: IN.x, y: IN.y, highlight: lt < L[1] }) + D.Lens({ x: LN.x, y: LN.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Docs({ x: DC.x, y: DC.y, highlight: lt < L[1] }) +
        D.Hourglass({ x: TM.x, y: TM.y, fill: both ? 70 / 110 : 1, highlight: lt >= L[2] });
      var over = name(IN, 'Incident: Roll back a bad release') + above(LN, lt >= L[1] ? 'Scored again first' : 'The checker', lt >= L[1] ? 'mint' : 'plain', 40) +
        name(DC, 'Docs bot: Write the README') + name(TM, both ? 'Practice: 70 minutes' : 'Practice: 110 minutes', both ? 'mint' : 'plain');
      over += rail('Two cases from earlier lessons', 'ink', span(lt, .3, L[1]));
      over += rail('A design that passed there counts once here', 'mint', span(lt, L[1] + .3, L[2]));
      over += note('No credit: 110 minutes', 'plain', inA(lt, L[2] + .3), -1) + note('Both credits: 70 minutes', 'mint', inA(lt, L[2] + 1.2), 1);
      var pk = loop([Lk.il], lt, .5, 99, .9, 'msg', .6) + loop([Lk.dl], lt, .8, 99, .9, 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    talk: function (lt, L) {
      var PD = G.podium(HUB[0], HUB[1]), A = G.form(PAIR[0][0], PAIR[0][1]), B = G.form(LONE[0], LONE[1]), C = G.form(PAIR[1][0], PAIR[1][1]);
      var Lk = { ab: D.Connect(A, B, {}), bc: D.Connect(B, C, {}) };
      var on = function (t) { return lt >= t; };
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: lt < L[1] || lt >= L[3] }) +
        fade(D.Form({ x: A.x, y: A.y, title: '2 min', rows: [{ label: 'the problem' }, { label: 'its numbers', mark: on(L[1] + 2) ? 'ok' : null }], highlight: on(L[1]) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Form({ x: B.x, y: B.y, title: '5 min', rows: [{ label: 'the flow' }, { label: 'one failure', mark: on(L[2] + 3) ? 'ok' : null }], highlight: on(L[2]) && lt < L[2] + 4 }), inA(lt, L[2])) +
        fade(D.Form({ x: C.x, y: C.y, title: '3 min', rows: [{ label: 'tests, cost' }, { label: 'next step', mark: on(L[2] + 6) ? 'ok' : null }], highlight: on(L[2] + 4) && lt < L[3] }), inA(lt, L[2] + 4));
      var over = above(PD, 'The talk: three timed parts', 'plain', 44) + fade(name(A, 'The problem'), inA(lt, L[1] + .3)) +
        fade(name(B, 'Flow and one failure'), inA(lt, L[2] + .3)) + fade(name(C, 'Tests, cost, next'), inA(lt, L[2] + 4.3));
      over += rail('Last: a talk about one design', 'ink', span(lt, .3, L[1]));
      over += rail('120,000 statements per month: say the number', 'sand', span(lt, L[1] + .3, L[3]));
      over += rail('Over 10 minutes: FAIL', 'danger', inA(lt, L[3] + .3));
      over += note('The checker reads the minute marks', 'plain', inA(lt, L[3] + .9), -1) + note('2 + 5 + 3 = 10', 'mint', inA(lt, L[3] + 1.6), 1);
      var pk = (on(L[2]) ? ride(Lk.ab.pts, lt, L[2] + .2, .9, 'msg') : '') + (on(L[2] + 4) ? ride(Lk.bc.pts, lt, L[2] + 4.2, .9, 'msg') : '');
      return { links: links(Lk, { ab: inA(lt, L[2]), bc: inA(lt, L[2] + 4) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var p = check({ shown: 5, sc: [2, 2, 2, 2, 2], total: '10/10', fill: 1 - cl(lt / 30), names: { chk: 'Score it before the example', sc: '10 of 10' },
        tones: { chk: lt >= L[1] ? 'mint' : 'plain', sc: 'mint' }, hi: { tm: lt < L[1], des: lt >= L[1] && lt < L[2] } });
      var over = p.over;
      over += note('Numbers first', 'plain', inA(lt, .6), -1) + note('Five minutes for failures and cost', 'plain', inA(lt, 1.8), 1);
      over += rail('Same five parts, every time', 'ink', span(lt, L[1] + .3, L[2]));
      over += rail('Say the numbers out loud', 'mint', inA(lt, L[2] + .3));
      over += rail('No number: an opinion', 'sand', inA(lt, L[2] + 2.6), 1);
      var pk = loop([p.Lk.dc, p.Lk.cs], lt, .5, 99, .8, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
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
