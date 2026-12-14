/* House 3D frames for "Prompt experiments: tune on one set, choose on another, judge on a sealed one" (w10d13-sealed).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The three splits (splits, round, none, fix, moral): the prompt on the centre line at (0, -56); tuning (-140, 14) and
     selection (140, 14) are a mirror pair; the sealed final set is the lone object on the centre line at (0, 84).
   - Chains of three (ask, trap, limits, approve): (-140, 14), (0, -56), (140, 14), with a lone object at (0, 84) if needed.
   - A hub with a mirror pair (canary): the newer messages at (0, -56), version two (-140, 14) and version one (140, 14).
   - A chain of four (kitchen): x = -210, -70, 70, 210, at y = 35 and -35 in turn.
   Notes go in two columns at x = -250 and 250 (equal rows), or in one centred column. Rails are centred at the top.
   Facts (w10d13, labs/promptlab): 60 cases, three splits of 20; margin 2; at most 3 rounds and $1.00 at $0.002 a case;
   round 1: v1 13/20; v3 20/20 tuning, 13/20 selection (rejected); v2 19/20 tuning, 19/20 selection (+6, finalist), final
   19/20 vs 13/20; round 1 costs $0.32; final set sha256 569f37016c55; round 2: v4 19 vs 19 (+0), v5 16 vs 19 (-3), no
   improvement; canary: v2 1/6 vs v1 4/6 on newer messages ("please refund my late fee"), drop 3 > 2, roll back to v1. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'It learned the cases', kitchen: 'A cooking contest', splits: 'Three splits, three jobs',
    round: 'Round one', limits: 'Margin, rounds, budget', none: 'No improvement is a result', approve: 'A person approves',
    canary: 'The canary check', fix: 'Roll back, then fix', moral: 'The moral' };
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

  // ---- the three splits: the lesson stage -------------------------------------------------------------------------
  var O = { pr: G.form(HUB[0], HUB[1]), tu: G.table(PAIR[0][0], PAIR[0][1], 4, 3), se: G.table(PAIR[1][0], PAIR[1][1], 4, 3), fi: G.vault(LONE[0], LONE[1]) };
  // st: rows (prompt form rows), title, open (final opened), hi {id: true}, names {id: text}, tones {id: tone}, show {fi: alpha}
  function splits(st) {
    var hi = st.hi || {}, fa = st.fa == null ? 1 : st.fa;
    var Lk = { tp: D.Connect(O.tu, O.pr, { heads: 'both' }), ps: D.Connect(O.pr, O.se, {}), sf: D.Connect(O.se, O.fi, { variant: st.open ? 'solid' : 'cut' }) };
    var ents = D.Form({ x: O.pr.x, y: O.pr.y, title: st.title || 'Prompt', rows: st.rows || [{ label: 'v1' }, { label: 'v2' }, { label: 'v3' }], highlight: hi.pr }) +
      D.Table({ x: O.tu.x, y: O.tu.y, rows: 4, cols: 3, hl: st.tuhl, highlight: hi.tu }) +
      D.Table({ x: O.se.x, y: O.se.y, rows: 4, cols: 3, status: st.sest, highlight: hi.se }) +
      fade(D.Vault({ x: O.fi.x, y: O.fi.y, mat: st.open ? 'green' : undefined, highlight: hi.fi }), fa);
    var N = Object.assign({ pr: 'The prompt', tu: 'Tuning: 20 cases', se: 'Selection: 20 cases', fi: st.open ? 'Final: opened once' : 'Final: 20 cases, sealed' }, st.names || {});
    var T = Object.assign({ fi: st.open ? 'mint' : 'plain' }, st.tones || {});
    var over = above(O.pr, N.pr, T.pr, 44) + name(O.tu, N.tu, T.tu) + name(O.se, N.se, T.se) + fade(name(O.fi, N.fi, T.fi), fa);
    return { Lk: Lk, links: links(Lk, { sf: fa }), ents: ents, over: over };
  }
  var CH = function (i) { return i === 1 ? HUB : PAIR[i === 0 ? 0 : 1]; };  // a chain of three: left, hub, right

  var S = {
    ask: function (lt, L) {
      var EN = G.person(PAIR[0][0], PAIR[0][1]), PR = G.form(HUB[0], HUB[1]), QU = G.trays(PAIR[1][0], PAIR[1][1]);
      var n = lt < L[1] ? 1 : Math.min(4, 1 + Math.floor((lt - L[1]) / 1.2));
      var Lk = { ep: D.Connect(EN, PR, {}), pq: D.Connect(PR, QU, {}) };
      var rows = [{ label: 'triage rules' }]; for (var i = 1; i < n; i++) rows.push({ label: '+ one more line' });
      var ents = D.Person({ x: EN.x, y: EN.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: PR.x, y: PR.y, title: 'Triage prompt', rows: rows, highlight: lt >= L[1] && lt < L[2] }) +
        D.Trays({ x: QU.x, y: QU.y, bins: [{ n: 2 }, { n: 1, hit: lt >= L[2] }, { n: 3 }, { n: 1 }, { n: 2 }, { n: 0 }], highlight: lt >= L[2] && lt < L[3] });
      var over = name(EN, 'A teammate, Friday') + above(PR, 'The triage prompt', 'plain', 44) + name(QU, 'Queues');
      over += rail('Friday afternoon: tune the triage prompt', 'ink', span(lt, .3, L[1]));
      over += rail('Each wrong queue: one more line', 'sand', span(lt, L[1] + .3, L[2]));
      over += note('Old prompt: 13 of 20', 'plain', inA(lt, L[2] + 3.6), -1) + note('New prompt: 20 of 20', 'mint', inA(lt, L[2] + 1.2), 1);
      over += rail('What do you know about the new prompt?', 'violet', inA(lt, L[3] + .3));
      var pk = loop([Lk.ep], lt, L[1], L[2], .8, 'write', .4) + loop([Lk.pq], lt, .5, 99, .8, 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var NW = G.docs(PAIR[0][0], PAIR[0][1]), PR = G.form(HUB[0], HUB[1]), QU = G.trays(PAIR[1][0], PAIR[1][1]);
      var Lk = { np: D.Connect(NW, PR, {}), pq: D.Connect(PR, QU, {}) };
      var ents = D.Docs({ x: NW.x, y: NW.y, highlight: lt < L[1] }) +
        D.Form({ x: PR.x, y: PR.y, title: 'v3', rows: [{ label: '"exact phrase 1"' }, { label: '"exact phrase 2"' }, { label: '"exact phrase 3"' }], highlight: lt >= L[1] && lt < L[3] }) +
        D.Trays({ x: QU.x, y: QU.y, bins: [{ n: 3 }, { n: 0 }, { n: 4 }, { n: 1 }, { n: 0 }, { n: 4 }], highlight: lt < L[1] });
      var over = name(NW, 'Monday: new messages') + above(PR, 'Phrases pasted from failures', lt >= L[1] ? 'danger' : 'plain', 44) + name(QU, 'Queues: no better', 'danger');
      over += rail('Monday morning: the queues look no better', 'ink', span(lt, .3, L[1]));
      over += rail('Those phrases never come back', 'danger', span(lt, L[1] + .3, L[2]));
      over += rail('It learned the 20 messages, not the job', 'sand', inA(lt, L[2] + .3));
      over += note('v3 on its own cases: 20/20', 'mint', inA(lt, L[3] + .6), -1) + note('v3 on new cases: 13/20', 'danger', inA(lt, L[3] + 2.4), 1);
      var pk = loop([Lk.np, Lk.pq], lt, .5, 99, .8, 'poison', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    kitchen: function (lt, L) {
      var CK = G.person(C4[0][0], C4[0][1]), HT = G.scales(C4[1][0], C4[1][1]), FJ = G.person(C4[2][0], C4[2][1]), HC = G.gate(C4[3][0], C4[3][1]);
      var Lk = { ch: D.Connect(CK, HT, {}), hf: D.Connect(HT, FJ, {}), fc: D.Connect(FJ, HC, {}) };
      var ents = D.Person({ x: CK.x, y: CK.y, role: 'person', face: 'right', highlight: lt < L[1] + 3 }) +
        fade(D.Scales({ x: HT.x, y: HT.y, tilt: 1, highlight: lt >= L[1] + 3 && lt < L[2] }), inA(lt, L[1] + 2.6)) +
        fade(D.Person({ x: FJ.x, y: FJ.y, role: 'teacher', face: 'right', highlight: lt >= L[2] && lt < L[2] + 3 }), inA(lt, L[2])) +
        fade(D.Gate({ x: HC.x, y: HC.y, state: lt >= L[2] + 4.4 ? 'open' : 'closed', highlight: lt >= L[2] + 3 && lt < L[3] }), inA(lt, L[2] + 2.8));
      var over = name(CK, 'Practice: taste often') + fade(above(HT, 'Heats: scores only', 'plain', 30), inA(lt, L[1] + 3)) +
        fade(name(FJ, 'A fresh judge: once'), inA(lt, L[2] + .3)) + fade(above(HC, 'The head chef signs', 'plain', 44), inA(lt, L[2] + 3));
      over += rail('A cooking contest with a practice kitchen', 'ink', span(lt, .3, L[4]));
      over += note('Practice = tuning set', 'violet', inA(lt, L[3] + .6), -1, 0) + note('Heats = selection set', 'violet', inA(lt, L[3] + 2.4), -1, 1) +
        note('Fresh judge = sealed final set', 'violet', inA(lt, L[3] + 4.6), 1, 0) + note('Head chef = approval', 'violet', inA(lt, L[3] + 6.4), 1, 1);
      over += rail('Where it breaks: a prompt can memorise a case word for word', 'danger', inA(lt, L[4] + .3));
      var pk = ride(Lk.ch.pts, lt, L[1] + 2.8, .9, 'msg') + ride(Lk.hf.pts, lt, L[2] + .1, .9, 'msg') + ride(Lk.fc.pts, lt, L[2] + 3.1, .9, 'msg');
      return { links: links(Lk, { ch: inA(lt, L[1] + 2.6), hf: inA(lt, L[2]), fc: inA(lt, L[2] + 2.8) }), ents: ents, packets: pk, over: over };
    },
    splits: function (lt, L) {
      var p = splits({ fa: inA(lt, L[3]), tuhl: lt >= L[1] && lt < L[2] ? [Math.floor(lt * 2) % 4] : [],
        hi: { tu: lt >= L[1] && lt < L[2], se: lt >= L[2] && lt < L[3], fi: lt >= L[3] },
        names: { fi: 'Final: sealed, sha256 569f37016c55' } });
      var over = p.over;
      over += rail('60 cases: three sets of 20, one job each', 'ink', span(lt, .3, L[1]));
      over += rail('Tuning: read every failure', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('Selection: scores only, never messages', 'violet', span(lt, L[2] + .3, L[3]));
      over += rail('Final: opened once per release decision', 'mint', inA(lt, L[3] + .3));
      over += note('Read failures, edit, run again', 'sand', inA(lt, L[1] + 1), -1) + note('Compare finalists once a round', 'violet', inA(lt, L[2] + 1), 1);
      over += mid('A second opening: SealBroken', 'danger', inA(lt, L[3] + 3.6), 1);
      var pk = (lt >= L[1] ? loop([p.Lk.tp], lt, L[1] + .3, L[2] + 2, .8, 'msg', .4) + loop([rev(p.Lk.tp)], lt, L[1] + .9, L[2] + 2, .8, 'write', .4) : '') +
        (lt >= L[2] ? loop([p.Lk.ps], lt, L[2] + .3, 99, .8, 'req', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    round: function (lt, L) {
      var v3 = lt >= L[1], rej = lt >= L[1] + 5, v2 = lt >= L[2], open = lt >= L[3] + 1.2;
      var rows = [{ label: 'v1: 13/20' }, { label: 'v2', mark: v2 && lt >= L[2] + 4 ? 'ok' : null }, { label: 'v3', mark: rej ? 'bad' : null }];
      var p = splits({ rows: rows, title: 'Round 1', open: open, sest: open ? ['ok', 'ok', 'ok', 'ok'] : null,
        hi: { pr: lt < L[1], tu: v3 && lt < L[1] + 2.4 || v2 && lt < L[2] + 2, se: lt >= L[1] + 2.4 && lt < L[2] || lt >= L[2] + 2 && lt < L[3], fi: open } });
      var over = p.over;
      over += rail('Current: v1, 13 of 20. Two candidates.', 'ink', span(lt, .3, L[1]));
      over += note('v3 tuning: 20/20', 'mint', inA(lt, L[1] + .8), -1, 0) + note('v3 selection: 13/20, rejected', 'danger', inA(lt, L[1] + 3), 1, 0);
      over += note('v2 tuning: 19/20', 'mint', inA(lt, L[2] + .8), -1, 1) + note('v2 selection: 19/20, +6', 'mint', inA(lt, L[2] + 2.6), 1, 1);
      over += rail('Only then: the seal opens. v2 19 vs v1 13.', 'mint', inA(lt, L[3] + .3));
      var pk = (lt >= L[1] ? loop([p.Lk.tp], lt, L[1] + .2, L[3], .8, 'msg', .5) + loop([p.Lk.ps], lt, L[1] + 2.2, L[3], .8, 'req', .8) : '') +
        (lt >= L[3] ? ride(p.Lk.sf.pts, lt, L[3] + .4, .9, 'back') : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var SC = G.scales(PAIR[0][0], PAIR[0][1]), HG = G.hourglass(HUB[0], HUB[1]), CO = G.coins(PAIR[1][0], PAIR[1][1]);
      var ents = fade(D.Scales({ x: SC.x, y: SC.y, tilt: -1, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Hourglass({ x: HG.x, y: HG.y, fill: .6, highlight: lt >= L[2] && lt < L[2] + 3 }), inA(lt, L[2])) +
        fade(D.Coins({ x: CO.x, y: CO.y, stacks: [3, 6], highlight: lt >= L[2] + 3 }), inA(lt, L[2] + 1.6));
      var over = fade(name(SC, 'Margin: win by 2 cases'), inA(lt, L[1] + .3)) + fade(above(HG, 'At most 3 rounds', 'plain', 30), inA(lt, L[2] + .3)) +
        fade(name(CO, 'Budget: $1.00'), inA(lt, L[2] + 1.9));
      over += rail('Three limits: honest and cheap', 'ink', inA(lt, .3));
      over += note('One flip in 20 is noise', 'sand', inA(lt, L[1] + 2), -1) + note('Round 1 costs $0.32', 'plain', inA(lt, L[3] + 2.4), 1);
      over += rail('More rounds: selection tunes the prompt too', 'danger', inA(lt, L[2] + 3.4), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    none: function (lt, L) {
      var done = lt >= L[2];
      var rows = [{ label: 'v2: 19/20' }, { label: 'v4', mark: lt >= L[1] + .6 ? 'bad' : null }, { label: 'v5', mark: lt >= L[1] + 2.4 ? 'bad' : null }];
      var p = splits({ rows: rows, title: 'Round 2', names: { pr: done ? 'v2 stays' : 'Two ideas', fi: 'Final: still sealed' }, tones: { pr: done ? 'mint' : 'plain' },
        hi: { pr: lt < L[1] || done && lt < L[3], se: lt >= L[1] && lt < L[2], fi: lt >= L[2] + 2 && lt < L[3] } });
      var over = p.over;
      over += rail('v4: a friendlier tone · v5: no line about "other"', 'ink', span(lt, .3, L[1]));
      over += note('v4: 19 vs 19 (+0)', 'sand', inA(lt, L[1] + .6), -1) + note('v5: 16 vs 19 (-3)', 'danger', inA(lt, L[1] + 2.4), 1);
      over += rail('Result: no improvement. v2 stays.', 'mint', span(lt, L[2] + .3, L[3]));
      over += rail('Write it down like a win', 'violet', inA(lt, L[3] + .3));
      over += mid('Tone: no effect · the "other" line: kept', 'plain', inA(lt, L[3] + 2.4), 1);
      var pk = loop([p.Lk.tp], lt, .5, L[2], .8, 'msg', .5) + (lt >= L[1] ? loop([p.Lk.ps], lt, L[1] + .2, L[2], .8, 'req', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    approve: function (lt, L) {
      var FN = G.form(PAIR[0][0], PAIR[0][1]), GT = G.gate(HUB[0], HUB[1]), LV = G.app(PAIR[1][0], PAIR[1][1]), PS = G.person(LONE[0], LONE[1]);
      var ok = lt >= L[2] + 2.6;
      var Lk = { fg: D.Connect(FN, GT, {}), gl: D.Connect(GT, LV, { variant: ok ? 'solid' : 'cut' }) };
      var ents = D.Form({ x: FN.x, y: FN.y, title: 'v2', rows: [{ label: 'selection +6', mark: 'ok' }, { label: 'final 19/20', mark: 'ok' }], highlight: lt < L[1] }) +
        D.Gate({ x: GT.x, y: GT.y, state: ok ? 'open' : 'closed', mat: ok ? 'green' : 'orange', highlight: lt >= L[1] && lt < L[2] }) +
        D.App({ x: LV.x, y: LV.y, mat: ok ? 'green' : 'blue', highlight: ok }) +
        fade(D.Person({ x: PS.x, y: PS.y, role: 'teacher', face: 'right', highlight: lt >= L[2] && !ok }), inA(lt, L[2]));
      var over = name(FN, 'The winner on the sealed set') + above(GT, ok ? 'Approved' : 'Awaiting approval', ok ? 'mint' : 'sand', 52) +
        name(LV, ok ? 'Live prompt: v2' : 'Live prompt: v1', ok ? 'mint' : 'plain') + fade(name(PS, 'A person signs'), inA(lt, L[2] + .3));
      over += rail('A winner does not ship itself', 'ink', span(lt, .3, L[2]));
      over += note('Scores · changes · cost', 'plain', inA(lt, L[2] + 1), -1) + note('A name on the release', 'mint', inA(lt, L[2] + 2.8), 1);
      var pk = loop([Lk.fg], lt, .5, 99, .9, 'msg', .6) + (ok ? loop([Lk.gl], lt, L[2] + 2.8, 99, .9, 'back', .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    canary: function (lt, L) {
      var NM = G.docs(HUB[0], HUB[1]), V2 = G.form(PAIR[0][0], PAIR[0][1]), V1 = G.form(PAIR[1][0], PAIR[1][1]);
      var back = lt >= L[3] + 2.4;
      var Lk = { n2: D.Connect(NM, V2, {}), n1: D.Connect(NM, V1, {}) };
      var r2 = [], r1 = [];
      var marks = lt >= L[2]; for (var i = 0; i < 3; i++) { r2.push({ label: 'msg ' + (i + 1), mark: marks ? (i === 0 ? 'ok' : 'bad') : null }); r1.push({ label: 'msg ' + (i + 1), mark: lt >= L[2] + 2.2 ? (i < 2 ? 'ok' : 'bad') : null }); }
      var ents = D.Docs({ x: NM.x, y: NM.y, count: 6, highlight: lt < L[2] }) +
        D.Form({ x: V2.x, y: V2.y, title: 'v2', rows: r2, highlight: lt >= L[1] + 2.4 && lt < L[3] && !back }) +
        D.Form({ x: V1.x, y: V1.y, title: 'v1', rows: r1, highlight: back });
      var over = above(NM, '6 newer messages', 'plain', 40) + name(V2, back ? 'v2: rolled back' : 'v2: released', back ? 'danger' : 'plain') + name(V1, back ? 'v1: live again' : 'v1', back ? 'mint' : 'plain');
      over += rail('A canary check after the release', 'ink', span(lt, .3, L[1]));
      over += rail('"Please refund my late fee"', 'sand', span(lt, L[1] + .3, L[3]));
      over += note('v2: 1 of 6 right', 'danger', inA(lt, L[2] + .3), -1) + note('v1: 4 of 6 right', 'mint', inA(lt, L[2] + 2.2), 1);
      over += rail('A drop of 3, more than the margin: roll back', 'danger', inA(lt, L[3] + .3));
      var pk = loop([Lk.n2], lt, .5, 99, .9, 'msg', .6) + loop([Lk.n1], lt, .5, 99, .9, 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    fix: function (lt, L) {
      var p = splits({ title: 'Next round', rows: [{ label: 'v1: live' }, { label: 'new candidate' }],
        names: { tu: lt >= L[1] + 1.2 ? 'Tuning: + 6 canary cases' : 'Tuning: 20 cases' }, tones: { tu: lt >= L[1] + 1.2 ? 'sand' : 'plain' },
        hi: { tu: lt >= L[1] && lt < L[2], pr: lt >= L[1] + 3 && lt < L[2] } });
      var over = p.over;
      over += rail('The rollback: the safe first move, not the fix', 'ink', span(lt, .3, L[1]));
      over += rail('The fix: the same three splits again', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('Risk rules: holdout · sign-off · watch after release', 'mint', inA(lt, L[2] + .3));
      var pk = (lt >= L[1] ? loop([p.Lk.tp], lt, L[1] + .3, 99, .8, 'msg', .4) : '') + (lt >= L[1] + 2 ? loop([p.Lk.ps], lt, L[1] + 2, 99, .8, 'req', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var open = lt >= L[2] + 3;
      var p = splits({ open: open, title: 'Prompt', hi: { tu: lt >= L[2] && lt < L[2] + 1.4, se: lt >= L[2] + 1.4 && lt < L[2] + 3, fi: lt >= L[2] + 3 && lt < L[3] } });
      var over = p.over;
      over += rail('20 of 20 on its own cases?', 'violet', span(lt, .3, L[1]));
      over += rail('Cases that shaped a prompt cannot judge it', 'danger', span(lt, L[1] + .3, L[3]));
      over += note('Tune · choose · open once', 'plain', inA(lt, L[2] + 1), -1) + note('A person signs · a canary watches', 'plain', inA(lt, L[2] + 4.4), 1);
      over += rail('Keep the judge out of the practice kitchen', 'mint', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.tp], lt, .5, 99, .8, 'msg', .5) + loop([p.Lk.ps], lt, .9, 99, .8, 'req', .7) + (open ? ride(p.Lk.sf.pts, lt, L[2] + 3.2, .9, 'back') : '');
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
