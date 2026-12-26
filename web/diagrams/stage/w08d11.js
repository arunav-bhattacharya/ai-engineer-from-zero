/* w08d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d11 · Tools from an OpenAPI file: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d11.tour.json). API file -(U)-> Tools -(U)-> Code -(U)-> Model; Kate or a customer -(-V)-> Code. One more place (x)
   at the tools: the rejected operations, the functions, the questions and the reviewed list. On a phone, x takes the place of the file. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-266, -206, 492, 360], app: [34, 0], cust: [146, -56], llm: [146, 56], tools: [-70, -52], file: [-190, -112], x: [-190, 8], left: -240, right: 194, dx: -20, ask: [92, -173, 190, 'bl'] },
    phone: { viewBox: [-180, -222, 360, 400], app: [0, -13], cust: [-124, 49], llm: [124, 49], tools: [124, -75], file: [0, -137], x: [0, -137], left: -162, right: 162, dx: 0, ask: [-106, -25, 104, 'bl'] }
  };
  var STEPS = ['One operation, one tool', 'Keep the dangerous ones out', 'Load each function by name', 'The price of more tools', 'Change a text, measure again', 'When the file changes', 'By hand, or from the file?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ft'], ['ft'], ['ca']], [['ca', 'al'], ['al'], ['tx']], [['al', 'ta', 'tx'], ['ta'], ['tx']], [['ta', 'al'], ['ta', 'al'], ['ta']], [['ta'], ['tx', 'ta', 'al'], ['tx', 'ta', 'al']], [['ft'], ['ft'], ['tx']], [['ta'], ['ft'], ['ca', 'al']]];
  var HI = [['file', 'tools', 'app'], ['cust', 'llm', 'x'], ['llm', '', 'app'], ['llm', 'llm', 'tools'], ['tools', 'x', 'x'], ['file', 'tools', 'x'], ['tools', 'file', 'cust']];
  var XN = [null, 'Rejected', 'Functions', null, '24 questions', 'Reviewed list', null], XG = [null, 'trays', 'shelf', null, 'docs', 'form', null], XFROM = [9, 2, 0, 9, 1, 2, 9];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; }, hi = {}; hi[HI[s][b]] = true;
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, hasX = b >= XFROM[s], hasFile = !(phone && hasX), client = s === 1;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), tools: g('tool', 'tools') };
    if (hasFile) O.file = g('docs', 'file'); if (hasX) O.x = g(XG[s], 'x');
    var N = { app: 'Code of Kate', cust: client ? 'A customer' : 'Kate', llm: 'Model', file: 'API file', x: XN[s], tools: s === 0 ? (b ? '44 tools' : 'Tools') : s === 1 && b < 2 ? '44 tools' : s === 5 && at(1) ? '17 tools' : s === 6 && b < 1 ? '3 tools' : '16 tools' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('ta', 'tools', 'app', { heads: 'end' }) + link('ft', 'file', 'tools', { heads: 'end' }) + link('tx', 'tools', 'x', { heads: s === 1 ? 'end' : 'both' });
    var X = !hasX ? '' : (function () {
      var o = { x: O.x.x, y: O.x.y, highlight: hi.x, enter: now(XFROM[s]) };
      return s === 1 ? D.Trays(Object.assign(o, { bins: [{ n: 2 }, { n: 1 }, { n: 3 }, { n: 1 }, { n: 2 }, { n: 1 }] })) : s === 2 ? D.Shelf(o) : s === 4 ? D.Docs(o) : D.Form(o);
    })();
    var bad = s === 1 && b < 2;
    var ents = (hasFile ? D.Docs({ x: O.file.x, y: O.file.y, highlight: hi.file }) : '') + D.Tool({ x: O.tools.x, y: O.tools.y, mat: bad || s === 5 && now(1) ? 'orange' : 'green', highlight: hi.tools, enter: s === 0 && now(1) }) + X +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person(Object.assign({ x: O.cust.x, y: O.cust.y, role: 'customer', face: phone ? 'right' : 'left', highlight: hi.cust },
        client ? { cut: 'short', hair: '#8C9099', shirt: '#5F6F52', skin: 'light' } : { cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, kind, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ duration: 1000 }, o || {})]); };
    // a note stands under the name of its object. The note of the file stands over the file, because x can be under it, and on a phone the note of x stands over x
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + w, Math.min(F.right - w, O[k].x + (k === 'tools' ? F.dx : 0))), y: k === 'file' ? O.file.y - 34 : k === 'x' && phone ? O.x.y - (s === 4 ? 34 : 52) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var say = function (text, k) { over += S({ x: F.ask[0], y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    if (s === 0) {
      note('file', '44 operations', 'violet', 0);
      if (at(1)) note('tools', 'name, text, inputs', 'mint', 1);
      if (at(2)) note('app', 'adds the user ID', 'sand', 2);
      if (now(0)) go('ft', 'msg');
      if (now(1)) go('ft', 'heavy');
      if (now(2)) go('ca', 'req');
    }
    if (s === 1) {
      say('I paid twice. Send me the money back.', 0);
      if (b === 0) note('llm', 'calls refundPayment', 'danger', 0); else if (b === 1) note('llm', '18 of 24: forbidden', 'danger', 1); else note('llm', 'can only read', 'mint', 2);
      if (at(2)) note('x', '28 operations', 'sand', 2);
      if (now(0)) { go('ca', 'req'); go('al', 'mine', { back: true, delay: 1000 }); }
      if (now(1)) go('al', 'poison', { back: true });
      if (now(2)) go('tx', 'poison');
    }
    if (s === 2) {
      note('llm', 'picks getBill', 'violet', 0);
      if (b === 1) note('tools', 'name: os:system', 'danger', 1);
      if (b === 2) note('tools', 'name is on the list', 'mint', 2);
      note('x', b < 2 ? 'get_bill()' : 'loaded after the check', b < 2 ? 'violet' : 'mint', b < 2 ? 0 : 2);
      if (now(0)) { go('al', 'mine', { back: true }); go('tx', 'msg', { delay: 1000 }); }
      if (now(1)) go('ta', 'poison');
      if (now(2)) go('tx', 'msg');
    }
    if (s === 3) {
      note('llm', b ? '3,110 or 1,318 tokens' : 'reads them all again', b ? 'violet' : 'sand', b ? 1 : 0);
      if (at(2)) note('tools', '65 of 72, the same', 'mint', 2);
      if (b < 2) { go('ta', 'heavy'); go('al', 'heavy', { delay: 1000 }); }
      if (now(2)) go('ta', 'msg');
    }
    if (s === 4) {
      note('tools', 'a longer text', 'violet', 0);
      if (at(1)) note('llm', '65, then 66 of 72', 'sand', 1);
      if (at(2)) note('x', 'the same questions', 'mint', 2);
      if (now(0)) go('ta', 'msg');
      if (at(1)) { go('tx', 'req', { back: true }); go('ta', 'msg', { delay: 1000 }); go('al', 'msg', { delay: 2000 }); }
    }
    if (s === 5) {
      if (hasFile) note('file', 'one word is new', 'danger', 0);
      if (at(1)) note('tools', b === 1 ? 'searchPayments' : 'the test fails', b === 1 ? 'danger' : 'mint', b);
      if (at(2)) note('x', 'only 16 names', 'violet', 2);
      if (now(0)) go('ft', 'poison');
      if (now(1)) go('ft', 'poison');
      if (now(2)) go('tx', 'msg');
    }
    if (s === 6) {
      if (b === 0) note('tools', 'written by hand', 'mint', 0); else note('tools', 'after the rules', 'mint', 1);
      if (at(1)) note('file', '44 operations', 'violet', 1);
      if (at(2)) { note('llm', 'asks for createPayment', 'sand', 2); say('Yes, pay this bill.', 2); }
      if (now(0)) go('ta', 'msg');
      if (now(1)) go('ft', 'heavy');
      if (now(2)) { go('al', 'mine', { back: true }); go('ca', 'req', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Kate has an API file with 44 operations. Her code makes a tool from each one, and it adds the user ID itself.', 'A customer wants money back, and the model calls the refund tool. Then the dangerous operations go to a separate place, and 16 tools stay.', 'The model picks a tool. The code compares the name with a list, and then it loads the function.', 'All tools go to the model with each question. 44 tools need 3,110 tokens, and 16 need 1,318.', 'Kate writes longer texts for the tools, and she asks the same 24 questions again.', 'One changed word in the API file adds a tool. A test compares the tools with the reviewed list, and it fails.', 'For a few operations, Kate writes the tools by hand. For a large API, the file gives the tools and rules make the list short. A person says yes before a payment.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d11', title: 'Tools from an OpenAPI file', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['tool call', '#b79ce6'], ['tools and texts', '#efb041', 1], ['forbidden', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.676, "beats": [{"t": 0.5, "d": 4.169, "text": "Kate has an API file with 44 operations for her bill app."}, {"t": 5.419, "d": 5.394, "text": "Her code turns each operation into a tool, with a name, a text and its inputs."}, {"t": 11.563, "d": 3.813, "text": "The code keeps the user ID for itself, because it comes from the login."}], "rule": ["next", "Rule", "The user comes from the login, not from the model."]}, {"dur": 16.932, "beats": [{"t": 0.5, "d": 3.852, "text": "A customer wants money back, and the model calls the refund tool."}, {"t": 5.102, "d": 4.601, "text": "With all 44 tools, it called a forbidden one in 18 of 24 tries."}, {"t": 10.452, "d": 5.18, "text": "So five rules reject the dangerous operations, and only 16 tools stay."}], "rule": ["warn", "The trap", "A model can use each tool that you give it."]}, {"dur": 14.134, "beats": [{"t": 0.5, "d": 4.105, "text": "The model picks a tool, and the code finds the function with the same name."}, {"t": 5.355, "d": 2.758, "text": "But a strange name can load strange code."}, {"t": 8.864, "d": 3.97, "text": "So the code compares the name with a list first, and then it loads the function."}], "rule": ["insight", "Key idea", "An import runs the file. Check the name before it."]}, {"dur": 19.593, "beats": [{"t": 0.5, "d": 3.892, "text": "For each question, the model reads the texts of all the tools again."}, {"t": 5.142, "d": 7.085, "text": "One question needs 3,110 tokens with 44 tools, and 1,318 with 16."}, {"t": 12.977, "d": 5.316, "text": "The correct picks are the same, 65 of 72, so Kate keeps the small set."}], "rule": ["next", "Rule", "Measure the choice with your own questions."]}, {"dur": 16.447, "beats": [{"t": 0.5, "d": 4.732, "text": "Kate writes a longer text for each tool, and she hopes for a better score."}, {"t": 5.982, "d": 4.955, "text": "The score goes from 65 to 66, and a question that was right now fails."}, {"t": 11.687, "d": 3.46, "text": "So after each change, she asks the same questions again."}], "rule": ["insight", "Key idea", "A longer text can repair one question and break another one."]}, {"dur": 14.31, "beats": [{"t": 0.5, "d": 3.109, "text": "Then another team changes one word in the file."}, {"t": 4.359, "d": 3.545, "text": "Now a new tool can read the payments of all customers."}, {"t": 8.654, "d": 4.357, "text": "A test compares the tools with the list that Kate read, and it stops the change."}], "rule": ["insight", "Key idea", "The file proposes a tool. A person accepts it."]}, {"dur": 15.164, "beats": [{"t": 0.5, "d": 3.113, "text": "For two or three operations, Kate writes the tools by hand."}, {"t": 4.363, "d": 4.513, "text": "For a large API, the file gives the tools, and her rules make the list short."}, {"t": 9.626, "d": 4.238, "text": "A payment is hard to undo, so a person says yes before that call."}], "rule": ["tip", "Rule", "Count the operations that you really need. Then choose the way."]}]} };
  window.LESSON_STAGE = keep;
})();
