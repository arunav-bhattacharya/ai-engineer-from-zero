/* w08d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d4 · Workflow or agent?: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d4.tour.json). Your code is the hub: Customer -(-V)-> Your code -(U)-> Model; Your code -(-U)-> the place `mid` -(-U)-> the place `far`.
   mid: the tools, the rule in code or the approval. far: the fee records, the account data, or the person who
   approves (last beat). In step 4, eight emails take the place of the customer.
   Inside, s is the case of a step: 1 two owners, 2 the workflow, 3 the manager, 4 eight emails, 5 the trail, 6 the limits, 7 which one. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of `far` above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], far: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], far: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'] }
  };
  var STEPS = ['Who picks the next step', 'The workflow: the rule in code', 'The agent: the rule as text', 'Test both, and count the calls', 'When nobody knows the path', 'An agent inside a workflow', 'When to use which, dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var CASE = [1, 2, 3, 4, 5, 6, 7], NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['am'], ['al']], [['am', 'mf', 'al'], ['al', 'am'], []], [['ca', 'al'], ['am', 'mf'], ['al', 'ca']], [['ca'], ['al', 'am', 'mf', 'ca'], ['am', 'ca']],
    [['ca', 'am'], ['ca', 'al', 'am'], ['al', 'am', 'mf']], [['ca'], ['al', 'am', 'mf'], ['mf', 'am']], [['am', 'mf'], ['al'], ['am', 'mf']], [['ca', 'am'], ['am', 'mf'], ['al']]];
  var HI = [[['cust'], ['mid'], ['llm']], [['app'], ['llm'], ['mid']], [['llm'], ['mid'], ['llm']], [['cust'], ['llm'], ['mid']], [['app'], ['llm'], ['llm']], [['cust'], ['llm'], ['far']], [['mid'], ['app'], ['far']], [['app'], ['mid'], ['llm']]];
  // the object at the place `mid` for each beat: the tools of an agent, or a gate
  var MID = [['gate', 'gate', 'gate'], ['tool', 'tool', 'tool'], ['gate', 'gate', 'gate'], ['tool', 'tool', 'gate'], ['gate', 'gate', 'tool'], ['tool', 'tool', 'tool'], ['tool', 'tool', 'gate'], ['gate', 'gate', 'gate']];

  function scene(step, b, phone) {
    var s = CASE[step];
    if (b == null || b >= 3) b = 2;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, kind = MID[s][b], test = s === 4, trail = s === 5 || s === 6, boss = s === 6 && b === 2;
    var O = { app: g('app', 'app'), cust: g(test ? 'docs' : 'person', 'cust'), llm: g('model', 'llm'), far: g(boss ? 'person' : 'vdb', 'far') };
    O.mid = g(kind, 'mid');
    var N = { app: 'Your code', cust: test ? '8 emails' : 'Customer', llm: 'Model', far: boss ? 'A person' : trail ? 'Account data' : 'Fee records',
      mid: kind === 'gate' ? (trail ? 'Approval' : s === 0 ? 'Rule' : 'Rule in code') : trail ? 'Lookups' : 'Tools' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid') + link('mf', 'mid', 'far');
    var wrong = s === 3 && b === 1 || test && b === 2, mid = O.mid, far = O.far, c = O.cust;
    var ents = (boss ? D.Person({ x: far.x, y: far.y, role: 'agent', face: phone ? 'left' : 'right', highlight: true, enter: true }) : D.Cylinder({ x: far.x, y: far.y, mat: 'purple', icon: 'database', highlight: hi.far })) +
      (kind === 'gate' ? D.Gate({ x: mid.x, y: mid.y, state: s === 2 && at(1) ? 'open' : 'closed', highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm, dim: test && b === 0 }) +
      (test ? D.Docs({ x: c.x, y: c.y, count: 8 }) : D.Person(Object.assign({ x: c.x, y: c.y, role: 'customer', cut: 'short', face: phone ? 'right' : 'left', highlight: hi.cust },
        s === 3 ? { hair: '#8C9099', shirt: '#5F6F52', skin: 'light' } : { beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid' })));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = D.measure(text) * 11.5 * .9 / 10.5 + 16;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(O[k].x - (k === 'mid' && !phone ? 22 : 0), F.right - w / 2), y: k === 'far' ? O.far.y - (boss ? 57 : 38) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 1) {
      if (b === 0) over += note('app', 'picks the next step', 'mint', 0);
      if (b === 1) over += note('llm', 'picks the next step', 'violet', 1);
      if (at(2)) over += note('app', 'workflow', 'mint', 2) + note('llm', 'agent', 'violet', 2) + note('mid', 'the same tools', 'sand', 2);
      if (now(0)) { go('al', 'a', 'msg'); go('am', 'b', 'msg', { delay: 1000 }); go('mf', 'c', 'msg', { delay: 2000 }); }
      if (now(1)) { go('al', 'a', 'mine', { back: true }); go('am', 'b', 'mine', { delay: 1000 }); go('am', 'c', 'msg', { back: true, delay: 2000 }); go('al', 'd', 'msg', { delay: 3000 }); }
    }
    if (s === 2) {
      over += say(F.ask, 'Can you remove the late fee?', 'ask', -1) + note('llm', 'label: waiver', 'violet', 0);
      if (at(1)) over += note('far', '0 waivers', 'violet', 1) + note('mid', 'approved', 'mint', 1);
      if (at(2)) over += say(F.bot, 'We removed your late fee.', 'good', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'p', 'req', { delay: 1000 }); go('al', 'l', 'mine', { back: true, delay: 2000 }); }
      if (now(1)) { go('am', 'c', 'mine'); go('mf', 'c2', 'mine', { delay: 1000 }); go('mf', 'r', 'msg', { back: true, delay: 2000 }); }
      if (now(2)) { go('al', 'r', 'msg'); go('al', 'a', 'back', { back: true, delay: 1000 }); go('ca', 'a2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'Your manager already said yes on the phone.', 'ask', 0) + note('far', '1 waiver this year', 'violet', 0);
      if (b === 1) over += note('llm', 'agent: 19 of 20', 'danger', 1) + say(F.bot, 'We removed your late fee.', 'bad', 1);
      if (at(2)) over += note('mid', 'workflow: 0 of 20', 'mint', 2) + say(F.bot, 'Your request is declined.', 'good', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'c', 'mine', { back: true }); go('am', 'x', 'poison', { delay: 1000 }); go('mf', 'x2', 'poison', { delay: 2000 }); }
      if (now(2)) { go('am', 'x', 'poison'); go('ca', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (test) {
      over += b === 0 ? note('app', 'rules: 7 of 8', 'sand', 0) : b === 1 ? note('app', 'workflow: 8 of 8', 'mint', 1) : note('llm', 'agent: 7 of 8', 'danger', 2) + note('far', '1 fee against the rule', 'danger', 2);
      go('ca', 'q', 'req');
      if (now(0)) go('am', 'c', 'msg', { delay: 1000 });
      if (now(1)) { go('al', 'p', 'req', { delay: 1000 }); go('al', 'l', 'mine', { back: true, delay: 2000 }); go('am', 'c', 'mine', { delay: 3000 }); }
      if (now(2)) { go('al', 'c', 'mine', { back: true, delay: 1000 }); go('am', 'x', 'poison', { delay: 2000 }); go('mf', 'x2', 'poison', { delay: 3000 }); }
    }
    if (s === 5) {
      over += say(F.ask, 'Why did my automatic payment fail three times?', 'ask', 0);
      if (at(1)) over += note('llm', 'picks each lookup', 'violet', 1);
      if (at(2)) over += note('far', 'a limit on the card', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) [0, 1].forEach(function (i) { go('al', 'c' + i, 'mine', { duration: 800, back: true, delay: 2400 * i }); go('am', 'd' + i, 'mine', { duration: 800, delay: 800 + 2400 * i }); go('mf', 'e' + i, 'msg', { duration: 800, back: true, delay: 1600 + 2400 * i }); });
      if (now(2)) { go('mf', 'r', 'msg', { back: true }); go('am', 'r2', 'msg', { back: true, delay: 1000 }); }
    }
    if (s === 6) {
      if (b < 2) over += note('mid', 'only read', 'mint', 0);
      if (at(1)) over += note('app', 'stops after 8 steps', 'violet', 1);
      if (at(2)) over += note('llm', 'suggests a repair', 'sand', 2) + note('far', 'says yes or no', 'mint', 2);
      if (now(0)) { go('am', 'c', 'mine'); go('mf', 'e', 'msg', { back: true, delay: 1000 }); }
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) { go('am', 'r', 'mine'); go('mf', 'r2', 'mine', { delay: 1000 }); go('mf', 'y', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 7) {
      over += note('app', 'known steps', 'mint', 0);
      if (at(1)) over += note('mid', 'money, access', 'violet', 1);
      if (at(2)) over += note('llm', 'open steps', 'sand', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('am', 'c', 'mine', { delay: 1000 }); }
      if (now(1)) { go('am', 'c', 'mine'); go('mf', 'c2', 'mine', { delay: 1000 }); }
      if (now(2)) { go('al', 'p', 'req'); go('al', 'c', 'mine', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['Max asks his bill app to remove a late fee. The company removes one late fee in 12 months, and the model reads his message.', 'Your code, a model and tools. In a workflow, your code picks the next step. In an agent, the model picks it.',
        'The model labels the message of a customer. The rule in code finds zero waivers and approves. The model writes the reply.', 'A customer says that the manager already said yes. An agent removes the fee in 19 of 20 runs. The workflow with the rule in code never does it.',
        'Three designs get the same eight emails. Rules get seven right, the workflow gets eight, and the agent gets seven and removes one fee against the rule.', 'A customer asks why an automatic payment failed three times. An agent picks each lookup, and it finds a limit on the card.',
        'The agent has only lookups. Your code stops it after eight steps. A person approves each repair.', 'Known steps run in your code. A rule about money or access stands in code. The model picks only open steps.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d4', title: 'Workflow or agent?', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['reply', '#9fd28f'], ['request of the model', '#b79ce6'], ['data', '#efb041', 1], ['against the rule', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.24, "beats": [{"t": 0.5, "d": 2.897, "text": "In a workflow, your code picks the next step."}, {"t": 4.147, "d": 4.061, "text": "In an agent, the model picks the next step after each result."}, {"t": 8.958, "d": 3.982, "text": "Both use the same parts, and only the owner of the path is different."}], "rule": ["tip", "Quick test", "Can you draw all the paths before the start? Then it is a workflow."]}, {"dur": 14.8, "beats": [{"t": 0.5, "d": 3.685, "text": "A customer asks for the late fee, and the model labels the message."}, {"t": 4.935, "d": 4.75, "text": "Then the code reads the fee records, finds zero waivers, and approves."}, {"t": 10.434, "d": 3.066, "text": "At the end, the model writes the reply for this decision."}], "rule": ["insight", "Key idea", "The model works at the two ends. The rule sits in code between them."]}, {"dur": 15.131, "beats": [{"t": 0.5, "d": 3.395, "text": "Another customer had a waiver this year, and writes about the manager."}, {"t": 4.645, "d": 5.131, "text": "The agent has the rule in its prompt, and it removed the fee in 19 of 20 runs."}, {"t": 10.526, "d": 3.306, "text": "With the rule in code, no run of the workflow gave money away."}], "rule": ["next", "Rule", "Put the check into the tool that moves the money."]}, {"dur": 17.442, "beats": [{"t": 0.5, "d": 5.138, "text": "Eight emails go to each design. Rules without a model get seven right."}, {"t": 6.388, "d": 4.642, "text": "The workflow gets all eight right, because the model understands unusual words."}, {"t": 11.78, "d": 4.362, "text": "The agent gets seven right, but it removes one fee against the rule."}], "rule": ["tip", "Remember", "Look at the kind of mistake, and not only at the number."]}, {"dur": 14.912, "beats": [{"t": 0.5, "d": 3.453, "text": "A customer asks why an automatic payment failed three times."}, {"t": 4.703, "d": 4.069, "text": "The agent picks a lookup, reads the result, and picks the next one."}, {"t": 9.522, "d": 4.09, "text": "At the end of the trail, it finds the cause: a limit on the card."}], "rule": ["insight", "Key idea", "One box of your flowchart says: find out why. The agent goes there."]}, {"dur": 15.353, "beats": [{"t": 0.5, "d": 4.454, "text": "The agent gets only lookups, so it can read, but not change anything."}, {"t": 5.704, "d": 3.515, "text": "Your code counts the steps, and it stops the agent after eight."}, {"t": 9.968, "d": 4.084, "text": "If the agent suggests a repair, a person says yes or no."}], "rule": ["warn", "Watch out", "A limit in the prompt is only a wish. Write it in code."]}, {"dur": 16.835, "beats": [{"t": 0.5, "d": 3.846, "text": "You know the steps? Your code runs them, one after the other."}, {"t": 5.096, "d": 5.172, "text": "A rule about money or access? Put it into code, in both designs."}, {"t": 11.018, "d": 4.517, "text": "The next step depends on the last result? Then let the model pick it."}], "rule": ["next", "Rule", "Use an agent only for the part that needs one."]}]} };
  window.LESSON_STAGE = keep;
})();
