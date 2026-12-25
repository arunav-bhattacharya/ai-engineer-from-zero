/* w11d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d2 · Running models locally: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d2.tour.json). Jack -(V)-> his laptop -(V)-> the memory, a tray of 16 GB; the model file -> the memory. The place `side` below the
   laptop changes: the private list, the size chart, the test questions, a long text, Ollama, the network port. One cell of the tray is 2 GB (phone: 3.2 GB). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, LAP = .6;   // LAP: the size of the laptop
  // ask: the bubble of Jack, [x, y, wrap width, tail]. mem: the name of the memory, and its note 23 lower (note: another place). side: the left edge of the note of `side`; on the phone it stands under the name.
  var FORM = {
    wide: { viewBox: [-262, -208, 492, 352], cap: 8, jack: [-210, 32], lap: [-126, -10], tray: [28, -87], file: [168, -157], side: [-28, 39],
      ask: [-168, -96, 150, 'bl'], mem: [92, -32], note: [92, -9], sideNote: 14 },
    phone: { viewBox: [-170, -206, 360, 400], cap: 5, jack: [-110, 63], lap: [-26, 21], tray: [92, -38], file: [-26, -97], side: [72, 70],
      ask: [-76, 168, 120, 'tl'], mem: [112, 10], note: [98, -102] }
  };
  var STEPS = ['Too large for the laptop', 'Fewer bits for each weight', 'Smaller, faster, almost as good', 'Room for the open chat', 'Run it on your Mac', 'Keep the server private']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var SIDE = [['docs', 'His list'], ['form', 'Size chart'], ['form', 'Questions'], ['docs', 'Long text'], ['block', 'Ollama'], ['gate', 'Port 11434']];
  var HOT = [[['jl', 'sl'], [], ['fm']], [['sl'], [], ['fm']], [['fm'], ['fm'], ['sl']], [['lm'], ['sl', 'lm'], ['lm']], [['sl', 'fm'], ['sl'], ['lm']], [['sl'], ['sl'], ['jl']]];
  var HI = [[['jack', 'side'], ['file'], ['mem']], [['side'], ['file'], ['mem']], [['mem'], ['file'], ['side']], [['mem'], ['side'], ['mem']], [['side'], ['mem'], ['mem']], [['side'], ['side'], ['jack']]];
  // what stands in the memory, in gigabytes, front to back: the other programs, the weights, the KV cache
  var OTHER = [2, 'slab'], MEM = [
    [[OTHER], [OTHER], [OTHER, [16, 'blue']]], [[OTHER], [OTHER], [OTHER, [5, 'green']]],
    [[OTHER, [5, 'green']], [OTHER, [5, 'green']], [OTHER, [5, 'green']]],
    [[OTHER, [5, 'green'], [1, 'yellow']], [OTHER, [5, 'green'], [4.3, 'yellow']], [OTHER, [5, 'green'], [4.3, 'yellow']]],
    [[OTHER, [5, 'green'], [1, 'yellow']], [OTHER], [OTHER, [13, 'green'], [4.3, 'yellow']]],
    [[OTHER, [5, 'green'], [1, 'yellow']], [OTHER, [5, 'green'], [1, 'yellow']], [OTHER, [5, 'green'], [1, 'yellow']]]
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var kind = SIDE[s][0], X = F.side[0], Y = F.side[1], small = s > 1 || s === 1 && at(1);
    var O = { jack: G.person(F.jack[0], F.jack[1]), lap: { x: F.lap[0], y: F.lap[1], a: 84 * LAP, t: 16 * LAP }, mem: G.budget(F.tray[0], F.tray[1], F.cap), file: G.model(F.file[0], F.file[1]),
      side: kind === 'block' ? G.block(X, Y, 34, 30) : G[kind](X, Y) };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('jl', 'jack', 'lap', 'both') + link('lm', 'lap', 'mem', 'both') + link('fm', 'file', 'mem', 'end') + link('sl', 'side', 'lap', s > 3 ? 'both' : 'end');
    var parts = MEM[s][b].map(function (p) { return { n: p[0] * F.cap / 16, mat: p[1] }; }), open = s === 5 && b === 1;
    var ents = D.Model({ x: O.file.x, y: O.file.y, mat: small ? 'green' : 'blue', highlight: hi.file, glow: hi.file }) +
      D.Budget({ x: O.mem.x, y: O.mem.y, cap: F.cap, parts: parts, highlight: hi.mem }) +
      '<g transform="translate(' + O.lap.x + ' ' + O.lap.y + ') scale(' + LAP + ')">' + D.Device({ x: 0, y: 0, screen: 'violet' }) + '</g>' +
      D.Person({ x: O.jack.x, y: O.jack.y, role: 'customer', cut: 'crop', wears: 'hoodie', hair: '#D0B17A', shirt: '#A9744F', legs: '#4A5568', skin: 'light', face: 'right', highlight: hi.jack }) +
      (kind === 'docs' ? D.Docs({ x: X, y: Y, count: s ? 9 : null, highlight: hi.side }) :
        kind === 'form' ? D.Form({ x: X, y: Y, rows: s === 1 ? [{ label: 'S' }, { label: 'M' }, { label: 'L' }] : [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: hi.side }) :
          kind === 'block' ? D.Block({ x: X, y: Y, a: 34, t: 30, mat: 'purple', icon: 'server', highlight: hi.side }) : D.Gate({ x: X, y: Y, state: open ? 'open' : 'closed', highlight: hi.side }));
    var name = function (k, text) { return P({ x: O[k].x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = name('jack', 'Jack') + name('lap', 'His laptop') + name('file', 'Model file') + name('side', SIDE[s][1]) + P({ x: F.mem[0], y: F.mem[1], text: 'Memory', tone: hi.mem ? 'mint' : 'plain' });
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, k) { return S({ x: F.ask[0], y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (k === 'mem') { x = F.note[0]; y = F.note[1]; }
      if (k === 'side' && !phone) { x = o.x + (kind === 'form' ? 26 : 34) + F.sideNote + (kind === 'gate' && !open ? 12 : 0) + wide(text) / 2; y = o.y + (kind === 'form' || kind === 'gate' ? 24 : 12); }
      if (k === 'file') y = o.y - (phone ? 40 : 34);
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say('Who cannot eat nuts?', 0) + note('side', 'must not leave', 'violet', 0);
      if (at(1)) over += note('file', '2 bytes each', 'sand', 1);
      if (at(2)) over += note('mem', 'too large: 16 GB', 'danger', 2);
      if (now(0)) go('jl', 'q', 'req');
      if (now(2)) go('fm', 'w', 'heavy');
    }
    if (s === 1) {
      over += note('side', 'only S, M or L', 'mint', 0);
      if (at(1)) over += note('file', '0.12 becomes 3', 'violet', 1);
      if (at(2)) over += note('mem', 'back: about 0.13', 'danger', 2);
      if (now(0)) go('sl', 'c', 'msg');
      if (now(2)) go('fm', 'w', 'msg');
    }
    if (s === 2) {
      over += note('mem', 'about 5 of 16 GB', 'mint', 0);
      if (at(1)) over += note('file', '72 tokens/s', 'mint', 1);
      if (at(2)) over += note('side', 'test your own', 'sand', 2);
      if (now(0) || now(1)) go('fm', 'w', 'msg', { duration: now(1) ? 600 : 1000 });
      if (now(2)) go('sl', 'q', 'mine');
    }
    if (s === 3) {
      if (b < 2) over += note('mem', 'plus the KV cache', 'sand', 0);
      if (at(1)) over += note('side', '32,768 tokens', 'violet', 1);
      if (at(2)) over += note('mem', 'about 9 of 16 GB', 'mint', 2);
      if (now(0)) go('lm', 'k', 'req');
      if (now(1)) { go('sl', 't', 'heavy'); go('lm', 'k', 'heavy', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note('side', 'loads the model', 'violet', 0);
      if (b === 1) over += note('mem', 'empty after 5 min', 'sand', 1);
      if (at(2)) over += note('mem', 'a part on the CPU', 'danger', 2);
      if (now(0)) { go('sl', 'c', 'req'); go('fm', 'w', 'msg', { delay: 1000 }); }
      if (now(2)) go('lm', 'q', 'req');
    }
    if (s === 5) {
      if (b !== 1) over += note('side', b ? 'closed again' : 'only this laptop', 'mint', b);
      else over += note('side', 'open to strangers', 'danger', 1);
      if (at(2)) over += say('My list stays here.', 2);
      if (now(1)) [0, 1, 2].forEach(function (i) { go('sl', 'x' + i, 'poison', { duration: 800, delay: 300 * i }); });
      if (now(2)) go('jl', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Jack wants to ask a model about a private list on his laptop. The model file of 16 gigabytes does not fit into the memory of 16 gigabytes.', 'A size chart gives each T-shirt a size. The model file stores a small whole number for each weight, and a small error stays.',
        'The small file takes about 5 of 16 gigabytes, and it writes 72 tokens a second. A list of questions tests its quality.', 'A long text fills a second part of the memory, the KV cache. Together with the weights it makes about 9 gigabytes.',
        'Ollama loads the model into the memory. If the model does not fit, a part of it runs on the CPU.', 'A closed gate stands at port 11434, so only the laptop of Jack can reach the model. An open gate lets strangers in.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d2', title: 'Running models locally', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['model file', '#efb041', 1], ['strangers', '#e5534b', 1], ['test question', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.841, "beats": [{"t": 0.5, "d": 3.82, "text": "Jack has a private list, so the model must run on his own laptop."}, {"t": 5.07, "d": 4.113, "text": "This model has 8 billion weights, and each one normally takes 2 bytes."}, {"t": 9.933, "d": 4.608, "text": "That makes 16 gigabytes, the full memory of the laptop, so the model does not fit."}], "rule": ["insight", "Key idea", "The weights times the bytes per weight give the size of the file."]}, {"dur": 17.826, "beats": [{"t": 0.5, "d": 4.464, "text": "For a T-shirt, Jack writes only a size, and the size chart gives the centimeters."}, {"t": 5.714, "d": 4.902, "text": "The small file does the same: each weight becomes a small whole number, with a shared scale."}, {"t": 11.366, "d": 5.16, "text": "Multiply back, and a small error stays, because the exact number is lost for good."}], "rule": ["warn", "Watch out", "One very large weight makes the steps too large. So each small group gets its own scale."]}, {"dur": 18.341, "beats": [{"t": 0.5, "d": 3.758, "text": "With 4 bits, the file takes about 5 gigabytes, and now it fits."}, {"t": 5.008, "d": 6.066, "text": "The small file is also faster: about 72 tokens in a second, up from 29."}, {"t": 11.824, "d": 5.217, "text": "The loss of quality is small on average, so test the model with your own questions."}], "rule": ["tip", "Tip", "Q4 in a file name means about 4 bits for each weight."]}, {"dur": 17.137, "beats": [{"t": 0.5, "d": 4.498, "text": "The open chat needs memory too, and this part is called the KV cache."}, {"t": 5.748, "d": 4.299, "text": "With a text of about 33,000 tokens, it takes about 4 gigabytes more."}, {"t": 10.797, "d": 5.04, "text": "Together this makes about 9 gigabytes, so some room is left for his other programs."}], "rule": ["warn", "Rule", "Add the KV cache to the weights before you raise the context."]}, {"dur": 14.734, "beats": [{"t": 0.5, "d": 3.524, "text": "Jack starts Ollama, and it loads the model into the memory."}, {"t": 4.774, "d": 3.609, "text": "After 5 minutes without a request, it takes the model out again."}, {"t": 9.133, "d": 4.301, "text": "If the model does not fit, one part runs on the slower CPU."}], "rule": ["tip", "Tip", "The command ollama ps shows where the model sits. Lower the context first."]}, {"dur": 13.821, "beats": [{"t": 0.5, "d": 3.065, "text": "Ollama listens only to programs on the same laptop."}, {"t": 4.315, "d": 4.383, "text": "One changed setting opens it to the network, and then strangers can use the model."}, {"t": 9.448, "d": 3.074, "text": "Keep the door closed, and the list of Jack stays on his laptop."}], "rule": ["next", "Rule", "For a shared server, add a login, a firewall and rate limits."]}]} };
  window.LESSON_STAGE = keep;
})();
