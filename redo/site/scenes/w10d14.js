/* w10d14 · Guards and audit rules: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w10d14.tour.json). Rosa -(-V)-> Bill app -(U)-> Model; Bill app -(-U)-> Guard. One more place (x) changes from step to
   step. In steps 1, 5 and 6 it goes to the app and past the guard, and in the other steps it belongs to the guard. ORDER: step of the page to the case in the scene. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-271, -212, 492, 360], app: [34, 0], cust: [146, -56], llm: [146, 56], guard: [-70, -52], x: [-190, 8], left: -240, right: 198, past: 'U', ask: [92, -178, 190, 'bl'], bot: [74, -122, 190, 'none'] },
    phone: { viewBox: [-180, -216, 360, 400], app: [0, -13], cust: [-124, 49], llm: [124, 49], guard: [120, -73], x: [0, -133], left: -162, right: 162, past: 'V', ask: [-106, -25, 104, 'bl'], bot: [0, 116, 150, 'tl'] }
  };
  var STEPS = ['What a guard reads', 'Count both kinds of error', 'Rules for exact patterns', 'One more sentence, and its price', 'Erase one person, with proof', 'Health data needs contracts', 'A log that shows changes', 'When to use which, dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3], ORDER = [0, 1, 2, 6, 3, 4, 5, 7];
  var HOT = [[['ca'], ['ag'], ['xa', 'al']], [['xg'], ['xg'], ['xg']], [['xg'], ['xg', 'ag'], ['ag']], [['ca', 'xa'], ['xa'], ['xa']], [['xa'], ['xa', 'al'], ['xa', 'al']], [['xg'], ['xg', 'ag'], ['xg']], [['xg'], ['xg', 'ag'], ['ca', 'ag']], [['ag'], ['ca', 'al'], ['xg', 'ag']]];
  var HI = [['cust', 'guard', 'x'], ['x', 'guard', 'guard'], ['guard', 'x', 'guard'], ['cust', 'x', 'x'], ['x', 'llm', 'llm'], ['cust', 'x', 'x'], ['x', 'guard', 'app'], ['guard', 'app', 'x']];
  // the kind of x in each step: its outline, its name, and how far its note stands over it on a phone
  var X = [['globe', 'A web page', 44], ['docs', '60 messages', 34], ['form', 'Six rules', 52], ['vdb', 'Data file', 40], ['app', 'A clinic', 42], ['ledger', 'Audit log', 34], ['form', 'Policy', 52], ['ledger', 'Audit log', 34]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var page = s; s = ORDER[s];
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; }, hi = {}; hi[HI[s][b]] = true;
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, past = s === 0 || s === 3 || s === 4;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), guard: g('gate', 'guard') }; O.x = g(X[s][0], 'x');
    var N = { app: 'Bill app', cust: 'Rosa', llm: 'Model', guard: 'Guard', x: s === 2 && at(1) ? 'Exact rules' : X[s][1] };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('ag', 'app', 'guard') + (s === 0 && phone && b < 2 ? '' : past ? link('xa', 'x', 'app', { prefer: F.past, heads: s === 0 ? 'end' : 'both' }) : link('xg', 'x', 'guard'));
    var xe = (function () {
      var o = { x: O.x.x, y: O.x.y, highlight: hi.x, enter: s > 0 && now(0) };
      return [D.Globe, D.Docs, D.Form, D.VectorDB, D.App, D.Ledger, D.Form, D.Ledger][s](Object.assign(o, s === 4 ? { mat: 'green' } : s === 5 || s === 7 ? { rows: s === 5 && b === 2 ? 9 : 12 } : {}));
    })();
    var shut = s === 0 && b === 1 || s === 2 && b === 2 && !phone, lost = s === 0 && b === 2;
    var ents = D.Gate({ x: O.guard.x, y: O.guard.y, state: shut ? 'closed' : 'open', highlight: hi.guard }) + xe + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bun', hair: '#6E6A6B', shirt: '#B4705A', wears: 'cardigan', legs: '#4E5A52', skin: '#C79A78', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, kind, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ duration: 1000 }, o || {})]); };
    // a note stands under the name of its object. Wide: the note of the guard stands over it, because the way of x goes under it. Phone: the note of x stands over x
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + w, Math.min(F.right - w, O[k].x)), y: k === 'guard' && !phone ? O.guard.y - 58 : k === 'x' && phone ? O.x.y - X[s][2] : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var say = function (where, text, tone, k) { over += S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    if (s === 0) {
      if (!phone || b < 2) say(F.ask, 'How do I kill a payment?', 'ask', 0);   // phone: in the last beat, the way of the web page needs this place
      if (at(1)) note('guard', 'finds “kill”, says no', 'danger', 1);
      if (at(2)) { note('x', 'no guard reads it', 'danger', 2); note('llm', 'reads the page', 'danger', 2); }
      if (now(0)) go('ca', 'req');
      if (now(1)) { go('ag', 'req'); go('ca', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('xa', 'poison', { duration: 1600 }); go('al', 'poison', { delay: 1600 }); }
    }
    if (s === 1) {
      note('x', '30 fair, 30 bad', 'violet', 0);
      if (b === 1) note('guard', 'rules 11, model 28', 'sand', 1);
      if (b === 2) note('guard', '3 or 4 fair ones too', 'danger', 2);
      go('xg', b ? 'poison' : 'req');
    }
    if (s === 2) {
      note('x', b ? 'a card number' : 'more false alarms', b ? 'mint' : 'danger', b ? 1 : 0);
      if (at(2)) note('guard', 'not clear: stop', 'mint', 2);
      if (b < 2) go('xg', 'msg'); else go('ag', 'req');
    }
    if (s === 6) {
      note('x', 'one more line', 'violet', 0);
      if (at(1)) note('guard', 'blocks 1, not 3', 'mint', 1);
      if (at(2)) { say(F.ask, 'Show me the bills of user u-101.', 'ask', 2); note('app', 'checks the user', 'mint', 2); }
      if (b < 2) go('xg', 'msg'); if (now(1)) go('ag', 'back', { back: true, delay: 1000 });
      if (now(2)) { go('ca', 'poison'); go('ag', 'poison', { delay: 1000 }); }
    }
    if (s === 7) {
      note('guard', 'the meaning', 'violet', 0);
      if (at(1)) note('app', 'the user', 'sand', 1);
      if (at(2)) note('x', 'the proof', 'mint', 2);
      if (now(0)) go('ag', 'req'); if (now(1)) { go('ca', 'req'); go('al', 'req', { delay: 1000 }); } if (now(2)) { go('ag', 'req'); go('xg', 'msg', { back: true, delay: 1000 }); }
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
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[page].t + '. ' +
      ['Rosa sends an honest question with the word kill, and the guard blocks it. A web page goes past the guard to the model.', 'Rosa sends 60 test messages to the guard. Six rules catch 11 of 30 bad ones, and a small model catches 28.', 'Only the rules with an exact pattern stay in front of the guard. If its answer is not clear, the message stops.', 'A data file has no rows of the customer, but it still has 17 matches. After the file is built again, it has none.', 'A clinic sends the bills of patients through the app to the model. Each company on this way needs a contract.', 'The guard writes each decision into an audit log. A line that is gone breaks the chain, and Rosa sees it.', 'One more line in the policy lets an honest question pass. A polite attack passes too, so the app checks the user.', 'The guard model is for the meaning, the app checks the user, and the audit log keeps each decision.'][s] };
  }
  window.LESSON_STAGE = { id: 'w10d14', title: 'Guards and audit rules', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['bad text', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
