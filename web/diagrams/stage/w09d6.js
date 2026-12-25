/* w09d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d6 · Frameworks tour: the stage is the map of the page. Six steps, with the names and the order of the six parts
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
  var STEPS = ['What a framework packs', 'A pause that runs twice', 'A text that you did not write', 'Two SDKs, two jobs', 'For Java and Kotlin teams', 'Choose by the job']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['lm', 'la', 'lb'], ['lb'], ['lb']], [['la', 'lb'], ['lb'], ['lb']], [['lb'], ['lm'], ['lp']], [['la', 'lm'], ['lb'], ['la', 'lb']], [['lp'], ['lm', 'la'], ['lb']], [['lp'], ['la', 'lb'], ['lm']]];
  var HI = [[['max', 'hub'], ['b'], ['b']], [['hub', 'a'], ['hub'], ['hub']], [['b'], ['llm'], ['max']], [['a'], ['b'], ['a', 'b']], [['hub'], ['hub'], ['b']], [['hub'], ['a', 'b'], ['hub']]];
  // name, kind of object: the middle, the left place and the right place, for each beat
  var CUST = ['Customer', 'cust'], PACK = ['Framework', 'pack'], TOOLS = ['Bill tools', 'tool'], GATE = ['Approvals', 'gate'], NODE = ['Send and wait', 'app'], TEMP = ['Temporal', 'server'];
  var HUB = [[PACK, PACK, PACK], [NODE, NODE, ['Wait only', 'app']], [PACK, PACK, PACK], [['OpenAI SDK', 'app'], ['OpenAI SDK', 'app'], ['Claude SDK', 'app']], [0, 0, 0].map(function () { return ['Quarkus service', 'app']; }), [0, 0, 0].map(function () { return ['Any loop', 'app']; })];
  var LEFT = [[TOOLS, TOOLS, TOOLS], [0, 0, 0].map(function () { return ['Saver', 'ledger']; }), [TOOLS, TOOLS, TOOLS], [TOOLS, TOOLS, ['Files', 'docs']], [TOOLS, TOOLS, TOOLS], [GATE, GATE, GATE]];
  var RIGHT = [[CUST, CUST, CUST], [CUST, CUST, CUST], [0, 0, 0].map(function () { return ['Refund agent', 'bot']; }), [['Refund agent', 'bot'], ['Refund agent', 'bot'], ['Commands', 'laptop']], [TEMP, TEMP, TEMP], [TEMP, TEMP, TEMP]];
  var GEO = { app: G.app, pack: G.container, tool: G.tool, gate: G.gate, ledger: G.ledger, docs: G.docs, bot: G.person, cust: G.person,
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
        t === 'cust' ? D.Person(add({ role: 'customer', cut: 'bob', hair: '#24201F', shirt: '#B07F6B', skin: 'mid', face: 'left' })) : t === 'bot' ? D.Person(add({ role: 'bot', face: 'left' })) : '<g transform="translate(' + o.x + ' ' + o.y + ') scale(.48)">' + D.Device({ x: 0, y: 0, highlight: o.highlight, enter: true }) + '</g>';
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
      over += note('hub', 'loop, pause, record', 'violet', 0);
      if (at(1)) over += say(F.bot, 'Pay $84.20?', b < 2 ? 'bot' : 'bad', b) + note('b', b < 2 ? 'yes' : 'again?', b < 2 ? 'mint' : 'danger', b);
      if (now(0)) run([['lm', 'msg'], ['-lm', 'mine'], ['la', 'mine']]);
      if (now(1)) run([['lb', 'msg'], ['-lb', 'req']]);
      if (now(2)) run([['lb', 'poison']]);
    }
    if (s === 1) {
      over += say(F.bot, 'Pay $84.20?', b === 1 ? 'bad' : 'bot', b) + note('hub', ['waits for a yes', 'starts again', 'the send has its own'][b], ['sand', 'danger', 'mint'][b], b) + note('a', 'keeps the state', 'mint', 0) + (b ? note('b', b < 2 ? '2 questions' : '1 question', b < 2 ? 'danger' : 'mint', b) : '');
      if (now(0)) run([['lb', 'msg'], ['la', 'msg']]);
      if (now(1)) run([['-lb', 'req'], ['lb', 'poison']]);
      if (now(2)) run([['lb', 'msg'], ['-lb', 'req']]);
    }
    if (s === 2) {
      over += note('b', 'takes the chat', 'violet', 0);
      if (at(1)) over += note('llm', 'one more tool', 'danger', 1);
      if (at(2)) over += note('max', 'reads the request', 'mint', 2);
      if (now(0)) run([['lb', 'req']]);
      if (now(1)) run([['lm', 'msg'], ['lm', 'poison']]);
      if (now(2)) run([['lp', 'msg']]);
    }
    if (s === 3) {
      if (b < 2) over += note('a', 'Max brings them', 'sand', 0);
      if (b === 1) over += note('b', 'takes the chat', 'violet', 1);
      if (at(2)) over += note('a', 'built in', 'mint', 2) + note('b', 'built in', 'mint', 2);
      if (now(0)) run([['lm', 'msg'], ['-lm', 'mine'], ['la', 'mine']]);
      if (now(1)) run([['lb', 'req']]);
      if (now(2)) run([['la', 'mine'], ['-la', 'msg'], ['lb', 'mine']]);
    }
    if (s === 4) {
      over += b < 1 ? note('hub', 'in Kotlin', 'sand', 0) : note('hub', 'with LangChain4j', 'violet', 1);
      if (at(2)) over += note('b', 'keeps each run', 'mint', 2);
      if (now(1)) run([['lm', 'msg'], ['-lm', 'mine'], ['la', 'mine']]);
      if (now(2)) run([['lb', 'msg'], ['-lb', 'msg']]);
    }
    if (s === 5) {
      over += note('a', 'yours', 'mint', 0);
      if (at(1)) over += note('b', 'yours', 'mint', 1);
      if (at(2)) over += note('hub', 'one hard part', 'violet', 2);
      if (now(0)) run([['la', 'mine']]);
      if (now(1)) run([['lb', 'msg']]);
      if (now(2)) run([['lm', 'msg'], ['-lm', 'back']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The framework gives Max the loop, the pause and the record. A customer gets a question and says yes, and then the same question comes again.', 'A LangGraph step sends the question and waits, and a saver keeps the state. After the yes, the step starts again. With a step of its own for the sending, only one question goes out.', 'The framework can pass a chat to a refund agent. For this, it adds a tool with its own text to the request, and Max reads the request.', 'In the OpenAI SDK, Max brings the tools, and a chat can go to a refund agent. The Claude SDK has tools for files and commands built in.', 'A Quarkus service in Kotlin calls the model with LangChain4j, and Temporal keeps each run.', 'Any loop can sit in the middle. The approvals, the saved runs in Temporal, the tests and the log stay yours.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d6', title: 'Frameworks tour (LangGraph, LangChain4j, agent SDKs)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['data', '#efb041', 1], ['hidden or repeated', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.542, "beats": [{"t": 0.5, "d": 5.236, "text": "Max builds the agent of a bill app with a framework: loop, pause and record are ready."}, {"t": 6.486, "d": 4.967, "text": "A customer gets the question: pay $84.20? The customer says yes."}, {"t": 12.203, "d": 3.04, "text": "Then the same question comes again, and nobody knows why."}], "rule": ["insight", "Key idea", "A framework also makes choices that you do not see."]}, {"dur": 18.141, "beats": [{"t": 0.5, "d": 4.327, "text": "The first step sends the question and waits, and the saver keeps the state."}, {"t": 5.577, "d": 3.958, "text": "The yes arrives, and LangGraph runs this step from its first line again."}, {"t": 10.286, "d": 6.555, "text": "So Max splits it: one step sends, and the next one waits. Now one question goes out."}], "rule": ["next", "Rule", "Before a pause, change nothing in the world."]}, {"dur": 14.935, "beats": [{"t": 0.5, "d": 3.929, "text": "Now the agent can pass a chat to a second agent for refunds."}, {"t": 5.179, "d": 3.716, "text": "The library adds a tool to the request, with a name and a text of its own."}, {"t": 9.645, "d": 3.991, "text": "Max logs the request, so he sees this text before the customers feel it."}], "rule": ["tip", "Tip", "Save one full request, and compare it after each update."]}, {"dur": 14.289, "beats": [{"t": 0.5, "d": 3.889, "text": "With the SDK of OpenAI, Max brings his own tools."}, {"t": 5.139, "d": 3.6, "text": "It suits a team of agents, because one can hand the chat to the next."}, {"t": 9.489, "d": 3.5, "text": "The SDK of Claude already has tools for files and commands."}], "rule": ["insight", "Key idea", "The tools that the agent needs decide."]}, {"dur": 14.704, "beats": [{"t": 0.5, "d": 4.658, "text": "In a Quarkus service, Max writes an interface, and the library writes the call."}, {"t": 5.908, "d": 2.873, "text": "The service uses the same bill tools as before."}, {"t": 9.53, "d": 3.873, "text": "Temporal keeps the long jobs alive, as it did without a model."}], "rule": ["warn", "Watch out", "Some of these modules are beta versions."]}, {"dur": 13.99, "beats": [{"t": 0.5, "d": 2.969, "text": "For any loop, the approvals stay in the code of Max."}, {"t": 4.219, "d": 4.661, "text": "A crash must not pay two times, so the durable run stays there too."}, {"t": 9.629, "d": 3.06, "text": "The framework gets one hard part, and it can change later."}], "rule": ["next", "Rule", "One framework for one hard part."]}]} };
  window.LESSON_STAGE = keep;
})();
