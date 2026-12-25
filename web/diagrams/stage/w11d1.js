/* w11d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d1 · Open vs closed models: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w11d1.tour.json). The tool of Kate is the hub: Kate stands on one side, the server of the vendor (a closed model) and her laptop
   (open weights) on two others. The fourth place, `slot`, changes: the license, the leaderboard, the cost, the test cases. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LAP = .6;   // LAP: the size of the laptop
  // ask: the bubble of Kate, [x, y, wrap width, tail]. A note stands under the name of its object; on the phone a note of the server or the laptop stands above it.
  var FORM = {
    wide: { viewBox: [-232, -174, 492, 360], tool: [34, 0], kate: [160, -63], srv: [-120, -77], lap: [-120, 77], slot: [160, 63], ask: [98, -146, 200, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], tool: [0, -6], kate: [-122, 55], srv: [-112, -62], lap: [112, -62], slot: [112, 50], ask: [-88, 160, 140, 'tl'] }
  };
  var STEPS = ['Two ways to get a model', 'Read the license', 'The quality gap', 'Data, cost and control', 'Choose with your own cases']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var SLOT = [null, ['form', 'License'], ['podium', 'Leaderboard'], ['coins', 'Monthly cost'], ['table', 'Old cases']];
  var HOT = [[['kt'], ['ts'], ['tl']], [['tl'], ['st'], ['st']], [[], ['ts', 'tl'], []], [['tl'], ['st'], ['tl']], [['st', 'ts', 'tl'], ['ts', 'tl'], ['kt', 'tl']]];
  var HI = [[['kate'], ['srv'], ['lap']], [['lap'], ['slot'], ['slot']], [['slot'], ['srv', 'lap'], ['slot']], [['lap'], ['slot'], ['srv']], [['slot'], ['srv', 'lap'], ['lap']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var kind = SLOT[s] && SLOT[s][0], X = F.slot[0], Y = F.slot[1], cut = s === 3 && at(2);
    var O = { tool: G.app(F.tool[0], F.tool[1]), kate: G.person(F.kate[0], F.kate[1]), srv: G.server(F.srv[0], F.srv[1]), lap: { x: F.lap[0], y: F.lap[1], a: 84 * LAP, t: 16 * LAP } };
    if (kind) O.slot = kind === 'table' ? G.table(X, Y, 3, 2) : kind === 'coins' ? G.coins(X, Y, [2, 5, 9]) : G[kind](X, Y);
    var N = { tool: 'Her tool', kate: 'Kate', srv: 'Closed model', lap: 'Open model', slot: kind ? SLOT[s][1] : '' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: cut && id === 'ts' ? 'cut' : HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('kt', 'kate', 'tool') + link('ts', 'tool', 'srv') + link('tl', 'tool', 'lap') + link('st', 'slot', 'tool', 'end');
    var rows = !at(1) ? [{}, {}, {}] : b === 1 ? [{ label: 'use', mark: 'ok' }, { label: 'change', mark: 'ok' }, { label: 'sell', mark: 'ok' }] : [{ label: 'use', mark: 'ok' }, { label: 'name', mark: 'bad' }, { label: 'sell', mark: 'bad' }];
    var ents = D.Server({ x: O.srv.x, y: O.srv.y, mat: 'blue', highlight: hi.srv, leds: cut ? ['#e5534b', '#e5534b', '#e5534b'] : null }) +
      '<g transform="translate(' + O.lap.x + ' ' + O.lap.y + ') scale(' + LAP + ')">' + D.Device({ x: 0, y: 0, screen: 'green', highlight: hi.lap }) + '</g>' +
      D.App({ x: O.tool.x, y: O.tool.y }) + D.Person({ x: O.kate.x, y: O.kate.y, role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: phone ? 'right' : 'left', highlight: hi.kate }) +
      (kind === 'form' ? D.Form({ x: X, y: Y, rows: rows, highlight: hi.slot }) : kind === 'podium' ? D.Podium({ x: X, y: Y, highlight: hi.slot }) :
        kind === 'coins' ? D.Coins({ x: X, y: Y, stacks: [2, 5, 9], highlight: hi.slot }) : kind === 'table' ? D.Table({ x: X, y: Y, rows: 3, cols: 2, highlight: hi.slot }) : '');
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, tone, k) { return S({ x: F.ask[0], y: F.ask[1], text: text, tone: tone, tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (phone && k === 'srv') y = o.y - 72;
      if (phone && k === 'lap') y = o.y - 46;
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say('Can we run the model ourselves?', 'ask', 0);
      if (at(1)) over += note('srv', 'a price for each call', 'sand', 1);
      if (at(2)) over += note('lap', 'a file of numbers', 'mint', 2);
      if (now(0)) go('kt', 'q', 'req');
      if (now(1)) { go('ts', 'q', 'req'); go('ts', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('tl', 'q', 'req'); go('tl', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('lap', 'only the weights', 'sand', 0);
      if (b === 1) over += note('slot', 'she may sell', 'mint', 1);
      if (at(2)) over += note('slot', 'some: no sale', 'danger', 2);
      if (now(1) || now(2)) go('st', 'l', b === 1 ? 'back' : 'poison');
    }
    if (s === 2) {
      if (b < 2) over += note('slot', '4 months behind', 'sand', 0);
      if (at(1)) over += note('srv', 'best closed: 65', 'violet', 1) + note('lap', 'best open: 47', 'violet', 1);
      if (at(2)) over += note('slot', 'hides weak spots', 'danger', 2);
    }
    if (s === 3) {
      over += note('lap', 'the names stay here', 'mint', 0);
      if (at(1)) over += note('slot', 'equal at 3 million', 'sand', 1);
      if (at(2)) over += note('srv', 'can shut down', 'danger', 2);
      if (now(0)) { go('tl', 'q', 'msg'); go('tl', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('tl', 'q', 'req');
    }
    if (s === 4) {
      over += note('slot', 'the same 30', 'violet', 0);
      if (at(1)) over += note('srv', '28 of 30 pass', 'violet', 1) + note('lap', '26 of 30 pass', 'violet', 1);
      if (at(2)) over += say('We start with the local one.', 'ask', 2);
      if (now(0)) { go('st', 'c', 'mine'); go('ts', 'c1', 'mine', { delay: 1000 }); go('tl', 'c2', 'mine', { delay: 1000 }); }
      if (now(1)) { go('ts', 'r1', 'back', { back: true }); go('tl', 'r2', 'back', { back: true }); }
      if (now(2)) go('kt', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Kate asks if her tool can run a model itself. The tool can call a closed model on the server of a vendor, or an open model on her laptop.', 'The laptop holds only the weights. A license says if Kate may use, change and sell the model.',
        'A leaderboard compares the two. The best closed model has 65 points, and the best open model has 47.', 'With the open model, the names of the customers stay on the laptop. The two costs are equal at about 3 million messages a month. The vendor can shut its model down.',
        'The same 30 old cases go to both models. The closed model passes 28 and the open model passes 26, and Kate starts with the open one.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d1', title: 'Open vs closed models', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['test case', '#b79ce6'], ['notes of a customer', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.837, "beats": [{"t": 0.5, "d": 4.005, "text": "Kate builds a tool that sums up card disputes, and it needs a model."}, {"t": 5.255, "d": 3.799, "text": "A closed model stays with the vendor, and her tool calls it for each summary."}, {"t": 9.804, "d": 3.732, "text": "Open weights are a file of numbers, so that model runs on her own laptop."}], "rule": ["insight", "Key idea", "Whoever holds the weights can run the model."]}, {"dur": 18.391, "beats": [{"t": 0.5, "d": 4.739, "text": "The download holds only the weights, without the training code and the data information."}, {"t": 5.989, "d": 6.032, "text": "With Apache 2.0 or MIT, Kate may change the model and sell a product with it."}, {"t": 12.772, "d": 4.319, "text": "Llama 4 adds rules, and some other licenses do not allow a paid product."}], "rule": ["warn", "Watch out", "A download does not mean that you can put the model in a paid product."]}, {"dur": 18.77, "beats": [{"t": 0.5, "d": 4.661, "text": "On average, the best open models are about 4 months behind the best closed ones."}, {"t": 5.911, "d": 6.589, "text": "On one leaderboard, the top closed model scored 65, and the top open model scored 47."}, {"t": 13.25, "d": 4.22, "text": "But an average hides weak spots, such as very long texts and long agent runs."}], "rule": ["insight", "Key idea", "For a narrow job, the gap often does not matter. Your own eval decides."]}, {"dur": 16.283, "beats": [{"t": 0.5, "d": 3.927, "text": "With the local model, the names of the customers never leave the laptop."}, {"t": 5.177, "d": 5.083, "text": "The API costs more with every token, and a rented GPU costs the same each month."}, {"t": 11.01, "d": 3.973, "text": "A vendor can shut a model down, but nobody can take back the file that Kate holds."}], "rule": ["warn", "Watch out", "The work to run a model yourself can cost more than the savings."]}, {"dur": 15.675, "beats": [{"t": 0.5, "d": 3.101, "text": "Kate sends the same 30 old cases through both models."}, {"t": 4.351, "d": 5.651, "text": "In her example, the closed model passes 28 of them, and the open model passes 26."}, {"t": 10.752, "d": 3.623, "text": "The notes hold customer names, so she starts with the model on her laptop."}], "rule": ["next", "Rule", "Keep your code free of any one vendor. Then a switch is a change of config."]}]} };
  window.LESSON_STAGE = keep;
})();
