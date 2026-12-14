/* House 3D frames for "Two files, four conditions: test what helps a coding agent" (w09d13-trials).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The design (obvious, four, report, interval, effort, moral): the two by two as a diamond about the centre. None
     (0, -56) and both (0, 56) sit on the centre line; instructions (-112, 0) and skill (112, 0) are a mirror pair, with
     their names at x = -240 and 240. Each link adds one file: none to instructions or skill, then on to both.
   - A chain of four (ask, trap, bakery): x = -210, -70, 70, 210, at y = 35 and -35 in turn (V, U, V).
   - A hub with a mirror pair (manifest): the trial log at (0, -56), the manifest and the edited file at (-140, 14) and
     (140, 14), a centred note below.  A chain of three (live): (-140, 14), (0, -56), (140, 14).
   Notes go in two columns at x = -250 and 250, or in one centred column. Rails are centred at the top.
   Facts (w09d13 and its lab, recorded mode, illustrative odds): 6 tasks x 3 repeats x 4 conditions = 72 trials; the
   cheap test runs 36; none 16 of 18 (67% to 97%), instructions 12 of 18 (44% to 84%), skill and both 18 of 18
   (82% to 100%); turns 4.8, 6.2, 3.8, 3.2; cost $0.057, $0.075, $0.045, $0.039; --live without SPEND_APPROVED=1 and
   CODER_TOOL_CMD refuses and exits with code 2. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'One good afternoon', bakery: 'A bakery tests two changes', obvious: 'The cheap test',
    four: 'Four conditions', manifest: 'Record what each trial loaded', report: 'The full run', interval: 'Read the intervals',
    effort: 'Where the clear lead is', live: 'Before a live run', moral: 'The moral' };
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


  // ---- the design: the two by two as a diamond ---------------------------------------------------------------------
  var O = { none: G.table(0, -56), instr: G.table(-112, 0), skill: G.table(112, 0), both: G.table(0, 56) };
  var ST = { none: ['ok', 'ok', 'ok', 'ok', 'ok', 'bad'], instr: ['ok', 'ok', 'ok', 'ok', 'bad', 'bad'], skill: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'], both: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'] };
  var COST = { none: 6, instr: 8, skill: 5, both: 4 };   // coin stacks: the mean cost in cents, rounded
  // st: show {id: alpha}, names {id: text}, tones {id: tone}, hi {id}, coins (draw coin stacks for cost), blank (no results yet)
  function design(st) {
    var sh = st.show || { none: 1, instr: 1, skill: 1, both: 1 }, hi = st.hi || {};
    var al = function (k) { return sh[k] == null ? 0 : sh[k]; };
    var Lk = { ni: D.Connect(O.none, O.instr, {}), ns: D.Connect(O.none, O.skill, {}), ib: D.Connect(O.instr, O.both, {}), sb: D.Connect(O.skill, O.both, {}) };
    var ent = function (k) {
      var o = O[k], e = st.coins ? D.Coins({ x: o.x, y: o.y - 14, stacks: [COST[k]], highlight: hi[k] }) :
        D.Table({ x: o.x, y: o.y, rows: 6, cols: 2, status: st.blank ? null : ST[k], highlight: hi[k] });
      return fade(e, al(k));
    };
    var ents = ent('none') + ent('instr') + ent('skill') + ent('both');
    var N = Object.assign({ none: 'none', instr: 'instructions', skill: 'skill', both: 'both' }, st.names || {}), T = st.tones || {};
    var over = fade(above(O.none, N.none, T.none, 34), al('none')) + fade(P({ x: 0, y: G.under(O.both), text: N.both, tone: T.both || 'plain' }), al('both')) +
      fade(P({ x: -250, y: 0, text: N.instr, tone: T.instr || 'plain' }), al('instr')) + fade(P({ x: 250, y: 0, text: N.skill, tone: T.skill || 'plain' }), al('skill'));
    var la = { ni: Math.min(al('none'), al('instr')), ns: Math.min(al('none'), al('skill')), ib: Math.min(al('instr'), al('both')), sb: Math.min(al('skill'), al('both')) };
    return { Lk: Lk, links: links(Lk, la), ents: ents, over: over };
  }

  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];
  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];
  function claim(lt, L, trap) {   // the teammate's afternoon as a chain of four
    var TM = G.person(C4[0][0], C4[0][1]), FL = G.docs(C4[1][0], C4[1][1]), AG = G.person(C4[2][0], C4[2][1]), RS = G.ledger(C4[3][0], C4[3][1]);
    var Lk = { tf: D.Connect(TM, FL, {}), fa: D.Connect(FL, AG, {}), ar: D.Connect(AG, RS, {}) };
    var ents = D.Person({ x: TM.x, y: TM.y, role: 'engineer', face: 'right', highlight: !trap && lt < L[1] }) +
      D.Docs({ x: FL.x, y: FL.y, highlight: trap ? lt >= L[1] && lt < L[1] + 3 : lt < L[1] }) +
      D.Person({ x: AG.x, y: AG.y, role: 'bot', face: 'right', highlight: trap && lt < L[1] }) +
      D.Ledger({ x: RS.x, y: RS.y, rows: 4, highlight: !trap && lt >= L[1] });
    return { Lk: Lk, ents: ents, O: { TM: TM, FL: FL, AG: AG, RS: RS } };
  }

  var S = {
    ask: function (lt, L) {
      var c = claim(lt, L, false), o = c.O;
      var over = name(o.TM, 'A teammate') + above(o.FL, 'Instructions file + money skill', 'plain', 30) + name(o.AG, 'Coding agent') +
        fade(above(o.RS, 'Every task fixed', 'mint', 34), inA(lt, L[1] + .3));
      over += rail('Two files added to the repo', 'ink', span(lt, .3, L[1]));
      over += rail('The chat: the skill works', 'sand', span(lt, L[1] + 2.6, L[2]));
      over += rail('Can the team believe that claim?', 'violet', inA(lt, L[2] + .3));
      var pk = ride(c.Lk.tf.pts, lt, .6, 1, 'msg') + ride(c.Lk.fa.pts, lt, 1.6, 1, 'msg') + loop([c.Lk.ar], lt, L[1] + .2, 99, .9, 'back', .5);
      return { links: links(c.Lk), ents: c.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var c = claim(lt, L, true), o = c.O;
      var dice = D.Dice({ x: 0, y: 112, value: 3 + Math.floor(lt / 1.2) % 4, highlight: lt < L[1] });
      var over = name(o.TM, 'A teammate') + above(o.FL, lt >= L[1] ? 'Two files changed' : 'Instructions file + money skill', lt >= L[1] ? 'danger' : 'plain', 30) +
        name(o.AG, 'Coding agent') + above(o.RS, 'Every task fixed', 'mint', 34) + name({ x: 0, y: 112, a: 20, t: 18 }, 'Runs vary', 'sand');
      over += rail('One good afternoon proves little', 'sand', span(lt, .3, L[1]));
      over += rail('Which file did the work?', 'danger', span(lt, L[1] + .3, L[1] + 2.6));
      over += note('Tool version: unknown', 'danger', inA(lt, L[1] + 2.8), -1) + note('Files loaded: unknown', 'danger', inA(lt, L[1] + 3.6), 1);
      return { links: links(c.Lk), ents: c.ents + dice, packets: '', over: over };
    },
    bakery: function (lt, L) {
      var OV = G.gauge(C4[0][0], C4[0][1]), FL = G.bucket(C4[1][0], C4[1][1]), TR = G.trays(C4[2][0], C4[2][1]), LB = G.form(C4[3][0], C4[3][1]);
      var Lk = { of: D.Connect(OV, FL, {}), ft: D.Connect(FL, TR, {}), tl: D.Connect(TR, LB, {}) };
      var m = function (k) { return lt >= L[3] + k; };
      var ents = D.Gauge({ x: OV.x, y: OV.y, value: .62, highlight: lt < L[1] }) + D.Bucket({ x: FL.x, y: FL.y, fill: .7, highlight: lt < L[1] }) +
        fade(D.Trays({ x: TR.x, y: TR.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Form({ x: LB.x, y: LB.y, title: 'Label', rows: [{ label: 'oven' }, { label: 'flour bag' }], highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(OV, m(.5) ? 'Oven = instructions file' : 'New oven setting', m(.5) ? 'violet' : 'plain') +
        name(FL, m(1.8) ? 'Flour = skill' : 'New flour', m(1.8) ? 'violet' : 'plain') +
        fade(name(TR, m(3) ? 'Batch = trial' : '4 mixes, 3 batches each', m(3) ? 'violet' : 'plain'), inA(lt, L[1] + .3)) +
        fade(above(LB, m(4.4) ? 'Label = manifest' : 'Tray label', m(4.4) ? 'violet' : 'plain', 46), inA(lt, L[2] + .3));
      over += rail('A bakery tests two changes', 'ink', span(lt, .3, L[1]));
      over += rail('One batch with both changes proves little', 'sand', span(lt, L[1] + .3, L[3]));
      over += rail('Map it part by part', 'violet', span(lt, L[3] + .3, L[4]));
      over += rail('Where it breaks: a baker tastes each loaf', 'danger', span(lt, L[4] + .3, L[4] + 2.6));
      over += rail('An agent needs checks in code', 'sand', inA(lt, L[4] + 2.8));
      var pk = ride(Lk.of.pts, lt, L[0] + 1, .9, 'msg') + ride(Lk.ft.pts, lt, L[1] + .4, .9, 'msg') + ride(Lk.tl.pts, lt, L[2] + .4, .9, 'msg');
      return { links: links(Lk, { ft: inA(lt, L[1]), tl: inA(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L) {
      var res = lt >= L[1];
      var d = design({ show: { none: 1, both: 1, instr: .25, skill: .25 }, blank: !res, hi: { none: res && lt < L[2], both: res && lt < L[2] },
        names: { none: res ? 'none: 16 of 18' : 'none', both: res ? 'both: 18 of 18' : 'both', instr: 'instructions: not run', skill: 'skill: not run' },
        tones: { both: res ? 'mint' : 'plain', instr: 'plain', skill: 'plain' } });
      var over = d.over;
      over += rail('The cheap test: none against both, 36 trials', 'sand', span(lt, .3, L[2]));
      over += rail('Two conditions: a combined claim only', 'violet', inA(lt, L[2] + .3));
      over += mid('Which file helped? No answer.', 'danger', inA(lt, L[2] + 3), 1);
      return { links: d.links, ents: d.ents, packets: '', over: over };
    },
    four: function (lt, L) {
      var d = design({ show: { none: 1, instr: inA(lt, .8), skill: inA(lt, 1.4), both: inA(lt, 2) }, blank: true, hi: { both: lt >= L[1] && lt < L[2] } });
      var over = d.over;
      over += rail('Two switches: one for each file', 'ink', span(lt, .3, L[1]));
      over += note('Does each file help alone?', 'violet', inA(lt, L[1] + .6), -1) + note('Does the pair do more?', 'violet', inA(lt, L[1] + 3), 1);
      over += rail('6 tasks x 3 repeats x 4 conditions = 72 trials', 'mint', inA(lt, L[2] + .3));
      var pk = ride(d.Lk.ni.pts, lt, 1, .8, 'msg') + ride(d.Lk.ns.pts, lt, 1.6, .8, 'msg') + ride(d.Lk.ib.pts, lt, 2.2, .8, 'msg') + ride(d.Lk.sb.pts, lt, 2.2, .8, 'msg');
      return { links: d.links, ents: d.ents, packets: pk, over: over };
    },
    manifest: function (lt, L) {
      var LG = G.ledger(HUB[0], HUB[1]), MF = G.form(PAIR[0][0], PAIR[0][1]), ED = G.docs(PAIR[1][0], PAIR[1][1]);
      var Lk = { ml: D.Connect(MF, LG, {}), el: D.Connect(ED, LG, {}) };
      var ents = D.Ledger({ x: LG.x, y: LG.y, rows: 4, highlight: lt < L[0] + 2 }) +
        D.Form({ x: MF.x, y: MF.y, title: 'Manifest', rows: [{ label: 'tool, version', mark: 'ok' }, { label: 'condition', mark: 'ok' }, { label: 'file hashes', mark: 'ok' }], highlight: lt >= L[0] + 2 && lt < L[1] }) +
        fade(D.Docs({ x: ED.x, y: ED.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1]));
      var over = above(LG, 'trials.jsonl: one row per trial', 'plain', 34) + name(MF, 'tool · version · condition · hashes', 'mint') +
        fade(name(ED, 'Instructions edited: new hash', 'sand'), inA(lt, L[1] + .3)) +
        mid('Success: tests pass + every isolation check', 'mint', inA(lt, L[2] + .3));
      over += rail('Each row carries a manifest', 'ink', span(lt, .3, L[1]));
      over += rail('Never two versions in one rate', 'violet', span(lt, L[1] + .3, L[2]));
      var pk = loop([Lk.ml], lt, .6, 99, .9, 'write', .6) + ride(Lk.el.pts, lt, L[1] + .6, 1, 'write');
      return { links: links(Lk, { el: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    report: function (lt, L) {
      var low = lt >= L[1] + 3;
      var d = design({ hi: { instr: low }, names: { none: 'none: 16 of 18', instr: 'instructions: 12 of 18', skill: 'skill: 18 of 18', both: 'both: 18 of 18' },
        tones: { instr: low ? 'danger' : 'plain', skill: 'mint', both: 'mint' } });
      var over = d.over;
      over += rail('Recorded mode: illustrative odds, a rehearsal', 'sand', span(lt, .3, L[1]));
      over += rail('The full run: 72 trials', 'ink', span(lt, L[1] + .3, L[2]));
      over += rail('Did the house rules make it worse?', 'violet', inA(lt, L[2] + .3));
      return { links: d.links, ents: d.ents, packets: '', over: over };
    },
    interval: function (lt, L) {
      var d = design({ hi: { instr: lt < L[2], none: lt >= L[1] && lt < L[2] },
        names: { none: lt >= L[1] ? 'none: 67% to 97%' : 'none: 16 of 18', instr: 'instructions: 44% to 84%', skill: 'skill: 82% to 100%', both: 'both: 82% to 100%' },
        tones: { instr: 'sand', none: lt >= L[1] ? 'sand' : 'plain' } });
      var over = d.over;
      over += rail('Read the interval next to each rate', 'ink', span(lt, .3, L[1] + 2.4));
      over += rail('The ranges overlap a lot: the gap is noise', 'sand', span(lt, L[1] + 2.6, L[2]));
      over += rail('Overlap: say no clear difference', 'mint', inA(lt, L[2] + .3));
      over += mid('A Wilson interval: a good default for few trials', 'violet', inA(lt, L[2] + 1), 1);
      return { links: d.links, ents: d.ents, packets: '', over: over };
    },
    effort: function (lt, L) {
      var d = design({ coins: true, hi: { both: true },
        names: { none: 'none: 4.8 turns, $0.057', instr: 'instructions: 6.2, $0.075', skill: 'skill: 3.8, $0.045', both: 'both: 3.2 turns, $0.039' },
        tones: { both: 'mint' } });
      var over = d.over;
      over += rail('Success: skill and both tie', 'ink', span(lt, .3, L[0] + 2));
      over += rail('The clear lead is in the effort', 'mint', inA(lt, L[0] + 2.2));
      over += mid('Both files: the fewest turns, the lowest cost', 'mint', inA(lt, L[1] + .6), 1);
      return { links: d.links, ents: d.ents, packets: '', over: over };
    },
    live: function (lt, L) {
      var CO = G.coins(PAIR[0][0], PAIR[0][1]), GT = G.gate(HUB[0], HUB[1]), RN = G.model(PAIR[1][0], PAIR[1][1]);
      var open = lt >= L[1] + 3;
      var Lk = { cg: D.Connect(CO, GT, {}), gr: D.Connect(GT, RN, { variant: open ? 'solid' : 'cut' }) };
      var ents = D.Coins({ x: CO.x, y: CO.y, stacks: [8, 5], highlight: lt < L[1] }) +
        D.Gate({ x: GT.x, y: GT.y, state: open ? 'open' : 'closed', mat: open ? 'blue' : 'orange', highlight: lt >= L[0] + 2 && lt < L[1] + 3 }) +
        D.Model({ x: RN.x, y: RN.y, highlight: open && lt < L[2] });
      var over = name(CO, '72 trials: real money', 'sand') + above(GT, open ? 'Approved: same tasks, harness, checks' : 'Approved budget + tool command?', open ? 'mint' : 'sand', 50) +
        name(RN, 'A real tool: version from the tool', 'plain');
      over += rail('A live run costs real money', 'sand', span(lt, .3, L[1]));
      over += rail('Without approval: refused, exit code 2', 'danger', span(lt, L[1] - 1.4, L[1] + 2.8));
      over += note('Still overlap? More repeats', 'violet', inA(lt, L[2] + .3), -1) + note('Write down: no clear difference', 'violet', inA(lt, L[2] + 2.4), 1);
      var pk = ride(Lk.cg.pts, lt, .6, 1, 'msg') + (open ? loop([Lk.gr], lt, L[1] + 3.2, 99, .9, 'msg', .5) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var d = design({ hi: { none: lt >= L[1] && lt < L[2], instr: lt >= L[1] && lt < L[2], skill: lt >= L[1] && lt < L[2], both: lt >= L[1] && lt < L[2] },
        names: { none: 'none: 67% to 97%', instr: 'instructions: 44% to 84%', skill: 'skill: 82% to 100%', both: 'both: 82% to 100%' } });
      var over = d.over;
      over += rail('Does the skill work? One afternoon cannot say.', 'violet', span(lt, .3, L[1]));
      over += rail('4 conditions · repeats · a manifest in every row', 'ink', span(lt, L[1] + .3, L[2]));
      over += rail('An interval per rate. Overlap: no clear difference.', 'mint', inA(lt, L[2] + .3));
      var pk = loop([d.Lk.ni, d.Lk.ib], lt, L[1] + .3, L[2], .8, 'msg', .4) + loop([d.Lk.ns, d.Lk.sb], lt, L[1] + .3, L[2], .8, 'msg', .4);
      return { links: d.links, ents: d.ents, packets: pk, over: over };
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
