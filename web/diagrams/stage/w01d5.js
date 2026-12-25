/* w01d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d5 · Agents in one picture: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w01d5.tour.json). The app is the hub: Nina -(-V)-> App -(U)-> Model; App -(-U)-> Tool -(-U)-> Payments.
   The place of the tool holds the check in step 5 and the MCP server in step 6. Step 3 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // mid: the place between the app and the payments. at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under a name.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], db: [-176, -105],
      chat: [62, -112], ide: [-176, 7], ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'], seq: { x: -20, y: -200, w: 476, row: 36, gap: 24 } },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], db: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'], seq: { x: 0, y: -200, w: 352, row: 42, gap: 26 },
      hub: { app: [126, 33], cust: [14, 89], mid: [0, -30], db: [-112, -86], chat: [112, -86], ide: [-126, 33] } }
  };
  var STEPS = ['A wrong yes', 'The model asks, code acts', 'A loop makes an agent', 'When you need no agent', 'The check is in code', 'One plug for many tools']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al', 'ca'], []], [['al'], ['al'], ['am', 'md']], [[], [], []], [['ca'], ['am', 'md'], ['al', 'ca']], [['ca'], ['al'], ['am']], [['cm', 'im'], ['am', 'cm', 'im'], ['md']]];
  var HI = [[['cust'], ['llm'], ['db']], [['mid'], ['llm'], ['mid']], [[], [], []], [['app'], ['mid'], ['llm']], [['cust'], ['llm'], ['mid']], [['chat', 'ide'], ['mid'], ['mid']]];

  // Step 3 is about the order of the turns: a sequence (flat, no floor)
  function loopSeq(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: [1, 3, 5][b], hot: [1, 3, 5][b], hiActors: [b < 2 ? 'llm' : 'nina'],
      actors: [{ id: 'nina', name: 'Nina', mat: 'orange' }, { id: 'app', name: 'Bill app', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 1, label: 'turn 1' }, { at: 2, label: 'turn 2' }, { at: 4, label: 'turn 3' }],
      msgs: [{ from: 'nina', to: 'app', text: 'did it go through?' }, { from: 'llm', to: 'app', text: 'list the payments' },
        { from: 'app', to: 'llm', text: 'newest: P-1003', reply: true }, { from: 'llm', to: 'app', text: 'status of P-1003' },
        { from: 'app', to: 'llm', text: 'failed: card expired', reply: true }, { from: 'app', to: 'nina', text: 'no, the card expired', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 0) { go(0, 'q', 'req'); go(1, 'c', 'mine', 1000); }
    if (b === 1) { go(2, 'r', 'msg'); go(3, 'c', 'mine', 1000); }
    if (b === 2) { go(4, 'r', 'msg'); go(5, 'a', 'back', 1000); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram with three turns. Nina asks. The model asks for the list of payments, and gets P-1003. It asks for the status of P-1003, and gets: failed, card expired. Then the app gives Nina the right answer.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 2) return loopSeq(b, F);
    var mcp = s === 5, H = mcp && F.hub || F, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](H[k][0], H[k][1], n); };
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), db: g('vdb', 'db') };
    if (mcp) { O.chat = g('app', 'chat'); O.ide = g('app', 'ide'); } else O.llm = g('model', 'llm');
    if (s > 0) O.mid = s === 4 ? g('gate', 'mid') : mcp ? g('socket', 'mid', 3) : g('tool', 'mid');
    var N = { app: mcp ? 'Bill app' : s === 3 || s === 1 ? 'Code of the app' : 'Bill app', cust: s === 4 ? 'A stranger' : 'Nina', llm: 'Model', db: 'Payments', chat: 'Chat app', ide: 'Code editor', mid: s === 4 ? 'Check in code' : mcp ? 'MCP server' : 'Tool' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid', s === 4 ? { heads: 'end' } : null) + link('md', 'mid', 'db', s === 4 ? { heads: 'end' } : null) + link('cm', 'chat', 'mid') + link('im', 'ide', 'mid');
    var wrong = s === 0 && at(1) || s === 4 && at(1), mid = O.mid;
    var ents = D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database' }) +
      (!mid ? '' : s === 4 ? D.Gate({ x: mid.x, y: mid.y, state: 'closed', highlight: hi.mid }) : mcp ? D.Socket({ x: mid.x, y: mid.y, ports: 3, highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid, enter: s === 1 && now(0) })) +
      (mcp ? D.App({ x: O.chat.x, y: O.chat.y, mat: 'green', highlight: hi.chat, enter: now(0) }) + D.App({ x: O.ide.x, y: O.ide.y, mat: 'orange', highlight: hi.ide, enter: now(0) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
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
      over += say(F.ask, 'Did my last payment go through?', 'ask', 0);
      if (at(1)) over += say(F.bot, 'Yes, it was processed successfully.', 'bad', 1);
      if (at(2)) over += note('db', 'failed an hour ago', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('mid', 'get_payment_status', 'violet', 0);
      if (at(1)) over += note('llm', 'only a request', 'sand', 1);
      if (at(2)) over += note('db', 'failed: card expired', 'mint', 2);
      if (now(0)) go('al', 't', 'msg');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) { go('am', 'c', 'mine'); go('md', 'c2', 'mine', { delay: 1000 }); go('md', 'r', 'msg', { back: true, delay: 2000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'Why did P-1003 fail?', 'ask', 0);
      if (at(1)) over += note('db', 'failed: card expired', 'violet', 1);
      if (at(2)) over += note('llm', 'one call, no loop', 'mint', 2) + say(F.bot, 'The card on P-1003 expired.', 'good', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('am', 'c', 'msg'); go('md', 'c2', 'msg', { delay: 1000 }); go('md', 'r', 'msg', { back: true, delay: 2000 }); }
      if (now(2)) { go('al', 'p', 'msg'); go('al', 'a', 'back', { back: true, delay: 1000 }); go('ca', 'a2', 'back', { back: true, delay: 2000 }); }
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
      ['Nina asks her bill app, and the model says yes, but the payment failed.', 'The model asks for a tool. The code of the app runs it, and gets the status of the payment.', '', 'The code looks up the status itself, and the model writes one sentence.', 'A stranger wants a refund. The model asks for it, and a check in the code stops it before the payments.', 'A chat app, a code editor and the bill app use the payments through one MCP server.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d5', title: 'Agents in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.285, "beats": [{"t": 0.5, "d": 4.681, "text": "Nina asks her bill app: did my last payment go through?"}, {"t": 5.931, "d": 3.55, "text": "The model says yes, because such a sentence usually fits."}, {"t": 10.231, "d": 3.753, "text": "But the payment failed an hour ago, and the model never saw it."}], "rule": ["warn", "The trap", "A guess about live data sounds sure, and it is often wrong."]}, {"dur": 13.629, "beats": [{"t": 0.5, "d": 3.752, "text": "So the app tells the model about a tool that can look up a payment."}, {"t": 5.002, "d": 3.688, "text": "The model writes a request for this tool, and it runs nothing itself."}, {"t": 9.441, "d": 2.888, "text": "The code runs the tool, and it brings back the fact."}], "rule": ["insight", "Key idea", "The model only writes a request. Your code decides what runs."]}, {"dur": 15.947, "beats": [{"t": 0.5, "d": 4.313, "text": "Nina asks again, and the model first wants the list of her payments."}, {"t": 5.563, "d": 4.889, "text": "The newest one is P-1003, so the model asks for its status next."}, {"t": 11.202, "d": 3.444, "text": "Now it has the fact, and the loop ends with the right answer."}], "rule": ["tip", "Tip", "Set a step limit. A confused model can ask for the same tool again and again."]}, {"dur": 14.313, "beats": [{"t": 0.5, "d": 3.555, "text": "Sometimes the code knows every step before Nina asks."}, {"t": 4.805, "d": 4.223, "text": "It finds the payment ID in her question, and looks up the status."}, {"t": 9.778, "d": 3.235, "text": "Then the model writes one sentence, and no loop is needed."}], "rule": ["tip", "Quick test", "If you can draw the flowchart first, write a workflow."]}, {"dur": 13.003, "beats": [{"t": 0.5, "d": 3.788, "text": "Then a stranger wants $5,000 back for the payment of another customer."}, {"t": 5.038, "d": 3.005, "text": "The model believes the stranger, and it asks for the refund."}, {"t": 8.793, "d": 2.909, "text": "But the code checks the owner of the payment, and it says no."}], "rule": ["warn", "Rule", "Check permissions in code, never in the prompt."]}, {"dur": 13.27, "beats": [{"t": 0.5, "d": 3.357, "text": "Later, a chat app and a code editor want the same tools."}, {"t": 4.607, "d": 3.829, "text": "One MCP server now offers the tools to all three apps."}, {"t": 9.186, "d": 2.785, "text": "And the check in the code still decides who gets money back."}], "rule": ["next", "Rule", "MCP only moves messages. The permission checks stay in your code."]}]} };
  window.LESSON_STAGE = keep;
})();
