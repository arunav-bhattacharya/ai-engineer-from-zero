/* w01d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d9 · Open models and fine-tuning in one picture: the stage is the map of the page. Seven steps, with the names and the order of the
   seven parts (content/w01d9.tour.json). Your code is the hub: a customer -(-V)-> Ticket bot -(-U)-> the model -(-U)-> the place `far` (old tickets,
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
  var STEPS = ['A wrong label', 'First the score, then the prompt', 'Facts and habits', 'Weights and license', 'The same test for each model', 'Memory is the price', 'Which one, and when']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 4, 3, 3, 4, 3], KIND = [0, 0, 1, 2, 3, 4, 1];   // the kind of the step: 0 label and test, 1 facts and habits, 2 weights, 3 data, 4 memory
  var FAR = ['Old tickets', 'Old tickets', 'Your laptop', 'Your laptop', 'Laptop memory'], SIDE = ['Test file', 'Fee policy', 'Closed model', 'Closed model', 'Closed model'];
  var HOT = [[['cb', 'bm'], ['bm'], ['fm']], [['sb', 'bm'], ['sb'], ['sb', 'bm'], ['sb']], [['sb'], ['sb', 'cb'], ['bm'], ['fm']], [['fm'], ['sb'], ['fm']], [['bm'], ['sb'], ['bm', 'sb']], [['fm'], ['fm'], ['fm'], ['fm']], [['bm'], ['sb'], ['fm']]];
  var HI = [[['bot', 'cust'], ['bot'], ['far']], [['side'], ['side'], ['bot'], ['side']], [['side'], ['side'], ['bot'], ['llm']], [['far'], ['side'], ['llm']], [['llm'], ['side'], ['bot']], [['far'], ['far'], ['far'], ['far']], [['bot'], ['side'], ['far']]];
  // the memory of the GPU: 25 GiB (26.8 GB) in all; 8B weights in 16 bits (16 GB) or 4 bits (4 GB), then a KV cache of 17 GB
  var MEM = [[], [{ f: 16 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }, { f: 17 / 26.8, mat: 'orange' }]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var m = KIND[s], F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { bot: g('app', 'bot'), cust: g('person', 'cust'), side: g(m === 0 ? 'form' : m === 1 ? 'docs' : 'model', 'side'), llm: g('model', 'llm'), far: g(m < 2 ? 'docs' : 'gpu', 'far') };
    if (m === 2 || m === 3) O.far = { x: F.far[0], y: F.far[1], a: 44, t: 8 };   // the laptop of the store at half size
    if (phone && m === 0) O.side = G.form(138, 56);   // a form is narrow: it stands farther out, so the drawing stays in the middle
    var tuned = s === 2 && at(3) || s === 6 && at(2), N = { bot: m < 2 ? 'Ticket bot' : 'Your code', cust: 'Customer', side: SIDE[m], llm: m < 2 ? (tuned ? 'Trained model' : 'Model') : 'Open model', far: FAR[m] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('cb', 'cust', 'bot', 'both') + link('bm', 'bot', 'llm', 'both') + link('fm', 'far', 'llm', m < 2 ? 'end' : 'both') +
      (m === 0 ? link('sb', 'bot', 'side', 'end') : link('sb', 'side', 'bot', m === 1 ? 'end' : 'both'));
    var far = O.far, side = O.side;
    var ents = (m < 2 ? D.Docs({ x: far.x, y: far.y, highlight: hi.far }) : m < 4 ? '<g transform="translate(' + far.x + ' ' + far.y + ') scale(.52)">' + D.Device({ x: 0, y: 0, highlight: hi.far }) + '</g>' : D.Gpu({ x: far.x, y: far.y, memory: MEM[b], highlight: hi.far })) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: tuned ? 'green' : 'blue', highlight: hi.llm, glow: hi.llm }) + D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'crop', hair: '#3B3A44', shirt: '#7FA487', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust }) +
      (m === 0 ? D.Form({ x: side.x, y: side.y, rows: (s === 1 && at(3) ? ['ok', 'ok', 'ok', 'ok', 'ok'] : s === 1 && at(1) ? ['ok', 'bad', 'ok', 'bad', 'ok'] : [null, null, null, null, null]).map(function (m) { return { mark: m }; }), highlight: hi.side }) :
        m === 1 ? D.Docs({ x: side.x, y: side.y, highlight: hi.side }) : D.Model({ x: side.x, y: side.y, mat: 'purple', highlight: hi.side, glow: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var note = function (k, text, tone, from, line) {
      var o = O[k], x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (phone && k === 'far') { x = o.x - (m === 2 || m === 3 ? 56 : 38) - wide(text) / 2; y = o.y + 4 + 23 * (line || 0); }
      if (k === 'bot' && m === 0 && !phone) { x = o.x - 48 - wide(text) / 2; y = o.y + 30; }
      if (k === 'side' && m === 0 && !phone) { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }   // the form is tall: its note stands at its left side
      if (phone) x = Math.min(x, 164 - wide(text) / 2);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Please pay the late fee back.', 'ask', 0);
      over += b < 1 ? note('bot', 'label: late fee', 'danger', 0) : note('bot', 'prompt: minutes', 'mint', 1);
      if (at(2)) over += note('far', 'training: days', 'sand', 2);
      if (now(0)) { go('cb', 'q', 'req'); go('bm', 'l', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('bm', 'p', 'req');
      if (now(2)) go('fm', 't', 'heavy');
    }
    if (s === 1) {
      over += b < 1 ? note('side', '30 tickets', 'violet', 0) : b < 3 ? note('side', '2 misses', 'danger', 1) : note('side', '30 of 30', 'mint', 3);
      if (at(2)) over += note('bot', 'rule + examples', 'mint', 2);
      if (now(0) || now(2)) { go('sb', 'r', 'req', { back: true }); go('bm', 'p', 'req', { delay: 1000 }); }
      if (now(1) || now(3)) go('sb', 'r', 'msg');
    }
    if (s === 2) {
      over += b < 1 ? note('side', '$35, now $25', 'violet', 0) : note('side', 'one edit: $25', 'mint', 1);
      if (at(1)) over += say(F.ask, 'How much is the late fee?', 'ask', 1) + say(F.say, 'The late fee is $25.', 'good', 1);
      if (at(2)) over += note('bot', 'a habit: the label', 'sand', 2);
      if (at(3)) over += note('far', 'hundreds of examples', 'violet', 3);
      if (now(0)) go('sb', 'd', 'msg');
      if (now(1)) { go('sb', 'd', 'msg'); go('cb', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('bm', 'l', 'back', { back: true });
      if (now(3)) go('fm', 't', 'heavy');
    }
    if (s === 3) {
      over += note('far', phone ? 'weights: a file' : 'the weights: a file', 'mint', 0);
      if (at(1)) over += note('side', 'address + key', 'violet', 1);
      if (at(2)) over += note('llm', 'save its license', 'sand', 2);
      if (now(0) || now(2)) go('fm', 'w', 'heavy');
      if (now(1)) { go('sb', 'q', 'req', { back: true }); go('sb', 'a', 'back', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note('far', 'ticket stays here', 'mint', 0);
      if (at(1)) over += note('side', 'a price per run', 'sand', 1);
      if (at(2)) over += note('bot', 'compare misses', 'mint', 2);
      if (now(0)) { go('bm', 'q', 'req'); go('bm', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('sb', 'q', 'req', { back: true }); go('sb', 'a', 'back', { delay: 1000 }); }
      if (now(2)) { go('bm', 'a', 'back', { back: true }); go('sb', 'c', 'back', { delay: 600 }); }
    }
    if (s === 5) {
      over += [note('far', 'about 27 GB free', 'sand', 0), note('far', '16 bits: 16 GB', 'violet', 1), note('far', '4 bits: 4 GB', 'mint', 2), note('far', '4 bits: 4 GB', 'mint', 2) + note('far', 'context: +17 GB', 'danger', 3, 1)][b];
      if (b > 0) go('fm', 'w', b === 3 ? 'msg' : 'heavy', { back: true });
    }
    if (s === 6) {
      over += note('bot', 'a clear rule', b === 0 ? 'mint' : 'plain', 0);
      if (at(1)) over += note('side', 'edit the page', b === 1 ? 'mint' : 'plain', 1);
      if (at(2)) over += note('far', 'last: training', 'mint', 2);
      if (now(0)) go('bm', 'p', 'req');
      if (now(1)) go('sb', 'd', 'msg');
      if (now(2)) go('fm', 't', 'heavy');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer wants the late fee back, and the ticket bot gives the wrong label.', 'A file of 30 tickets finds 2 misses. With a better prompt, all 30 are right.', 'The fee policy gives the bot the new fee. Old tickets train the model on the label.',
        'The open model is a file on your laptop. The closed model has only an address and a key.', 'The same test runs on the open model and on the closed one.',
        'The memory of a laptop fills with the weights of a model, and then with a long context.', 'A rule for the prompt, an edit of the document, or training: each one fits another mistake.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d9', title: 'Open models and fine-tuning in one picture', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['text', '#efb041', 1], ['weights', '#a9c5e8', 1], ['long context', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.725, "beats": [{"t": 0.5, "d": 3.512, "text": "A refund request goes in, and the label late fee comes out."}, {"t": 4.762, "d": 4.051, "text": "Your code sends a prompt to the model, and you can change this text today."}, {"t": 9.564, "d": 3.861, "text": "Training changes the model itself, and it needs hundreds of old tickets."}], "rule": ["next", "Rule", "The prompt first, then RAG, then fine-tuning."]}, {"dur": 16.062, "beats": [{"t": 0.5, "d": 3.123, "text": "A file with tickets and their right labels goes through the bot."}, {"t": 4.373, "d": 2.621, "text": "The first run shows two misses out of 30."}, {"t": 7.745, "d": 3.666, "text": "Next, you add a rule and two examples, and the same file runs again."}, {"t": 12.16, "d": 2.601, "text": "No miss is left, so the prompt goes live."}], "rule": ["tip", "Tip", "Keep this file. It scores each later prompt, model and size."]}, {"dur": 20.285, "beats": [{"t": 0.5, "d": 3.745, "text": "A price stands in the policy, and the policy can change tomorrow."}, {"t": 4.995, "d": 4.694, "text": "The bot reads the policy for each question, so its answer is up to date."}, {"t": 10.439, "d": 4.863, "text": "A label is another case, because the way of the answer matters, not a value."}, {"t": 16.052, "d": 2.934, "text": "For such a habit, many good examples can move the weights."}], "rule": ["insight", "Key idea", "A value that can change belongs in a document."]}, {"dur": 14.484, "beats": [{"t": 0.5, "d": 3.905, "text": "An open model is one large file, and Ollama loads it from your disk."}, {"t": 5.155, "d": 3.496, "text": "For a closed model, you get an address and a key, but no file."}, {"t": 9.402, "d": 3.782, "text": "The license of the file is a text that you can print and save."}], "rule": ["warn", "Watch out", "Some licenses have a limit for very large products."]}, {"dur": 15.862, "beats": [{"t": 0.5, "d": 4.678, "text": "The ticket goes to the model on your laptop, and it leaves no copy anywhere else."}, {"t": 5.928, "d": 4.454, "text": "Then the test calls a second model at a vendor, and each run has a price."}, {"t": 11.132, "d": 3.43, "text": "Compare the misses of both, and note which model you took."}], "rule": ["insight", "Key idea", "A score belongs to one prompt and one model."]}, {"dur": 17.884, "beats": [{"t": 0.5, "d": 3.116, "text": "Your laptop has about 27 GB for a model."}, {"t": 4.366, "d": 3.788, "text": "With 16 bits for each weight, more than half is gone."}, {"t": 8.903, "d": 2.921, "text": "With 4 bits, most of the memory stays free."}, {"t": 12.574, "d": 4.01, "text": "Then a long document comes in, and its notes fill most of the rest."}], "rule": ["warn", "Watch out", "Plan memory for the longest text, not for the model alone."]}, {"dur": 14.106, "beats": [{"t": 0.5, "d": 3.886, "text": "A label is wrong in the same way each time: write a rule."}, {"t": 5.136, "d": 3.161, "text": "An old price is in the answer: correct the document."}, {"t": 9.046, "d": 3.76, "text": "Three better prompts did not help: now collect examples for training."}], "rule": ["next", "Your turn", "Take the misses of one feature, and find the line that fits."]}]} };
  window.LESSON_STAGE = keep;
})();
