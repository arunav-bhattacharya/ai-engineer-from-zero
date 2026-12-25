/* w10d14: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d14 · Guards and audit rules: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w10d14.tour.json). Helen -(-V)-> Bill app -(U)-> Model; Bill app -(-U)-> Guard. One more place (x) changes from step to
   step. In steps 1, 4 and 5 it goes to the app and past the guard, and in steps 2, 3 and 6 it belongs to the guard. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-271, -212, 492, 360], app: [34, 0], cust: [146, -56], llm: [146, 56], guard: [-70, -52], x: [-190, 8], left: -240, right: 198, past: 'U', ask: [92, -178, 190, 'bl'], bot: [74, -122, 190, 'none'] },
    phone: { viewBox: [-180, -216, 360, 400], app: [0, -13], cust: [-124, 49], llm: [124, 49], guard: [120, -73], x: [0, -133], left: -162, right: 162, past: 'V', ask: [-106, -25, 104, 'bl'], bot: [0, 116, 150, 'tl'] }
  };
  var STEPS = ['What a guard reads', 'Count both kinds of error', 'Rules first, then the model', 'Erase one person, with proof', 'Health data needs contracts', 'A log that shows changes']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['ag'], ['xa', 'al']], [['xg'], ['xg'], ['xg']], [['xg'], ['xg', 'ag'], ['ag']], [['ca', 'xa'], ['xa'], ['xa']], [['xa'], ['xa', 'al'], ['xa', 'al']], [['xg'], ['xg', 'ag'], ['xg']]];
  var HI = [['cust', 'guard', 'x'], ['x', 'guard', 'guard'], ['guard', 'x', 'guard'], ['cust', 'x', 'x'], ['x', 'llm', 'llm'], ['cust', 'x', 'x']];
  // the kind of x in each step: its outline, its name, and how far its note stands over it on a phone
  var X = [['globe', 'A web page', 44], ['docs', '60 messages', 34], ['form', 'Six rules', 52], ['vdb', 'Data file', 40], ['app', 'A clinic', 42], ['ledger', 'Audit log', 34]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; }, hi = {}; hi[HI[s][b]] = true;
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, past = s === 0 || s === 3 || s === 4;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), guard: g('gate', 'guard') }; O.x = g(X[s][0], 'x');
    var N = { app: 'Bill app', cust: 'Helen', llm: 'Model', guard: 'Guard', x: s === 2 && at(1) ? 'Exact rules' : X[s][1] };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('ag', 'app', 'guard') + (s === 0 && phone && b < 2 ? '' : past ? link('xa', 'x', 'app', { prefer: F.past, heads: s === 0 ? 'end' : 'both' }) : link('xg', 'x', 'guard'));
    var xe = (function () {
      var o = { x: O.x.x, y: O.x.y, highlight: hi.x, enter: s > 0 && now(0) };
      return [D.Globe, D.Docs, D.Form, D.VectorDB, D.App, D.Ledger][s](Object.assign(o, s === 4 ? { mat: 'green' } : s === 5 ? { rows: b === 2 ? 9 : 12 } : {}));
    })();
    var shut = s === 0 && b === 1 || s === 2 && b === 2, lost = s === 0 && b === 2;
    var ents = D.Gate({ x: O.guard.x, y: O.guard.y, state: shut ? 'closed' : 'open', highlight: hi.guard }) + xe + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', glasses: true, face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, kind, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ duration: 1000 }, o || {})]); };
    // a note stands under the name of its object. Wide: the note of the guard stands over it, because the way of x goes under it. Phone: the note of x stands over x
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + w, Math.min(F.right - w, O[k].x)), y: k === 'guard' && !phone ? O.guard.y - 58 : k === 'x' && phone ? O.x.y - X[s][2] : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var say = function (where, text, tone, k) { over += S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    if (s === 0) {
      if (!phone || b < 2) say(F.ask, 'Show me the bills of user u-101.', 'ask', 0);   // phone: in the last beat, the way of the web page needs this place
      if (at(1)) note('guard', 'reads it, says no', 'mint', 1);
      if (at(2)) { note('x', 'no guard reads it', 'danger', 2); note('llm', 'reads the page', 'danger', 2); }
      if (now(0)) go('ca', 'req');
      if (now(1)) { go('ag', 'poison'); go('ca', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('xa', 'poison', { duration: 1600 }); go('al', 'poison', { delay: 1600 }); }
    }
    if (s === 1) {
      note('x', '30 fair, 30 bad', 'violet', 0);
      if (b === 1) note('guard', 'rules 11, model 28', 'sand', 1);
      if (b === 2) note('guard', '4 or 5 fair ones too', 'danger', 2);
      go('xg', b ? 'poison' : 'req');
    }
    if (s === 2) {
      note('x', b ? 'a card number' : 'more false alarms', b ? 'mint' : 'danger', b ? 1 : 0);
      if (at(2)) note('guard', 'not clear: stop', 'mint', 2);
      if (b < 2) go('xg', 'msg'); else go('ag', 'req');
    }
    if (s === 3) {
      note('x', ['rows of the customer', '0 rows, 17 matches', '0 rows, 0 matches'][b], ['violet', 'danger', 'mint'][b], b);
      if (now(0)) go('ca', 'req');
      if (at(1)) { go('xa', 'msg', { back: true, duration: 1500 }); go('xa', b === 1 ? 'poison' : 'back', { delay: 1500, duration: 1500 }); }
    }
    if (s === 4) {
      note('x', 'bills of patients', 'violet', 0);
      if (at(1)) note('app', 'contract 1', 'sand', 1);
      if (at(1)) note('llm', b === 1 ? 'contract 2' : 'your own computer', b === 1 ? 'sand' : 'mint', b);
      go('xa', 'msg', { duration: 1500 }); if (at(1)) go('al', 'msg', { delay: 1500 });
    }
    if (s === 5) {
      note('x', ['the last months', 'one line, one hash', 'a line is gone'][b], ['violet', 'mint', 'danger'][b], b);
      if (at(2)) say(F.ask, 'Somebody changed the log.', 'ask', 2);
      if (now(1)) { go('ag', 'req'); go('xg', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) go('xg', 'poison');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Helen sends a bad message to her bill app, and the guard stops it. A web page goes past the guard to the model.', 'Helen sends 60 test messages to the guard. Six rules catch 11 of 30 bad ones, and a small model catches 28.', 'Only the rules with an exact pattern stay in front of the guard. If its answer is not clear, the message stops.', 'A data file has no rows of the customer, but it still has 17 matches. After the file is built again, it has none.', 'A clinic sends the bills of patients through the app to the model. Each company on this way needs a contract.', 'The guard writes each decision into an audit log. A line that is gone breaks the chain, and Helen sees it.'][s] };
  }
  window.LESSON_STAGE = { id: 'w10d14', title: 'Guards and audit rules', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['bad text', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d14"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.689, "beats": [{"t": 0.5, "d": 3.585, "text": "Helen tests the guard of her bill app with a bad message."}, {"t": 4.835, "d": 2.975, "text": "The guard reads the message, and it says no."}, {"t": 8.56, "d": 4.829, "text": "But a web page from a tool goes past the guard, and the model reads it."}], "rule": ["warn", "The trap", "A guard reads text. It does not check who the user is."]}, {"dur": 15.25, "beats": [{"t": 0.5, "d": 3.949, "text": "So Helen writes 60 test messages, and half of them are fair."}, {"t": 5.199, "d": 4.749, "text": "Six rules catch 11 of the 30 bad ones, and a small model catches 28."}, {"t": 10.698, "d": 3.252, "text": "But each one also blocks four or five fair messages."}], "rule": ["insight", "Key idea", "Count the attacks that it misses, and the fair messages that it blocks."]}, {"dur": 15.466, "beats": [{"t": 0.5, "d": 4.801, "text": "All six rules in front of the model catch nothing new, and they block more fair messages."}, {"t": 6.051, "d": 4.087, "text": "So Helen keeps only the rules with an exact pattern, such as a card number."}, {"t": 10.888, "d": 3.278, "text": "If the guard gives no clear answer, the message does not pass."}], "rule": ["next", "Rule", "Only a clear yes passes. An error blocks the message."]}, {"dur": 15.604, "beats": [{"t": 0.5, "d": 3.354, "text": "Then a customer wants Helen to delete all his data."}, {"t": 4.604, "d": 4.966, "text": "She deletes each row, but the file still has his name and ID, 17 times."}, {"t": 10.32, "d": 3.985, "text": "So she builds the file again, searches it, and finds nothing."}], "rule": ["warn", "The trap", "An empty table is no proof. Search the file."]}, {"dur": 14.695, "beats": [{"t": 0.5, "d": 3.612, "text": "Next, a clinic wants the app for the bills of its patients."}, {"t": 4.862, "d": 3.428, "text": "Now each company that gets the health data needs a contract."}, {"t": 9.041, "d": 4.354, "text": "With a model on her own computer, one company less gets the data."}], "rule": ["next", "Rule", "Find each company that gets the text, before the first prompt goes out."]}, {"dur": 15.413, "beats": [{"t": 0.5, "d": 4.018, "text": "Then an auditor asks Helen what the guard did in the last months."}, {"t": 5.268, "d": 4.749, "text": "Her log has one line for each decision, and each line is tied to the line before."}, {"t": 10.768, "d": 3.345, "text": "If somebody removes a line, the chain breaks, and Helen sees it."}], "rule": ["insight", "Key idea", "Start the log now. Nobody can write it later."]}]} };
  window.LESSON_STAGE = keep;
})();
