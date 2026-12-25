/* w09d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d3 · Multi-agent setups: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w09d3.tour.json). A fan: Sam and the source (docs) -> Lead agent -> two workers (-V and U) -> the place `mid` (notes or the checker) -> the place `out`
   (answer or invoice). Step 1 shows two workers whose halves do not fit, step 5 the brief. Step 7 is a flat sequence: a chain of steps. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // hub: the places of step 1. ask: the bubble of Sam, [x, y, wrap width, tail]. A note stands under the name of its object. The name of Sam stands over him in the wide fan, because the source is close under him.
  var FORM = {
    wide: { viewBox: [-246, -190, 492, 340], edge: 238, sam: [-196, -84], docs: [-196, 0], lead: [-112, -42], w1: [0, -98], w2: [0, 14], mid: [112, -42], out: [196, -84],
      hub: { sam: [-140, -98], docs: [-140, 42], app: [0, -28], llm: [140, 42] }, ask: [-52, -160, 230, 'bl'], seq: { x: 0, y: -176, w: 472, row: 39, gap: 25 } },
    phone: { viewBox: [-180, -206, 360, 400], edge: 172, sam: [126, -147], docs: [-126, -147], lead: [0, -84], w1: [126, -21], w2: [-126, -21], mid: [0, 42], out: [126, 105],
      hub: { sam: [126, -56], docs: [-126, -56], app: [0, 7], llm: [126, 70] }, ask: [56, -140, 130, 'br'], seq: { x: 0, y: -192, w: 352, row: 47, gap: 28 } }
  };
  var STEPS = ['Two halves that do not fit', 'A lead and its workers', 'Code checks each result', 'When a team helps', 'A brief in four parts', 'Count the cost', 'Split or not']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  // the kind of drawing of each step: 6 = two halves, 7 = the brief, 4 = the chain
  var KIND = [6, 1, 2, 3, 7, 5, 4];
  var HOT = [[['sa'], ['da', 'al'], []], [['dl', 'l1', 'l2'], ['m1', 'm2'], ['mo']], [['m1', 'm2'], ['m1'], ['m1']], [['l1', 'l2'], [], ['m1', 'm2']], [[], [], []], [['l1', 'l2'], ['dl'], ['mo']], [['l1', 'l2'], [], ['m1', 'm2', 'mo']], [['dl'], ['l1', 'l2'], ['m1', 'm2', 'mo']]];
  var HI = [[['sam'], ['docs', 'llm'], ['app']], [['lead'], ['w1', 'w2'], ['out']], [['mid'], ['mid'], ['mid']], [['w1', 'w2'], ['w1', 'w2'], ['mid']], [[], [], []], [['w1', 'w2'], ['lead'], ['out']], [['lead'], ['w1', 'w2'], ['out']], [['lead'], ['w1', 'w2'], ['out']]];

  // Step 5 is about a chain: a sequence (flat, no floor)
  function paySeq(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: [0, 3, 5][b], hot: [0, 3, 5][b], hiActors: [b ? 'one' : 'sam'],
      actors: [{ id: 'sam', name: 'Sam', mat: 'orange' }, { id: 'one', name: 'One agent', mat: 'blue' }, { id: 'pay', name: 'Payments', mat: 'purple' }],
      phases: [{ at: 1, label: 'each step needs the one before' }],
      msgs: [{ from: 'sam', to: 'one', text: 'pay this bill' }, { from: 'one', to: 'pay', text: 'find the bill' }, { from: 'pay', to: 'one', text: '$84.20, unpaid', reply: true },
        { from: 'one', to: 'one', text: 'check amount' }, { from: 'one', to: 'pay', text: 'send $84.20' }, { from: 'pay', to: 'one', text: 'confirmed', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 0) go(0, 'q', 'req');
    if (b === 1) { go(1, 'f', 'req'); go(2, 'r', 'msg', 1000); }
    if (b === 2) { go(4, 's', 'req'); go(5, 'c', 'back', 1000); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. Sam asks one agent to pay a bill. The agent finds the bill, checks the amount, sends the money and gets a confirmation. Each step needs the step before.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var step = s; s = KIND[s];
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 4) return paySeq(b, F);
    var one = s === 0, H = one ? F.hub : F, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](H[k][0], H[k][1]); }, notes = s === 1, cost = s === 5;
    var O = { sam: g('person', 'sam'), docs: g('docs', 'docs') };
    if (one) { O.app = g('app', 'app'); O.llm = g('model', 'llm'); }
    else { O.lead = g('person', 'lead'); O.w1 = g('person', 'w1'); O.w2 = g('person', 'w2'); O.mid = g(notes ? 'docs' : 'gate', 'mid'); O.out = g(cost ? 'receipt' : 'form', 'out'); }
    var N = { sam: 'Sam', docs: ['Contracts', 'Contracts', 'Two bills', 'The work', '', 'Statement', 'One feature', 'Shared facts'][s], app: 'AI app', llm: 'Chat model', lead: 'Lead agent', w1: 'Worker 1',
      w2: ['', 'Worker 40', 'Worker 2', 'Worker 2', '', 'Worker 5', 'Worker 2', 'Worker 2'][s], mid: notes ? 'Notes' : s > 5 ? 'Both halves' : 'Checker', out: cost ? 'Invoice' : s > 5 ? 'The app' : 'Answer' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('sa', 'sam', 'app', 'both') + link('da', 'docs', 'app') + link('al', 'app', 'llm', 'both') + link('sl', 'sam', 'lead') + link('dl', 'docs', 'lead') +
      link('l1', 'lead', 'w1') + link('l2', 'lead', 'w2') + link('m1', 'w1', 'mid') + link('m2', 'w2', 'mid') + link('mo', 'mid', 'out');
    var bot = function (k) { return O[k] ? D.Person({ x: O[k].x, y: O[k].y, role: 'bot', face: phone && k === 'w1' ? 'left' : 'right', highlight: hi[k] }) : ''; };
    var done = at(2) && (s === 1 || s === 3 || s === 7), stop = (s === 2 || s === 6) && at(2);
    var ents = D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', cut: 'short', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true, face: phone ? 'left' : 'right', highlight: hi.sam }) +
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s < 2 ? 40 : s === 2 ? 2 : null, highlight: hi.docs }) +
      (one ? D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: at(1) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) :
        bot('w1') + bot('lead') + (cost ? D.Receipt({ x: O.out.x, y: O.out.y, lines: at(2) ? 3 : 1, total: at(2) ? '$0.13' : '', highlight: hi.out }) :
          D.Form({ x: O.out.x, y: O.out.y, rows: done ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }] : [{}, {}, { short: true }], highlight: hi.out })) +
        (notes ? D.Docs({ x: O.mid.x, y: O.mid.y, count: at(1) ? 40 : null, highlight: hi.mid }) : D.Gate({ x: O.mid.x, y: O.mid.y, state: stop ? 'closed' : 'open', highlight: hi.mid, enter: (s === 2 || s === 6) && now(0) })) + bot('w2'));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: k === 'sam' && !phone && !one ? O.sam.y - 46 : G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    // line: 0 or 1, for a second note of the same object. A note ends before the edge of the frame.
    var note = function (k, text, tone, from, line) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, x = Math.max(-F.edge + w, Math.min(F.edge - w, O[k].x)), y = G.under(O[k]) + 23 * (1 + (line || 0));
      if (!phone && k === 'w1' && s > 5) y = O.w1.y - 46;   // under Worker 1 stands Worker 2: this note stands over the head
      if (phone && k === 'out') { x = O.out.x - 36 - w; y = O.out.y + 42; }   // the lowest object: its note stands at its left side
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (one) {
      over += S({ x: F.ask[0], y: F.ask[1], text: 'What changed in these contracts?', tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(0) });
      if (at(1)) over += note('docs', '320,000 tokens', 'sand', 1) + note('llm', 'too much for one call', 'danger', 1);
      if (at(2)) over += note('app', 'split, but what?', 'violet', 2);
      if (now(0)) go('sa', 'q', 'req');
      if (now(1)) { go('da', 'd', 'heavy'); go('al', 'd2', 'heavy', { delay: 1000 }); }
    }
    if (s === 1) {
      over += note('w2', 'one contract each', 'violet', 0);
      if (at(1)) over += note('mid', 'one short note each', 'sand', 1);
      if (at(2)) over += note('out', 'one answer', 'mint', 2);
      if (now(0)) { go('dl', 'd', 'msg'); go('l1', 'a', 'msg', { delay: 1000 }); go('l2', 'c', 'msg', { delay: 1000 }); }
      if (now(1)) { go('m1', 'a', 'msg'); go('m2', 'c', 'msg'); }
      if (now(2)) go('mo', 'r', 'back');
    }
    if (s === 2) {
      if (at(1)) over += note('mid', '$84.20: pass', 'mint', 1);
      if (at(2)) over += note('mid', '$85.20: stop', 'danger', 2, 1);
      if (now(0)) { go('m1', 'a', 'msg'); go('m2', 'c', 'msg'); }
      if (now(1)) { go('m1', 'a', 'msg'); go('mo', 'r', 'back', { delay: 1000 }); }
      if (now(2)) go('m1', 'x', 'poison');
    }
    if (s === 3) {
      over += note('w2', 'finance: 81% better', 'mint', 0);
      if (at(1)) over += note('w2', phone ? 'plan: 39 to 70% worse' : 'plan: 39% to 70% worse', 'danger', 1, 1);
      if (at(2)) over += note('mid', 'no check: 17.2', 'danger', 2) + note('mid', 'with a check: 4.4', 'mint', 2, 1);
      if (now(0)) { go('l1', 'a', 'msg'); go('l2', 'c', 'msg'); }
      if (now(2)) { go('m1', 'a', 'msg'); go('m2', 'x', 'poison'); }
    }
    if (cost) {
      over += note('w2', 'a brief and a note', 'sand', 0);
      if (at(1)) over += note('lead', 'alone: $0.07', 'mint', 1);
      if (at(2)) over += note('out', 'team: $0.13', 'danger', 2);
      if (now(0)) { go('l1', 'a', 'msg'); go('l2', 'c', 'msg'); }
      if (now(1)) go('dl', 'd', 'msg');
      if (now(2)) go('mo', 'r', 'msg');
    }
    if (s === 6) {
      over += note('lead', 'half and half', 'violet', 0);
      if (at(1)) over += note('w1', 'dollars', 'sand', 1) + note('w2', 'amount', 'sand', 1);
      if (at(2)) over += note('mid', 'do not fit', 'danger', 2) + note('out', 'stops', 'danger', 2);
      if (now(0)) { go('l1', 'a', 'msg'); go('l2', 'c', 'msg'); }
      if (now(2)) { go('m1', 'a', 'msg'); go('m2', 'x', 'poison'); }
    }
    if (s === 7) {
      over += note('lead', 'names of the fields', 'violet', 0);
      if (at(1)) over += note('w1', 'the same facts', 'violet', 1) + note('w2', 'the same facts', 'violet', 1);
      if (at(2)) over += note('mid', 'fit', 'mint', 2) + note('out', 'works', 'mint', 2);
      if (now(0)) go('dl', 'd', 'msg');
      if (now(1)) { go('l1', 'a', 'msg'); go('l2', 'c', 'msg'); }
      if (now(2)) { go('m1', 'a', 'back'); go('m2', 'c', 'back'); go('mo', 'r', 'back', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['Sam asks his AI app what changed in 40 contracts. They have 320,000 tokens, too much for one call to the chat model.', 'A lead agent gives one contract to each of 40 workers. Each worker writes a short note, and the notes become one answer.',
        'A checker stands between the two workers and the answer. A note with the right amount passes, and a note with a wrong amount stops.', 'A team was 81 percent better on finance work, and 39 to 70 percent worse on a plan. Mistakes spread 17.2 without a check, and 4.4 with a check.', '',
        'One agent reads a long statement for about 7 cents. Five workers and a lead cost about 13 cents.', 'Two workers build two halves. One has the name dollars, the other one amount, and the app stops.', 'Both workers get the same facts in their brief, and the halves fit.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d3', title: 'Multi-agent setups', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['checked result', '#9fd28f'], ['work or note', '#efb041', 1], ['wrong note', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.123, "beats": [{"t": 0.5, "d": 3.753, "text": "A lead agent gives one half of a feature to each of two workers."}, {"t": 5.003, "d": 3.135, "text": "One worker calls the field dollars, and the other one looks for amount."}, {"t": 8.888, "d": 2.935, "text": "Each half looks good, but together they stop the app."}], "rule": ["warn", "The trap", "Two workers do not see the choices of each other."]}, {"dur": 16.762, "beats": [{"t": 0.5, "d": 4.73, "text": "A company asks what changed in 40 contracts, too much text for one call."}, {"t": 5.98, "d": 5.312, "text": "A lead agent gives each contract to its own worker, and all of them read at the same time."}, {"t": 12.042, "d": 3.42, "text": "Then the lead agent reads only the short notes, and it writes one answer."}], "rule": ["insight", "Key idea", "Each worker sees only its part, and not what the other workers decided."]}, {"dur": 18.734, "beats": [{"t": 0.5, "d": 4.165, "text": "But a worker can write a wrong number, so each note first goes to a checker."}, {"t": 5.415, "d": 6.329, "text": "In our run with two bills, the checker finds $84.20 in the bill, so this note passes."}, {"t": 12.494, "d": 4.939, "text": "An amount that is one dollar off stops here, and the lead agent never reads it."}], "rule": ["next", "Rule", "Check every note in code before the lead uses it."]}, {"dur": 20.707, "beats": [{"t": 0.5, "d": 5.218, "text": "On finance work with parallel parts, a team with a lead was 81% better than one agent."}, {"t": 6.468, "d": 5.544, "text": "On a plan, where each step needs the last one, every team was 39% to 70% worse."}, {"t": 12.761, "d": 6.645, "text": "Mistakes also spread: the value was 17.2 with no checker, and 4.4 with a lead that checks."}], "rule": ["insight", "Key idea", "A team wins on parallel parts. It loses on a chain of steps."]}, {"dur": 15.655, "beats": [{"t": 0.5, "d": 4.214, "text": "Before the workers start, the lead agent decides the form of the data."}, {"t": 5.464, "d": 4.421, "text": "Each worker gets the goal, the shared facts, the form of the result and the limit."}, {"t": 10.635, "d": 3.72, "text": "Now both workers use the same names and units, and the parts fit."}], "rule": ["next", "Rule", "Write each decision that two workers share into both briefs."]}, {"dur": 18.807, "beats": [{"t": 0.5, "d": 4.721, "text": "A split also has a price, because each worker reads a brief and writes a note."}, {"t": 5.971, "d": 4.771, "text": "With our example prices, one agent reads a long statement for about 7 cents."}, {"t": 11.492, "d": 6.014, "text": "Five workers and a lead cost about 13 cents, so split only for a better or faster answer."}], "rule": ["tip", "Tip", "Run both ways on your eval set, and compare quality and cost."]}, {"dur": 15.957, "beats": [{"t": 0.5, "d": 4.432, "text": "Before you split a task, ask which part needs the result of another part."}, {"t": 5.682, "d": 3.57, "text": "To pay a bill, the app must find it, and then check the amount."}, {"t": 10.001, "d": 4.655, "text": "Only then can it send the money and confirm it, so one agent keeps this chain."}], "rule": ["next", "Rule", "Split only work whose parts do not depend on each other."]}]} };
  window.LESSON_STAGE = keep;
})();
