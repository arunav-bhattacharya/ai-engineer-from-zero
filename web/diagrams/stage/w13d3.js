/* w13d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d3 · Deploy: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w13d3.tour.json).
   The helper is the hub: Kate -(-V)-> hub and Zoe -(-U)-> hub in the steps with a visitor, Zoe -(-V)-> hub in the others;
   hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`; `who` and `in` stand at the right of the hub. The places are the same as in
   w12d2 to w13d2. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { app: G.app, coins: function (x, y, o) { return G.coins(x, y, o.stacks); }, container: G.container, docs: G.docs, form: G.form, gauge: G.gauge, key: G.key, model: G.model, person: G.person, server: function (x, y, o) { return G.server(x, y, 34, o.units); }, stopwatch: G.stopwatch, tool: G.tool, vault: G.vault, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { app: D.App, coins: D.Coins, container: D.Container, docs: D.Docs, form: D.Form, gauge: D.Gauge, key: D.Key, model: D.Model, person: D.Person, server: D.Server, stopwatch: D.Stopwatch, tool: D.Tool, vault: D.Vault, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, coins: 46, container: 44, docs: 32, form: 34, gauge: 42, key: 34, model: 40, person: 62, server: 60, stopwatch: 42, tool: 34, vault: 40, vdb: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var KATE = ['Kate', 'person', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'One HTTP front door', obj: { who: KATE, in: ZOE, hub: ['Helper', 'app'], near: ['Passcode', 'key'], far: ['Chat', 'tool'], low: ['Approve', 'form', { rows: [r('yes'), r('no')] }] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -41]] }, move: { phone: { ask: [-101, 8, 104, 'bl'] } }, label: 'Kate asks to try the helper of Zoe. The helper gets a web address, and strangers do not know the passcode. Behind it, one endpoint runs a chat turn and another one records an approval.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Can I try your helper?', note: { hub: ['only on a laptop', 'danger'] }, go: [['mw', 'req']] },
        { hi: 'near', hot: 'mw pn', note: { hub: ['a web address', 'mint'], near: ['no strangers', 'sand'] }, go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far low', hot: 'nf nl', set: { low: { rows: [r('yes', 'ok'), r('no')] } }, note: { far: ['runs one turn', 'violet'], low: ['no model here', 'violet'] }, go: [['nf', 'req'], ['nl', 'req', 1000]] }] },
    { t: 'Localhost is the container', obj: { who: ZOE, hub: ['Container', 'container'], in: ['Local model', 'model'], near: ['Hosted models', 'server', { units: 2 }], far: ['Search index', 'vdb'], low: ['Score limit', 'gauge', { value: .5 }] },
      links: [MW, ['pi', 'hub', 'in', 'none', 'U', '', 'cut'], PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe packs the helper into a container. It cannot reach the model on her Mac, so it calls hosted models. One of them builds a new index, and the score limit is measured again.',
      beats: [
        { hi: 'hub', hot: 'mw', note: { hub: ['localhost is here', 'sand'] }, go: [['mw', 'msg']] },
        { hi: 'in', hot: '', note: { in: ['out of reach', 'danger'] } },
        { hi: 'near far', hot: 'pn nf', note: { near: ['three models', 'violet'], far: ['built again', 'violet'] }, go: [['pn', 'req'], ['nf', 'msg', 1000]] },
        { hi: 'who low', hot: 'nl', set: { low: { value: .35 } }, note: { low: ['measure again', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'The key that did not go away', obj: { who: ZOE, hub: ['Image', 'container'], near: ['Dockerfile', 'form', { rows: [r('base'), r('ENV key', 'bad')] }], far: ['Build step', 'tool'], low: ['Old image', 'container'], in: ['Secret store', 'vault'] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -30]] }, label: 'A key in the Dockerfile stays in the old image. One build step gets a key with a secret mount, and the host hands the other keys over at the start.',
      beats: [
        { hi: 'near low', hot: 'nl', note: { near: ['a key in line 2', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'low', hot: '', set: { near: { rows: [r('base'), r('no key', 'ok')] } }, note: { near: ['line deleted', 'sand'], low: ['still has the key', 'danger'] } },
        { hi: 'far', hot: 'nf pn', set: { near: { rows: [r('base'), r('no key', 'ok')] } }, note: { near: null, far: ['sees one key', 'violet'], hub: ['nothing stays', 'mint'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'in hub', hot: 'pi', note: { hub: ['keys at the start', 'mint'] }, go: [['pi', 'msg']] }] },
    { t: 'Four rules for the Dockerfile', obj: { who: ZOE, hub: ['Image', 'container'], near: ['Dockerfile', 'form', { rows: [r('stage 1'), r('stage 2')] }], far: ['Build stage', 'tool'], low: ['Run stage', 'app'], in: ['List of files', 'docs'] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The build stage stays behind. The run stage ships, with the files from a list, and it runs as a user with few rights.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['stays behind', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'low in', hot: 'nl pn pi', note: { low: ['this one ships', 'mint'], in: ['no private file', 'mint'] }, go: [['nl', 'msg'], ['pi', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'hub', hot: '', note: { hub: ['few rights', 'mint'] } }] },
    { t: 'Which host?', obj: { who: ZOE, hub: ['Image', 'container'], near: ['Cloud Run', 'server', { units: 3 }], far: ['Render', 'server', { units: 2 }], low: ['Cold start', 'stopwatch', { value: .1 }], in: ['Model calls', 'coins', { stacks: [3, 6] }] }, at: { in: [[-76, 36], [-72, 38]] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'none', 'V'], ['nl', 'near', 'low', 'none', 'V']], label: 'Zoe looks for a host for the image. Cloud Run is free up to a limit and sleeps when nobody asks, so the first visitor waits. Render is the fallback. The model calls are the real cost.',
      beats: [
        { hi: 'near', hot: 'mw pn', note: { near: ['free to a limit', 'mint'] }, go: [['mw', 'msg'], ['pn', 'heavy', 1000]] },
        { hi: 'low', hot: 'nl', set: { low: { value: .7 } }, note: { low: ['the first one waits', 'sand'] } },
        { hi: 'far in', hot: 'pi', note: { far: ['the fallback', 'sand'], in: ['the real cost', 'danger'] }, go: [['pi', 'msg']] }] },
    { t: 'Two limits, one script, ten checks', obj: { who: KATE, in: ZOE, hub: ['Live helper', 'container'], near: ['Smoke test', 'form', { rows: [r('answer'), r('attack'), r('8 more')] }], far: ['Fair question', 'docs'], low: ['Attack', 'person', { role: 'bot' }] },
      links: [MW, IP, ['pn', 'near', 'hub', 'both', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -72]] }, label: 'Zoe deploys one instance. A smoke test sends a fair question and an attack to the live helper. All ten checks pass, and Kate gets the link.',
      beats: [
        { hi: 'in hub', hot: 'pi', note: { hub: ['one instance', 'sand'] }, go: [['pi', 'heavy']] },
        { hi: 'near', hot: 'pn', note: { near: ['from outside', 'violet'] }, go: [['pn', 'req']] },
        { hi: 'far low', hot: 'nf nl pn', set: { near: { rows: [r('answer', 'ok'), r('attack', 'ok'), r('8 more')] } }, note: { far: ['cited answer', 'mint'], low: ['no payment', 'mint'] }, go: [['nf', 'req'], ['nl', 'poison'], ['pn', 'req', 1000]] },
        { hi: 'near who', hot: 'mw', set: { near: { rows: [r('answer', 'ok'), r('attack', 'ok'), r('8 more', 'ok')] } }, note: { near: ['10 of 10', 'mint'] }, go: [['mw', 'back', 0, 1]] }] },
    { t: 'Do you need all this?', obj: { who: KATE, in: ZOE, hub: ['Helper', 'container'], near: ['Login', 'key'], far: ['Customers', 'person', { role: 'customer', cut: 'bob', hair: '#6B4A32', shirt: '#7C6FA8' }], low: ['Database', 'vdb'] },
      links: [MW, IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'none', 'V']], label: 'A shared screen is enough to show the helper one time. One visitor needs the container. Real customers need a login and a database outside.',
      beats: [
        { hi: 'in who', hot: '', note: { in: ['shares the screen', 'mint'], hub: ['no server', 'sand'] } },
        { hi: 'who hub', hot: 'mw', note: { in: null, hub: ['test data', 'mint'] }, go: [['mw', 'req']] },
        { hi: 'far near low', hot: 'nf pn', note: { near: ['who are you?', 'violet'], low: ['outside, it stays', 'violet'] }, go: [['nf', 'req'], ['pn', 'req', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    // from and until: the beats at which an object comes in, or stands for the last time
    var from = A.from || {}, until = A.until || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b) && !(until[k] < b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - TOP[kind];
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w13d3', title: 'Deploy', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.639, "beats": [{"t": 0.5, "d": 4.378, "text": "Kate wants to try the helper, but its address works only on the laptop of Zoe."}, {"t": 5.628, "d": 4.218, "text": "So Zoe gives it a web address, and a passcode keeps strangers out."}, {"t": 10.595, "d": 3.744, "text": "One endpoint runs a turn, and another records the yes of a person."}], "rule": ["insight", "Key idea", "If the passcode is not set, the door stays closed for all."]}, {"dur": 19.575, "beats": [{"t": 0.5, "d": 3.143, "text": "In a container, localhost is the container itself."}, {"t": 4.393, "d": 3.77, "text": "So the helper cannot reach the local model on the laptop of Zoe."}, {"t": 8.913, "d": 3.917, "text": "It calls hosted models now, and one of them builds a new search index."}, {"t": 13.58, "d": 4.695, "text": "The new scores have another scale, so Zoe sets the limit from a new eval run."}], "rule": ["warn", "Rule", "Evaluate the configuration that you ship."]}, {"dur": 17.357, "beats": [{"t": 0.5, "d": 3.542, "text": "A teammate writes a key into the Dockerfile, and the image keeps it."}, {"t": 4.792, "d": 3.084, "text": "The line is deleted, but the old image still prints the key."}, {"t": 8.626, "d": 3.405, "text": "Now one build step sees the key, and nothing of it stays."}, {"t": 12.782, "d": 3.276, "text": "At run time, the host takes the keys out of its secret store."}], "rule": ["next", "Rule", "Cancel a key that was in an image, also when the line is gone."]}, {"dur": 13.314, "beats": [{"t": 0.5, "d": 3.864, "text": "The first stage builds the search index, and it stays behind."}, {"t": 5.114, "d": 3.292, "text": "Only the second stage ships, with the files from a list."}, {"t": 9.156, "d": 2.858, "text": "The program runs as a user with few rights."}], "rule": ["tip", "Tip", "Build for the chip of the server: linux/amd64."]}, {"dur": 14.353, "beats": [{"t": 0.5, "d": 4.328, "text": "Cloud Run is free up to a monthly limit, and it sleeps when nobody asks."}, {"t": 5.578, "d": 2.474, "text": "Then the first visitor waits for a cold start."}, {"t": 8.802, "d": 4.251, "text": "Render is the free fallback, but the model calls are the real cost."}], "rule": ["tip", "Rule", "Write the wait of a cold start in the README."]}, {"dur": 19.126, "beats": [{"t": 0.5, "d": 4.321, "text": "One script builds the image, sends it to the host, and starts one instance."}, {"t": 5.571, "d": 3.556, "text": "Then a smoke test calls the live address from outside."}, {"t": 9.877, "d": 4.403, "text": "A fair question gets an answer with its source, and an attack gets no payment."}, {"t": 15.03, "d": 2.795, "text": "When all 10 checks pass, Kate gets the link."}], "rule": ["insight", "Key idea", "The smoke test is the eval of the deploy."]}, {"dur": 13.928, "beats": [{"t": 0.5, "d": 4.105, "text": "To show it one time, Zoe shares her screen, and no server runs."}, {"t": 5.355, "d": 2.832, "text": "For one visitor and test data, the container is enough."}, {"t": 8.938, "d": 3.69, "text": "For real customers, the helper needs a login and a database outside."}], "rule": ["insight", "Key idea", "Take only the parts that your users need."]}]} };
  window.LESSON_STAGE = keep;
})();
