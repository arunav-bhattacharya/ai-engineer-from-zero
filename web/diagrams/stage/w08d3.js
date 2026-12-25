/* w08d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d3 · The agent loop: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w08d3.tour.json). Your code is the hub: Max -(-V)-> Your code -(U)-> Model; Your code -(-U)-> the place `mid` -(-U)-> the place `far`.
   mid: the tools, the limits (step 5) or the check of the answer (step 6). far: the files of the app (steps 1, 2), the list of messages (step 4),
   the bills, or the tool results (step 6). Step 3 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of `far` above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], far: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'], seq: { x: -20, y: -200, w: 476, row: 36, gap: 24 } },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], far: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'], seq: { x: 0, y: -200, w: 352, row: 42, gap: 26 } }
  };
  var STEPS = ['One red test', 'One turn of the loop', 'The loop in code', 'The list grows', 'Four limits', 'A normal end, a wrong answer', 'When to use a loop', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al'], ['am', 'mf']], [['al'], ['am', 'mf'], ['mf', 'am', 'al']], [[], [], []], [['fa', 'al'], ['fa', 'al'], ['fa', 'al']], [['al'], ['am'], ['mf']], [['al', 'ca'], ['am', 'mf'], ['al', 'mf', 'ca']], [['ca', 'al'], ['am', 'mf'], ['al', 'am', 'mf']], [['am', 'mf'], ['am', 'mf'], ['al', 'am', 'mf']]];
  var HI = [[['cust'], ['llm'], ['mid']], [['llm'], ['mid'], ['llm']], [[], [], []], [['far'], ['far'], ['far']], [['llm'], ['mid'], ['mid']], [['llm'], ['mid'], ['far']], [['llm'], ['app'], ['llm', 'mid']], [['mid'], ['mid'], ['llm']]];
  var MID = ['tool', 'tool', '', '', 'gate', 'gate', 'tool', 'tool'], MIDN = ['Tools', 'read_file', '', '', 'Limits', 'Check', 'Tools', 'Lookups'], FARN = ['Files and tests', 'File: fees.py', '', 'Message list', 'Bills', 'Tool results', 'Files and tests', 'Bills'];

  // Step 3 is about the order of the calls: a sequence (flat, no floor)
  function loopSeq(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: [1, 3, 5][b], hot: [1, 3, 5][b], hiActors: [b < 2 ? 'llm' : 'max'],
      actors: [{ id: 'max', name: 'Max', mat: 'orange' }, { id: 'app', name: 'Your code', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 1, label: 'call 1' }, { at: 2, label: 'call 2' }, { at: 4, label: 'call 3' }],
      msgs: [{ from: 'max', to: 'app', text: 'the test is red' }, { from: 'llm', to: 'app', text: 'run the tests' },
        { from: 'app', to: 'llm', text: 'test: 1 is red', reply: true }, { from: 'llm', to: 'app', text: 'change line 2' },
        { from: 'app', to: 'llm', text: 'line 2 is changed', reply: true }, { from: 'app', to: 'max', text: 'the code is repaired', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 0) { go(0, 'q', 'req'); go(1, 'c', 'mine', 1000); }
    if (b === 1) { go(2, 'r', 'msg'); go(3, 'c', 'mine', 1000); }
    if (b === 2) { go(4, 'r', 'msg'); go(5, 'a', 'back', 1000); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram with three model calls. Max says that a test is red. The model asks your code to run the tests, and gets the red result. Then it asks for a change of line 2. In the third call it asks for nothing, and your code gives its text to Max.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 2) return loopSeq(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (phone && s === 3) F = Object.assign({}, F, { far: F.mid });   // phone: the list stands next to your code, on a straight arrow
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, docs = s < 2 || s === 3 || s === 5 || s === 6;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), far: g(docs ? 'docs' : 'vdb', 'far') };
    if (MID[s]) O.mid = g(MID[s], 'mid');
    var N = { app: s === 0 ? 'Coding agent' : 'Your code', cust: 'Max', llm: 'Model', mid: MIDN[s], far: FARN[s] };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid') + link('mf', 'mid', 'far') + (s === 3 ? link('fa', 'far', 'app') : '');
    var wrong = s === 4 || s === 5 && b < 2, mid = O.mid, far = O.far;
    var ents = (docs ? D.Docs({ x: far.x, y: far.y, count: s === 3 ? [1, 3, 5][b] : s === 1 ? 1 : s === 5 && at(2) ? 3 : 2, highlight: hi.far }) : D.Cylinder({ x: far.x, y: far.y, mat: 'purple', icon: 'database', highlight: hi.far })) +
      (!mid ? '' : MID[s] === 'gate' ? D.Gate({ x: mid.x, y: mid.y, state: s === 5 && at(2) || s === 4 && b === 0 ? 'open' : 'closed', highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = D.measure(text) * 11.5 * .9 / 10.5 + 16;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(O[k].x - (k === 'mid' && !phone ? 22 : 0), F.right - w / 2), y: k === 'far' ? O.far.y - 38 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'The late fee test is red. Repair the code.', 'ask', 0);
      if (at(1)) over += note('llm', 'picks the next step', 'violet', 1);
      if (at(2)) over += note('mid', 'run, read, change', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) { go('am', 'c', 'mine'); go('mf', 'c2', 'mine', { delay: 1000 }); }
    }
    if (s === 1) {
      over += b < 2 ? note('llm', 'asks for fees.py', 'violet', 0) : note('llm', 'reads the text', 'mint', 2);
      if (at(1)) over += note('app', 'opens the file', 'sand', 1);
      if (now(0)) go('al', 'c', 'mine', { back: true });
      if (now(1)) { go('am', 'c', 'mine'); go('mf', 'c2', 'mine', { delay: 1000 }); }
      if (now(2)) { go('mf', 'r', 'msg', { back: true }); go('am', 'r2', 'msg', { back: true, delay: 1000 }); go('al', 'r3', 'msg', { delay: 2000 }); }
    }
    if (s === 6) {
      over += note(b === 1 ? 'app' : 'llm', ['one call', 'fixed steps', 'a loop'][b], ['mint', 'violet', 'mint'][b], b);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); go('al', 'a', 'back', { back: true, delay: 2000 }); go('ca', 'a2', 'back', { back: true, delay: 3000 }); }
      if (now(1)) [0, 1, 2].forEach(function (i) { go('am', 'd' + i, 'mine', { delay: i * 500 }); go('mf', 'e' + i, 'mine', { delay: 1000 + i * 500 }); });
      if (now(2)) { go('al', 'c', 'mine', { back: true }); go('am', 'c1', 'mine', { delay: 1000 }); go('mf', 'c2', 'mine', { delay: 2000 }); go('mf', 'r', 'msg', { back: true, delay: 3000 }); go('am', 'r1', 'msg', { back: true, delay: 4000 }); go('al', 'r2', 'msg', { delay: 5000 }); }
    }
    if (s === 3) {
      over += note('far', ['1 message', '3 messages', '5 messages'][b], 'violet', b) + note('app', ['call 1', 'call 2', 'call 3'][b], 'plain', b) + note('llm', ['507 tokens', '680 tokens', '816 tokens'][b], b < 2 ? 'sand' : 'danger', b);
      go('fa', 'l', b ? 'heavy' : 'msg'); go('al', 'l2', b ? 'heavy' : 'msg', { delay: 1000 });
    }
    if (s === 4) {
      over += say(F.ask, 'One payment failed. How much is still due?', 'ask', -1) + note('llm', 'again and again', 'danger', 0);
      if (at(1)) over += note('mid', 'stop after 6 calls', 'mint', 1);
      if (at(2)) over += note('far', 'not read twice', 'sand', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('al', 'c' + i, 'mine', { back: true, delay: 500 * i }); });
      if (now(1)) go('am', 'x', 'poison');
    }
    if (s === 5) {
      over += say(F.ask, 'One payment failed. How much is still due?', 'ask', -1);
      over += b < 2 ? say(F.bot, '$500 is still due.', 'bad', 0) : say(F.bot, '$41.75 is still due.', 'good', 2);
      if (b < 2) over += note('llm', 'a normal end', 'sand', 0);
      if (b === 1) over += note('mid', '$500 is not there', 'danger', 1);
      if (at(2)) over += note('mid', '$41.75 is there', 'mint', 2) + note('far', 'now with the bill', 'mint', 2);
      if (now(0)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('am', 'x', 'req'); go('mf', 'x2', 'req', { delay: 1000 }); }
      if (now(2)) { go('al', 'c', 'mine', { back: true }); go('mf', 'r', 'msg', { back: true, delay: 1000 }); go('ca', 'a2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 7) {
      over += b < 2 ? note('mid', ['2 in a row', '13 in a row'][b], 'violet', b) + note('llm', ['18 of 20 right', '14 of 20 right'][b], ['mint', 'danger'][b], b) : note('mid', 'both in one step', 'mint', 2);
      var n = [2, 5, 2][b], gap = b === 2 ? 200 : 700;
      if (now(2)) { go('al', 'c', 'mine', { back: true }); go('al', 'c1', 'mine', { back: true, delay: 200 }); }
      for (var i = 0; i < n; i++) { go('am', 'd' + i, 'mine', { duration: 700, delay: i * gap + (b === 2 ? 1000 : 0) }); go('mf', 'e' + i, 'mine', { duration: 700, delay: 700 + i * gap + (b === 2 ? 1000 : 0) }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Max asks a coding agent to repair a red test. The model picks the steps, and the tools work on the files.', 'The model asks for a file. Your code reads it with a tool, and sends the text to the model.', '', 'Your code sends the list of messages to the model. The list has one, three and then five messages, and the last call has 816 tokens.',
        'The model asks for tools again and again. The limits in your code stop the run before the bills.', 'The model says 500 dollars. The check in your code does not find this amount in the tool results. After a second try, the answer is 41 dollars 75.', 'One call needs no tool, fixed steps run in your code, and a job with unknown steps needs the loop.',
        'With two lookups in a row, 18 of 20 answers are right. With thirteen lookups, 14 of 20 are right.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d3', title: 'The agent loop', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['stopped', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.813, "beats": [{"t": 0.5, "d": 5.037, "text": "Max sends one sentence to a coding agent: the test is red, repair the code."}, {"t": 6.287, "d": 4.049, "text": "Behind the agent stands a model, and it picks the next action each time."}, {"t": 11.086, "d": 4.427, "text": "The actions go through the tools of the agent to the files and the tests."}], "rule": ["insight", "Key idea", "Max gives the goal. The model picks the steps."]}, {"dur": 13.532, "beats": [{"t": 0.5, "d": 4.174, "text": "A request leaves the model, and it goes to your code, not to the file."}, {"t": 5.424, "d": 2.806, "text": "Your code uses a tool, and the tool reads the file."}, {"t": 8.98, "d": 3.252, "text": "The text of the file comes back, and your code sends it to the model."}], "rule": ["insight", "Remember", "The model never touches the file. Each request goes through your code."]}, {"dur": 16.028, "beats": [{"t": 0.5, "d": 3.949, "text": "First call: the model gets the task, and it asks for the tests."}, {"t": 5.199, "d": 4.239, "text": "Second call: it gets the red result, and it asks for a change."}, {"t": 10.188, "d": 4.539, "text": "Third call: it asks for nothing, so your code gives its text to Max."}], "rule": ["next", "Rule", "The loop ends when a reply has no request for a tool."]}, {"dur": 14.966, "beats": [{"t": 0.5, "d": 2.734, "text": "The first call sends only the question of Max."}, {"t": 3.984, "d": 4.142, "text": "The model keeps nothing, so the second call sends the full list again."}, {"t": 8.876, "d": 4.79, "text": "The third call sends even more: 816 tokens, and 2,003 for the run."}], "rule": ["insight", "Remember", "The list is the memory of the run. You pay for all of it in each call."]}, {"dur": 13.3, "beats": [{"t": 0.5, "d": 3.423, "text": "What if the model asks for tools again and again?"}, {"t": 4.673, "d": 4.383, "text": "Your code counts the calls, the tokens and the seconds, and it stops the run."}, {"t": 9.806, "d": 2.194, "text": "And the same lookup does not run a second time."}], "rule": ["tip", "Rule", "The limit max_tokens is for one reply. Write your own limits for the full run."]}, {"dur": 17.262, "beats": [{"t": 0.5, "d": 5.755, "text": "In the bill app, the model says that $500 is still due, and the run ends normally."}, {"t": 7.005, "d": 4.212, "text": "So your code looks for $500 in the tool results, and it is not there."}, {"t": 11.967, "d": 3.996, "text": "The code asks again, the model reads the bill, and the amount is right."}], "rule": ["warn", "The trap", "The word end_turn is about the model, not about the facts in its text."]}, {"dur": 16.144, "beats": [{"t": 0.5, "d": 4.7, "text": "One question about a text goes to the model and back, with no tool."}, {"t": 5.95, "d": 3.927, "text": "Fixed steps run in your code, and the model waits until a step needs it."}, {"t": 10.626, "d": 4.218, "text": "Only a job with unknown steps sends the model and the tools into a loop."}], "rule": ["tip", "Tip", "Start with one call. Add the loop when one call cannot do the job."]}, {"dur": 14.248, "beats": [{"t": 0.5, "d": 3.423, "text": "With 2 lookups in a row, 18 of 20 answers were right."}, {"t": 4.673, "d": 4.347, "text": "With 13 lookups, only 14 were right, because each step can go wrong."}, {"t": 9.769, "d": 3.179, "text": "So let the model ask for both payments in one step."}], "rule": ["next", "Rule", "A short run costs less and fails less."]}]} };
  window.LESSON_STAGE = keep;
})();
