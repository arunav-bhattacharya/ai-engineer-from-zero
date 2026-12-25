/* w08d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d9 · LangGraph hands-on: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d9.tour.json). The agent is the hub: Rosa -(-V)-> agent; the place `in` (what keeps the chat) -(-U)-> agent;
   agent -(-U)-> approve (a gate) -(-U)-> tools; agent -(V)-> check (a funnel). `in` is the chat list, then the state, then the
   checkpointer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, the notes of `in`, approve and check at the left
  // side. Phone: the notes of approve and check stand above them, and the bubbles stand below the drawing, because each side of the agent has an object.
  var FORM = {
    wide: { viewBox: [-254, -208, 492, 360], app: [34, 0], rosa: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-78, 56],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-175, -182, 360, 386], app: [0, -27], rosa: [-112, 29], in: [112, 29], near: [112, -83], far: [0, -139], low: [-112, -83],
      ask: [-62, 134, 200, 'tl'], bot: [60, 176, 200, 'none'] }
  };
  var STEPS = ['A restart loses the request', 'State, nodes and edges', 'A saved thread', 'Stop for a yes', 'Pay after the stop', 'Drafts, a limit and a trace', 'When to use a graph, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4, 4];
  var IN = [['Chat list', 'form'], ['State', 'form'], ['Checkpointer', 'vdb'], ['Checkpointer', 'vdb'], ['Checkpointer', 'vdb'], ['Checkpointer', 'vdb'], ['Checkpointer', 'vdb']];
  var HOT = [[['ra'], ['an'], []], [['an', 'nf', 'al'], ['ai'], ['an']], [['ai'], [], ['ai']], [['an'], ['ai'], ['ra', 'ai']], [['an'], ['nf'], ['an'], ['nf']],
    [['ra'], ['al'], ['ra'], []], [['ra'], ['ai'], ['al'], []]];
  var HI = [[['rosa'], ['near'], ['in']], [['app', 'near', 'far', 'low'], ['in'], ['near']], [['in'], ['in'], ['in']], [['near'], ['in'], ['rosa', 'in']], [['near'], ['far'], ['near'], ['far']],
    [['rosa'], ['low'], ['rosa'], ['app']], [['app'], ['in'], ['low'], ['app']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var KIND = { app: 'app', rosa: 'person', near: 'gate', far: 'tool', low: 'funnel', in: IN[s][1] };
    if (s === 0) delete KIND.low;   // the old loop: the drawing keeps only what the story needs
    Object.keys(KIND).forEach(function (k) { O[k] = G[KIND[k]](F[k][0], F[k][1]); });
    var lost = s === 0 && at(2) || s === 2 && b === 1;
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ra', 'rosa', 'app') + link('ai', 'app', 'in') + link('an', 'app', 'near') + link('nf', 'near', 'far', 'end') + link('al', 'app', 'low');
    var open = s !== 0 && s !== 3, rows = s === 0 ? (lost ? [] : [r('pay my bill'), r('approve?')]) : [r('messages', at(1) ? 'ok' : null), r('route', at(1) ? 'ok' : null), r('approved', at(2) ? 'ok' : null)];
    var person = D.Person({ x: O.rosa.x, y: O.rosa.y, role: 'customer', bun: 1, cut: 'long', hair: '#6E6A6B', shirt: '#B4705A', skin: '#C79A78', wears: 'cardigan', face: phone ? 'right' : 'left', highlight: hi.rosa });
    var keep = KIND.in === 'form' ? D.Form({ x: O.in.x, y: O.in.y, rows: rows, highlight: hi.in }) : D.VectorDB({ x: O.in.x, y: O.in.y, highlight: hi.in, dim: lost });
    var ents = D.Tool({ x: O.far.x, y: O.far.y, mat: 'orange', highlight: hi.far }) + D.Gate({ x: O.near.x, y: O.near.y, state: open ? 'open' : 'closed', highlight: hi.near }) +
      (O.low ? D.Funnel({ x: O.low.x, y: O.low.y, in: 5, out: s < 5 ? 0 : 2, highlight: hi.low }) : '') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + person + keep;
    var NAME = { app: 'Agent', rosa: 'Rosa', near: s ? 'Approve' : 'Stop', far: 'Tools', low: 'Check', in: IN[s][0] };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: NAME[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if ((k === 'in' || k === 'low') && !phone) { x = o.x - (k === 'in' && KIND.in === 'vdb' ? 48 : 42) - wide(text) / 2; y = o.y + 44; }
      if (k === 'near' && !phone) { x = o.x - 34 - wide(text) / 2; y = G.under(o); }
      if (phone && k === 'near') y = o.y - 48;
      if (phone && k === 'low') y = o.y - 26;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'Pay my power bill in full today.';
    if (s === 0) {
      over += say(F.ask, ASK, 'ask', 0);
      if (at(1)) over += note('near', 'waits for a yes', 'sand', 1);
      if (at(2)) over += note('in', '0 messages left', 'danger', 2);
      if (now(0)) go('ra', 'q', 'req');
      if (now(1)) go('an', 'p', 'mine');
    }
    if (s === 1) {
      if (at(1)) over += note('in', 'one for each chat', 'violet', 1);
      if (at(2)) over += note('near', 'returns one key', 'mint', 2);
      if (now(1)) go('ai', 's', 'msg');
      if (now(2)) go('an', 'k', 'mine', { back: true });
    }
    if (s === 2) {
      if (now(0)) over += note('in', 'saves each step', 'violet', 0);
      if (now(1)) over += note('in', 'in memory: lost', 'danger', 1);
      if (now(2)) over += note('in', 'in a file: kept', 'mint', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('ai', 's' + i, 'mine', { duration: 900, delay: 300 * i }); });
      if (now(2)) go('ai', 'm', 'back', { back: true });
    }
    if (s === 3) {
      over += say(F.ask, at(2) ? 'Yes.' : ASK, 'ask', at(2) ? 2 : 0);
      over += note('near', 'waits for a yes', 'sand', 0);
      if (at(1)) over += note('in', 'next node: approve', 'violet', 1);
      if (now(0)) go('an', 'p', 'mine');
      if (now(1)) go('ai', 'm', 'back', { back: true });
      if (now(2)) { go('ra', 'y', 'req'); go('ai', 'y2', 'req', { delay: 1000 }); }
    }
    if (s === 4) {
      over += say(F.ask, 'Yes.', 'ask', 9);
      if (b < 2) over += note('near', 'runs again', 'sand', 0); else over += note('near', 'only asks', 'mint', 2);
      if (now(1)) over += note('far', 'two payments', 'danger', 1);
      if (at(3)) over += note('far', '$84.20, one time', 'mint', 3);
      if (now(0)) go('an', 'y2', 'req');
      if (now(1)) { go('nf', 'x', 'poison'); go('nf', 'x2', 'poison', { delay: 600 }); }
      if (now(2)) go('an', 'k', 'mine', { back: true });
      if (now(3)) go('nf', 'pay', 'mine');
    }
    if (s === 5) {
      over += say(F.ask, 'How much is the late fee?', 'ask', 0);
      over += b < 2 ? say(F.bot, 'Draft: the late fee is ...', 'bot', 0) : say(F.bot, 'I search the help docs now.', 'good', 2);
      if (at(1)) over += note('low', '7 of 22 replaced', 'danger', 1);
      if (at(3)) over += note('app', 'limit: 14 steps', 'sand', 3);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('ra', 't' + i, 'back', { duration: 900, delay: 300 * i, back: true }); });
      if (now(1)) { go('al', 'd', 'back'); go('al', 'x', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('ra', 'p', 'msg', { back: true });
    }
    if (s === 6) {
      if (now(0)) over += note('app', 'no graph', 'mint', 0);
      if (at(1) && (phone || b < 3)) over += note('in', 'keeps the wait', 'violet', 1);
      if (at(2)) over += note('low', '4b, not 9b', 'sand', 2);
      if (at(3)) over += note('app', 'read the trace', 'violet', 3);
      if (now(0)) { go('ra', 'q', 'req'); go('ra', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('ai', 'm', 'mine');
      if (now(2)) go('al', 'd', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Rosa asks the agent to pay her power bill. The agent stops for her yes. A restart empties the chat list.',
        'The agent as a graph: the nodes agent, approve, tools and check, and one state that they share.',
        'A checkpointer saves the state after each step. In memory, a restart loses it. In a file, it stays.',
        'The graph stops at approve. The saved thread still waits there after a restart. Rosa says yes, and her yes goes to the same thread.',
        'The yes starts the approve node again. A payment on its first line goes out twice. So approve only asks, and the tools node pays 84 dollars and 20 cents one time.',
        'The agent sends a draft to Rosa, but the check replaced 7 of 22 drafts. So the agent sends progress first. A limit of 14 steps ends each run.',
        'One question needs no graph. A wait for a person needs a saved thread. The check used a smaller model, and the trace shows it.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d9', title: 'LangGraph hands-on', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['state or key', '#b79ce6'], ['progress', '#efb041', 1], ['replaced', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.899, "beats": [{"t": 0.5, "d": 2.643, "text": "Rosa asks the agent to pay her power bill."}, {"t": 3.893, "d": 3.0, "text": "The agent stops, and it waits for her yes."}, {"t": 7.643, "d": 3.956, "text": "Then a deploy restarts the server, and the chat in memory is gone."}], "rule": ["warn", "The problem", "A chat in a Python list goes with the process."]}, {"dur": 14.312, "beats": [{"t": 0.5, "d": 3.769, "text": "LangGraph runs the same agent as a graph, and each step is a node."}, {"t": 5.019, "d": 3.611, "text": "One shared state holds the messages and the answer at the stop."}, {"t": 9.379, "d": 3.633, "text": "Each node returns only its change, and an edge picks the next node."}], "rule": ["insight", "Key idea", "Nodes return changes. Edges pick the next node."]}, {"dur": 12.999, "beats": [{"t": 0.5, "d": 2.945, "text": "A checkpointer now saves the state after each step."}, {"t": 4.195, "d": 3.5, "text": "In memory, a restart still loses the thread of Rosa."}, {"t": 8.445, "d": 3.254, "text": "In a file, the same thread comes back with its messages."}], "rule": ["tip", "Rule", "Memory for a first try, a database for customers."]}, {"dur": 14.138, "beats": [{"t": 0.5, "d": 3.478, "text": "The agent asks for the payment, so the graph stops at approve."}, {"t": 4.728, "d": 3.765, "text": "The server restarts, and the saved thread still waits at approve."}, {"t": 9.243, "d": 3.595, "text": "Rosa answers the next day, and her yes goes to the same thread."}], "rule": ["tip", "Rule", "The same thread, the same question, on any server."]}, {"dur": 18.732, "beats": [{"t": 0.5, "d": 3.948, "text": "The yes starts the approve node again, from its first line."}, {"t": 5.198, "d": 3.498, "text": "A payment on that first line goes out for the second time."}, {"t": 9.446, "d": 3.27, "text": "So approve only asks, and nothing changes there."}, {"t": 13.467, "d": 3.965, "text": "The tools node pays the $84.20, one time."}], "rule": ["warn", "Rule", "Change nothing before the stop."]}, {"dur": 18.381, "beats": [{"t": 0.5, "d": 3.197, "text": "Next, Rosa reads the words while the model writes them."}, {"t": 4.447, "d": 3.605, "text": "But the check replaced 7 of 22 drafts in our run."}, {"t": 8.802, "d": 3.433, "text": "So show her the progress first, and the reply after the check."}, {"t": 12.985, "d": 4.096, "text": "Set a step limit too, because the default is 10,007."}], "rule": ["warn", "Rule", "Set your own step limit on each run."]}, {"dur": 18.513, "beats": [{"t": 0.5, "d": 3.556, "text": "For one question with one answer, a simple agent is enough."}, {"t": 4.806, "d": 3.58, "text": "When a person must say yes, the thread waits in a database."}, {"t": 9.136, "d": 4.425, "text": "The library also hides work: here the check used another, smaller model."}, {"t": 14.311, "d": 2.903, "text": "The trace shows it, with one line for each node."}], "rule": ["next", "Key idea", "Use a graph for a wait, and read the trace."]}]} };
  window.LESSON_STAGE = keep;
})();
