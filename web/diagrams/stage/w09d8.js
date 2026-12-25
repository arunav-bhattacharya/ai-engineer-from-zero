/* w09d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d8 · Multi-agent frameworks: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d8.tour.json). Your code is the hub: Customer -(-V)-> Your code -(U)-> the pay tool; the place `mid` -(U)-> Your code. The clerk and the planner work at `mid`:
   framework, tasks, shared chat, proposal. In step 7 one agent stands there. Step 6 has the customer in the middle and four builds around. DRAW gives the drawing of each step. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // four: the places of step 5. ask: the bubble of the customer, [x, y, wrap width, tail]. A note stands under the name of its object; other places are in note().
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], left: -258, right: 218, code: [34, 0], nina: [146, -56], pay: [146, 56], mid: [-64, -49], clerk: [-176, -105], plan: [-176, 7],
      four: { nina: [-20, -42], loop: [-160, -112], graph: [120, -112], crew: [-160, 28], chat: [120, 28] }, ask: [92, -178, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], left: -174, right: 174, code: [42, -1], nina: [-98, 69], pay: [126, 41], mid: [-56, -50], clerk: [-126, -85], plan: [98, -127],
      four: { nina: [0, -8], loop: [-126, -71], graph: [126, -71], crew: [-126, 55], chat: [126, 55] }, ask: [36, 132, 150, 'tl'] }
  };
  var STEPS = ['A team for one bill', 'CrewAI: tasks in order', 'A group chat takes turns', 'Each agent reads everything again', 'Your code keeps the money', 'One job, four builds', 'When one agent is better', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4, 3, 3], DRAW = [0, 1, 2, 2, 3, 4, 5, 3], SEND = 3, HABIT = 7;
  var HOT = [[['nc'], ['km', 'pm'], ['mc']], [[], ['km'], ['pm', 'mc']], [[], ['km', 'pm'], ['mc']], [['nc', 'km'], ['pm'], ['km']], [['km', 'pm'], ['mc', 'nc'], ['cp'], ['mc']], [['n1'], ['n2'], ['n3', 'n4'], ['n3']], [['km', 'mc'], ['pm'], ['pm']], [['km', 'pm'], ['pm'], ['cp']]];
  var HI = [[['nina'], ['clerk', 'plan'], ['mid']], [['mid'], ['clerk'], ['plan']], [['mid'], ['clerk', 'plan'], ['mid']], [['clerk'], ['plan'], ['mid']], [['clerk', 'plan'], ['code'], ['pay'], ['code']], [['loop'], ['graph'], ['crew', 'chat'], ['crew']], [['mid'], ['plan'], ['plan']], [['clerk', 'plan'], ['plan'], ['pay']]];
  var MID = ['Framework', 'Tasks', 'Shared chat', 'Proposal', '', 'One agent'], KIND = ['signpost', 'form', 'ledger', 'form', '', 'person'];
  var row = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var no = s, send = s === SEND, habit = s === HABIT; s = DRAW[s];
    var F = FORM[phone ? 'phone' : 'wide'], four = s === 4, one = s === 5, H = four ? F.four : F, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[no][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](H[k][0], H[k][1]); }, none = s === 3 && !habit && at(3);
    var O = { nina: g('person', 'nina') };
    if (four) { O.loop = g('person', 'loop'); O.graph = g('gate', 'graph'); O.crew = g('form', 'crew'); O.chat = g('ledger', 'chat'); }
    else { O.code = g('app', 'code'); O.pay = g('tool', 'pay'); O.mid = g(KIND[s], 'mid'); O.clerk = g(one ? 'tool' : 'person', 'clerk'); O.plan = g('person', 'plan'); }
    var N = { nina: 'Customer', code: 'Your code', pay: 'Pay tool', mid: MID[s], clerk: one ? 'Read tool' : 'Clerk', plan: one ? 'Second agent' : 'Planner', loop: 'Your loop', graph: 'LangGraph', crew: 'CrewAI crew', chat: 'Group chat' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[no][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('nc', 'nina', 'code', 'both') + link('cp', 'code', 'pay') + link('mc', 'mid', 'code') + link('km', 'clerk', 'mid', 'both') + link('pm', 'plan', 'mid', 'both') +
      link('n1', 'nina', 'loop') + link('n2', 'nina', 'graph') + link('n3', 'nina', 'crew') + link('n4', 'nina', 'chat');
    var bot = function (k, face, o) { return D.Person(Object.assign({ x: O[k].x, y: O[k].y, role: 'bot', face: face, highlight: hi[k] }, o || {})); };
    var nina = D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.nina });
    var tasks = [row('clerk', s === 1 && at(1) ? 'ok' : null), row('planner', s === 1 && at(2) ? 'ok' : null)], prop = none ? [row('NONE', 'bad'), row('$?', 'bad')] : [row('power', at(1) ? 'ok' : null), row('$84.20', at(1) ? 'ok' : null)];
    var m = O.mid, mid = !m ? '' : s === 0 ? D.Signpost({ x: m.x, y: m.y, arms: [{ dir: 'V', label: 'next' }, { dir: 'U', label: 'stop', on: at(2) }], highlight: hi.mid }) :
      s === 2 ? D.Ledger({ x: m.x, y: m.y, rows: send ? [1, 3, 6][b] : [2, 4, 6][b], highlight: hi.mid }) : one ? bot('mid', 'right') : D.Form({ x: m.x, y: m.y, rows: s === 1 ? tasks : prop, highlight: hi.mid });
    var ents = four ? bot('loop', 'right') + D.Gate({ x: O.graph.x, y: O.graph.y, state: 'closed', highlight: hi.graph }) + nina + D.Form({ x: O.crew.x, y: O.crew.y, rows: [row('clerk'), row('planner')], highlight: hi.crew }) + D.Ledger({ x: O.chat.x, y: O.chat.y, rows: 6, highlight: hi.chat }) :
      (one ? D.Tool({ x: O.clerk.x, y: O.clerk.y, highlight: hi.clerk }) : bot('clerk', 'right')) + (phone ? bot('plan', 'left') + mid : mid + bot('plan', 'right')) +
      (phone ? '' : nina) + D.App({ x: O.code.x, y: O.code.y, highlight: hi.code }) + D.Tool({ x: O.pay.x, y: O.pay.y, highlight: hi.pay }) + (phone ? nina : '');
    var under = function (k) { return G.under(O[k]) + (k === 'mid' && (phone ? s === 0 : s === 2) ? phone ? 5 : 8 : 0); };   // the chat is flat: its name stands below the arrows
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (text, tone, k) { var T = F.ask; return S({ x: phone && k ? -6 : T[0], y: T[1], text: text, tone: tone, tail: T[3], max: T[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, x = o.x, y = under(k) + 23;
      if (!phone && k === 'clerk') y = o.y - (one ? 34 : 46);                                          // the planner stands under the clerk: the note of the clerk goes over it
      if (phone && k === 'mid') { x = o.x - 6 - (D.measure(N.mid) * 11.5 * .9 / 10.5 + 16) / 2 - w; y = under(k); }   // Nina stands under it: the note is beside the name
      if (phone && k === 'mid' && s === 2) { x = -50; y = under(k) + 23; }
      if (phone && k === 'code') x = 26;
      x = Math.max(F.left + w, Math.min(F.right - w, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say('Pay my power bill in full.', 'ask', 0);
      if (at(1)) over += note('clerk', phone ? 'finds it' : 'finds the bill', 'violet', 1) + note('plan', 'proposes', 'violet', 1);
      if (at(2)) over += note('mid', phone ? 'who is next' : 'order and stop', 'sand', 2);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) { go('km', 'c', 'msg'); go('pm', 'p', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) go('mc', 'r', 'msg');
    }
    if (s === 1) {
      over += note('mid', 'in list order', 'sand', 0);
      if (at(1)) over += note('clerk', '1: find the bill', 'violet', 1);
      if (at(2)) over += note('plan', '2: propose $84.20', 'violet', 2);
      if (now(1)) { go('km', 't', 'req', { back: true }); go('km', 'r', 'msg', { delay: 1000 }); }
      if (now(2)) { go('pm', 't', 'msg', { back: true }); go('pm', 'r', 'msg', { delay: 1000 }); go('mc', 'p', 'msg', { delay: 2000 }); }
    }
    if (send) {
      over += note('clerk', phone ? 'reads 1' : 'reads 1 message', 'sand', 0);
      if (at(1)) over += note('plan', 'reads 2 messages', 'sand', 1);
      if (at(2)) over += note('mid', phone ? 'all again' : 'all sent again', 'danger', 2);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) go('pm', 'c', 'msg', { back: true });
      if (now(2)) go('km', 'h', 'heavy', { back: true });
    } else if (habit) {
      over += note('clerk', phone ? 'cap: 4' : 'cap: 4 calls', 'mint', 0) + (at(1) ? note('plan', 'ends the chat', 'violet', 1) : note('plan', 'cap: 4 calls', 'mint', 0));
      if (at(2)) over += note('pay', 'only your code', 'danger', 2);
      if (now(0)) { go('km', 'a', 'msg'); go('pm', 'c', 'msg'); }
      if (now(1)) go('pm', 'c', 'msg');
      if (now(2)) go('cp', 'w', 'back');
    } else if (s === 2) {
      if (at(1)) over += note('clerk', phone ? 'adds one' : 'reads all, adds one', 'violet', 1) + note('plan', 'then the planner', 'violet', 1);
      if (at(2)) over += note('mid', phone ? 'a proposal' : 'stop: a proposal', 'mint', 2);
      if (now(1)) { go('km', 'a', 'msg'); go('pm', 'c', 'msg', { delay: 1000 }); }
      if (now(2)) go('mc', 'p', 'msg');
    }
    if (s === 3 && !habit) {
      if (!none) over += note('clerk', 'only reads', 'mint', 0) + note('plan', 'has no tools', 'mint', 0);
      else over += note('mid', 'a forced answer', 'danger', 3);
      if (at(1)) over += none ? note('code', 'no real bill: stop', 'danger', 3) : note('code', phone ? 'checked: ok' : 'bill and amount: ok', 'mint', 1) + say('Yes, pay it.', 'ask', 1);
      if (at(2) && !none) over += note('pay', 'paid: $84.20', 'mint', 2);
      if (now(0)) { go('km', 'a', 'msg'); go('pm', 'c', 'msg'); }
      if (now(1)) { go('mc', 'p', 'msg'); go('nc', 'y', 'back', { delay: 1000 }); }
      if (now(2)) go('cp', 'w', 'back');
      if (now(3)) go('mc', 'x', 'poison');
    }
    if (four) {
      over += note('loop', '1 agent, 3 calls', 'mint', 0);
      if (at(1)) over += note('graph', 'pauses for a yes', 'violet', 1);
      if (at(2)) over += (b < 3 ? note('crew', '2 agents, 3 calls', 'sand', 2) : note('crew', 'about 2x the text', 'danger', 3)) + note('chat', '2 agents, 3 calls', 'sand', 2);
      if (now(0)) go('n1', 'q', 'req');
      if (now(1)) go('n2', 'q', 'req');
      if (now(2)) { go('n3', 'q', 'req'); go('n4', 'q2', 'req'); }
      if (now(3)) go('n3', 'q', 'heavy');
    }
    if (one) {
      over += note('clerk', 'finds the bill', 'mint', 0);
      if (at(1)) over += b < 2 ? note('plan', 'harder to trace', 'danger', 1) : note('plan', 'for parallel parts', 'mint', 2);
      if (now(0)) { go('km', 'c', 'req', { back: true }); go('km', 'r', 'msg', { delay: 1000 }); go('mc', 'p', 'msg', { delay: 2000 }); }
      if (now(1)) go('pm', 'h', 'heavy', { back: true });
      if (now(2)) go('pm', 'h', 'msg', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[no].t + '. ' +
      ['A customer asks for a payment. A clerk agent and a planner agent work through a framework, and your code gets the result.', 'A list with two tasks. The clerk does task one, the planner does task two, and the proposal goes to your code.',
        'The clerk and the planner take turns in one shared chat. The chat stops when the planner has a proposal.', 'In turn one the clerk reads the request. In turn two the planner reads the request and the message of the clerk. The pile grows with each turn.', 'The agents only propose. Your code checks the bill and the amount, the customer says yes, and your code pays. A forced answer with no real bill stops at the check.',
        'The customer sends one job to four builds: your loop, LangGraph, a CrewAI crew and a group chat. The crew sends about twice as much text as the group chat.', 'One agent with tools does the payment. A second agent is only for parallel parts.', 'Each agent has a cap. Only the planner ends the chat. No agent gets the pay tool.'][no] };
  }
  window.LESSON_STAGE = { id: 'w09d8', title: 'Multi-agent frameworks: CrewAI and AutoGen', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['yes, then payment', '#9fd28f'], ['message', '#efb041', 1], ['bad proposal', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.571, "beats": [{"t": 0.5, "d": 3.841, "text": "A customer asks the bill app to pay a power bill in full."}, {"t": 5.091, "d": 4.123, "text": "A clerk agent finds the bill, and a planner agent proposes a payment."}, {"t": 9.964, "d": 4.307, "text": "A framework gives this team its order, its shared space and its stop rule."}], "rule": ["insight", "Key idea", "A framework decides who works next and when the team stops."]}, {"dur": 15.369, "beats": [{"t": 0.5, "d": 4.502, "text": "In CrewAI, each agent has a role, and each job is a task."}, {"t": 5.752, "d": 3.252, "text": "Task one goes to the clerk: find the power bill and its amount."}, {"t": 9.754, "d": 4.315, "text": "Task two goes to the planner, who reads that output and proposes the payment."}], "rule": ["insight", "Key idea", "CrewAI pastes the output of task one into the prompt of task two."]}, {"dur": 17.236, "beats": [{"t": 0.5, "d": 5.872, "text": "The second style is a group chat, now in Microsoft Agent Framework, the successor of AutoGen."}, {"t": 7.122, "d": 4.393, "text": "Each agent reads the whole chat, adds one message, and then the next one speaks."}, {"t": 12.265, "d": 3.671, "text": "A stop rule ends the chat, for example when the planner has a proposal."}], "rule": ["tip", "Tip", "AutoGen is in maintenance mode. Start new projects with Microsoft Agent Framework."]}, {"dur": 16.124, "beats": [{"t": 0.5, "d": 3.93, "text": "In turn one, the clerk reads only the request of the customer."}, {"t": 5.18, "d": 4.61, "text": "In turn two, the planner reads the request and the message of the clerk."}, {"t": 10.539, "d": 4.285, "text": "With each turn, the pile grows, and the model gets all of it again."}], "rule": ["warn", "Cost", "You pay for each read, also for text that the framework adds."]}, {"dur": 22.325, "beats": [{"t": 0.5, "d": 4.831, "text": "In both styles, the agents only read and propose, and they cannot pay."}, {"t": 6.081, "d": 4.942, "text": "Your code checks the bill and the amount, and then the customer says yes."}, {"t": 11.773, "d": 3.859, "text": "Only now does your code pay the $84.20."}, {"t": 16.382, "d": 4.643, "text": "If a step cap forces an answer with no real bill, the same check stops it."}], "rule": ["warn", "The trap", "A step cap raises no error. It forces an answer, so check every result."]}, {"dur": 19.666, "beats": [{"t": 0.5, "d": 3.474, "text": "Your own loop does the job with one agent and three model calls."}, {"t": 4.724, "d": 4.005, "text": "LangGraph draws the steps as a graph, and it can pause for a yes."}, {"t": 9.478, "d": 4.106, "text": "The crew and the group chat use two agents, and they also need three calls."}, {"t": 14.334, "d": 4.032, "text": "But the crew sends about twice as much text as the group chat."}], "rule": ["insight", "Key idea", "For this small job, the team saved nothing."]}, {"dur": 15.549, "beats": [{"t": 0.5, "d": 5.666, "text": "In a payment, each step needs the step before, so one agent with tools is enough."}, {"t": 6.916, "d": 2.773, "text": "A second agent makes a wrong answer harder to trace."}, {"t": 10.439, "d": 3.81, "text": "So take a team only for parallel parts that a checker can verify."}], "rule": ["next", "Rule", "Start with one agent. Add a second one only for parallel work."]}, {"dur": 14.84, "beats": [{"t": 0.5, "d": 3.973, "text": "Set one cap for each agent, and one for the full chat."}, {"t": 5.223, "d": 3.625, "text": "Only the planner can end the chat, so a word of the clerk does nothing."}, {"t": 9.598, "d": 3.941, "text": "No agent gets the pay tool, also when the framework can ask a person."}], "rule": ["next", "Rule", "Build the job with one agent first. Then you have a number to beat."]}]} };
  window.LESSON_STAGE = keep;
})();
