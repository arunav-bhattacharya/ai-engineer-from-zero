/* House 3D frames for "An evidence ledger: a real quote is not yet proof" (w10d11-ledger).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The checker (checks, run, verdicts, moral): a diamond about the centre. The row checker (-112, 0) and the verdict
     table (112, 0) are a mirror pair; the accepted rows (0, -56) and the rejected rows (0, 56) sit on the centre line; the
     agent (-224, -56) and the person (224, 56) are a pair turned about the centre, and so are the pages (-224, 56) and the
     report (224, -56).
   - A chain of four (ask, trap): x = -210, -70, 70, 210, at y = 35 and -35 in turn (V, U, V).
   - A chain of three (receipts, obvious): (-140, 14), (0, -56), (140, 14).
   - A hub with a mirror pair (row, flip, conflict): the hub at (0, -56), the pair at (-140, 14) and (140, 14), one lone
     object at (0, 84) when the scene needs it.
   Notes go in two columns at x = -250 and 250, or in one centred column. Rails are centred at the top.
   Facts (w10d11 and its checker): 12 claims, 30 pages (32 files), 15 agent rows, 4 rejected: C01 stale (P03 is at
   version 2), C02 quote not found on P05, C06 and C10 quotes that do not support the claim; P03 v1 says 1.5% after
   10 days, v2 says 2% after 15 days; C07: blog P20 supports, the official page P06 refutes; verdicts 5 supported,
   4 refuted, 3 unresolved (C06, C07, C09). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'Check four rows by hand', receipts: 'The receipts folder', obvious: 'The obvious check',
    row: 'One row per piece of evidence', checks: 'Four checks for every row', run: 'Run the checker', flip: 'A verdict flips',
    verdicts: 'Supported, refuted, unresolved', conflict: 'A conflict goes to a person', moral: 'The moral' };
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


  // ---- the checker: a diamond about the centre ---------------------------------------------------------------------
  var O = { agent: G.person(-224, -56), pages: G.docs(-224, 56), check: G.form(-112, 0), acc: G.ledger(0, -56), rej: G.ledger(0, 56),
    verd: G.table(112, 0), report: G.receipt(224, -56), person: G.person(224, 56) };
  // st: marks [4 marks on the checker], acc / rej (row counts), status (verdict rows), hi, names, tones
  function checker(st) {
    var hi = st.hi || {};
    var Lk = { ac: D.Connect(O.agent, O.check, {}), pc: D.Connect(O.pages, O.check, {}), ca: D.Connect(O.check, O.acc, {}), cr: D.Connect(O.check, O.rej, {}),
      av: D.Connect(O.acc, O.verd, {}), rv: D.Connect(O.rej, O.verd, { variant: 'off' }), vr: D.Connect(O.verd, O.report, {}), vp: D.Connect(O.verd, O.person, {}) };
    var mk = st.marks || [null, null, null, null];
    var ents = D.Person({ x: O.agent.x, y: O.agent.y, role: 'bot', face: 'right', highlight: hi.agent }) +
      D.Receipt({ x: O.report.x, y: O.report.y, lines: 3, highlight: hi.report }) +
      D.Ledger({ x: O.acc.x, y: O.acc.y, rows: st.acc == null ? 2 : st.acc, highlight: hi.acc }) +
      D.Form({ x: O.check.x, y: O.check.y, title: 'check_row', rows: [{ label: 'page, version', mark: mk[0] }, { label: 'word for word', mark: mk[1] }, { label: 'current', mark: mk[2] }, { label: 'carries claim', mark: mk[3] }], highlight: hi.check }) +
      D.Table({ x: O.verd.x, y: O.verd.y, rows: 6, cols: 2, status: st.status || null, highlight: hi.verd }) +
      D.Docs({ x: O.pages.x, y: O.pages.y, highlight: hi.pages }) +
      D.Ledger({ x: O.rej.x, y: O.rej.y, rows: st.rej == null ? 1 : st.rej, highlight: hi.rej }) +
      D.Person({ x: O.person.x, y: O.person.y, role: 'person', face: 'left', highlight: hi.person });
    var N = Object.assign({ agent: 'Agent: 15 rows', pages: 'Pages, by version', check: 'Row checker', acc: 'Accepted', rej: 'Rejected, with a reason',
      verd: 'Verdicts', report: 'Report', person: 'A person' }, st.names || {}), T = st.tones || {};
    var over = name(O.agent, N.agent, T.agent) + name(O.pages, N.pages, T.pages) + name(O.check, N.check, T.check) + above(O.acc, N.acc, T.acc || 'mint', 30) +
      name(O.rej, N.rej, T.rej || 'danger') + name(O.verd, N.verd, T.verd) + above(O.report, N.report, T.report, 46) + name(O.person, N.person, T.person);
    return { Lk: Lk, links: links(Lk), ents: ents, over: over };
  }
  var VST = ['ok', 'ok', 'ok', 'bad', 'bad', null];

  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];
  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];
  function answer(lt, L, trap) {
    var AG = G.person(C4[0][0], C4[0][1]), AN = G.receipt(C4[1][0], C4[1][1]), PG = G.docs(C4[2][0], C4[2][1]), SC = G.scales(C4[3][0], C4[3][1]);
    var Lk = { aa: D.Connect(AG, AN, {}), ap: D.Connect(AN, PG, {}), ps: D.Connect(PG, SC, {}) };
    var ents = D.Person({ x: AG.x, y: AG.y, role: 'bot', face: 'right', highlight: !trap && lt < L[1] }) +
      D.Receipt({ x: AN.x, y: AN.y, lines: 3, highlight: !trap && lt >= L[1] && lt < L[2] }) +
      D.Docs({ x: PG.x, y: PG.y, highlight: !trap && lt >= L[2] && lt < L[2] + 3 }) +
      D.Scales({ x: SC.x, y: SC.y, tilt: trap ? 0 : (lt >= L[2] + 3 ? .5 : 0), highlight: !trap && lt >= L[2] + 3 });
    return { Lk: Lk, ents: ents, O: { AG: AG, AN: AN, PG: PG, SC: SC } };
  }

  var S = {
    ask: function (lt, L) {
      var a = answer(lt, L, false), o = a.O;
      var over = name(o.AG, 'Research agent') + above(o.AN, '12 answers: a link, a quote', 'plain', 46) + name(o.PG, 'Page P15') +
        fade(above(o.SC, 'Does it support the claim?', 'violet', 58), inA(lt, L[2] + 3));
      over += rail('Twelve questions about bills', 'ink', span(lt, .3, L[1]));
      over += rail('C10: a late fee may not exceed 5%', 'sand', inA(lt, L[1] + .3));
      over += mid('Quote: "The Board reviews fee rules each year."', 'plain', inA(lt, L[2] + .4), 1);
      var pk = ride(a.Lk.aa.pts, lt, .5, 1, 'msg') + ride(a.Lk.ap.pts, lt, L[2] + .3, 1, 'msg') + ride(a.Lk.ps.pts, lt, L[2] + 1.6, 1, 'msg');
      return { links: links(a.Lk), ents: a.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var a = answer(lt, L, true), o = a.O;
      var over = name(o.AG, 'Research agent') + above(o.AN, 'The report looks finished', 'plain', 46) + name(o.PG, 'The pages') + above(o.SC, 'Check by hand', 'violet', 58);
      over += note('Not on its page: a paraphrase in quotes', 'danger', inA(lt, L[0] + 2), -1, 0) + note('Real, but says nothing about the claim', 'danger', inA(lt, L[1] + .3), 1, 0);
      over += note('From an old version of the page', 'danger', inA(lt, L[1] + 3), -1, 1) + note('Two pages disagree', 'danger', inA(lt, L[2] + .3), 1, 1);
      over += rail('An answer with links is not yet evidence', 'ink', inA(lt, L[2] + 1.6));
      return { links: links(a.Lk), ents: a.ents, packets: '', over: over };
    },
    receipts: function (lt, L) {
      var LN = G.form(PAIR[0][0], PAIR[0][1]), RC = G.receipt(HUB[0], HUB[1]), FN = G.lens(PAIR[1][0], PAIR[1][1]);
      var Lk = { lr: D.Connect(LN, RC, {}), rf: D.Connect(RC, FN, {}) };
      var m = function (k) { return lt >= L[3] + k; }, lunch = lt >= L[2];
      var ents = D.Form({ x: LN.x, y: LN.y, title: 'Report', rows: [{ label: 'hotel', mark: lunch ? 'bad' : null }], highlight: lt < L[1] }) +
        D.Receipt({ x: RC.x, y: RC.y, lines: 2, total: lunch ? 'lunch' : '', highlight: lunch && lt < L[3] }) +
        fade(D.Lens({ x: FN.x, y: FN.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1]));
      var over = name(LN, m(.4) ? 'Line = claim' : 'A line of the report', m(.4) ? 'violet' : 'plain') +
        above(RC, m(1.6) ? 'Receipt = quote, date = version' : lunch ? 'A real receipt, for lunch' : 'A receipt: date, shop', m(1.6) ? 'violet' : lunch ? 'sand' : 'plain', 46) +
        fade(name(FN, m(3.6) ? 'Finance check = row checker' : 'Finance: three checks', m(3.6) ? 'violet' : 'mint'), inA(lt, L[1] + .3));
      over += rail('The receipts folder of an expense report', 'ink', span(lt, .3, L[1]));
      over += rail('It exists · the current copy · the right amount', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('Lunch does not support a hotel line', 'danger', span(lt, L[2] + .3, L[3]));
      over += rail('Map it part by part', 'violet', span(lt, L[3] + .3, L[4]));
      over += rail('Where it breaks: a web page changes', 'danger', span(lt, L[4] + .3, L[4] + 2.6));
      over += rail('So the version travels with the quote', 'sand', inA(lt, L[4] + 2.8));
      var pk = ride(Lk.lr.pts, lt, .8, 1, 'msg') + ride(Lk.rf.pts, lt, L[1] + .5, 1, 'msg');
      return { links: links(Lk, { rf: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L) {
      var QT = G.receipt(PAIR[0][0], PAIR[0][1]), LS = G.lens(HUB[0], HUB[1]), PG = G.docs(PAIR[1][0], PAIR[1][1]);
      var Lk = { ql: D.Connect(QT, LS, {}), lp: D.Connect(LS, PG, {}) };
      var ents = D.Receipt({ x: QT.x, y: QT.y, lines: 2, highlight: lt >= L[2] }) + D.Lens({ x: LS.x, y: LS.y, highlight: lt < L[2] }) + D.Docs({ x: PG.x, y: PG.y });
      var over = name(QT, 'A quote') + above(LS, 'Is the quote on the page?', 'sand', 40) + name(PG, 'The page');
      over += rail('Most people check one thing', 'ink', span(lt, .3, L[1]));
      over += rail('It catches a quote that the agent made up', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('It misses two kinds of bad quote', 'danger', inA(lt, L[2] + .3));
      over += note('The Board quote: real, off the claim', 'danger', inA(lt, L[2] + .8), -1) + note('A stale quote: real too', 'danger', inA(lt, L[2] + 3.4), 1);
      var pk = loop([Lk.ql, Lk.lp], lt, .5, 99, .8, 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    row: function (lt, L) {
      var RW = G.form(HUB[0], HUB[1]), CL = G.form(PAIR[0][0], PAIR[0][1]), PG = G.docs(PAIR[1][0], PAIR[1][1]);
      var Lk = { cr: D.Connect(CL, RW, {}), pr: D.Connect(PG, RW, {}) };
      var ents = D.Form({ x: RW.x, y: RW.y, title: 'Row', rows: [{ label: 'claim C10' }, { label: 'page P15' }, { label: 'version 1' }, { label: 'quote, stance' }], highlight: lt < L[2] }) +
        fade(D.Form({ x: CL.x, y: CL.y, title: 'Claim', rows: [{ label: 'C10' }], highlight: lt >= L[2] && lt < L[2] + 1.2 }), inA(lt, L[2])) +
        fade(D.Docs({ x: PG.x, y: PG.y, highlight: lt >= L[2] + 1.2 }), inA(lt, L[2] + 1));
      var over = above(RW, 'One row: claim · page · version · quote · stance', 'plain', 58) +
        fade(name(CL, 'The id ties a quote to one sentence', 'mint'), inA(lt, L[2] + .3)) +
        fade(name(PG, 'Words true for one version only', 'mint'), inA(lt, L[2] + 1.2));
      over += rail('An evidence ledger', 'ink', span(lt, .3, L[1]));
      over += rail('stance: supports or refutes', 'violet', inA(lt, L[1] + .3));
      var pk = ride(Lk.cr.pts, lt, L[2] + .4, 1, 'msg') + ride(Lk.pr.pts, lt, L[2] + 1.4, 1, 'msg');
      return { links: links(Lk, { cr: inA(lt, L[2]), pr: inA(lt, L[2] + 1) }), ents: ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var mk = function (t) { return lt >= t ? 'ok' : null; };
      var c = checker({ marks: [mk(L[1] + .4), mk(L[1] + 2), mk(L[2] + .4), mk(L[2] + 2.2)], hi: { check: true }, names: { check: 'Four checks, in order' } });
      var over = c.over;
      over += rail('A row passes only when four things hold', 'ink', span(lt, .3, L[3]));
      over += rail('The skipped check: the quote carries the claim', 'sand', inA(lt, L[3] + .3));
      over += note('C10 needs: "may not exceed 5%"', 'violet', inA(lt, L[2] + 3.2), -1) + note('A blunt word list, on purpose', 'plain', inA(lt, L[3] + 1.4), 1);
      var pk = loop([c.Lk.ac], lt, .5, 99, .9, 'msg', .5) + loop([c.Lk.pc], lt, .8, 99, .9, 'back', .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    run: function (lt, L) {
      var c = checker({ marks: ['ok', 'ok', 'ok', 'ok'], acc: lt >= L[0] + 3 ? 4 : 2, rej: lt >= L[0] + 3 ? 4 : 1, hi: { rej: lt >= L[0] + 3, acc: lt >= L[0] + 3 && lt < L[1] },
        names: { acc: 'Accepted: 11 rows', rej: lt >= L[0] + 3 ? 'Rejected: 4 rows' : 'Rejected, with a reason' } });
      var over = c.over;
      over += rail('15 rows: 11 accepted, 4 rejected', 'ink', inA(lt, .3));
      over += note('C01: stale, P03 is at version 2', 'danger', inA(lt, L[1] + .3), -1, 0) + note('C02: quote not found on P05', 'danger', inA(lt, L[1] + 2.6), 1, 0);
      over += mid('C06, C10: real sentences, off the claim', 'danger', inA(lt, L[2] + .3), 1);
      var pk = loop([c.Lk.ac, c.Lk.ca], lt, .4, 99, .6, 'msg', .3) + loop([c.Lk.cr], lt, 1.6, 99, .8, 'poison', 1.4);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    flip: function (lt, L) {
      var CL = G.table(HUB[0], HUB[1]), V1 = G.docs(PAIR[0][0], PAIR[0][1]), V2 = G.docs(PAIR[1][0], PAIR[1][1]);
      var flipped = lt >= L[1] + 3.6;
      var Lk = { v1: D.Connect(V1, CL, { variant: lt >= L[1] ? 'cut' : 'solid' }), v2: D.Connect(V2, CL, {}) };
      var ents = D.Table({ x: CL.x, y: CL.y, rows: 3, cols: 2, status: [flipped ? 'bad' : 'ok', null, null], highlight: true }) +
        D.Docs({ x: V1.x, y: V1.y, dim: lt >= L[1], highlight: lt < L[1] }) + fade(D.Docs({ x: V2.x, y: V2.y, highlight: lt >= L[1] }), inA(lt, L[1]));
      var over = above(CL, flipped ? 'C01: refuted' : 'C01: supported?', flipped ? 'danger' : 'sand', 40) +
        name(V1, 'P03 v1: 1.5% after 10 days', lt >= L[1] ? 'plain' : 'sand') + fade(name(V2, 'P03 v2, current: 2% after 15 days', 'mint'), inA(lt, L[1] + .3));
      over += rail('C01: City Power charges 1.5% after 10 days', 'ink', span(lt, .3, L[1]));
      over += rail('The support row was real, but stale', 'sand', span(lt, L[1] + .3, L[1] + 3.6));
      over += rail('The verdict flips: supported to refuted', 'danger', inA(lt, L[1] + 3.8));
      var pk = (lt < L[1] ? ride(Lk.v1.pts, lt, .6, 1, 'msg') : '') + ride(Lk.v2.pts, lt, L[1] + 1, 1, 'msg');
      return { links: links(Lk, { v2: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    verdicts: function (lt, L) {
      var done = lt >= L[2];
      var c = checker({ marks: ['ok', 'ok', 'ok', 'ok'], acc: 4, rej: 4, status: VST, hi: { verd: lt < L[2], report: done },
        names: { verd: 'Verdicts', report: done ? '5 supported · 4 refuted · 3 unresolved' : 'Report' }, tones: { report: done ? 'mint' : 'plain' } });
      var over = c.over;
      over += note('Rows agree: supported or refuted', 'mint', inA(lt, L[1] + .3), -1) + note('None, or both sides: unresolved', 'sand', inA(lt, L[1] + 2.6), 1);
      over += rail('Each claim: one verdict, from accepted rows only', 'ink', inA(lt, .3));
      var pk = loop([c.Lk.ca, c.Lk.av], lt, .4, 99, .7, 'msg', .4) + (done ? ride(c.Lk.vr.pts, lt, L[2] + .2, 1, 'msg') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    conflict: function (lt, L) {
      var SC = G.scales(HUB[0], HUB[1]), BL = G.docs(PAIR[0][0], PAIR[0][1]), OF = G.docs(PAIR[1][0], PAIR[1][1]), PS = G.person(LONE[0], LONE[1]);
      var Lk = { bs: D.Connect(BL, SC, {}), os: D.Connect(OF, SC, {}) };
      var ents = D.Scales({ x: SC.x, y: SC.y, tilt: 0, highlight: lt >= L[1] && lt < L[1] + 3 }) + D.Docs({ x: BL.x, y: BL.y, highlight: lt < L[0] + 3 }) +
        fade(D.Docs({ x: OF.x, y: OF.y, highlight: lt >= L[0] + 3 && lt < L[1] }), inA(lt, L[0] + 2.8)) +
        fade(D.Person({ x: PS.x, y: PS.y, role: 'person', face: 'right', highlight: lt >= L[1] + 3 }), inA(lt, L[1] + 3));
      var over = above(SC, 'C07: unresolved', 'sand', 40) + name(BL, 'Blog P20: waives the first fee', 'plain') +
        fade(name(OF, 'Aqua Water P06: no waivers', 'plain'), inA(lt, L[0] + 3)) + fade(name(PS, 'A person weighs it', 'violet'), inA(lt, L[1] + 3.2));
      over += rail('Both quotes real and current: both rows pass', 'ink', span(lt, L[1] + .3, L[2]));
      over += rail('"Official pages win": write it down as a rule', 'mint', inA(lt, L[2] + .3));
      var pk = ride(Lk.bs.pts, lt, .8, 1, 'msg') + ride(Lk.os.pts, lt, L[0] + 3.4, 1, 'msg');
      return { links: links(Lk, { os: inA(lt, L[0] + 2.8) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = checker({ marks: ['ok', 'ok', 'ok', 'ok'], acc: 4, rej: 4, status: VST, hi: { rej: lt < L[1], check: lt >= L[1] && lt < L[2], person: lt >= L[2] },
        names: { rej: lt < L[1] ? 'The Board quote: rejected' : 'Rejected, with a reason', person: 'Unresolved: a result' } });
      var over = c.over;
      over += rail('The Board quote does not support the 5% limit', 'violet', span(lt, .3, L[1]));
      over += rail('Current, and it carries the claim', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('Copy quotes. Never retype them.', 'ink', inA(lt, L[2] + .3));
      var pk = loop([c.Lk.ac, c.Lk.ca, c.Lk.av], lt, .4, 99, .6, 'msg', .4) + loop([c.Lk.vp], lt, L[2] + .6, 99, .9, 'msg', .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
