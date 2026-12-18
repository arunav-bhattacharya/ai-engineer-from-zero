/* The concept video of w09d3 (Multi-agent setups): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w09d3.js), in two layouts:
   - 'fan': the input on the -U side of the lead (40 contracts, the bills table of u-100 or a brief), the lead agent,
     two workers on V and U, a code checker where their links meet, and the summary on U. In the 'split' state each
     worker gets its own small pile of contracts.
   - 'chain': a bill, then three agents in a zigzag (a worker, the lead, a planner) and a budget; in the 'check' state a
     code checker stands between the worker and the lead. With names 'team' the chain is the teammate's planner, payer
     and notifier.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   keys of the base: layout, input, split, check, names, bad, spread, stop). A step key {by: [...]} has one value for
   each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var F = { lead: G.person(-112, -14), w1: G.person(0, -70), w2: G.person(0, 42), gate: G.gate(112, -14), sum: G.receipt(224, 42),
    src: G.docs(-224, -70), book: G.ledger(-224, -70), brief: G.form(-224, -70), d1: G.docs(112, -126), d2: G.docs(112, 98) };
  var C = { bill: G.receipt(-266, 7), a1: G.person(-154, 63), gate: G.gate(-42, 7), a2: G.person(70, -49), a3: G.person(182, 7), plan: G.form(266, -35) };
  var SLOT = { tl1: [-300, -200], tl2: [-300, -170], tl3: [-300, -140], tr1: [300, -200], tr2: [300, -170], tr3: [300, -140] };
  var SAY_AT = [0, 150];
  var FAN_NAMES = {
    story: { src: '40 contracts', book: 'Bills of u-100', brief: 'Brief: 4 parts', lead: 'Lead agent', w1: 'Worker 1', w2: 'Worker 2', gate: 'Code checker', sum: 'Summary', d1: '20 contracts', d2: '20 contracts' },
    code: { src: '40 contracts', book: 'Bills of u-100', brief: 'Brief: 4 parts', lead: 'Lead agent', w1: 'Worker: City Power', w2: 'Worker: Metro Water', gate: 'amounts_match()', sum: 'Summary', d1: '20 contracts', d2: '20 contracts' }
  };
  var CHAIN_NAMES = {
    team: { bill: 'Bill', a1: 'Planner agent', a2: 'Payer agent', a3: 'Notifier agent', plan: 'Confirmation', gate: 'Code checker' },
    story: { bill: 'Bill: $48.20', a1: 'Worker: reads the bill', a2: 'Lead: the total', a3: 'Planner agent', plan: 'Budget', gate: 'Code checker' }
  };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var vv = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
    var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var L = {}, ents = '', over = '', label;
    if ((v('layout') || 'fan') === 'fan') {
      var input = v('input') || 'docs', split = v('split') !== false, chk = !!v('check'), N = FAN_NAMES[v('names') || 'story'];
      var srcO = input === 'bills' ? F.book : input === 'brief' ? F.brief : F.src;
      L.sl = D.Connect(srcO, F.lead, { id: 'sl', variant: vv('sl') });
      if (split) { L.l1 = D.Connect(F.lead, F.w1, { id: 'l1', variant: vv('l1') }); L.l2 = D.Connect(F.lead, F.w2, { id: 'l2', variant: vv('l2') }); }
      if (split && input === 'docs') { L.c1 = D.Connect(F.d1, F.w1, { id: 'c1', variant: vv('c1') }); L.c2 = D.Connect(F.d2, F.w2, { id: 'c2', variant: vv('c2') }); }
      if (chk) {
        L.g1 = D.Connect(F.w1, F.gate, { id: 'g1', variant: vv('g1') });
        L.g2 = D.Connect(F.w2, F.gate, { id: 'g2', variant: vv('g2') });
        L.gs = D.Connect(F.gate, F.sum, { id: 'gs', variant: vv('gs') });
      }
      ents += input === 'bills' ? D.Ledger({ x: F.book.x, y: F.book.y, rows: 3, highlight: hi.src })
        : input === 'brief' ? D.Form({ x: F.brief.x, y: F.brief.y, title: 'Brief', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok', short: true }], highlight: hi.src })
        : D.Docs({ x: F.src.x, y: F.src.y, count: 40, highlight: hi.src });
      if (split && input === 'docs') ents += D.Docs({ x: F.d1.x, y: F.d1.y, count: 20, highlight: hi.d1 });
      if (split) ents += bot(F.w1, hi.w1);
      ents += bot(F.lead, hi.lead);
      if (chk) ents += D.Gate({ x: F.gate.x, y: F.gate.y, state: v('stop') ? 'closed' : 'open', highlight: hi.gate });
      if (split) ents += bot(F.w2, hi.w2);
      if (split && input === 'docs') ents += D.Docs({ x: F.d2.x, y: F.d2.y, count: 20, highlight: hi.d2 });
      if (chk) ents += D.Receipt({ x: F.sum.x, y: F.sum.y, lines: 3, highlight: hi.sum });
      var srcName = input === 'bills' ? N.book : input === 'brief' ? N.brief : N.src;
      over += name(srcO, srcName, hi.src ? 'mint' : v('full') ? 'danger' : 'plain') + name(F.lead, split ? N.lead : 'One agent', hi.lead ? 'mint' : 'plain');
      if (split) over += name(F.w1, N.w1, hi.w1 ? 'mint' : 'plain') + name(F.w2, N.w2, hi.w2 ? 'mint' : 'plain');
      if (split && input === 'docs') over += name(F.d1, N.d1) + name(F.d2, N.d2);
      if (chk) over += name(F.gate, v('stop') ? 'Checker: STOP' : N.gate, v('stop') ? 'danger' : hi.gate ? 'mint' : 'plain') + name(F.sum, N.sum, hi.sum ? 'mint' : 'plain');
      label = 'A lead agent on an isometric floor with its input on the left. Two workers each get one part, a code checker stands where their notes meet, and the summary waits at the right.';
    } else {
      var team = v('names') === 'team', CN = CHAIN_NAMES[team ? 'team' : 'story'], check = !!v('check'), bad = !!v('bad'), spread = !!v('spread'), stop = !!v('stop');
      L.ba = D.Connect(C.bill, C.a1, { id: 'ba', variant: 'solid' });
      if (check) {
        L.ag = D.Connect(C.a1, C.gate, { id: 'ag', variant: 'solid' });
        L.gl = D.Connect(C.gate, C.a2, { id: 'gl', variant: stop ? 'off' : 'solid' });
      } else L.al = D.Connect(C.a1, C.a2, { id: 'al', variant: 'solid' });
      L.lp = D.Connect(C.a2, C.a3, { id: 'lp', variant: stop ? 'dashed' : 'solid' });
      L.pp = D.Connect(C.a3, C.plan, { id: 'pp', variant: stop ? 'dashed' : 'solid' });
      var rows = spread ? [{ mark: 'bad' }, { mark: 'bad' }, { mark: 'bad', short: true }] : [{ mark: 'ok' }, { mark: 'ok' }, { short: true }];
      ents += bot(C.a2, hi.a2) + D.Form({ x: C.plan.x, y: C.plan.y, title: team ? 'Done' : 'Budget', rows: rows, highlight: hi.plan }) +
        D.Receipt({ x: C.bill.x, y: C.bill.y, lines: 2, total: team ? '' : '$48.20', highlight: hi.bill }) +
        (check ? D.Gate({ x: C.gate.x, y: C.gate.y, state: stop ? 'closed' : 'open', highlight: hi.gate }) : '') +
        bot(C.a1, hi.a1) + bot(C.a3, hi.a3);
      var t = function (k, base) { return hi[k] ? 'mint' : base || 'plain'; };
      over += name(C.bill, CN.bill, t('bill')) +
        name(C.a1, bad ? 'Worker: reads $482.00' : CN.a1, bad ? 'danger' : t('a1')) +
        name(C.a2, spread ? 'Lead: total +$482.00' : CN.a2, spread ? 'danger' : t('a2')) +
        name(C.a3, spread ? 'Planner: budget from it' : CN.a3, spread ? 'danger' : t('a3')) +
        name(C.plan, CN.plan, spread ? 'danger' : t('plan'));
      if (check) over += name(C.gate, stop ? 'Checker: STOP' : CN.gate, stop ? 'danger' : 'mint');
      label = team ? 'A chain of three agents on an isometric floor: a planner, a payer and a notifier pass one bill payment from hand to hand.'
        : 'A chain of three agents on an isometric floor: a worker reads a bill, the lead adds a total, a planner writes a budget.' + (check ? ' A code checker stands between the worker and the lead.' : '');
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble;
      var sy = (v('layout') || 'fan') === 'chain' ? -186 : SAY_AT[1];
      over += D.Say({ x: SAY_AT[0], y: sy, who: bb[1], text: bb[2], from: 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'none', max: 320, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: label };
  };
})();
