/* w01d7 · Production: the stage is the map of the page. Eight steps, with the names and the order of the eight parts (content/w01d7.tour.json).
   The bot is the hub: customer -(-V)-> question bot -(-U)-> [the checks] -(-U)-> hosted model. The place `side` on the U line of the bot
   holds the bill, the trace log or the help page. KIND maps a step to its drawing. The step "The wait" is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, say: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object; on the phone the notes of the model stand at its left side.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], bot: [34, 0], cust: [146, -56], side: [146, 56], gate: [-64, -49], llm: [-176, -105],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'], seq: { x: -20, y: -196, w: 476, row: 36, gap: 24 } },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, -13], cust: [-124, 49], side: [124, 49], gate: [110, -68], llm: [-14, -130],
      ask: [-106, -25, 104, 'bl'], say: [0, 152, 130, 'tl'], seq: { x: 0, y: -194, w: 352, row: 42, gap: 28 } }
  };
  var STEPS = ['Four messages', 'The bill', 'The wait', 'The wrong answer', 'The card number', 'A hidden order', 'One pull request', 'What does your app need?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 3, 3, 3, 3, 3, 3], KIND = [5, 0, 1, 2, 3, 4, 6, 7], SIDE = ['The bill', '', 'Trace log', 'Trace log', 'Help page', '', 'Trace log', 'Trace log'];
  var HOT = [[['cb', 'bm'], ['bm'], ['sb'], ['bm']], [], [['cb'], ['sb'], ['sb']], [['cb'], ['bg', 'sb'], ['gm', 'bg']], [['sb'], ['bg', 'gm'], ['bg', 'cb']], [['cb'], ['bm'], []], [['cb', 'bg'], ['gm', 'bg', 'cb'], ['sb']], [['sb'], ['sb'], ['bg', 'gm']]];
  var HI = [[['cust'], ['llm'], ['side'], ['llm']], [], [['bot'], ['side'], ['side']], [['cust'], ['gate'], ['gate']], [['side'], ['llm'], ['gate']], [['bot'], ['llm'], ['bot']], [['gate'], ['gate'], ['side']], [['side'], ['side'], ['gate']]];

  // Step 2 is about the order in time: a sequence (flat, no floor)
  function waitSeq(b, F) {
    var up = [1, 3, 5][b], Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: up, hot: up, hiActors: [b === 0 ? 'llm' : 'cust'],
      actors: [{ id: 'cust', name: 'Customer', mat: 'orange' }, { id: 'bot', name: 'Question bot', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 1, label: 'The customer waits' }, { at: 2, label: 'after 0.5 seconds' }, { at: 4, label: 'after 6.5 seconds' }],
      msgs: [{ from: 'cust', to: 'bot', text: 'the question' }, { from: 'bot', to: 'llm', text: 'the whole prompt' }, { from: 'llm', to: 'bot', text: 'the first token', reply: true },
        { from: 'bot', to: 'cust', text: 'the first word', reply: true }, { from: 'llm', to: 'bot', text: 'token 300, the last', reply: true }, { from: 'bot', to: 'cust', text: 'the end', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    go(2 * b, 'a', b ? 'back' : 'req'); go(2 * b + 1, 'c', b ? 'back' : 'req', 1000);
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. A customer asks, and the bot sends the whole prompt to the model. After half a second, the first token comes back, and the customer sees the first word. After 6.5 seconds, token 300 ends the answer.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var name = STEPS[s].t; s = KIND[s];
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 1) return waitSeq(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var bare = s === 5, last = s === 7, coins = s === 0 || last && b === 0, gated = s === 3 || s === 4 || s === 6 || last && at(2);
    if (bare && phone) F = Object.keys(F).reduce(function (o, k) { var v = F[k]; o[k] = k !== 'viewBox' && Array.isArray(v) ? [v[0] + 26].concat(v.slice(1)) : v; return o; }, {});   // no thing at the right side: the group stands in the middle
    var STACKS = at(2) ? (at(3) ? [3, 4] : [8, 10]) : [1, 1];
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { bot: g('app', 'bot'), cust: g('person', 'cust'), side: coins ? g('coins', 'side', 2) : g(s === 4 ? 'docs' : 'ledger', 'side'), llm: g('model', 'llm') };
    if (gated) O.gate = g('gate', 'gate');
    if (bare) delete O.side;
    var N = { bot: 'Question bot', cust: 'Customer', side: last && b === 0 ? 'Cost' : SIDE[s], llm: 'Hosted model', gate: 'Checks' }, fooled = s === 4 && at(1);
    var link = function (id, a, z, heads, prefer) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', prefer: prefer, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('cb', 'cust', 'bot') + (O.gate ? link('bg', 'bot', 'gate') + link('gm', 'gate', 'llm') : link('bm', 'bot', 'llm', 'both', phone ? 'V' : 'U')) + (bare ? '' : s === 4 ? link('sb', 'side', 'bot', 'end') : link('sb', 'bot', 'side', 'end'));
    var side = O.side;
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: fooled ? 'orange' : 'purple', highlight: hi.llm, glow: hi.llm }) +
      (O.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 4 && at(2) ? 'closed' : 'open', highlight: hi.gate, enter: s === 3 && now(0) || last && now(2) }) : '') +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: phone ? 'right' : 'left', highlight: hi.cust }) +
      (!side ? '' : coins ? D.Coins({ x: side.x, y: side.y, stacks: last ? [3, 4] : STACKS, highlight: hi.side }) : s === 4 ? D.Docs({ x: side.x, y: side.y, highlight: hi.side }) :
        D.Ledger({ x: side.x, y: side.y, rows: s === 2 ? [0, 5, 9][b] : s === 6 && !at(2) ? 5 : 9, highlight: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var note = function (k, text, tone, from, line) {
      var o = O[k], x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (phone && k === 'llm') { x = o.x - 44 - wide(text) / 2; y = o.y + 4 + 23 * (line || 0); }
      if ((s === 0 || last && b === 0) && k === 'side' && !phone) { x = o.x - 40 - wide(text) / 2; y = o.y + 36; }   // the coins stand low: their note is at their left side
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
      over += say(F.ask, 'How much is the late fee?', 'ask', -1) + say(F.say, '25 dollars.', 'bad', 0);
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
    if (bare) {
      over += say(F.ask, 'When is my payment late?', 'ask', 0) + (at(1) ? say(F.say, 'After 6 p.m.', 'good', 1) : '') + (at(2) ? note('bot', 'no cost, no trace', 'danger', 2) : '');
      if (now(0)) go('cb', 'q', 'req');
      if (now(1)) { go('bm', 'p', 'req'); go('bm', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 6) {
      over += say(F.ask, 'When is my payment late?', 'ask', 0) + (at(1) ? say(F.say, 'After 6 p.m.', 'good', 1) : '') + (at(2) ? note('side', 'time, cost', 'mint', 2) : '');
      if (now(0)) { go('cb', 'q', 'req'); go('bg', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('gm', 'a', 'back', { back: true }); go('bg', 'a2', 'back', { back: true, delay: 1000 }); go('cb', 'a3', 'back', { back: true, delay: 2000 }); }
      if (now(2)) go('sb', 'l', 'write');
    }
    if (last) {
      over += b === 0 ? note('side', 'a test: this first', 'sand', 0) : b === 1 ? note('side', 'a team: add this', 'violet', 1) : note('side', 'a team: add this', 'violet', 1) + note('gate', 'customers: all', 'mint', 2);
      if (now(0) || now(1)) go('sb', 'l', b ? 'write' : 'msg');
      if (now(2)) { go('bg', 'q', 'req'); go('gm', 'q2', 'req', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + name + '. ' +
      ['A customer asks the question bot. The call sends 2,000 tokens to a hosted model and gets 300 back. At 100,000 calls a day, the bill is 700 dollars.', '', 'The bot gives a wrong answer. A trace log fills with one line for each step.',
        'A customer sends a card number. A check in the code hides it from the model and from the trace log.', 'A help page hides an order. The model obeys it, and a check in the code stops the false link.',
        'A customer asks the question bot, and the bot sends the question to a hosted model. Nothing counts the cost or saves a trace.', 'The question goes through the checks to the model, the answer comes back through the checks, and one line goes into the trace log.', 'Three cases: a test on a laptop needs the cost, a tool for a team needs a trace, and an app for customers needs the checks too.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d7', title: 'Production, plus section quiz', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['trace line', '#5d5466', 1], ['hidden order', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
