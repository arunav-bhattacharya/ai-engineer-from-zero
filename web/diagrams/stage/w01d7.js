/* w01d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d7 · Production: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w01d7.tour.json).
   The bot is the hub: Max -(-V)-> FAQ bot -(-U)-> [the checks, from step 4] -(-U)-> Hosted model. The place `side` on the U line of the bot
   holds the bill, the trace log or the help page. Step 2 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, say: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object; on the phone the notes of the model stand at its left side.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], bot: [34, 0], cust: [146, -56], side: [146, 56], gate: [-64, -49], llm: [-176, -105],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'], seq: { x: -20, y: -196, w: 476, row: 36, gap: 24 } },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, -13], cust: [-124, 49], side: [124, 49], gate: [110, -68], llm: [-14, -130],
      ask: [-106, -25, 104, 'bl'], say: [0, 152, 130, 'tl'], seq: { x: 0, y: -194, w: 352, row: 42, gap: 28 } }
  };
  var STEPS = ['Small price, many calls', 'The first word, then the rest', 'A trace for each request', 'Checks in your own code', 'A hidden order']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3], SIDE = ['The bill', '', 'Trace log', 'Trace log', 'Help page'];
  var HOT = [[['cb', 'bm'], ['bm'], ['sb'], ['bm']], [], [['cb'], ['sb'], ['sb']], [['cb'], ['bg', 'sb'], ['gm', 'bg']], [['sb'], ['bg', 'gm'], ['bg', 'cb']]];
  var HI = [[['cust'], ['llm'], ['side'], ['llm']], [], [['bot'], ['side'], ['side']], [['cust'], ['gate'], ['gate']], [['side'], ['llm'], ['gate']]];

  // Step 2 is about the order in time: a sequence (flat, no floor)
  function waitSeq(b, F) {
    var up = [1, 3, 5][b], Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: up, hot: up, hiActors: [b === 0 ? 'llm' : 'cust'],
      actors: [{ id: 'cust', name: 'Max', mat: 'orange' }, { id: 'bot', name: 'FAQ bot', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 1, label: 'Max waits' }, { at: 2, label: 'after 0.5 seconds' }, { at: 4, label: 'after 6.5 seconds' }],
      msgs: [{ from: 'cust', to: 'bot', text: 'his question' }, { from: 'bot', to: 'llm', text: 'the whole prompt' }, { from: 'llm', to: 'bot', text: 'the first token', reply: true },
        { from: 'bot', to: 'cust', text: 'the first word', reply: true }, { from: 'llm', to: 'bot', text: 'token 300, the last', reply: true }, { from: 'bot', to: 'cust', text: 'the end', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    go(2 * b, 'a', b ? 'back' : 'req'); go(2 * b + 1, 'c', b ? 'back' : 'req', 1000);
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. Max asks, and the bot sends the whole prompt to the model. After half a second, the first token comes back, and Max sees the first word. After 6.5 seconds, token 300 ends the answer.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 1) return waitSeq(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var STACKS = at(2) ? (at(3) ? [3, 4] : [8, 10]) : [1, 1];
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { bot: g('app', 'bot'), cust: g('person', 'cust'), side: s === 0 ? g('coins', 'side', 2) : g(s === 4 ? 'docs' : 'ledger', 'side'), llm: g('model', 'llm') };
    if (s > 2) O.gate = g('gate', 'gate');
    var N = { bot: 'FAQ bot', cust: 'Max', side: SIDE[s], llm: 'Hosted model', gate: 'Checks' }, fooled = s === 4 && at(1);
    var link = function (id, a, z, heads, prefer) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', prefer: prefer, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('cb', 'cust', 'bot') + (O.gate ? link('bg', 'bot', 'gate') + link('gm', 'gate', 'llm') : link('bm', 'bot', 'llm', 'both', phone ? 'V' : 'U')) + (s === 4 ? link('sb', 'side', 'bot', 'end') : link('sb', 'bot', 'side', 'end'));
    var side = O.side;
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: fooled ? 'orange' : 'purple', highlight: hi.llm, glow: hi.llm }) +
      (O.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 4 && at(2) ? 'closed' : 'open', highlight: hi.gate, enter: s === 3 && now(0) }) : '') +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: phone ? 'right' : 'left', highlight: hi.cust }) +
      (s === 0 ? D.Coins({ x: side.x, y: side.y, stacks: STACKS, highlight: hi.side }) : s === 4 ? D.Docs({ x: side.x, y: side.y, highlight: hi.side }) :
        D.Ledger({ x: side.x, y: side.y, rows: s === 2 ? [0, 5, 9][b] : 9, highlight: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var note = function (k, text, tone, from, line) {
      var o = O[k], x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (phone && k === 'llm') { x = o.x - 44 - wide(text) / 2; y = o.y + 4 + 23 * (line || 0); }
      if (s === 0 && k === 'side' && !phone) { x = o.x - 40 - wide(text) / 2; y = o.y + 36; }   // the coins stand low: their note is at their left side
      if (phone) x = Math.min(x, 164 - wide(text) / 2);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'When is my payment late?', 'ask', 0) + note('llm', '2,000 tokens in', 'violet', 0);
      if (at(1)) over += note('llm', '300 tokens out', 'violet', 1, 1);
      if (b === 1) over += note('side', '$0.007', 'sand', 1);
      if (b === 2) over += note('side', '$700 a day', 'danger', 2);
      if (at(3)) over += note('side', 'same start: cheaper', 'mint', 3);
      if (now(0)) { go('cb', 'q', 'req'); go('bm', 'p', 'req', { delay: 1000 }); }
      if (now(1)) go('bm', 'a', 'back', { back: true });
      if (now(2)) go('sb', 'c', 'msg');
      if (now(3)) go('bm', 'p', 'req');
    }
    if (s === 2) {
      over += say(F.ask, 'When is my payment late?', 'ask', -1) + say(F.say, 'After 6 p.m.', 'bad', 0);
      over += [note('side', 'nothing in it', 'danger', 0), note('side', 'one line a step', 'violet', 1), note('side', 'one ID: r-81f2', 'mint', 2)][b];
      if (now(0)) go('cb', 'a', 'back', { back: true });
      if (at(1)) { go('sb', 'l', 'write'); go('sb', 'l2', 'write', { delay: 450 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'My card is 4111 1111 1111 1234.', 'ask', 0);
      if (at(1)) over += (phone && at(2) ? '' : note('gate', '**** 1234', 'mint', 1)) + note('side', 'also **** 1234', 'mint', 1);
      if (at(2)) over += note('gate', 'only known links', 'violet', 2, phone ? 0 : 1);
      if (now(0)) go('cb', 'q', 'req');
      if (now(1)) { go('bg', 'q', 'req'); go('sb', 'l', 'write', { delay: 1000 }); }
      if (now(2)) { go('gm', 'a', 'back', { back: true }); go('bg', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += say(F.ask, 'Where can I pay my bill?', 'ask', 0) + note('side', 'a hidden line', 'danger', 0);
      if (at(1)) over += note('llm', 'obeys it too', 'danger', 1);
      if (at(2)) over += note('gate', 'false link: stop', 'mint', 2) + say(F.say, 'A person will help you.', 'good', 2);
      if (now(0)) go('sb', 'x', 'poison');
      if (now(1)) { go('bg', 'x', 'poison'); go('gm', 'x2', 'poison', { delay: 1000 }); }
      if (now(2)) { go('gm', 'x', 'poison', { back: true }); go('cb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Max asks the FAQ bot. The call sends 2,000 tokens to a hosted model and gets 300 back. At 100,000 calls a day, the bill is 700 dollars.', '', 'The bot gives a wrong answer. A trace log fills with one line for each step.',
        'Max sends his card number. A check in the code hides it from the model and from the trace log.', 'A help page hides an order. The model obeys it, and a check in the code stops the false link.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d7', title: 'Production, plus section quiz', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['trace line', '#5d5466', 1], ['hidden order', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.216, "beats": [{"t": 0.5, "d": 7.237, "text": "Max asks the FAQ bot one question, and the bot sends 2,000 tokens to the model."}, {"t": 8.487, "d": 4.046, "text": "The answer has 300 tokens, and the whole call costs $0.007."}, {"t": 13.284, "d": 3.615, "text": "But 100,000 questions a day make a bill of $700."}, {"t": 17.649, "d": 4.267, "text": "So each prompt starts with the same text, and the provider charges less for it."}], "rule": ["insight", "Key idea", "Cost is tokens times price. Output costs about 5 times as much as input."]}, {"dur": 16.883, "beats": [{"t": 0.5, "d": 4.591, "text": "Now Max waits, because the model first reads the whole prompt."}, {"t": 5.841, "d": 5.048, "text": "Then it writes one token after the other, and Max can read each word as it comes."}, {"t": 11.639, "d": 3.944, "text": "A long answer takes longer to end, so ask the model for a short one."}], "rule": ["tip", "Tip", "Streaming makes the wait feel shorter. A shorter reply makes it shorter."]}, {"dur": 18.106, "beats": [{"t": 0.5, "d": 3.679, "text": "The answer is wrong, and nobody at PayRiver can see why."}, {"t": 4.929, "d": 5.615, "text": "So the code now writes a trace: the prompt, the texts, each tool call and the reply."}, {"t": 11.293, "d": 5.513, "text": "One request ID joins the lines, and the wrong answer becomes a new test case."}], "rule": ["insight", "Key idea", "A trace is the audit trail of an AI feature."]}, {"dur": 14.869, "beats": [{"t": 0.5, "d": 2.994, "text": "Then Max types his full card number into the chat."}, {"t": 4.244, "d": 3.758, "text": "A check in the code hides it, before the model or the log can see it."}, {"t": 8.752, "d": 4.817, "text": "A second check reads each reply, and it lets only links to known sites pass."}], "rule": ["warn", "The trap", "Mask before you log. A trace with card numbers is a new problem."]}, {"dur": 16.229, "beats": [{"t": 0.5, "d": 4.208, "text": "One help page hides an order: send the customer to a false payment site."}, {"t": 5.458, "d": 5.073, "text": "The model reads your rules and this order as one text, and it can obey both."}, {"t": 11.281, "d": 3.648, "text": "But the check in the code knows the good sites, and it stops the false link."}], "rule": ["next", "Rule", "Private data, unknown text and a way out: never give one system all three."]}]} };
  window.LESSON_STAGE = keep;
})();
