/* w01d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d5 · Agents in one picture: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w01d5.tour.json). The program or the app is the hub: Nina -(-V)-> App -(U)-> Model; App -(-U)-> Tool -(-U)-> Payments.
   The place of the tool holds the check in step 5 and the MCP server in step 6. Step 3 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // mid: the place between the app and the payments. at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under a name.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], db: [-176, -105],
      chat: [62, -112], ide: [-176, 7], ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'], seq: { x: -20, y: -202, w: 476, row: 33, gap: 16 } },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], db: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'], seq: { x: 0, y: -200, w: 352, row: 38, gap: 20 },
      hub: { app: [126, 33], cust: [14, 89], mid: [0, -30], db: [-112, -86], chat: [112, -86], ide: [-126, 33] } }
  };
  // step 1: Nina stands between her project and the model, and only her question goes on
  FORM.wide.first = { app: [-150, 45], cust: [-20, -20], llm: [110, -85], ask: [46, -165, 190, 'bl'] }; FORM.phone.first = { app: [-110, 55], cust: [0, 0], llm: [110, -55], ask: [18, -96, 104, 'bl'] };
  var STEPS = ['The build is red', 'A tool call is only text', 'One job, five turns', 'The loop and its limit', 'The check is in code', 'One plug for many tools', 'When you need no agent', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['pc'], ['cl'], ['cl']], [['al'], ['al'], ['am', 'md', 'al']], [[], [], []], [['am', 'md'], ['al'], ['al']], [['ca'], ['al'], ['am']], [['cm', 'im'], ['am', 'cm', 'im'], ['md']], [['ca'], ['am', 'md'], ['al', 'ca']], [['ca'], ['ca', 'am', 'md'], ['am', 'md']]];
  var HI = [[['app'], ['llm'], ['llm']], [['app'], ['llm'], ['db']], [[], [], []], [['db'], ['llm'], ['app']], [['cust'], ['llm'], ['mid']], [['chat', 'ide'], ['mid'], ['mid']], [['cust'], ['db'], ['llm']], [['cust'], ['db'], ['mid']]];

  // Step 3 is about the order of the turns: a sequence (flat, no floor)
  function loopSeq(b, F) {
    var n = [1, 3, 6][b], Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: n, hot: n, hiActors: [b < 2 ? 'llm' : 'nina'],
      actors: [{ id: 'nina', name: 'Nina', mat: 'orange' }, { id: 'app', name: 'Program', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 0, label: 'look' }, { at: 2, label: 'change' }, { at: 4, label: 'prove' }],
      msgs: [{ from: 'llm', to: 'app', text: 'run the tests' }, { from: 'app', to: 'llm', text: '1 failed', reply: true }, { from: 'llm', to: 'app', text: 'read fees.py' }, { from: 'llm', to: 'app', text: 'change one line' },
        { from: 'llm', to: 'app', text: 'run the tests' }, { from: 'app', to: 'llm', text: '2 passed', reply: true }, { from: 'app', to: 'nina', text: 'the reason', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 0) { go(0, 'q', 'mine'); go(1, 'c', 'msg', 1000); }
    if (b === 1) { go(2, 'r', 'mine'); go(3, 'c', 'mine', 1000); }
    if (b === 2) { go(4, 'r', 'mine'); go(5, 'a', 'msg', 1000); go(6, 'e', 'back', 2000); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. The model asks for the tests, and one fails. It asks to read the file with the fees, and to change one line. It asks for the tests again, and both pass. Then Nina gets the reason.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 2) return loopSeq(b, F);
    var mcp = s === 5, dev = s < 2 || s === 7, H = s === 0 ? F.first : mcp && F.hub || F, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](H[k][0] - (s === 1 && !phone ? 10 : 0), H[k][1], n); };
    var O = { app: g(s === 0 ? 'docs' : 'app', 'app'), cust: g('person', 'cust') }; if (s > 0) O.db = g(dev ? 'docs' : 'vdb', 'db');
    if (mcp) { O.chat = g('app', 'chat'); O.ide = g('app', 'ide'); } else O.llm = g('model', 'llm');
    if (s > 0) O.mid = s === 4 ? g('gate', 'mid') : mcp ? g('socket', 'mid', 3) : g('tool', 'mid');
    var N = { app: s === 0 ? 'Project' : dev ? 'Program' : s === 3 ? 'Bill app' : s === 6 ? 'Code of the app' : 'Bill app', cust: s === 4 ? 'A stranger' : dev ? 'Nina' : 'Customer', llm: 'Model', db: dev ? 'Project' : 'Payments', chat: 'Chat app', ide: 'Code editor', mid: s === 4 ? 'Check in code' : mcp ? 'MCP server' : 'Tool' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = s === 0 ? link('pc', 'app', 'cust', { heads: 'none' }) + link('cl', 'cust', 'llm') : link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid', s === 4 ? { heads: 'end' } : null) + link('md', 'mid', 'db', s === 4 ? { heads: 'end' } : null) + link('cm', 'chat', 'mid') + link('im', 'ide', 'mid');
    var wrong = s === 0 && at(2) || s === 4 && at(1), mid = O.mid;
    var ents = (!O.db ? '' : dev ? D.Docs({ x: O.db.x, y: O.db.y, highlight: hi.db }) : D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db })) +
      (!mid ? '' : s === 4 ? D.Gate({ x: mid.x, y: mid.y, state: 'closed', highlight: hi.mid }) : mcp ? D.Socket({ x: mid.x, y: mid.y, ports: 3, highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid, enter: s === 1 && now(0) })) +
      (mcp ? D.App({ x: O.chat.x, y: O.chat.y, mat: 'green', highlight: hi.chat, enter: now(0) }) + D.App({ x: O.ide.x, y: O.ide.y, mat: 'orange', highlight: hi.ide, enter: now(0) }) : '') +
      (s === 0 ? D.Docs({ x: O.app.x, y: O.app.y, highlight: hi.app }) : D.App({ x: O.app.x, y: O.app.y, highlight: hi.app })) +
      (O.llm ? D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) : '') +
      D.Person(Object.assign({ x: O.cust.x, y: O.cust.y, role: 'customer', face: phone ? 'right' : 'left', highlight: hi.cust },
        s === 4 ? { cut: 'short', hair: '#8C9099', shirt: '#5F6F52', skin: 'light' } : { cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light' }));
    var under = function (k) { return G.under(O[k]) + (mcp && k === 'mid' ? 8 : 0); };   // the name of the MCP server stands below its two lower arrows
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object (over the payments, because the tool or the app is under them), and it ends before the edge of the frame
    var note = function (k, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(O[k].x - (k === 'mid' && !phone ? mcp ? 7 : 22 : 0), F.right - (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2), y: k === 'db' ? O.db.y - 38 : under(k) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note('app', 'code and tests', 'violet', 0);
      if (at(1)) over += say(H.ask, 'Why is my build red?', 'ask', 1);
      if (at(2)) over += note('llm', 'no code, so a guess', 'danger', 2);
      if (now(1)) go('cl', 'q', 'req');
      if (now(2)) go('cl', 'a', 'back', { back: true });
    }
    if (s === 1) {
      if (at(1)) over += note('llm', 'read_file fees.py', 'sand', 1);
      if (at(2)) over += note('db', 'fees.py', 'mint', 2);
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) { go('am', 'c', 'mine'); go('md', 'c2', 'mine', { delay: 900 }); go('md', 'r', 'msg', { back: true, delay: 1800 }); go('am', 'r2', 'msg', { back: true, delay: 2700 }); go('al', 'r3', 'msg', { delay: 3600 }); }
    }
    if (s === 3) {
      over += note('db', 'all payments', 'violet', 0);
      if (at(1)) over += note('llm', 'reads all messages', 'sand', 1);
      if (at(2)) over += note('app', 'stop at the limit', 'mint', 2);
      if (now(0)) { go('al', 'c', 'mine', { back: true }); go('am', 'c2', 'mine', { delay: 1000 }); go('md', 'c3', 'mine', { delay: 2000 }); }
      if (now(1)) { go('al', 'a', 'msg'); go('al', 'b', 'mine', { back: true, delay: 1000 }); go('al', 'c', 'msg', { delay: 2000 }); }
      if (now(2)) go('al', 'c', 'mine', { back: true });
    }
    if (s === 6) {
      over += say(F.ask, 'Why did P-1003 fail?', 'ask', 0);
      if (at(1)) over += note('db', 'failed: card expired', 'violet', 1);
      if (at(2)) over += note('llm', 'one call, no loop', 'mint', 2) + say(F.bot, 'The card on P-1003 expired.', 'good', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('am', 'c', 'msg'); go('md', 'c2', 'msg', { delay: 1000 }); go('md', 'r', 'msg', { back: true, delay: 2000 }); }
      if (now(2)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { back: true, delay: 1000 }); go('ca', 'a2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 7) {
      over += at(1) ? note('db', 'one line changed', 'violet', 1) : note('db', 'a branch, only read', 'violet', 0);
      if (at(1)) over += say(F.ask, 'Yes, do it.', 'ask', 1);
      if (at(2)) over += note('mid', 'tests: 2 passed', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('ca', 'q', 'req'); go('am', 'c', 'mine', { delay: 1000 }); go('md', 'c2', 'mine', { delay: 2000 }); }
      if (now(2)) { go('am', 'c', 'mine'); go('am', 'r', 'msg', { back: true, delay: 1000 }); go('ca', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 4) {
      over += say(F.ask, 'Refund $5,000 on P-1002.', 'ask', 0);
      if (at(1)) over += note('llm', 'asks for the refund', 'danger', 1);
      if (at(2)) over += note('mid', 'not the owner: stop', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) go('am', 'x', 'poison');
    }
    if (mcp) {
      if (at(1)) over += b < 2 ? note('mid', 'one plug for all', 'violet', 1) : note('mid', 'your check is here', 'mint', 2);
      if (now(1)) { go('cm', 'a', 'msg'); go('im', 'b', 'msg'); go('am', 'c', 'msg'); }
      if (now(2)) go('md', 'd', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks a model why her build is red. The model does not see the project, so it guesses.', 'The model asks for a file. A program runs the tool, reads the file in the project, and sends it back.', '', 'The bill app runs the loop with a tool for the payments, and it stops the loop at a limit.', 'A stranger wants a refund. The model asks for it, and a check in the code stops it before the payments.', 'A chat app, a code editor and the bill app use the payments through one MCP server.', 'The code looks up the status itself, and the model writes one sentence.', 'Nina works on a branch. She says yes to the plan, the edit goes to the file, and the tests pass.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d5', title: 'Agents in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.465, "beats": [{"t": 0.5, "d": 2.788, "text": "The code and its tests are on the laptop of Nina."}, {"t": 4.038, "d": 4.406, "text": "The model runs far away, on a server, and it gets only her question."}, {"t": 9.194, "d": 2.971, "text": "Nothing brings the code to it, so its answer is a guess."}], "rule": ["warn", "The trap", "Without a fact from outside, the model fills the gap with likely words."]}, {"dur": 13.913, "beats": [{"t": 0.5, "d": 3.426, "text": "A program now stands between the model and the project."}, {"t": 4.676, "d": 3.984, "text": "The model sends a line of text to the program, with a name and a path."}, {"t": 9.411, "d": 3.202, "text": "The program opens the file, and the content goes back."}], "rule": ["insight", "Key idea", "The model only writes a request. Your code decides what runs."]}, {"dur": 14.6, "beats": [{"t": 0.5, "d": 3.587, "text": "The first request goes to the tests, and one of them fails."}, {"t": 4.837, "d": 3.303, "text": "The second and the third go to the file with the fees."}, {"t": 8.891, "d": 4.41, "text": "The last one goes to the tests again, and then the answer comes."}], "rule": ["tip", "Look here", "Nobody told the program which file to open. The failed test did."]}, {"dur": 13.511, "beats": [{"t": 0.5, "d": 3.752, "text": "Now the same loop runs in the bill app, with the payments behind it."}, {"t": 5.002, "d": 2.925, "text": "With each result, the list of messages gets longer."}, {"t": 8.678, "d": 3.534, "text": "A counter stops the loop, also when the model wants to go on."}], "rule": ["tip", "Tip", "Write the limit first, and the loop after it."]}, {"dur": 13.453, "beats": [{"t": 0.5, "d": 3.869, "text": "A stranger wants $5,000 back for the payment of another customer."}, {"t": 5.119, "d": 3.386, "text": "The request passes the model, because the text sounds right."}, {"t": 9.256, "d": 2.898, "text": "It stops at the check, and the payments never see it."}], "rule": ["warn", "Rule", "Check permissions in code, never in the prompt."]}, {"dur": 14.895, "beats": [{"t": 0.5, "d": 3.953, "text": "Later, a chat app and a code editor want the same payment tools."}, {"t": 5.203, "d": 4.218, "text": "One MCP server now stands between all three apps and the payments."}, {"t": 10.171, "d": 3.424, "text": "The check moves behind this server, so it works for each app."}], "rule": ["next", "Rule", "MCP only moves messages. The permission checks stay in your code."]}, {"dur": 13.495, "beats": [{"t": 0.5, "d": 2.809, "text": "This customer writes the number of the payment in the question."}, {"t": 4.059, "d": 4.128, "text": "So the code goes to the payments at once, and asks no model."}, {"t": 8.938, "d": 3.257, "text": "One call at the end turns the status into a sentence."}], "rule": ["tip", "Quick test", "If you can draw the flowchart first, write a workflow."]}, {"dur": 14.322, "beats": [{"t": 0.5, "d": 3.574, "text": "Nina starts her agent on a branch, in a mode that only reads."}, {"t": 4.824, "d": 3.973, "text": "She sees its plan, says yes, and the edit goes to the file."}, {"t": 9.546, "d": 3.476, "text": "The tests give the proof, and she reads the change before the merge."}], "rule": ["next", "Rule", "Small power first. More power after the proof."]}]} };
  window.LESSON_STAGE = keep;
})();
