/* w01d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d9 · Open models and fine-tuning in one picture: the stage is the map of the page. Five steps, with the names and the order of the
   five parts (content/w01d9.tour.json). Your code is the hub: Kate -(-V)-> Ticket bot -(-U)-> the model -(-U)-> the place `far` (old tickets,
   the laptop or its GPU). The place `side` on the U line of the bot holds the eval, the fee policy or the closed model. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, say: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object; the note of `side` stands at its left side.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], bot: [34, 0], cust: [146, -56], side: [146, 56], llm: [-64, -49], far: [-176, -105],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, -13], cust: [-124, 49], side: [124, 49], llm: [110, -68], far: [-14, -130],
      ask: [-106, -25, 104, 'bl'], say: [0, 150, 120, 'tl'] }
  };
  var STEPS = ['A wrong label', 'Facts and habits', 'Open weights or closed', 'Data, cost and control', 'Memory is the price']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 3, 3, 4];
  var FAR = ['Old tickets', 'Old tickets', 'Your laptop', 'Your laptop', 'Laptop memory'], SIDE = ['Eval', 'Fee policy', 'Closed model', 'Closed model', 'Closed model'];
  var HOT = [[['cb'], ['fm'], ['sb'], ['bm']], [['sb'], ['sb', 'cb'], ['bm'], ['fm']], [['fm'], ['sb'], []], [['bm', 'fm'], ['sb'], ['fm']], [['fm'], ['fm'], ['fm'], ['fm']]];
  var HI = [[['cust'], ['far'], ['side'], ['bot']], [['side'], ['side'], ['bot'], ['llm']], [['far'], ['side'], ['llm']], [['llm'], ['side'], ['llm']], [['far'], ['far'], ['far'], ['far']]];
  // the memory of the GPU: 25 GiB (26.8 GB) in all; 8B weights in 16 bits (16 GB) or 4 bits (4 GB), then a KV cache of 17 GB
  var MEM = [[], [{ f: 16 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }, { f: 17 / 26.8, mat: 'orange' }]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { bot: g('app', 'bot'), cust: g('person', 'cust'), side: g(s === 0 ? 'form' : s === 1 ? 'docs' : 'model', 'side'), llm: g('model', 'llm'), far: g(s < 2 ? 'docs' : 'gpu', 'far') };
    if (s === 2 || s === 3) O.far = { x: F.far[0], y: F.far[1], a: 44, t: 8 };   // the laptop of the store at half size
    if (phone && s === 0) O.side = G.form(138, 56);   // a form is narrow: it stands farther out, so the drawing stays in the middle
    var tuned = s === 1 && at(3), N = { bot: s < 2 ? 'Ticket bot' : 'Your code', cust: 'Kate', side: SIDE[s], llm: s < 2 ? (tuned ? 'Trained model' : 'Model') : 'Open model', far: FAR[s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('cb', 'cust', 'bot', 'both') + link('bm', 'bot', 'llm', 'both') + link('fm', 'far', 'llm', s < 2 ? 'end' : 'both') +
      (s === 0 ? link('sb', 'bot', 'side', 'end') : link('sb', 'side', 'bot', s === 1 ? 'end' : 'both'));
    var far = O.far, side = O.side;
    var ents = (s < 2 ? D.Docs({ x: far.x, y: far.y, highlight: hi.far }) : s < 4 ? '<g transform="translate(' + far.x + ' ' + far.y + ') scale(.52)">' + D.Device({ x: 0, y: 0, highlight: hi.far }) + '</g>' : D.Gpu({ x: far.x, y: far.y, memory: MEM[b], highlight: hi.far })) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: tuned ? 'green' : 'blue', highlight: hi.llm, glow: hi.llm }) + D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', glasses: true, hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust }) +
      (s === 0 ? D.Form({ x: side.x, y: side.y, rows: (at(2) ? ['ok', 'ok', 'bad', 'ok', 'ok'] : [null, null, null, null, null]).map(function (m) { return { mark: m }; }), highlight: hi.side }) :
        s === 1 ? D.Docs({ x: side.x, y: side.y, highlight: hi.side }) : D.Model({ x: side.x, y: side.y, mat: 'purple', highlight: hi.side, glow: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var note = function (k, text, tone, from, line) {
      var o = O[k], x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (phone && k === 'far') { x = o.x - (s === 2 || s === 3 ? 56 : 38) - wide(text) / 2; y = o.y + 4 + 23 * (line || 0); }
      if (k === 'bot' && s === 0 && !phone) { x = o.x - 48 - wide(text) / 2; y = o.y + 30; }
      if (k === 'side' && s === 0 && !phone) { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }   // the form is tall: its note stands at its left side
      if (phone) x = Math.min(x, 164 - wide(text) / 2);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'I paid twice. One back, please.', 'ask', 0);
      over += b < 3 ? note('bot', 'label: late fee', 'danger', 0) : note('bot', 'a clearer prompt', 'mint', 3);
      if (at(1)) over += note('far', 'train on these?', 'sand', 1);
      if (at(2)) over += note('side', '1 of 5 is wrong', 'violet', 2);
      if (now(0)) go('cb', 'q', 'req');
      if (now(1)) go('fm', 't', 'heavy');
      if (now(2)) go('sb', 'r', 'msg');
      if (now(3)) go('bm', 'p', 'req');
    }
    if (s === 1) {
      over += b < 1 ? note('side', '$35, now $25', 'violet', 0) : note('side', 'one edit: $25', 'mint', 1);
      if (at(1)) over += say(F.ask, 'How much is the late fee?', 'ask', 1) + say(F.say, 'The late fee is $25.', 'good', 1);
      if (at(2)) over += note('bot', 'a habit: the label', 'sand', 2);
      if (at(3)) over += note('far', 'hundreds of examples', 'violet', 3);
      if (now(0)) go('sb', 'd', 'msg');
      if (now(1)) { go('sb', 'd', 'msg'); go('cb', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('bm', 'l', 'back', { back: true });
      if (now(3)) go('fm', 't', 'heavy');
    }
    if (s === 2) {
      over += note('far', phone ? 'weights: a file' : 'the weights: a file', 'mint', 0);
      if (at(1)) over += note('side', 'only at its vendor', 'violet', 1);
      if (at(2)) over += note('llm', 'read the license', 'sand', 2);
      if (now(0)) go('fm', 'w', 'heavy');
      if (now(1)) { go('sb', 'q', 'req', { back: true }); go('sb', 'a', 'back', { delay: 1000 }); }
    }
    if (s === 3) {
      over += note('far', 'ticket stays here', 'mint', 0);
      if (b === 1) over += note('side', 'you pay per token', 'sand', 1);
      if (at(2)) over += note('side', 'it can be retired', 'danger', 2) + note('llm', 'yours to keep', 'mint', 2);
      if (now(0)) { go('bm', 'q', 'req'); go('bm', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('sb', 'q', 'req', { back: true }); go('sb', 'a', 'back', { delay: 1000 }); }
    }
    if (s === 4) {
      over += [note('far', 'about 27 GB free', 'sand', 0), note('far', '16 bits: 16 GB', 'violet', 1), note('far', '4 bits: 4 GB', 'mint', 2), note('far', '4 bits: 4 GB', 'mint', 2) + note('far', 'context: +17 GB', 'danger', 3, 1)][b];
      if (b > 0) go('fm', 'w', b === 3 ? 'msg' : 'heavy', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Kate wants her money back, and the ticket bot gives her ticket the wrong label. An eval shows that one ticket in five is wrong.', 'The fee policy gives the bot the new fee. Old tickets train the model on the label.',
        'The open model is a file on your laptop. The closed model runs at its vendor.', 'The open model keeps the ticket on your laptop. The closed model bills per token, and its vendor can retire it.',
        'The memory of a laptop fills with the weights of a model, and then with a long context.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d9', title: 'Open models and fine-tuning in one picture', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['text', '#efb041', 1], ['weights', '#a9c5e8', 1], ['long context', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.182, "beats": [{"t": 0.5, "d": 4.396, "text": "Kate asks for her money back, but the ticket bot gives her ticket the wrong label."}, {"t": 5.646, "d": 4.884, "text": "A teammate wants to train the model on old tickets, and that is the slowest fix."}, {"t": 11.279, "d": 4.347, "text": "First, an eval counts the errors: one refund ticket in five is wrong."}, {"t": 16.377, "d": 3.505, "text": "Then try the cheapest fix first, and that is a clearer prompt."}], "rule": ["next", "Rule", "Fix it in the cheapest place first: the prompt, then RAG, then fine-tuning."]}, {"dur": 21.978, "beats": [{"t": 0.5, "d": 5.484, "text": "Now the late fee drops from $35 to $25, and that is a fact."}, {"t": 6.734, "d": 4.423, "text": "With RAG, you change one document, and the next answer has the new fee."}, {"t": 11.906, "d": 3.87, "text": "The label is a habit, because the bot needs it in every reply."}, {"t": 16.526, "d": 4.152, "text": "If a better prompt is not enough, you train the model on examples of this habit."}], "rule": ["insight", "Key idea", "RAG changes what the model knows. Fine-tuning changes how it behaves."]}, {"dur": 16.946, "beats": [{"t": 0.5, "d": 4.971, "text": "To train a model, you need its weights, and an open model is a file on your laptop."}, {"t": 6.221, "d": 5.133, "text": "A closed model runs only at its vendor, and your code calls it over the network."}, {"t": 12.105, "d": 3.541, "text": "Before you sell a product with an open model, read its license."}], "rule": ["tip", "Tip", "A download is not always allowed in a paid product. The license says it."]}, {"dur": 14.418, "beats": [{"t": 0.5, "d": 4.003, "text": "With the open model, the ticket of Kate never leaves your machine."}, {"t": 5.253, "d": 3.954, "text": "The closed model reads the ticket at the vendor, and you pay for each token."}, {"t": 9.957, "d": 3.161, "text": "The vendor can also retire its model, but you keep your own file."}], "rule": ["insight", "Key idea", "Your own eval decides if the quality gap matters."]}, {"dur": 22.077, "beats": [{"t": 0.5, "d": 4.952, "text": "But the open model needs memory, and this laptop has about 27 GB for it."}, {"t": 6.202, "d": 4.687, "text": "A model with 8 billion weights takes 16 GB in 16 bits."}, {"t": 11.639, "d": 3.56, "text": "In 4 bits, the same model takes only 4 GB."}, {"t": 15.949, "d": 4.827, "text": "But a very long context adds about 17 GB, more than the model itself."}], "rule": ["warn", "Watch out", "Count the weights and the context. Both must fit."]}]} };
  window.LESSON_STAGE = keep;
})();
