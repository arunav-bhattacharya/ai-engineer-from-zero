/* w09d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d6 · Frameworks tour: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w09d6.tour.json). The loop is in the middle, and it changes with the step: the own loop, a framework, a LangGraph step,
   an agent SDK, a Quarkus service. Loop -(-V)-> Max, Loop -(-U)-> Model. Two places in front, left (V) and right (U), hold the
   parts around the loop: tools, approvals, a saver, a log file, a second agent, Temporal. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object.
  var FORM = {
    wide: { viewBox: [-249, -178, 492, 362], edge: [-243, 237], hub: [0, 0], max: [140, -70], llm: [-140, -70], a: [-140, 70], b: [140, 70],
      ask: [92, -144, 170, 'br'], bot: [12, -98, 150, 'br'] },
    phone: { viewBox: [-180, -198, 360, 352], edge: [-174, 174], hub: [0, -30], max: [124, -92], llm: [-124, -92], a: [-124, 32], b: [124, 32],
      ask: [100, -164, 120, 'br'], bot: [0, 112, 130, 'tr'] }
  };
  var STEPS = ['What a framework packs', 'A pause that runs twice', 'Two SDKs, two jobs', 'For Java and Kotlin teams', 'Choose by the job']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var HOT = [[['lm', 'la', 'lb'], ['la', 'lb'], ['lm']], [['lp', 'lb'], ['la'], ['lp', 'lb']], [['la', 'lm'], ['lb'], ['la', 'lb']], [['lp'], ['lm', 'la'], ['lb']], [['lp'], ['la', 'lb'], ['lm']]];
  var HI = [[['max'], ['hub'], ['llm']], [['hub'], ['a'], ['b']], [['a'], ['b'], ['a', 'b']], [['hub'], ['hub'], ['b']], [['hub'], ['a', 'b'], ['hub']]];
  // name, kind of object: the middle, the left place and the right place, for each beat
  var OWN = ['Own loop', 'app'], PACK = ['Framework', 'pack'], TOOLS = ['Bill tools', 'tool'], GATE = ['Approvals', 'gate'], NODE = ['Approve step', 'app'], TEMP = ['Temporal', 'server'];
  var HUB = [[OWN, PACK, PACK], [NODE, NODE, NODE], [['OpenAI SDK', 'app'], ['OpenAI SDK', 'app'], ['Claude SDK', 'app']], [0, 0, 0].map(function () { return ['Quarkus service', 'app']; }), [0, 0, 0].map(function () { return ['Any loop', 'app']; })];
  var LEFT = [[TOOLS, TOOLS, TOOLS], [0, 0, 0].map(function () { return ['Saver', 'ledger']; }), [TOOLS, TOOLS, ['Files', 'docs']], [TOOLS, TOOLS, TOOLS], [GATE, GATE, GATE]];
  var RIGHT = [[GATE, GATE, GATE], [0, 0, 0].map(function () { return ['Log file', 'docs']; }), [['Refund agent', 'bot'], ['Refund agent', 'bot'], ['Commands', 'laptop']], [TEMP, TEMP, TEMP], [TEMP, TEMP, TEMP]];
  var GEO = { app: G.app, pack: G.container, tool: G.tool, gate: G.gate, ledger: G.ledger, docs: G.docs, bot: G.person,
    laptop: function (x, y) { return { x: x, y: y, a: 40, t: 8 }; }, server: function (x, y) { return G.server(x, y, 30, 2); } };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var T = { hub: HUB[s][b], a: LEFT[s][b], b: RIGHT[s][b] }, before = b ? { hub: HUB[s][b - 1], a: LEFT[s][b - 1], b: RIGHT[s][b - 1] } : T;
    var N = { hub: T.hub[0], max: 'Max', llm: 'Model', a: T.a[0], b: T.b[0] };
    var O = { max: G.person(F.max[0], F.max[1]), llm: G.model(F.llm[0], F.llm[1]) };
    ['hub', 'a', 'b'].forEach(function (k) { O[k] = GEO[T[k][1]](F[k][0], F[k][1]); });
    var link = function (id, z) { return D.Connect(O.hub, O[z], { id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('lp', 'max') + link('lm', 'llm') + link('la', 'a') + link('lb', 'b');
    var draw = function (k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k], enter: T[k][0] !== before[k][0] }, t = T[k][1], add = function (x) { return Object.assign(o, x); };
      return t === 'app' ? D.App(o) : t === 'pack' ? D.Container(add({ mat: 'purple' })) : t === 'tool' ? D.Tool(o) : t === 'gate' ? D.Gate(add({ arm: k === 'a' ? 'U' : '-V' })) :
        t === 'ledger' ? D.Ledger(add({ rows: 5 })) : t === 'docs' ? D.Docs(add({ count: s === 1 && at(2) ? 2 : null })) : t === 'server' ? D.Server(add({ a: 30, units: 2 })) :
        t === 'bot' ? D.Person(add({ role: 'bot', face: 'left' })) : '<g transform="translate(' + o.x + ' ' + o.y + ') scale(.48)">' + D.Device({ x: 0, y: 0, highlight: o.highlight, enter: true }) + '</g>';
    };
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.max.x, y: O.max.y, role: 'engineer', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: 'left', highlight: hi.max }) + draw('hub') + draw('a') + draw('b');
    var over = Object.keys(N).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    // a dot runs along each link of the list, one after the other: 'id' forward, '-id' back
    var run = function (list) { list.forEach(function (x, i) { var back = x[0][0] === '-', id = back ? x[0].slice(1) : x[0]; pk += K({ id: 'p' + i, kind: x[1] }); anims.push([id, 'p' + i, { duration: 850, delay: 850 * i, back: back }]); }); };
    if (s === 0) {
      over += b < 1 ? note('hub', 'written by hand', 'sand', 0) : note('hub', 'all in one import', 'violet', 1);
      if (at(2)) over += note('llm', 'a hidden tool', 'danger', 2);
      if (now(0)) run([['lm', 'msg'], ['-lm', 'mine'], ['lb', 'mine'], ['la', 'mine']]);
      if (now(2)) run([['lm', 'poison'], ['lm', 'poison']]);
    }
    if (s === 1) {
      over += say(F.bot, 'Pay $84.20 for BILL-1001?', 'bot', 0) + (b < 2 ? note('hub', 'waits for a yes', 'sand', 0) : note('hub', 'starts again', 'danger', 2));
      if (at(1)) over += note('a', 'keeps the state', 'mint', 1);
      if (at(2)) over += say(F.ask, 'Yes.', 'ask', 2) + note('b', 'two lines, not one', 'danger', 2);
      if (now(0)) run([['lb', 'msg'], ['lp', 'msg']]);
      if (now(1)) run([['la', 'msg']]);
      if (now(2)) run([['-lp', 'req'], ['-la', 'msg'], ['lb', 'poison']]);
    }
    if (s === 2) {
      if (b < 2) over += note('a', 'Max brings them', 'sand', 0);
      if (b === 1) over += note('b', 'takes the chat', 'violet', 1);
      if (at(2)) over += note('a', 'built in', 'mint', 2) + note('b', 'built in', 'mint', 2);
      if (now(0)) run([['lm', 'msg'], ['-lm', 'mine'], ['la', 'mine']]);
      if (now(1)) run([['lb', 'req']]);
      if (now(2)) run([['la', 'mine'], ['-la', 'msg'], ['lb', 'mine']]);
    }
    if (s === 3) {
      over += b < 1 ? note('hub', 'in Kotlin', 'sand', 0) : note('hub', 'with LangChain4j', 'violet', 1);
      if (at(2)) over += note('b', 'keeps each run', 'mint', 2);
      if (now(1)) run([['lm', 'msg'], ['-lm', 'mine'], ['la', 'mine']]);
      if (now(2)) run([['lb', 'msg'], ['-lb', 'msg']]);
    }
    if (s === 4) {
      over += say(F.ask, 'Any loop can do this job.', 'ask', 0);
      if (at(1)) over += note('a', 'yours', 'mint', 1) + note('b', 'yours', 'mint', 1);
      if (at(2)) over += note('hub', 'tests and a log', 'mint', 2);
      if (now(1)) run([['la', 'mine'], ['lb', 'msg']]);
      if (now(2)) run([['lm', 'msg'], ['-lm', 'back']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Max wrote a loop with tools and approvals by hand. A framework packs them into one import, but it sends the model a tool that Max never wrote.', 'A LangGraph step waits for a yes, and a saver keeps the state. After the yes, the step starts again, so the log file gets two lines.', 'In the OpenAI SDK, Max brings the tools, and a chat can go to a refund agent. The Claude SDK has tools for files and commands built in.', 'A Quarkus service in Kotlin calls the model with LangChain4j, and Temporal keeps each run.', 'Any loop can sit in the middle. The approvals, the saved runs in Temporal, the tests and the log stay yours.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d6', title: 'Frameworks tour (LangGraph, LangChain4j, agent SDKs)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['data', '#efb041', 1], ['hidden or repeated', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.009, "beats": [{"t": 0.5, "d": 2.256, "text": "Max wrote each part of this agent by hand."}, {"t": 3.506, "d": 4.579, "text": "A framework packs the same parts into one import: the loop, the memory and the pauses."}, {"t": 8.835, "d": 2.873, "text": "But it also sends the model text that Max never wrote."}], "rule": ["insight", "Key idea", "Know what a framework sends to the model. Log the exact request."]}, {"dur": 16.014, "beats": [{"t": 0.5, "d": 4.313, "text": "LangGraph runs the agent as a graph, and one step waits for a yes."}, {"t": 5.563, "d": 3.073, "text": "The run stops there, and a saver keeps its state."}, {"t": 9.386, "d": 5.328, "text": "After the yes, the step starts again from its first line, so an early write happens twice."}], "rule": ["warn", "The trap", "Put each write after the pause, or give it a key."]}, {"dur": 14.975, "beats": [{"t": 0.5, "d": 4.391, "text": "The OpenAI library is a light loop, and Max brings the tools."}, {"t": 5.641, "d": 3.211, "text": "A question about refunds can go from one agent to another agent."}, {"t": 9.602, "d": 4.073, "text": "The Claude library brings its own tools, for files and commands."}], "rule": ["tip", "Tip", "For an agent that works on files and code, start with the Claude Agent SDK."]}, {"dur": 14.809, "beats": [{"t": 0.5, "d": 3.329, "text": "The services of Max run on Quarkus, in Kotlin."}, {"t": 4.579, "d": 4.664, "text": "LangChain4j makes the model call a normal part of such a service."}, {"t": 9.993, "d": 3.516, "text": "Temporal keeps each run alive, as it does today."}], "rule": ["next", "Rule", "Pick the tools that your team can already run and debug."]}, {"dur": 14.492, "beats": [{"t": 0.5, "d": 3.395, "text": "Now Max can answer: any loop can sit in the middle."}, {"t": 4.645, "d": 4.641, "text": "This agent moves money, so the approvals and the saved runs stay under his control."}, {"t": 10.036, "d": 3.156, "text": "His tests check the results, and a log keeps each prompt."}], "rule": ["insight", "Key idea", "Pick the loop for the job. Keep approvals, durability and evals yours."]}]} };
  window.LESSON_STAGE = keep;
})();
