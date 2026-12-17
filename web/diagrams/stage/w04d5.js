/* w04d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d5 · Prompt templates and versions: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub: Prompt file -(U, 10 cells)-> Your code -(U, 10)-> The model, Your code -(V, 10)-> Golden set,
   Your code -(-V, 10)-> Call log. In step 6 a registry (a server) takes the place of the prompt file.
   Each step is a run of beats (content/w04d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { file: G.docs(-112, -70), reg: { x: -112, y: -70, a: 40, t: 47 }, app: G.app(28, 0), llm: G.model(168, 70), gate: G.gate(168, -70), log: G.docs(-112, 70) };
  // the left list and the right notes stand 300 px either side of your code; the bubble mirrors the edit note
  var R1 = { x: 168, y: -150 }, NOTE_R = { x: 328, y: -100 }, NOTE_T = { x: 328, y: -150 }, EDIT = { x: -112, y: -150 };
  var COLX = -272, ROW0 = -10, GAP = 26;
  var STEPS = [
    { t: 'A prompt change is a code change', short: 'Builders', sec: 0 },
    { t: 'One builder per prompt', short: 'Template slots', sec: 1 },
    { t: 'Fill every slot in one pass', short: 'Versions', sec: 2 },
    { t: 'A new version, never an edit', short: 'Golden set', sec: 3 },
    { t: 'The golden set decides', short: 'Where prompts live', sec: 4 },
    { t: 'Where prompts live', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['fa', 'al'], [], ['al'], []], [['fa'], ['al'], ['fa'], []], [['fa'], [], ['fa'], ['fa']], [[], ['ag'], [], ['ao']],
    [['ag'], ['al'], ['ag'], []], [['fa'], ['fa'], ['al'], ['ao']]];
  var HI = [[['file'], ['file'], ['llm'], ['file']], [['file'], ['app'], ['app'], ['app']], [['file'], ['file'], ['app'], ['app']],
    [['file'], ['gate'], ['app'], ['log']], [['gate'], ['llm'], ['gate'], ['gate']], [['file'], ['reg'], ['app'], ['log']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var reg = s === 5 && b >= 1, gate = s === 3 || s === 4, log = (s === 3 && b === 3) || (s === 5 && b === 3);
    var src = reg ? O.reg : O.file;
    var L = {
      fa: D.Connect(src, O.app, { id: 'fa', variant: s === 5 && b === 2 ? 'cut' : v('fa') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', heads: 'both', variant: v('ag') });
    if (log) L.ao = D.Connect(O.app, O.log, { id: 'ao', variant: v('ao') });
    var links = Object.keys(L).filter(function (k) { return k !== 'ag'; }).map(function (k) { return L[k].svg; }).join('');  // the link into the gate is drawn over the gate's highlight (below)
    var closed = s === 4 && b === 2;
    var ents =
      (reg ? D.Server({ x: O.reg.x, y: O.reg.y + 34, highlight: hi.reg, enter: now(1), dim: b === 2 })
        : D.Docs({ x: O.file.x, y: O.file.y, count: null, highlight: hi.file })) +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: closed ? 'closed' : 'open', highlight: hi.gate, enter: s === 3 && now(1) }) + L.ag.svg : '') +
      (log ? D.Docs({ x: O.log.x, y: O.log.y, count: null, highlight: hi.log, enter: now(3) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: (s === 0 && b >= 2) || (s === 4 && b === 1) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var fileName = s === 0 ? 'Live prompt' : s === 2 ? 'Template file' : s === 5 ? 'prompts/ in git' : 'ticket_summary.py';
    var names = [[reg ? 'reg' : 'file', reg ? 'Langfuse registry' : fileName], ['app', 'Your code'], ['llm', 'The model']];
    if (gate) names.push(['gate', 'Golden set']);
    if (log) names.push(['log', 'Call log']);
    var over = names.map(function (r) {
      var o = O[r[0]];  // a long file name moves left, clear of the link
      return P({ x: o.x - (r[1].length >= 15 && o === O.file ? 16 : 0), y: G.under(o), text: r[1], tone: hi[r[0]] ? 'mint' : 'plain' });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var top = s === 1 || s === 5;  // the builder and the registry steps: the list stands above your code, centred
    var row = function (i, text, tone, k, dim) { var p = pill(top ? { x: 28, y: -170 + i * GAP } : { x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".4">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      var F = ['Issue: …', 'Amount: …', 'Account: …', 'Next step: …'];
      F.forEach(function (f, i) { over += row(i, f, 'mint', 0, b >= 2); });
      if (at(1)) over += pill(EDIT, 'live edit: + "briefly"', 'danger', 1);
      if (at(2)) { over += say(R1, 'Electric: $142.50, never arrived.', 'bad', 2, { max: 200 }); over += pill(NOTE_R, 'parser: expected 4 lines', 'danger', 2); }
      if (b === 3) over += pill({ x: O.app.x, y: 156 }, 'v1/prompts closes end of Nov 2026', 'ink', 3);  // centred under the chain: the short slot list leaves the left light
      if (now(0)) { go('fa', 'p', 'msg', { duration: 1000 }); go('al', 'q', 'req', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 1) {
      over += row(0, 'build_ticket_summary(ticket: str)', 'violet', 0);
      if (at(1)) over += row(1, '1  the fixed rules', 'sand', 1) + row(2, '2  <ticket> … </ticket>', 'mint', 1);
      if (b === 2) { over += row(3, 'empty ticket: ValueError', 'danger', 2); over += pill(NOTE_R, 'no model call: the builder stops it', 'danger', 2); }
      if (b === 3) over += row(3, 'version 3 · hash 6db41d02', 'mint', 3);
      if (now(0)) go('fa', 'p', 'msg', { duration: 1100 });
      if (now(1)) go('al', 'q', 'req', { duration: 1200 });
      if (now(2)) go('fa', 'x', 'poison', { duration: 1100 });
    }
    if (s === 2) {
      var T = [['LangChain4j: {{ticket}}', 'violet'], ['Langfuse: {{ticket}}', 'violet'], ['Qute: {ticket}', 'sand'], ['Spring AI: {ticket}', 'sand']];
      T.forEach(function (r, i) { over += row(i, r[0], r[1], 0, b >= 2); });
      if (b === 1) over += pill(NOTE_R, 'JSON braces read as slots', 'danger', 1);
      if (b === 2) over += pill(NOTE_R, 'kept as typed: "I typed {{channel}}"', 'mint', 2);
      if (b === 3) over += pill(NOTE_R, "unfilled slots: ['language']", 'danger', 3);
      if (now(0) || now(2)) go('fa', 'p', 'msg', { duration: 1100 });
      if (now(3)) go('fa', 'x', 'poison', { duration: 1100 });
    }
    if (s === 3) {
      if (b < 2) over += row(0, 'v3: live', 'mint', 0) + row(1, 'v4: a copy, edited', 'sand', 0);
      else over += row(0, 'v3: kept for rollback', 'violet', 2) + row(1, 'v4: live', 'mint', 2);
      if (b === 1) over += pill(NOTE_R, 'golden set on v4 first', 'sand', 1);
      if (b === 2) over += pill(NOTE_R, 'config: ticket_summary = v4', 'mint', 2);
      if (b === 3) { over += row(2, 'log: version, hash, model', 'ink', 3); over += pill(NOTE_T, 'pin the model and the effort too', 'ink', 3); }
      if (now(1)) go('ag', 'g', 'msg', { duration: 1100 });
      if (now(3)) go('ao', 'l', 'write', { duration: 1100 });
    }
    if (s === 4) {
      over += row(0, 'v3: 12/12 runs passed', 'mint', 0, b >= 1);
      if (at(1)) over += row(1, 'FAIL amount: $0.00', 'danger', 1, b === 3);
      if (at(2)) over += row(2, 'v4: 8/12 runs passed (67%)', 'danger', 2, b === 3);
      if (b === 1) over += say(R1, 'Amount: $0.00', 'bad', 1);
      if (b === 2) over += pill(NOTE_R, 'exit 1: CI blocks the merge', 'danger', 2);
      if (b === 3) { over += row(3, 'pass rate: 33 of 36 = about 92%', 'violet', 3); over += pill(NOTE_T, 'read the pass rate, never one run', 'ink', 3); }
      if (now(0) || now(2)) go('ag', 'g', 'msg', { duration: 1100 });
      if (now(1)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 5) {
      if (b === 0) over += row(0, 'git: reviewed, versioned for free', 'mint', 0);
      if (at(1)) over += row(0, 'label: production → v4', 'violet', 1);
      if (b === 2) over += pill(NOTE_R, 'registry down: the cached copy serves', 'mint', 2);
      if (b === 3) { over += row(1, 'every call logs its version', 'ink', 3) + row(2, 'no secrets in prompt text', 'ink', 3); }
      if (now(0) || now(1)) go('fa', 'p', 'msg', { duration: 1100 });
      if (now(2)) go('al', 'q', 'req', { duration: 1100 });
      if (now(3)) go('ao', 'l', 'write', { duration: 1100 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A prompt pipeline on an isometric floor. A prompt file feeds your code, and your code calls the model. A golden-set gate tests new versions, and a call log records the version of every call. A column on the left shows the prompt parts and results.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var which = s === 0 ? (b < 1 ? ['The live prompt', 'warn'] : ['Unknown: edited live', 'bad']) : s === 1 ? (b < 3 ? ['A builder function', 'good'] : ['Version 3, with a hash', 'good'])
      : s === 2 ? (b === 3 ? ['None: an empty slot', 'bad'] : ['A template, filled once', 'good']) : s === 3 ? (b < 2 ? ['Version 3', 'good'] : ['Version 4, from config', 'good'])
      : s === 4 ? (b === 0 ? ['Version 3', 'good'] : ['Version 4, under test', 'warn']) : (b < 1 ? ['The version in git', 'good'] : ['Label: production', 'good']);
    var right = s === 0 ? (b === 0 ? ['Four lines', 'good'] : b === 1 ? ['Not checked', 'warn'] : ['One line: parser fails', 'bad'])
      : s === 1 ? (b === 2 ? ['No call made', 'warn'] : ['Four lines', 'good']) : s === 2 ? (b === 1 ? ['Braces clash', 'bad'] : b === 3 ? ['No call made', 'warn'] : ['Slots filled once', 'good'])
      : s === 3 ? (b === 1 ? ['Under test', 'warn'] : ['Four lines', 'good']) : s === 4 ? (b === 0 ? ['12 of 12 runs', 'good'] : b === 1 ? ['FAIL: $0.00', 'bad'] : b === 2 ? ['8 of 12: blocked', 'bad'] : ['Read the pass rate', 'good'])
      : ['Same prompt, logged', 'good'];
    var back = s === 0 ? (b === 0 ? ['No old copy', 'warn'] : ['No: edited in place', 'bad']) : s === 1 || s === 2 ? ['Yes: git history', 'good']
      : s === 3 ? (b < 2 ? ['Yes: v3 kept', 'good'] : ['Yes: one config change', 'good']) : s === 4 ? ['Yes: v3 stays live', 'good']
      : (b === 2 ? ['Yes: the cache keeps it', 'good'] : ['Yes: versions kept', 'good']);
    return [['Which prompt ran?', which[0], which[1]], ['Is the output right?', right[0], right[1]], ['Can you roll back?', back[0], back[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d5', title: 'Prompt templates and versions', level: 'Beginner',
    legend: [['ticket', '#f3b47f'], ['summary', '#9fd28f'], ['prompt', '#efb041', 1], ['bad input', '#e5534b', 1], ['log line', '#5d5466', 1]],
    viewBox: [-412, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.88, "beats": [{"t": 0.5, "d": 5.509, "text": "The summary prompt asks for four labeled lines: Issue, Amount, Account and Next step."}, {"t": 6.759, "d": 3.507, "text": "A teammate adds one word to the live prompt: briefly."}, {"t": 11.015, "d": 5.231, "text": "Now a reply comes back as one line. The code that reads four lines fails on it."}, {"t": 16.996, "d": 7.584, "text": "OpenAI shuts down its stored prompt objects at the end of November 2026. Its advice: keep prompts in your code."}], "rule": ["warn", "The trap", "A prompt edited live in production is a hotfix with no rollback."]}, {"dur": 23.33, "beats": [{"t": 0.5, "d": 6.486, "text": "Each prompt gets one builder function in a prompts module. It takes the ticket as a typed argument."}, {"t": 7.736, "d": 4.756, "text": "The builder returns the fixed rules first and the ticket last, inside ticket tags."}, {"t": 13.243, "d": 4.156, "text": "An empty ticket fails loudly with a ValueError, before any model call."}, {"t": 18.149, "d": 3.881, "text": "The builder also exposes version 3 and the hash 6db41d02 for your logs."}], "rule": ["tip", "Tip", "Keep the fixed text plain, and add the data with an f-string."]}, {"dur": 26.955, "beats": [{"t": 0.5, "d": 8.57, "text": "Template files use slots. LangChain4j and Langfuse write two braces, and Qute and Spring AI write one."}, {"t": 9.82, "d": 3.881, "text": "Single braces clash with a JSON example inside the prompt."}, {"t": 14.45, "d": 6.183, "text": "Fill every slot in one pass. A customer typed {{channel}} in a ticket, and it stays exactly as typed."}, {"t": 21.383, "d": 4.272, "text": "After the fill, a check finds the empty slot, language, and stops the call."}], "rule": ["insight", "Key idea", "A loud failure beats a prompt with a hole in it."]}, {"dur": 25.093, "beats": [{"t": 0.5, "d": 5.734, "text": "Copy version 3 to version 4, and change the copy. Version 3 stays live."}, {"t": 6.984, "d": 3.734, "text": "Run the golden set on version 4 before anything else changes."}, {"t": 11.468, "d": 5.407, "text": "Switch the active version in config. Version 3 stays one config change away."}, {"t": 17.626, "d": 6.167, "text": "Every call logs the version, a hash and the model. Pin the model and the effort with the prompt."}], "rule": ["next", "Rule", "Never edit a live prompt. Make a new version, test it, then switch in config."]}, {"dur": 32.135, "beats": [{"t": 0.5, "d": 7.277, "text": "The golden set runs saved tickets with expected answers. Version 3 passes 12 of 12 runs."}, {"t": 8.527, "d": 6.217, "text": "Version 4 drops the unknown rule. A ticket with no amount now gets $0.00."}, {"t": 15.494, "d": 7.708, "text": "Version 4 passes 8 of 12 runs, 67 percent. The check fails, and CI blocks the merge."}, {"t": 23.952, "d": 6.883, "text": "Read the pass rate, never one run. For example, 33 of 36 runs is about 92 percent."}], "rule": ["next", "Rule", "Run the golden set on every prompt change and every model change."]}, {"dur": 26.384, "beats": [{"t": 0.5, "d": 4.079, "text": "Start with prompts in git: simple, reviewed and versioned for free."}, {"t": 5.329, "d": 5.662, "text": "A registry such as Langfuse serves the version with a label, such as production."}, {"t": 11.741, "d": 7.295, "text": "The SDK caches the prompt inside your app. If the registry goes down, your app keeps the cached copy."}, {"t": 19.785, "d": 5.298, "text": "Wherever prompts live, every call logs its version, and secrets stay out of the prompt text."}], "rule": ["insight", "Key idea", "A store owned by one vendor can go away. Keep a copy in your repo."]}]} };
  window.LESSON_STAGE = keep;
})();
