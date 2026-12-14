/* House 3D frames for "Résumé lines: a claim needs a run behind it" (w14d8-evidence).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The check (rules, numbers, draft, moral): the checker on the centre line at (0, -56); the résumé (-140, 14) and the run
     (140, 14) are a mirror pair; the evidence file is the lone object on the centre line at (0, 84).
   - A hub with a mirror pair (ask, claim, synthetic, map): the hub at (0, -56), the pair at (-140, 14) and (140, 14), and a
     lone object at (0, 84) when the scene needs it.
   - A chain of four (menu, plan): x = -210, -70, 70, 210, at y = 35 and -35 in turn. The podium (gaps) sits alone on the
     centre line.
   Notes go in two columns at x = -250 and 250 (equal rows), or in one centred column. Rails are centred at the top.
   Facts (w14d8, labs/career): the draft résumé: 1 of 4 statements link to a run (synthetic data not marked; number not
   in the run: 40; no run: "a team of 12 engineers"); the run prints recall@2 8/8 MRR 0.94; the fixed résumé: 5 of 5;
   10 postings, every one with a gap; gaps: tracing 6 postings, cost 5, ci 4; a four-week plan, one week per gap and a
   review week; nothing is sent (a test blocks every socket). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', claim: 'A claim and its evidence', menu: 'A menu with photos', rules: 'Three rules',
    numbers: 'The number rule', draft: 'The draft résumé', synthetic: 'Say synthetic', map: 'Ten postings',
    gaps: 'Three gaps', plan: 'Four weeks, nothing sent', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var rev = function (L) { return L && { pts: L.pts.slice().reverse() }; };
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

  // ---- the check: the lesson stage --------------------------------------------------------------------------------
  var O = { res: G.form(PAIR[0][0], PAIR[0][1]), chk: G.lens(HUB[0], HUB[1]), run: G.receipt(PAIR[1][0], PAIR[1][1]), ev: G.ledger(LONE[0], LONE[1]) };
  // st: rows (résumé rows), title, tilt, total (receipt), hi, names, tones
  function check(st) {
    var hi = st.hi || {};
    var Lk = { rc: D.Connect(O.res, O.chk, {}), uc: D.Connect(O.run, O.chk, {}), eu: D.Connect(O.ev, O.run, {}) };
    var ents = D.Form({ x: O.res.x, y: O.res.y, title: st.title || 'Résumé', rows: st.rows || [{ label: 'statement' }, { label: 'statement' }, { label: 'statement' }], highlight: hi.res }) +
      D.Lens({ x: O.chk.x, y: O.chk.y, highlight: hi.chk }) +
      D.Receipt({ x: O.run.x, y: O.run.y, lines: 2, total: st.total || '8/8', highlight: hi.run }) +
      D.Ledger({ x: O.ev.x, y: O.ev.y, rows: 3, highlight: hi.ev });
    var N = Object.assign({ res: 'Résumé statement', chk: 'The checker', run: 'Run: recall@2 8/8 · MRR 0.94', ev: 'evidence.json' }, st.names || {});
    var T = st.tones || {};
    var over = name(O.res, N.res, T.res) + above(O.chk, N.chk, T.chk, 40) + name(O.run, N.run, T.run) + name(O.ev, N.ev, T.ev);
    return { Lk: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var CA = G.person(PAIR[0][0], PAIR[0][1]), RS = G.form(HUB[0], HUB[1]), IV = G.person(PAIR[1][0], PAIR[1][1]), CH = G.photo(LONE[0], LONE[1]);
      var Lk = { cr: D.Connect(CA, RS, {}), ir: D.Connect(IV, RS, {}) };
      var line = lt >= L[1];
      var ents = D.Person({ x: CA.x, y: CA.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: RS.x, y: RS.y, title: 'Résumé', rows: [{ label: 'helper' }, { label: '+40% accuracy' }, { label: 'portfolio' }], highlight: line && lt < L[3] }) +
        D.Person({ x: IV.x, y: IV.y, role: 'teacher', face: 'left', highlight: lt < L[1] }) +
        fade(D.Photo({ x: CH.x, y: CH.y, highlight: lt >= L[2] + 2 && lt < L[3] }), inA(lt, L[2] + 1.6));
      var over = name(CA, 'You') + above(RS, line ? '"Improved retrieval accuracy by 40%"' : 'Your résumé', line ? 'sand' : 'plain', 60) + name(IV, 'The interviewer') +
        fade(name(CH, 'A chart'), inA(lt, L[2] + 1.9));
      over += rail('Ten good minutes', 'ink', span(lt, .3, L[1]));
      over += rail('"How did you measure that?"', 'violet', span(lt, L[2] + .3, L[3]));
      over += note('The data set: forgotten', 'danger', inA(lt, L[2] + 3.4), -1) + note('The chart: three months old', 'sand', inA(lt, L[2] + 2.4), 1);
      over += rail('Which answer holds up best?', 'violet', inA(lt, L[3] + .3));
      var pk = line ? loop([Lk.ir], lt, L[1] + .4, 99, .9, 'msg', .7) : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    claim: function (lt, L) {
      var CF = G.box(PAIR[0][0], PAIR[0][1], 40, 30), RD = G.docs(HUB[0], HUB[1]), RS = G.form(PAIR[1][0], PAIR[1][1]);
      var Lk = { cr: D.Connect(CF, RD, {}), rr: D.Connect(RD, RS, {}) };
      var ents = D.Block({ x: CF.x, y: CF.y, a: 40, t: 30, mat: 'green', icon: 'file', label: '', highlight: lt < L[1] }) +
        D.Docs({ x: RD.x, y: RD.y, highlight: lt < L[1] }) +
        fade(D.Form({ x: RS.x, y: RS.y, title: 'Résumé', rows: [{ label: 'one sentence' }, { label: 'one sentence' }], highlight: lt >= L[1] }), inA(lt, L[1]));
      var over = name(CF, 'Clean folder: prints the result') + above(RD, 'README: quotes it', 'plain', 40) + fade(name(RS, 'Résumé: one step further'), inA(lt, L[1] + .3));
      over += rail('Each project prints its result lines', 'ink', span(lt, .3, L[1]));
      over += rail('A reader who never runs anything', 'sand', span(lt, L[1] + .3, L[2]));
      over += note('A résumé line: a claim', 'sand', inA(lt, L[2] + .3), -1) + note('A run: its evidence', 'mint', inA(lt, L[2] + 2), 1);
      var pk = loop([Lk.cr], lt, .5, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.rr], lt, L[1] + .4, 99, .9, 'msg', .6) : '');
      return { links: links(Lk, { rr: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    menu: function (lt, L) {
      var KT = G.box(C4[0][0], C4[0][1], 40, 30), DS = G.cake(C4[1][0], C4[1][1]), PH = G.photo(C4[2][0], C4[2][1]), MN = G.form(C4[3][0], C4[3][1]);
      var Lk = { kd: D.Connect(KT, DS, {}), dp: D.Connect(DS, PH, {}), pm: D.Connect(PH, MN, {}) };
      var ents = D.Block({ x: KT.x, y: KT.y, a: 40, t: 30, mat: 'green', icon: 'file', label: '', highlight: lt >= L[1] && lt < L[2] }) +
        D.Cake({ x: DS.x, y: DS.y, highlight: lt >= L[1] && lt < L[2] }) + D.Photo({ x: PH.x, y: PH.y, highlight: lt >= L[3] && lt < L[4] }) +
        D.Form({ x: MN.x, y: MN.y, title: 'Menu', rows: [{ label: 'dish' }, { label: 'dish' }, { label: 'serving suggestion' }], highlight: lt < L[1] });
      var over = name(KT, 'The kitchen') + above(DS, 'The dish it serves', 'plain', 40) + name(PH, 'The photo') + above(MN, 'The menu', 'plain', 40);
      over += rail('A restaurant menu with photos', 'ink', span(lt, .3, L[3]));
      over += note('Menu = résumé', 'violet', inA(lt, L[2] + .6), -1, 0) + note('Photo = a statement', 'violet', inA(lt, L[2] + 2.4), -1, 1) +
        note('Kitchen = clean folder', 'violet', inA(lt, L[2] + 4.4), 1, 0) + note('Dish = the run', 'violet', inA(lt, L[2] + 6.2), 1, 1);
      over += rail('"Serving suggestion" = the word synthetic', 'sand', span(lt, L[3] + 3.6, L[4]));
      over += rail('Another restaurant\'s photo: a number no run printed', 'danger', span(lt, L[3] + .3, L[3] + 3.4), 1);
      over += rail('Where it breaks: a reader sees the run only if you show it', 'danger', inA(lt, L[4] + .3));
      var pk = ride(Lk.kd.pts, lt, L[1] + .3, .9, 'msg') + ride(Lk.dp.pts, lt, L[1] + 1.4, .9, 'msg') + ride(Lk.pm.pts, lt, L[1] + 2.5, .9, 'msg');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    rules: function (lt, L) {
      var p = check({ hi: { res: lt < L[1], ev: lt < L[1], run: lt >= L[1] && lt < L[2], chk: lt >= L[1] } });
      var over = p.over;
      over += rail('Each statement names one run', 'ink', span(lt, .3, L[1]));
      over += note('1. A reviewed project', 'mint', inA(lt, L[1] + .3), -1, 0) + note('2. Every number in the run', 'mint', inA(lt, L[1] + 2.4), 1, 0);
      over += mid('3. Synthetic data says synthetic', 'sand', inA(lt, L[2] + .3), 1);
      var pk = loop([p.Lk.rc], lt, .5, 99, .9, 'msg', .6) + loop([p.Lk.eu, p.Lk.uc], lt, .8, 99, .9, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    numbers: function (lt, L) {
      var fixed = lt >= L[3] + 1.2, fail = lt >= L[2] && !fixed;
      var p = check({ tilt: fail ? -1 : 0, rows: [{ label: fixed ? 'recall@2 8/8' : '+40% accuracy', mark: fail ? 'bad' : fixed ? 'ok' : null }, { label: fixed ? 'MRR 0.94' : 'hybrid search' }],
        names: { res: fixed ? 'Statement: 8/8, MRR 0.94' : 'Statement: 40%', chk: fail ? 'Left over: 40. FAIL' : fixed ? 'Nothing left: PASS' : 'The checker' },
        tones: { res: fixed ? 'mint' : 'sand', chk: fail ? 'danger' : fixed ? 'mint' : 'plain' }, hi: { chk: lt >= L[1] } });
      var over = p.over;
      over += rail('Does the 40% line pass?', 'violet', span(lt, .3, L[1]));
      over += rail('A set difference: statement numbers − run numbers', 'ink', span(lt, L[1] + .3, L[3]));
      over += note(fixed ? 'Statement: {2, 8, 8, 0.94}' : 'Statement: {40}', fixed ? 'mint' : 'sand', inA(lt, L[1] + 2), -1) + note('Run: {2, 8, 8, 0.94}', 'mint', inA(lt, L[1] + 3.4), 1);
      over += rail('The real numbers pass', 'mint', inA(lt, L[3] + .3));
      var pk = (lt >= L[1] ? loop([p.Lk.rc], lt, L[1] + .3, 99, .9, fail ? 'poison' : 'msg', .6) + loop([p.Lk.uc], lt, L[1] + .6, 99, .9, 'msg', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    draft: function (lt, L) {
      var fixed = lt >= L[3] + .4;
      var m = function (t) { return fixed ? 'ok' : lt >= t ? 'bad' : null; };
      var p = check({ title: fixed ? 'Résumé: 5 of 5' : 'Draft: 1 of 4', tilt: fixed ? 0 : -1,
        rows: [{ label: 'portfolio check', mark: lt >= .8 || fixed ? 'ok' : null }, { label: 'helper: 10 of 10', mark: m(L[1] + .4) }, { label: '+40% accuracy', mark: m(L[1] + 3.6) }, { label: '12 engineers', mark: m(L[2] + 3.8) }],
        names: { res: fixed ? '5 of 5 link to a run' : 'The draft résumé' }, tones: { res: fixed ? 'mint' : 'sand' }, hi: { res: true } });
      var over = p.over;
      over += rail('Four statements. One passes.', 'ink', span(lt, .3, L[1]));
      over += note('Synthetic data not marked', 'danger', inA(lt, L[1] + .6), -1) + note('Number not in the run: 40', 'danger', inA(lt, L[1] + 3.8), 1);
      over += mid('No run: "a team of 12 engineers"', 'danger', inA(lt, L[2] + 3.8), 1);
      over += rail('After the fixes: 5 of 5', 'mint', inA(lt, L[3] + .6));
      var pk = loop([p.Lk.rc], lt, .5, 99, .9, fixed ? 'msg' : 'poison', .6) + loop([p.Lk.uc], lt, .8, 99, .9, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    synthetic: function (lt, L) {
      var RS = G.form(HUB[0], HUB[1]), FU = G.person(PAIR[0][0], PAIR[0][1]), LP = G.docs(PAIR[1][0], PAIR[1][1]), IV = G.person(LONE[0], LONE[1]);
      var added = lt >= L[2] + 3;
      var Lk = { fr: D.Connect(FU, RS, {}), lr: D.Connect(LP, RS, {}) };
      var ents = D.Form({ x: RS.x, y: RS.y, title: 'Résumé', rows: [{ label: '10 of 10 access' }, { label: added ? 'on synthetic users' : '...', mark: added ? 'ok' : null }], highlight: lt >= L[2] && lt < L[3] }) +
        D.Person({ x: FU.x, y: FU.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + D.Docs({ x: LP.x, y: LP.y, count: 30, highlight: lt < L[1] }) +
        fade(D.Person({ x: IV.x, y: IV.y, role: 'teacher', face: 'right', highlight: lt >= L[3] }), inA(lt, L[2]));
      var over = above(RS, added ? '"... on synthetic users"' : 'A résumé line', added ? 'mint' : 'plain', 44) + name(FU, 'Fake users') + name(LP, '30 local pages') +
        fade(name(IV, lt >= L[3] ? 'Hears it from you: honest' : 'A reader'), inA(lt, L[2] + .3));
      over += rail('Every course project: synthetic data', 'ink', span(lt, .3, L[2]));
      over += rail('No private data goes into a lab', 'mint', span(lt, L[1] + .3, L[2]), 1);
      over += note('A reader pictures real users', 'danger', inA(lt, L[2] + .3), -1) + note('Three words fix it', 'mint', inA(lt, L[2] + 3), 1);
      over += rail('Finds it alone: a résumé that hid it', 'danger', inA(lt, L[3] + 3));
      var pk = loop([Lk.fr], lt, .5, 99, .9, 'msg', .6) + loop([Lk.lr], lt, .8, 99, .9, 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    map: function (lt, L) {
      var TB = G.table(HUB[0], HUB[1], 10, 3), EV = G.ledger(PAIR[0][0], PAIR[0][1]), LN = G.lens(PAIR[1][0], PAIR[1][1]);
      var all = lt >= L[2];
      var Lk = { et: D.Connect(EV, TB, {}), tl: D.Connect(TB, LN, {}) };
      var ents = D.Ledger({ x: EV.x, y: EV.y, rows: 3, highlight: lt < L[1] }) +
        D.Table({ x: TB.x, y: TB.y, rows: 10, cols: 3, hl: all ? [] : [Math.floor(lt * 2) % 10], status: all ? 'bad bad bad bad bad bad bad bad bad bad'.split(' ') : null, highlight: all }) +
        fade(D.Lens({ x: LN.x, y: LN.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1]));
      var over = name(EV, 'Your runs') + above(TB, '10 job postings', 'plain', 72) + fade(name(LN, 'Covered: one run shows it'), inA(lt, L[1] + .3));
      over += rail('A second job for the evidence', 'ink', span(lt, .3, L[1]));
      over += rail('Each posting: the skills that it requires', 'sand', span(lt, L[1] + .3, L[2]));
      over += note('No row empty', 'plain', inA(lt, L[2] + 1.6), -1) + note('No row full', 'plain', inA(lt, L[2] + 2.6), 1);
      over += rail('Every posting has a gap', 'danger', inA(lt, L[2] + .3));
      var pk = loop([Lk.et], lt, .5, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.tl], lt, L[1] + .3, 99, .9, 'msg', .6) : '');
      return { links: links(Lk, { tl: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    gaps: function (lt, L) {
      var PD = G.podium(0, -14);
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: lt >= L[1] && lt < L[2] });
      var over = above(PD, 'Missing skills, counted', 'plain', 40);
      over += rail('Count each missing skill', 'ink', span(lt, .3, L[1]));
      over += note('1. Tracing: 6 postings', 'danger', inA(lt, L[1] + .4), -1, 0) + note('2. Cost control: 5', 'danger', inA(lt, L[1] + 2.4), 1, 0);
      over += mid('3. Continuous integration: 4', 'danger', inA(lt, L[1] + 4.2), 1);
      over += rail('Your three gaps', 'sand', span(lt, L[1] + 5.6, L[2]));
      over += rail('Ten postings: a direction, not a market study', 'violet', inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    plan: function (lt, L) {
      var W = C4.map(function (c) { return G.form(c[0], c[1]); });
      var Lk = { a: D.Connect(W[0], W[1], {}), b: D.Connect(W[1], W[2], {}), c: D.Connect(W[2], W[3], {}) };
      var TT = ['Tracing', 'Cost', 'CI', 'Review'], NM = ['1st: a tracing run', '2nd: a cost run', '3rd: a CI run', '4th: rerun, mock'];
      var del = lt >= L[1] + .4;
      var ents = W.map(function (w, i) { return fade(D.Form({ x: w.x, y: w.y, title: TT[i], rows: [{ label: i < 3 ? 'new run' : 'rerun all', mark: del ? 'ok' : null }, { label: 'result line', mark: del ? 'ok' : null }], highlight: lt >= i * .8 && lt < L[1] && lt < (i + 1) * .8 + .4 }), inA(lt, i * .8)); }).join('');
      var over = W.map(function (w, i) { return fade(i % 2 ? above(w, NM[i], 'plain', 60) : name(w, NM[i], 'plain'), inA(lt, i * .8 + .3)); }).join('');
      over += rail('One week per gap, then a review week', 'ink', span(lt, .3, L[1]));
      over += rail('Each week ends with a run', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('A week of reading leaves no run behind', 'sand', span(lt, L[2] + .3, L[3]));
      over += rail('Nothing sent: a test blocks every socket', 'violet', inA(lt, L[3] + .3));
      over += note('The decision to apply: yours', 'plain', inA(lt, L[3] + 1.4), -1) + note('Drafts stay on this machine', 'plain', inA(lt, L[3] + .9), 1);
      var pk = chain([Lk.a, Lk.b, Lk.c], lt, 1.2, .8, 'msg');
      return { links: links(Lk, { a: inA(lt, .8), b: inA(lt, 1.6), c: inA(lt, 2.4) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var fixed = lt >= L[1] + 2.4;
      var p = check({ tilt: fixed ? 0 : -1, rows: [{ label: fixed ? 'recall@2 8/8' : '+40% accuracy', mark: fixed ? 'ok' : 'bad' }, { label: 'on synthetic data', mark: lt >= L[2] + 2 ? 'ok' : null }],
        names: { chk: fixed ? 'Every number from a run' : 'How did you measure it?' }, tones: { chk: fixed ? 'mint' : 'violet' }, hi: { res: lt < L[2], ev: lt >= L[2] && lt < L[3] } });
      var over = p.over;
      over += rail('No run: take the line out, or use a printed number', 'sand', span(lt, L[1] + .3, L[2]));
      over += note('Link every line to a run', 'plain', inA(lt, L[2] + .6), -1) + note('Gaps choose the next four weeks', 'plain', inA(lt, L[2] + 3.6), 1);
      over += rail('A résumé line is a claim. A run is its evidence.', 'mint', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.eu, p.Lk.uc], lt, .5, 99, .8, 'msg', .6) + loop([p.Lk.rc], lt, .8, 99, .8, fixed ? 'msg' : 'poison', .6);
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
