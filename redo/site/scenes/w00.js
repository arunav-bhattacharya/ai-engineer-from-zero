/* w00 · The whole map, in one sitting: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The one call runs up the V axis: Customer -V(10)-> Your app -V(10)-> LLM -V(10)-> Traces.
   Across it, along U: Your docs -U(10)-> Your app -U(10)-> Tools, and Your examples -U(10)-> LLM -U(10)-> Evals.
   Past one agent (step 6): the MCP server sits -U(12) from your app, with a check -U(5) on the way, and a chat app
   -V(10) from the server; two worker agents sit where the examples and the traces were, -U(10) and +V(10) from the LLM.
   The stage centre is the middle of the objects (x -42). A step's claims stand on the centre line at the top; the other
   notes sit 290 px either side of it, at x -332 (above your docs) and 248 (between and under Traces and Evals), or
   beside the second claim on the top band.
   Each step is a run of beats (content/w00.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    cust: G.person(-252, 112), app: G.app(-112, 42), llm: G.model(28, -28), trace: G.docs(168, -98),
    vdb: G.vdb(-252, -28), tool: G.tool(28, 112), ex: G.docs(-112, -98), evals: G.gate(168, 42),
    srv: G.socket(56, 126, 3), chat: G.app(196, 56), check: G.gate(-42, 77), w1: G.person(-112, -98), w2: G.person(168, -98)
  };
  var CX = -42, TY = [-172, -146], LX = -332, LY = [-100, -72], RX = 248, RY = [-11, 140];
  var STEPS = [
    { t: 'One call sits in the middle of the map', short: 'Tokens', sec: 0 },
    { t: 'The model writes one token at a time', short: 'One call', sec: 1 },
    { t: 'Each call starts from zero', short: 'RAG', sec: 2 },
    { t: 'RAG puts the right text in the prompt', short: 'Tools', sec: 4 },
    { t: 'The model asks, and your code runs the tool', short: 'Past one agent', sec: 6 },
    { t: 'Each step past one agent has a price', short: 'The rest', sec: 7 },
    { t: 'Evals, production and fine-tuning wrap the call', short: '', sec: 8 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ALL = ['cust', 'app', 'llm', 'trace', 'vdb', 'tool', 'ex', 'evals'];
  var SHOW = [ALL, ['app', 'llm', 'ex'], ['cust', 'app', 'llm'], ['cust', 'app', 'llm', 'vdb'], ['cust', 'app', 'llm', 'tool'], ['cust', 'app', 'llm'], ALL];
  var HI = [[['app'], ['app', 'llm'], [], []], [['llm'], ['llm'], ['llm'], ['ex']], [['app'], ['app'], ['llm'], ['llm']],
    [['vdb'], ['vdb'], ['vdb', 'app'], ['llm']], [['tool'], ['llm'], ['app', 'tool'], ['tool']], [['srv', 'chat'], ['check'], ['app'], ['llm', 'w1', 'w2']], [['evals'], ['trace'], ['tool'], ['ex', 'llm']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 0 && !at(2)) { show.trace = show.vdb = show.tool = show.ex = show.evals = false; }
    var L = {};
    if (show.cust && show.app) L.ca = D.Connect(O.cust, O.app, { id: 'ca', heads: 'both' });
    if (show.app && show.llm) L.al = D.Connect(O.app, O.llm, { id: 'al', heads: 'both', busy: s === 1 && b === 1 });
    if (show.llm && show.trace) L.lt = D.Connect(O.llm, O.trace, { id: 'lt', variant: 'dashed' });
    if (show.vdb && show.app) L.va = D.Connect(O.app, O.vdb, { id: 'va', heads: 'both' });
    if (show.app && show.tool) L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both' });
    if (show.ex && show.llm) L.el = D.Connect(O.ex, O.llm, { id: 'el', variant: s === 6 && b === 3 ? 'solid' : 'dashed' });
    if (show.llm && show.evals) L.le = D.Connect(O.llm, O.evals, { id: 'le' });
    if (s === 5) {
      show.srv = show.chat = true; show.check = at(1); show.w1 = show.w2 = at(3);
      if (show.check) { L.ag = D.Connect(O.app, O.check, { id: 'ag' }); L.gs = D.Connect(O.check, O.srv, { id: 'gs', heads: 'both' }); }
      else L.as = D.Connect(O.app, O.srv, { id: 'as', heads: 'both' });
      L.cs = D.Connect(O.chat, O.srv, { id: 'cs', heads: 'both' });
      if (show.w1) { L.l1 = D.Connect(O.llm, O.w1, { id: 'l1', heads: 'both' }); L.l2 = D.Connect(O.llm, O.w2, { id: 'l2', heads: 'both' }); }
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = (show.ex ? D.Docs({ x: O.ex.x, y: O.ex.y, count: 6, highlight: hi.ex, dim: s === 1 && b < 3 }) : '') +
      (show.trace ? D.Docs({ x: O.trace.x, y: O.trace.y, count: 4, highlight: hi.trace }) : '') +
      (show.vdb ? D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: s === 3 && b >= 2 ? ['#9fd28f'] : null }) : '') +
      (show.llm ? D.Model({ x: O.llm.x, y: O.llm.y, mat: 'purple', highlight: hi.llm, glow: hi.llm }) : '') +
      (show.app ? D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) : '') +
      (show.evals ? D.Gate({ x: O.evals.x, y: O.evals.y, state: 'open', highlight: hi.evals }) : '') +
      (show.tool ? D.Tool({ x: O.tool.x, y: O.tool.y, mat: 'green', highlight: hi.tool }) : '') +
      (show.cust ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) : '') +
      (show.w1 ? D.Person({ x: O.w1.x, y: O.w1.y, role: 'bot', face: 'right', highlight: hi.w1 }) + D.Person({ x: O.w2.x, y: O.w2.y, role: 'bot', face: 'left', highlight: hi.w2 }) : '') +
      (show.chat ? D.App({ x: O.chat.x, y: O.chat.y, highlight: hi.chat }) : '') +
      (show.check ? D.Gate({ x: O.check.x, y: O.check.y, state: 'open', highlight: hi.check }) : '') +
      (show.srv ? D.Socket({ x: O.srv.x, y: O.srv.y, ports: 3, plugged: [0, 1, 2], highlight: hi.srv }) : '');
    var names = { cust: 'Customer', app: 'Your app', llm: 'LLM', trace: 'Traces', vdb: 'Your docs', tool: 'Tools', ex: 'Your examples', evals: 'Evals',
      srv: 'MCP server', chat: 'Chat app', check: 'Your check', w1: 'Worker agent', w2: 'Worker agent' };
    var over = Object.keys(names).map(function (k) {
      if (!show[k]) return '';
      var q = O[k]; return P({ x: q.x, y: G.under(q) + (k === 'vdb' ? 11 : 0), text: names[k], tone: hi[k] ? 'mint' : 'plain' });  // the drawn cylinder ends below its outline
    }).join('');
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, opt) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, opt || {})]); };
    if (s === 0) {
      over += note(CX, TY[0], 'a model: one part of the product', 'sand', 0);
      if (at(1)) over += note(LX, LY[0], '1 · build a prompt', 'violet', 1) + note(LX, LY[1], '2 · send it through an API', 'violet', 1) + note(RX, RY[0], '3 · get an answer back', 'violet', 1);
      if (at(2)) over += note(CX, TY[1], 'RAG, agents feed it · evals check it · production runs it', 'mint', 2);
      if (at(3)) over += note(RX, TY[1], '889 postings: ~70% apps on models', 'mint', 3) + note(LX, TY[1], 'under 2%: model training', 'sand', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { delay: 1300, back: true }); }
    }
    if (s === 1) {
      over += note(CX, TY[0], '"Your bill is due on the" → 15th 30% · 1st 20% · last 8%', 'violet', 0);
      if (at(1)) over += note(RX, RY[0], 'pick one token, add it, go again', 'mint', 1);
      if (at(2)) over += note(LX, LY[1], 'temperature 0: 80 completions from 1,000 runs', 'danger', 2) + note(RX, RY[1], 'cause: batching on the server', 'sand', 2);
      if (at(3)) over += note(LX, LY[0], 'weights: fixed after training', 'sand', 3);
      if (now(1)) { go('al', 't1', 'back', { back: true, duration: 700 }); go('al', 't2', 'back', { back: true, duration: 700, delay: 700 }); go('al', 't3', 'back', { back: true, duration: 700, delay: 1400 }); }
    }
    if (s === 2) {
      over += note(CX, TY[0], 'messages out as JSON · text and token counts back', 'violet', 0);
      if (at(1)) over += note(LX, LY[0], 'call 2, no history: it cannot know', 'danger', 1) + note(RX, RY[0], 'call 3, history sent again: it knows', 'mint', 1);
      if (at(2)) over += note(LX, LY[1], 'old tokens billed again on every turn', 'sand', 2);
      if (at(3)) over += note(RX, RY[1], 'output ≈ 5 × input · top model ≈ 100 × smallest', 'sand', 3);
      if (now(0)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { delay: 1300, back: true }); }
      if (now(1)) { go('ca', 'q', 'req'); go('al', 'h', 'heavy', { delay: 1300 }); }
    }
    if (s === 3) {
      over += note(CX, TY[0], 'your fee policy: never in the training text', 'sand', 0);
      if (at(1)) over += note(LX, LY[0], 'chunks + embeddings, ahead of time', 'violet', 1);
      if (at(2)) over += note(LX, LY[1], 'closest chunks → into the prompt', 'mint', 2);
      if (at(3)) over += note(RX, RY[0], 'answer from the chunks, with citations', 'mint', 3) + note(RX, RY[1], 'the model itself never changes', 'violet', 3);
      if (now(1)) { go('va', 'w', 'write'); }
      if (now(2)) { go('ca', 'q', 'req'); go('va', 'r', 'req', { delay: 1300 }); go('va', 'c', 'back', { delay: 2600, back: true }); }
      if (now(3)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { delay: 1300, back: true }); }
    }
    if (s === 4) {
      over += note(CX, TY[0], 'tools: the model asks your code to act', 'sand', 0);
      if (at(1)) over += note(RX, RY[0], 'get_payment_status {"payment_id": "P-123"}', 'violet', 1);
      if (at(2)) over += note(LX, LY[0], 'your code: permissions · inputs · logs', 'mint', 2);
      if (at(3)) over += note(LX, LY[1], 'an agent: tools in a loop · a step limit, a cost cap', 'sand', 3);
      if (now(1)) go('al', 'r', 'msg', { back: true });
      if (now(2)) { go('at', 'c', 'req'); go('at', 'v', 'back', { delay: 1300, back: true }); go('al', 'p', 'msg', { delay: 2600 }); }
    }
    if (s === 5) {
      over += note(CX, TY[0], 'MCP: one server, and any MCP app can call its tools', 'sand', 0);
      if (at(1)) over += note(LX, LY[0], 'MCP only moves messages', 'violet', 1) + note(LX, LY[1], 'your code checks every call', 'mint', 1);
      // the right side is full of the server and the chat app here: the framework notes go under them
      if (at(2)) over += note(RX, 152, 'a framework: loop · state · approvals · tracing', 'violet', 2) + note(RX, 178, 'log the exact requests it sends', 'mint', 2);
      if (at(3)) over += note(CX, TY[1], 'a team of agents: only when the parts stand alone', 'sand', 3) + note(LX, TY[1], 'one setup: about 15× the tokens', 'danger', 3);
      if (now(0)) { go('as', 'm', 'msg'); go('cs', 'm2', 'msg', { delay: 700 }); }
      if (now(1)) { go('ag', 'c', 'msg'); go('gs', 'c2', 'msg', { delay: 1300 }); }
      if (now(2)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { delay: 1300, back: true }); }
      if (now(3)) { go('l1', 'w', 'msg'); go('l2', 'w2', 'msg'); go('l1', 'r', 'back', { delay: 1500, back: true }); go('l2', 'r2', 'back', { delay: 1500, back: true }); }
    }
    if (s === 6) {
      over += note(RX, RY[0], 'pass or fail · read traces first', 'mint', 0);
      if (at(1)) over += note(CX, TY[0], '100,000 calls a day at $2 and $10 per million: $700', 'sand', 1);
      if (at(2)) over += note(LX, LY[0], 'never give one agent all three:', 'danger', 2) + note(LX, LY[1], 'private data · untrusted input · a way out', 'danger', 2);
      if (at(3)) over += note(CX, TY[1], 'fine-tuning: the only box that changes the weights', 'violet', 3);
      if (now(0)) go('le', 'e', 'msg');
      if (now(1)) { go('lt', 't', 'write'); go('lt', 't2', 'write', { delay: 500 }); }
      if (now(3)) { go('el', 'x', 'write'); go('el', 'x2', 'write', { delay: 500 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of AI engineering on an isometric floor. A customer talks to your app, and your app calls the LLM in the middle. Your docs feed the app, tools sit beside it, evals check the LLM, traces record each call, and your examples can change the model.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var box = [['The one call', 'The one call', 'Every box', 'The job ads'][b], 'The LLM', 'The API call', 'RAG', 'Tools and agents', ['MCP', 'MCP', 'Frameworks', 'Agent teams'][b], ['Evals', 'Production', 'Security', 'Fine-tuning'][b]][s];
    var job = [['Build a product on a model', 'Prompt out, answer back', 'Feed, check, run, change', 'Mostly apps on models'][b],
      ['Guess the next token', 'One token per turn', 'Sample with some randomness', 'Weights stay fixed'][b],
      ['Messages out, text back', 'Send the history again', 'Pay for old tokens again', 'Pick the cheapest that passes'][b],
      ['Add facts it never saw', 'Index the docs ahead', 'Find the closest chunks', 'Answer from the chunks'][b],
      ['Let the model ask to act', 'A structured request', 'Your code runs it', 'Loop until done'][b],
      ['One plug for tools', 'It only moves messages', 'Package the loop', 'Split work that stands alone'][b],
      ['Score each answer', 'Cost, traces, guardrails', 'Design out the trifecta', 'Change the weights'][b]][s];
    var risk = [['A vague picture', 'warn'], ['Repeatable at temperature 0?', 'warn'], ['It forgets every call', 'warn'], ['The right chunk is missing', 'warn'],
      ['A retry pays twice', 'warn'], [['A server you did not check', 'warn'], ['Checks still in your code', 'warn'], ['Hidden prompts', 'warn'], ['About 15× the tokens', 'warn']][b], [['Tuning by gut feel', 'warn'], ['A runaway bill', 'warn'], ['Prompt injection', 'warn'], ['Facts still go stale', 'warn']][b]][s];
    return [['Which box?', box, 'good'], ['What does it do?', job, 'good'], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w00', title: 'The whole map, in one sitting', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['data', '#5d5466', 1]],
    viewBox: [-482, -190, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
