/* w08d1 · Tool calling: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d1.tour.json). Your code is the hub: Customer -(-V)-> Your code -(U)-> Model; Your code -(-U)-> the place `mid` -(-U)-> Bills.
   The place `mid` is empty in step 1 and in the first beat of step 7, holds the tool in steps 2, 4 and 6, and the check in steps 3 and 5. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of the bills above them.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 190, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], db: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 164, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], db: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 168, 150, 'tr'] }
  };
  var STEPS = ['An amount from nowhere', 'The model only asks', 'Your code does the work', 'One result for each call', 'A right form, a wrong bill', 'Three formats, one round trip', 'When to use a tool']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 3, 3];
  var HOT = [[['ca'], ['al', 'ca'], []], [['al'], ['al'], []], [['al', 'am'], ['am', 'md'], ['al', 'ca']], [['ca', 'al'], ['al', 'ca'], ['am', 'md', 'al']], [['ca'], ['al'], ['am'], ['al', 'am', 'md']], [['al', 'am', 'md'], ['al'], ['al']], [['al'], ['md', 'am', 'al'], ['al', 'am', 'md']]];
  var HI = [[['cust'], ['llm'], ['db']], [['mid'], ['llm'], ['db']], [['mid'], ['db'], ['llm']], [['llm'], ['llm'], ['app']], [['cust'], ['llm'], ['mid'], ['db']], [['llm'], ['llm'], ['llm']], [['llm'], ['app'], ['mid']]];
  var PROV = ['Claude', 'OpenAI', 'Ollama'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, check = s === 2 || s === 4 || s === 6 && b > 1;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), db: g('vdb', 'db') };
    if (s > 0 && !(s === 6 && b < 1)) O.mid = g(check ? 'gate' : 'tool', 'mid');
    var N = { app: s === 0 ? 'Bill app' : 'Your code', cust: 'Customer', llm: s === 5 ? PROV[b] : 'Model', db: 'Bills', mid: check ? 'Check' : 'get_bill' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid') + link('md', 'mid', 'db');
    var wrong = s === 0 && at(1) || s === 3 && b === 1 || s === 4 && (b === 1 || b === 2), mid = O.mid;
    var ents = D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db }) +
      (!mid ? '' : check ? D.Gate({ x: mid.x, y: mid.y, state: s === 2 && at(1) || s === 4 && at(3) || s === 6 ? 'open' : 'closed', highlight: hi.mid }) : D.Tool({ x: mid.x, y: mid.y, highlight: hi.mid, enter: s === 1 && now(0) })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : s === 5 ? ['orange', 'green', 'purple'][b] : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: phone ? 'right' : 'left', highlight: hi.cust });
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
      over += say(F.ask, 'How much is BILL-1001?', 'ask', -1) + note('mid', 'their own bill?', 'violet', 0);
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
      if (b === 1 || b === 2) over += note('llm', 'guess: BILL-1001', 'danger', 1);
      if (b === 2) over += note('db', 'BILL-1001 is for power', 'mint', 2);
      if (at(3)) over += note('llm', 'asks for the list', 'violet', 3) + note('db', 'ID and company', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) go('am', 'x', 'poison');
      if (now(3)) { go('al', 'c', 'mine', { back: true }); go('am', 'c2', 'mine', { delay: 1000 }); go('md', 'c3', 'mine', { delay: 1800 }); go('am', 'r', 'msg', { back: true, delay: 2700 }); go('al', 'r3', 'msg', { delay: 3500 }); }
    }
    if (s === 5) {
      over += note('llm', ['one ID for each call', 'arguments as a text', 'no ID for a call'][b], ['mint', 'violet', 'sand'][b], b) +
        (b === 1 ? note('app', 'json.loads', 'violet', 1) : b === 2 ? note('app', 'send the tool name', 'sand', 2) : '');
      go('al', 'c', 'mine', { back: true });
      if (now(0)) { go('am', 'c2', 'mine', { delay: 1000 }); go('md', 'c3', 'mine', { delay: 1800 }); go('am', 'r', 'msg', { back: true, delay: 2700 }); }
      go('al', 'r3', 'msg', { delay: b ? 1200 : 3600 });
    }
    if (s === 6) {
      over += [note('llm', 'no tool', 'sand', 0), note('app', 'reads it first', 'mint', 1), note('llm', 'chooses the bill', 'violet', 2)][b];
      if (now(0)) { go('al', 'q', 'req'); go('al', 'a', 'back', { back: true, delay: 1200 }); }
      if (now(1)) { go('md', 'r', 'msg', { back: true }); go('am', 'r2', 'msg', { back: true, delay: 1000 }); go('al', 'r3', 'msg', { delay: 2000 }); }
      if (now(2)) { go('al', 'c', 'mine', { back: true }); go('am', 'c2', 'mine', { delay: 1000 }); go('md', 'c3', 'mine', { delay: 1800 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks the bill app about a bill. The model invents 54 dollars 32, but the database says 84 dollars 20.', 'Your code offers the tool get_bill. The model writes a request for BILL-1001, and it does not know the amount yet.',
        'A check in your code looks at the request. Then your code reads the database, and the model gives the right amount to the customer.', 'A customer asks about two bills. With no results, the model invents two amounts. With two results, both amounts are right.',
        'A customer asks for the water bill with no ID. The model guesses BILL-1001, but this is the power bill. With a second tool, the model asks for the list of bills first.', 'The same round trip with three providers. The model is Claude, then OpenAI, then Ollama.',
        'Three choices. The model answers with no tool. Or your code reads the database first. Or the model asks for a tool, and your code checks the request.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d1', title: 'Tool calling', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
