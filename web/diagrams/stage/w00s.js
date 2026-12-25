/* w00s: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w00s · Set up your Mac: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w00s.tour.json). A star, with the places of w07d3: the course repo in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Zoe stands at `tr` in each step. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -152, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], shelf: ['shelf', 'Shelf', 66],
    ledger: ['ledger', 'Ledger', 34], tool: ['tool', 'Tool', 38], gpu: ['gpu', 'Gpu', 40], box: ['container', 'Container', 40] };
  var ZOE = ['Zoe', 'person', { role: 'customer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var REPO = ['Course repo', 'app'], LLM = ['Local model', 'model'], PG = ['Postgres', 'box'], TOOLS = ['Tools', 'tool'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ZR = ['zr', 'tr', 'hub', 'both'], RT = ['rt', 'hub', 'tl', 'both'], RM = ['rm', 'hub', 'bl', 'both'], RP = ['rp', 'hub', 'br', 'both'];
  var STEP = [
    { t: 'Four parts, one Mac', obj: { hub: REPO, tr: ZOE, tl: TOOLS, bl: LLM, br: PG },
      links: [ZR, RT, RM, RP],
      label: 'Zoe works in her course repo. Around it are the tools, a local model and Postgres in a container. All of it runs on her own Mac, with no API key.',
      beats: [
        { hi: 'tr', hot: 'zr', go: [['zr', 'req']] },
        { hi: 'tl hub', hot: 'rt', note: { tl: ['git, uv, editor', 'violet'] }, go: [['rt', 'msg']] },
        { hi: 'bl br', hot: 'rm rp', note: { bl: ['answers', 'violet'], br: ['stores data', 'violet'] }, go: [['rm', 'msg'], ['rp', 'write']] },
        { hi: 'tr', hot: 'zr', note: { tr: ['no key needed', 'mint'] }, go: [['zr', 'back', 0, 1]] }] },
    { t: 'Homebrew, then uv', obj: { hub: ['uv', 'tool', { mat: 'purple' }], tr: ZOE, tl: ['Homebrew', 'tool', { mat: 'orange' }], bl: ['Python 3.13', 'app'], br: ['.venv', 'shelf'] },
      links: [['zu', 'tr', 'hub'], ['hu', 'tl', 'hub'], ['up', 'hub', 'bl'], ['uv', 'hub', 'br']],
      label: 'Homebrew installs uv and the other tools. Then uv gets Python 3.13, and it keeps the libraries of the project in the folder .venv.',
      beats: [
        { hi: 'tl', hot: 'hu', note: { tl: ['install first', 'mint'] }, go: [['hu', 'msg']] },
        { hi: 'hub bl', hot: 'up', note: { bl: ['uv gets it', 'violet'] }, go: [['up', 'msg']] },
        { hi: 'hub br', hot: 'uv', note: { br: ['the libraries', 'violet'] }, go: [['uv', 'write'], ['uv', 'write', 500]] }] },
    { t: 'One course repo', obj: { hub: REPO, tr: ZOE, tl: ['uv.lock', 'form', { rows: [r('openai', 'ok'), r('numpy', 'ok'), r('pydantic', 'ok')] }], bl: ['.env', 'docs'], br: ['Commits', 'ledger', { rows: 3 }] },
      links: [ZR, ['rl', 'tl', 'hub'], ['re', 'bl', 'hub'], ['rc', 'hub', 'br']],
      label: 'All the code of Zoe is in one repo. The file uv.lock keeps the exact versions of the libraries. The file .env keeps her settings, and git ignores it. Each commit is a version to go back to.',
      beats: [
        { hi: 'hub', hot: 'zr', note: { hub: ['one folder', 'mint'] }, go: [['zr', 'req']] },
        { hi: 'tl', hot: 'rl', note: { tl: ['exact versions', 'violet'] }, go: [['rl', 'msg']] },
        { hi: 'bl', hot: 're', note: { bl: ['git ignores it', 'sand'] }, go: [['re', 'msg']] },
        { hi: 'br', hot: 'rc', set: { br: { rows: 6 } }, note: { br: ['one each lesson', 'mint'] }, go: [['rc', 'write']] }] },
    { t: 'A model on your Mac', obj: { hub: LLM, tr: ZOE, tl: ['Long text', 'docs'], bl: REPO, br: ['GPU', 'gpu', { memory: [{ f: .4, mat: 'purple' }] }] },
      links: [ZR, ['lt', 'tl', 'hub'], RM, ['mg', 'hub', 'br', 'both']],
      label: 'The Ollama app runs the model as a normal app, so the model can use the GPU. A text of 53,000 tokens took 100 seconds and 2 GB more memory.',
      beats: [
        { hi: 'hub', hot: 'rm', note: { hub: ['in the Ollama app', 'violet'] }, go: [['rm', 'req', 0, 1], ['rm', 'back', 1000]] },
        { hi: 'hub br', hot: 'mg', note: { br: ['fast math', 'mint'] }, go: [['mg', 'msg'], ['mg', 'back', 1000, 1]] },
        { hi: 'tl br', hot: 'lt mg', set: { br: { memory: [{ f: .6, mat: 'purple' }] } }, note: { tl: ['53,000 tokens', 'sand'], hub: ['100 s, + 2 GB', 'danger'] }, go: [['lt', 'heavy'], ['mg', 'heavy', 1000]] }] },
    { t: 'Services in containers', obj: { hub: REPO, tr: ZOE, tl: ['Phoenix', 'box', { mat: 'blue' }], bl: LLM, br: PG },
      links: [ZR, ['rx', 'hub', 'tl', 'both'], RM, RP],
      label: 'Postgres and Phoenix run in containers. Their ports are open only to the Mac of Zoe. An app in a container calls the model with the name host.docker.internal.',
      beats: [
        { hi: 'tl br', hot: 'rx rp', note: { hub: ['make up', 'violet'] }, go: [['rx', 'msg'], ['rp', 'msg']] },
        { hi: 'tl br', hot: 'rx rp', note: { tl: ['127.0.0.1 only', 'mint'], br: ['127.0.0.1 only', 'mint'] } },
        { hi: 'hub bl', hot: 'rm', set: { hub: { name: 'App in a container' } }, note: { hub: null, bl: ['host.docker.internal', 'sand'] }, go: [['rm', 'req'], ['rm', 'back', 1000, 1]] }] },
    { t: 'One command checks all', obj: { hub: ['make doctor', 'form', { rows: [r('tools'), r('model'), r('data')] }], tr: ZOE, tl: TOOLS, bl: LLM, br: PG },
      links: [ZR, RT, RM, RP],
      label: 'The command make doctor tests the tools, the model and the database. The model line fails, because the Ollama app is not open. After the fix, all lines pass. A key for a paid API is optional, and it stays in one Terminal window.',
      beats: [
        { hi: 'hub', hot: 'rt rm rp', go: [['rt', 'req'], ['rm', 'req'], ['rp', 'req']] },
        { hi: 'bl', hot: 'rm', set: { hub: { rows: [r('tools', 'ok'), r('model', 'bad'), r('data', 'ok')] }, bl: { dim: true } }, note: { bl: ['FAIL: app closed', 'danger'] }, go: [['rm', 'poison', 0, 1]] },
        { hi: 'hub bl', hot: 'rm', set: { hub: { rows: [r('tools', 'ok'), r('model', 'ok'), r('data', 'ok')] }, bl: { dim: false } }, note: { bl: ['ok', 'mint'] }, go: [['rm', 'back', 0, 1]] },
        { hi: 'tr', hot: 'zr', note: { tr: ['key: in no file', 'sand'] } }] },
    { t: 'Linux or Windows', obj: { hub: ['Dev container', 'box', { mat: 'blue' }], tr: ZOE, tl: TOOLS, bl: ['Model on the CPU', 'model'], br: PG },
      links: [ZR, RT, RM, RP],
      label: 'Without a Mac, Zoe works in a dev container that holds her tools. The model and Postgres run in two more containers. The model runs on the CPU, so it is slower.',
      beats: [
        { hi: 'hub tl', hot: 'zr rt', note: { tl: ['inside it', 'mint'] }, go: [['zr', 'req'], ['rt', 'msg', 1000]] },
        { hi: 'bl br', hot: 'rm rp', go: [['rm', 'msg'], ['rp', 'msg']] },
        { hi: 'bl', hot: 'rm', note: { bl: ['2 to 7 s', 'sand'] }, go: [['rm', 'req'], ['rm', 'heavy', 1000, 1]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: 'bot', tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w00s', title: 'Set up your Mac', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w00s"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.231, "beats": [{"t": 0.5, "d": 3.699, "text": "Zoe starts the course on her Mac, and she sets up four parts."}, {"t": 4.949, "d": 2.672, "text": "The tools and her repo hold the code that she writes."}, {"t": 8.371, "d": 3.93, "text": "A local model answers, and Postgres stores data in a container."}, {"t": 13.051, "d": 3.88, "text": "She needs no account and no API key."}], "rule": ["insight", "No key needed", "Each lab runs on the local model of your own computer, at no cost."]}, {"dur": 14.949, "beats": [{"t": 0.5, "d": 4.315, "text": "Homebrew comes first, because one command of it installs each other tool."}, {"t": 5.565, "d": 2.784, "text": "Then uv gets Python 3.13 for Zoe."}, {"t": 9.099, "d": 4.55, "text": "It keeps the libraries of the project in .venv."}], "rule": ["next", "Rule", "Let uv own Python. Do not use pip install on your computer."]}, {"dur": 18.495, "beats": [{"t": 0.5, "d": 3.562, "text": "All the code of Zoe goes in one folder, her course repo."}, {"t": 4.812, "d": 3.466, "text": "The lock file keeps the exact version of each library."}, {"t": 9.028, "d": 4.918, "text": "Her settings are in .env, and git ignores that file."}, {"t": 14.695, "d": 2.499, "text": "She commits after each lesson, so she can go back."}], "rule": ["tip", "Tip", "Run each lesson file from the top of the repo."]}, {"dur": 16.832, "beats": [{"t": 0.5, "d": 4.108, "text": "The Ollama app runs the model on her Mac, outside the containers."}, {"t": 5.358, "d": 4.054, "text": "So the model can use the GPU, which a container does not get."}, {"t": 10.162, "d": 5.37, "text": "One text of 53,000 tokens took 100 seconds and 2 GB more memory."}], "rule": ["tip", "Tip", "Run ollama ps to see the memory and the context window of a loaded model."]}, {"dur": 17.003, "beats": [{"t": 0.5, "d": 4.162, "text": "Postgres and Phoenix run in containers, and one command starts the two."}, {"t": 5.412, "d": 4.467, "text": "Each port is open only to her own Mac, at 127.0.0.1."}, {"t": 10.628, "d": 5.075, "text": "An app in a container calls the model at host.docker.internal."}], "rule": ["warn", "The trap", "Inside a container, localhost means that container. It does not mean your Mac."]}, {"dur": 18.735, "beats": [{"t": 0.5, "d": 4.053, "text": "Zoe runs make doctor, and it tests each part."}, {"t": 5.303, "d": 3.368, "text": "One line says FAIL, because the Ollama app is not open."}, {"t": 9.421, "d": 3.405, "text": "She opens the app and runs the check again, and all is well."}, {"t": 13.575, "d": 3.86, "text": "If she wants a paid API, the key stays in one Terminal window."}], "rule": ["next", "Rule", "Fix the first FAIL line, then run the check again. Put no key in a file."]}, {"dur": 14.591, "beats": [{"t": 0.5, "d": 4.364, "text": "Without a Mac, Zoe uses the dev container, and it holds her tools."}, {"t": 5.614, "d": 2.786, "text": "It starts the model and Postgres next to her shell."}, {"t": 9.15, "d": 4.141, "text": "Here the model runs on the CPU, so each answer is slower."}], "rule": ["tip", "Tip", "The first start downloads about 12 GB. Start it, and do other work."]}]} };
  window.LESSON_STAGE = keep;
})();
