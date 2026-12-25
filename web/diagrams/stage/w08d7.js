/* w08d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d7 · Build: 3-tool agent: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w08d7.tour.json). Your loop is the hub: Alice, the model and the read tools stand on three sides of it. On the fourth side is the
   write path, `near` and then `far`: the approval stop and the pay tool in steps 1 to 3, the pay tool and the payments table after that. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and a note of `read` at its left side; on the phone a note of `read` or `far` stands above it, and the note of the test script above it on a laptop.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], alice: [146, -56], llm: [146, 56], near: [-64, -49], far: [-176, -105], read: [-92, 63],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], app: [0, -6], alice: [-126, 57], llm: [126, 57], near: [112, -62], far: [0, -118], read: [-112, -62],
      ask: [-92, 162, 130, 'tl'], bot: [80, 162, 130, 'tr'] }
  };
  var STEPS = ['Two reads, one write', 'Only her own bills', 'A person says yes', 'Pay it once', 'Check the table', 'Choose with numbers']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['al'], ['lr'], ['ln', 'nf']], [['lm', 'lr'], ['lr'], ['lm', 'lr']], [['lm', 'ln'], ['al'], ['ln', 'nf']],
    [['al'], ['ln'], ['ln', 'nf']], [['al'], ['nf'], ['al']], [['lm'], ['nf'], ['lr']]];
  var HI = [[['alice'], ['read'], ['near']], [['read'], ['read'], ['read']], [['near'], ['alice'], ['far']],
    [['alice'], ['near'], ['near']], [['alice'], ['far'], ['alice']], [['llm'], ['far'], ['read']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var early = s < 3, test = s === 4, choice = s === 5 && at(2), g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { app: g('app', 'app'), alice: g('person', 'alice'), llm: g('model', 'llm'), near: g(early ? 'gate' : 'tool', 'near'), far: g(early ? 'tool' : 'vdb', 'far'), read: g(choice ? 'form' : 'tool', 'read') };
    var N = { app: 'Your loop', alice: test ? 'Test script' : 'Alice', llm: s === 5 ? 'qwen3.5:4b' : 'The model', near: early ? 'Approval' : 'Pay tool', far: early ? 'Pay tool' : 'Payments', read: choice ? 'CHOICE.md' : 'Read tools' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('al', 'alice', 'app') + link('lm', 'app', 'llm') + link('lr', 'app', 'read', choice ? 'end' : 'both') + link('ln', 'app', 'near', early ? 'end' : 'both') + link('nf', 'near', 'far', early ? 'end' : 'both');
    var person = { x: O.alice.x, y: O.alice.y, role: test ? 'bot' : 'customer', face: phone ? 'right' : 'left', highlight: hi.alice };
    if (!test) Object.assign(person, { cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light' });
    var tool = function (k, mat) { return D.Tool({ x: O[k].x, y: O[k].y, mat: mat, highlight: hi[k] }); };
    var ents = (early ? tool('far', 'orange') : D.Cylinder({ x: O.far.x, y: O.far.y, mat: 'purple', icon: 'database', highlight: hi.far })) +
      (early ? D.Gate({ x: O.near.x, y: O.near.y, state: s === 2 && at(2) ? 'open' : 'closed', highlight: hi.near }) : tool('near', 'orange')) +
      (choice ? D.Form({ x: O.read.x, y: O.read.y, rows: [{ label: '112/120', mark: 'ok' }, { label: '0 twice', mark: 'ok' }, { label: 'why' }], highlight: hi.read, enter: now(2) }) : tool('read')) +
      D.App({ x: O.app.x, y: O.app.y }) + D.Person(person) + D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (phone && (k === 'far' || k === 'read')) y = o.y - (choice && k === 'read' ? 60 : k === 'far' && !early ? 40 : 44);
      if (!phone && k === 'alice') y = o.y - 80;
      if (!phone && k === 'read') { x = o.x - 34 - wide(text) / 2; y = o.y + 8; }
      if (phone) x = Math.max(-166 + wide(text) / 2, Math.min(166 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Pay my power bill.', 'ask', 0);
      if (at(1)) over += note('read', 'no approval', 'mint', 1);
      if (at(2)) over += note('far', 'moves money', 'danger', 2);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) { go('lr', 'c', 'mine'); go('lr', 'r', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) go('ln', 'c', 'mine');
    }
    if (s === 1) {
      over += say(F.ask, 'Pay my power bill.', 'ask', -1);
      if (b === 1) over += note('read', 'only for Alice', 'violet', 1);
      if (at(1)) over += say(F.bot, 'Your power bill is $84.20.', 'good', 1);
      if (at(2)) over += note('read', 'BILL-2001: hidden', 'danger', 2);
      if (now(0)) { go('lm', 'c', 'mine', { back: true }); go('lr', 'c2', 'mine', { delay: 1000 }); }
      if (now(1)) go('lr', 'r', 'msg', { back: true });
      if (now(2)) { go('lm', 'c', 'mine', { back: true }); go('lr', 'x', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      if (b < 2) over += note('near', b ? '$84.20?' : 'stops here', b ? 'sand' : 'danger', b);
      if (at(2)) over += note('near', 'approved', 'mint', 2) + say(F.ask, 'Yes, pay it.', 'ask', 2) + note('far', 'now it runs', 'mint', 2);
      if (now(0)) { go('lm', 'c', 'mine', { back: true }); go('ln', 'c2', 'mine', { delay: 1000 }); }
      if (now(1)) go('al', 'c', 'msg', { back: true });
      if (now(2)) { go('ln', 'c', 'back'); go('nf', 'c2', 'back', { delay: 1000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'Pay it again tomorrow.', 'ask', 0) + note('far', 'one payment', 'violet', 0);
      if (b === 1) over += note('near', 'new date, new key', 'danger', 1);
      if (at(2)) over += note('near', '$0 left: refused', 'mint', 2) + say(F.bot, 'This bill is paid already.', 'good', 2);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) go('ln', 'c', 'mine');
      if (now(2)) { go('nf', 'r', 'msg', { back: true }); go('ln', 'x', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += b < 2 ? note('alice', 'always yes', 'sand', 0) : note('alice', '20 times each', 'violet', 2);
      if (at(1)) over += note('far', 'the right row?', 'mint', 1);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) go('nf', 'r', 'msg', { back: true });
      if (now(2)) [0, 1, 2].forEach(function (i) { go('al', 'q' + i, 'req', { duration: 800, delay: 300 * i }); });
    }
    if (s === 5) {
      over += note('llm', '112 of 120 right', 'mint', 0);
      if (at(1)) over += note('far', 'no bill paid twice', 'mint', 1);
      if (at(2)) over += note('read', 'why an agent', 'violet', 2);
      if (now(0)) go('lm', 'a', 'back', { back: true });
      if (now(1)) go('nf', 'r', 'msg', { back: true });
      if (now(2)) go('lr', 'w', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Alice asks for a payment. Your loop calls the model and the read tools. The pay tool stands behind an approval stop.', 'The read tools find the power bill of Alice, 84 dollars and 20 cents. The bill of another user stays hidden.',
        'The model asks to pay, and the loop stops. Alice approves the bill, the amount and the date, and then the pay tool runs.', 'Alice asks for the same payment on another date. The pay tool finds nothing left on the bill and refuses.',
        'A test script takes the place of Alice. It always approves, and it reads the payments table after each of 20 tries.', 'The 4b model was right in 112 of 120 tries, and no bill was paid twice. The file CHOICE.md says why this job needs an agent.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d7', title: 'Build: 3-tool agent', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['tool call', '#b79ce6'], ['approved', '#9fd28f'], ['result', '#efb041', 1], ['refused', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.807, "beats": [{"t": 0.5, "d": 2.553, "text": "Alice asks the bot to pay her power bill."}, {"t": 3.803, "d": 3.2, "text": "Two read tools look things up, and they need no approval."}, {"t": 7.753, "d": 2.754, "text": "The third tool moves money, so it waits behind a stop."}], "rule": ["insight", "Key idea", "Reads run freely. The write waits for a person."]}, {"dur": 16.263, "beats": [{"t": 0.5, "d": 3.827, "text": "The model asks for the power bills, and your loop runs the read tool."}, {"t": 5.077, "d": 5.514, "text": "Your code adds the user from the login, and finds her bill of $84.20."}, {"t": 11.341, "d": 3.622, "text": "The bill of another user stays hidden, even when the model asks for it."}], "rule": ["tip", "Like a till", "A cashier sees only the receipts on the card that the customer taps."]}, {"dur": 12.576, "beats": [{"t": 0.5, "d": 2.907, "text": "Now the model asks to pay, and your loop stops."}, {"t": 4.157, "d": 2.909, "text": "Alice sees the bill, the amount and the date."}, {"t": 7.816, "d": 3.46, "text": "She says yes, and only then the pay tool runs."}], "rule": ["warn", "Rule", "Put the approval in code. No prompt can skip it."]}, {"dur": 14.739, "beats": [{"t": 0.5, "d": 3.911, "text": "Alice asks to pay the bill again tomorrow, to be sure."}, {"t": 5.161, "d": 3.411, "text": "The date is new, so the key is new, and it stops nothing."}, {"t": 9.322, "d": 4.118, "text": "But nothing is left on the bill, so the pay tool refuses."}], "rule": ["insight", "Key idea", "Check the amount left, not only the key."]}, {"dur": 15.349, "beats": [{"t": 0.5, "d": 4.477, "text": "Next, a test script takes the place of Alice, and it always says yes."}, {"t": 5.727, "d": 3.499, "text": "The test ignores the reply, and it reads the payments table."}, {"t": 9.975, "d": 4.074, "text": "It runs each request 20 times, because one run proves little."}], "rule": ["warn", "Rule", "Check the data, not the chat."]}, {"dur": 14.281, "beats": [{"t": 0.5, "d": 4.643, "text": "The small model was right in 112 of 120 tries."}, {"t": 5.893, "d": 3.019, "text": "It paid no bill twice, because the guards are in code."}, {"t": 9.661, "d": 3.32, "text": "Write these numbers down, and say why this job needs an agent."}], "rule": ["next", "Rule", "The tools stop what code can check. The person stops the rest."]}]} };
  window.LESSON_STAGE = keep;
})();
