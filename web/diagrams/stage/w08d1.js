/* w08d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d1 · Tool calling: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w08d1.tour.json). Your code is the hub: Alice -(-V)-> Your code -(U)-> Model; Your code -(-U)-> the place `mid` -(-U)-> Bills.
   The place `mid` is empty in step 1, holds the tool in steps 2, 4 and 6, and the check in steps 3 and 5. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of the bills above them.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], db: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], db: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'] }
  };
  var STEPS = ['An amount from nowhere', 'The model only asks', 'Your code does the work', 'One result for each call', 'A right form, a wrong bill', 'Three formats, one round trip']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al', 'ca'], []], [['al'], ['al'], []], [['al', 'am'], ['am', 'md'], ['al', 'ca']], [['ca', 'al'], ['al', 'ca'], ['am', 'md', 'al']], [['ca'], ['al'], ['am']], [['al', 'am', 'md'], ['al'], ['al']]];
  var HI = [[['cust'], ['llm'], ['db']], [['mid'], ['llm'], ['db']], [['mid'], ['db'], ['llm']], [['llm'], ['llm'], ['app']], [['cust'], ['llm'], ['mid']], [['llm'], ['llm'], ['llm']]];
  var PROV = ['Claude', 'OpenAI', 'Ollama'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, check = s === 2 || s === 4;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), db: g('vdb', 'db') };
    if (s > 0) O.mid = g(check ? 'gate' : 'tool', 'mid');
    var N = { app: s === 0 ? 'Bill app' : 'Your code', cust: 'Alice', llm: s === 5 ? PROV[b] : 'Model', db: 'Bills', mid: check ? 'Check' : 'get_bill' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid') + link('md', 'mid', 'db');
    var wrong = s === 0 && at(1) || s === 3 && b === 1 || s === 4 && at(1), mid = O.mid;
    var ents = D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db }) +
      (!mid ? '' : check ? D.Gate({ x: mid.x, y: mid.y, state: s === 2 && at(1) ? 'open' : 'closed', highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid, enter: s === 1 && now(0) })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : s === 5 ? ['orange', 'green', 'purple'][b] : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = D.measure(text) * 11.5 * .9 / 10.5 + 16;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(O[k].x - (k === 'mid' && !phone ? 22 : 0), F.right - w / 2), y: k === 'db' ? O.db.y - 38 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'How much is BILL-1001?', 'ask', 0);
      if (at(1)) over += say(F.bot, '$54.32, due on the 5th.', 'bad', 1) + note('llm', 'invented', 'danger', 1);
      if (at(2)) over += note('db', 'real: $84.20', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += say(F.ask, 'How much is BILL-1001?', 'ask', -1) + note('mid', 'needs a bill ID', 'violet', 0);
      if (at(1)) over += note('llm', 'asks: BILL-1001', 'violet', 1);
      if (at(2)) over += note('db', 'not read yet', 'sand', 2);
      if (now(0)) go('al', 't', 'msg');
      if (now(1)) go('al', 'c', 'mine', { back: true });
    }
    if (s === 2) {
      over += say(F.ask, 'How much is BILL-1001?', 'ask', -1) + note('mid', 'a bill of Alice?', 'violet', 0);
      if (at(1)) over += note('db', 'found: $84.20', 'mint', 1);
      if (at(2)) over += say(F.bot, 'BILL-1001 is $84.20.', 'good', 2);
      if (now(0)) { go('al', 'c', 'mine', { back: true }); go('am', 'c2', 'mine', { delay: 1000 }); }
      if (now(1)) { go('md', 'c', 'mine'); go('md', 'r', 'msg', { back: true, delay: 1000 }); go('am', 'r2', 'msg', { back: true, delay: 2000 }); }
      if (now(2)) { go('al', 'r', 'msg'); go('al', 'a', 'back', { back: true, delay: 1000 }); go('ca', 'a2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'What do I owe on BILL-1001 and BILL-1002?', 'ask', 0) + note('llm', '2 requests', 'violet', 0);
      if (b === 1) over += note('app', 'no results', 'danger', 1) + say(F.bot, 'You owe $45 and $120.', 'bad', 1);
      if (at(2)) over += note('app', '2 results', 'mint', 2) + say(F.bot, 'You owe $84.20 and $41.75.', 'good', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'c', 'mine', { back: true, delay: 1000 }); go('al', 'c2', 'mine', { back: true, delay: 1400 }); }
      if (now(1)) { go('al', 'a', 'poison', { back: true }); go('ca', 'a2', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('md', 'r', 'msg', { back: true }); go('am', 'r2', 'msg', { back: true, delay: 700 }); go('al', 'r3', 'msg', { delay: 1400 }); go('al', 'r4', 'msg', { delay: 1800 }); }
    }
    if (s === 4) {
      over += say(F.ask, 'How much is my water bill?', 'ask', 0);
      if (at(1)) over += note('llm', 'guess: BILL-1001', 'danger', 1);
      if (at(2)) over += note('mid', 'this is the power bill', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) go('am', 'x', 'poison');
    }
    if (s === 5) {
      over += note('llm', ['one ID for each call', 'arguments as a text', 'no ID for a call'][b], ['mint', 'violet', 'sand'][b], b) +
        (b === 1 ? note('app', 'json.loads', 'violet', 1) : b === 2 ? note('app', 'send the tool name', 'sand', 2) : '');
      go('al', 'c', 'mine', { back: true });
      if (now(0)) { go('am', 'c2', 'mine', { delay: 1000 }); go('md', 'c3', 'mine', { delay: 1800 }); go('am', 'r', 'msg', { back: true, delay: 2700 }); }
      go('al', 'r3', 'msg', { delay: b ? 1200 : 3600 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Alice asks her bill app about a bill. The model invents 54 dollars 32, but the database says 84 dollars 20.', 'Your code offers the tool get_bill. The model writes a request for BILL-1001, and it does not know the amount yet.',
        'A check in your code looks at the request. Then your code reads the database, and the model gives Alice the right amount.', 'Alice asks about two bills. With no results, the model invents two amounts. With two results, both amounts are right.',
        'Alice asks for her water bill with no ID. The model guesses BILL-1001, and the check in your code finds that it is the power bill.', 'The same round trip with three providers. The model is Claude, then OpenAI, then Ollama.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d1', title: 'Tool calling', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.856, "beats": [{"t": 0.5, "d": 3.456, "text": "Alice asks her bill app how much one bill is."}, {"t": 4.706, "d": 3.575, "text": "The model answers with an amount, but it invented this amount."}, {"t": 9.03, "d": 3.525, "text": "The real bill is in the database, and the model never saw it."}], "rule": ["warn", "The trap", "An invented amount looks as normal as a real one."]}, {"dur": 14.022, "beats": [{"t": 0.5, "d": 3.594, "text": "So the app tells the model about a tool that can look up a bill."}, {"t": 4.844, "d": 3.463, "text": "The model writes a request for this tool, with the ID of the bill."}, {"t": 9.057, "d": 3.665, "text": "Then it stops, because it ran nothing and does not know the amount."}], "rule": ["insight", "Key idea", "The model only writes a request. Your code runs the tool."]}, {"dur": 14.97, "beats": [{"t": 0.5, "d": 4.351, "text": "Your code reads the request and checks it: may Alice see this bill?"}, {"t": 5.601, "d": 3.861, "text": "Only then does it read the database, and it finds the real amount."}, {"t": 10.212, "d": 3.458, "text": "The result goes back to the model, and Alice gets the right answer."}], "rule": ["tip", "Remember", "The model keeps nothing between two calls. Send the full conversation again."]}, {"dur": 15.882, "beats": [{"t": 0.5, "d": 4.965, "text": "Next, Alice asks about two bills, and the model writes two requests."}, {"t": 6.215, "d": 3.542, "text": "If the results get lost, the model can invent both amounts."}, {"t": 10.507, "d": 4.075, "text": "So your code sends one result for each request, also when a tool fails."}], "rule": ["warn", "Rule", "An error is also a result. Say what happened and what to do next."]}, {"dur": 13.56, "beats": [{"t": 0.5, "d": 3.493, "text": "Alice asks about her water bill, and she gives no ID."}, {"t": 4.743, "d": 2.948, "text": "The model guesses an ID, and the request has the right form."}, {"t": 8.441, "d": 3.819, "text": "But it is the bill for power, and only your code can find this mistake."}], "rule": ["insight", "Key idea", "Strict mode checks the shape. Your code checks the meaning."]}, {"dur": 16.802, "beats": [{"t": 0.5, "d": 4.021, "text": "Claude, OpenAI and Ollama all make this same round trip."}, {"t": 5.271, "d": 4.866, "text": "OpenAI sends the arguments as a text, so your code must parse them first."}, {"t": 10.887, "d": 4.615, "text": "Ollama gives a call no ID, so your code sends the name of the tool."}], "rule": ["next", "Rule", "Learn the steps one time. Then look up the names for each provider."]}]} };
  window.LESSON_STAGE = keep;
})();
