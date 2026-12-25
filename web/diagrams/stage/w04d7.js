/* w04d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d7 · Build: ticket classifier: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w04d7.tour.json). classify.py is the hub with four arms: the customer and the model above, two places below that change with the
   step: aid holds what the code uses (rules, examples, gold labels, scores, schema), end holds the queues, the test tickets or a person. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object.
  var FORM = {
    wide: { viewBox: [-266, -214, 492, 366], right: 214, left: -254, app: [-20, -53], cust: [-160, -123], llm: [120, -123], aid: [-160, 17], end: [120, 17], ask: [-60, -187, 300, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 174, left: -174, app: [0, -10], cust: [-122, -71], llm: [122, -71], aid: [-122, 51], end: [122, 51], ask: [-76, -154, 136, 'bl'] }
  };
  var STEPS = ['One ticket, two labels', 'Rules decide the label', 'Test with known answers', 'Count fraud alone', 'Three prompts, one change', 'Is a small gap luck?', 'From test to service', 'When to use a classifier']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  // the kind of drawing of each step: 6 = fraud alone, 7 = when to use it
  var KIND = [0, 1, 3, 6, 2, 4, 5, 7];
  // links: c = Grace, m = the model, a = aid, e = end
  var HOT = [[['c'], ['e'], ['m', 'e']], [['a', 'm'], ['m'], ['a', 'e']], [['e', 'a', 'm'], ['a', 'm'], ['a', 'm']], [['m'], ['m'], ['a']], [['a'], ['a'], ['e']], [['a', 'm'], ['e'], ['m', 'e']], [['e'], ['m', 'a'], ['m', 'a']], [['c', 'e'], ['m'], ['a', 'm']]];
  var HI = [[['cust'], ['end'], ['llm']], [['aid'], ['llm'], ['aid']], [['end', 'aid'], ['aid'], ['aid']], [['app'], ['llm'], ['aid']], [['aid'], ['aid'], ['end']], [['aid'], ['end'], ['llm']], [['end'], ['aid'], ['aid']], [['app'], ['llm'], ['aid']]];
  var AID = [null, 'Rules', ['Rules only', 'Fixed examples', 'Similar examples'], 'Gold labels', 'Scores', 'Schema', 'Fraud tickets', 'Rules'];
  var ROWS = { 1: [['fees'], ['login'], ['fraud']], 2: [['fees'], ['login'], ['fraud']], 3: [['label'], ['priority'], ['fraud']], 4: [['19', 'ok'], ['18', 'ok']], 7: [['fees'], ['login'], ['fraud']], 5: [['fees', 'ok'], ['login', 'ok'], ['fraud', 'ok']] };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var step = s; s = KIND[s];
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, docs = s === 2 && b > 0, test = s >= 2 && s <= 4 || s === 6, team = s === 5, queue = s < 2 || s === 7;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm') };
    if (s > 0 && (s !== 7 || at(2)) && (s !== 6 || at(1))) O.aid = g(docs ? 'docs' : 'form', 'aid');
    if (s !== 5 || at(1)) O.end = g(queue ? 'trays' : test ? 'docs' : 'person', 'end');
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('c', 'cust', 'app', 'end') + link('m', 'app', 'llm', 'both') + link('a', 'aid', 'app', s === 3 || s === 4 || s === 6 ? 'both' : 'end') + (test ? link('e', 'end', 'app', 'end') : link('e', 'app', 'end', 'end'));
    var wrong = s === 0 && b === 1 || s === 3 && b === 1, fraud = s === 0 && at(2) || s === 1 && at(2);
    var ents = D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: 'deep', face: 'right', highlight: hi.cust }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (!O.aid ? '' : docs ? D.Docs({ x: O.aid.x, y: O.aid.y, count: b === 1 ? 7 : 4, highlight: hi.aid, enter: true })
        : D.Form({ x: O.aid.x, y: O.aid.y, title: AID[s].slice ? (s === 2 ? 'Rules' : s === 3 ? 'Gold' : AID[s]) : '', rows: (s === 6 ? [['6', 'ok'], ['11', b === 1 ? 'bad' : 'ok'], ['20', 'ok']] : ROWS[s]).map(function (r) { return { label: r[0], mark: r[1] || (s === 1 && b === 2 && r[0] === 'fraud' ? 'ok' : null) }; }), highlight: hi.aid, enter: now(0) })) +
      (!O.end ? '' : queue ? D.Trays({ x: O.end.x, y: O.end.y, bins: [{ n: 2 }, { n: 1 }, { n: 1 }, { n: 3, hit: !fraud && s < 2 && (s > 0 || at(1)) }, { n: fraud ? 1 : 0, hit: fraud }, { n: 1 }], highlight: hi.end })
        : test ? D.Docs({ x: O.end.x, y: O.end.y, count: 20, highlight: hi.end, enter: s === 2 && now(0) })
        : D.Person({ x: O.end.x, y: O.end.y, role: 'agent', face: 'left', highlight: hi.end, enter: now(1) }));
    var N = { app: 'classify.py', cust: 'Customer', llm: 'The model', aid: s === 2 ? AID[2][b] : AID[s], end: queue ? (s === 7 || s === 0 && b === 0 ? 'Queues' : fraud ? 'Fraud queue' : 'Login queue') : test ? 'Test tickets' : 'Support team' };
    var under = function (k) { return G.under(O[k]); };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join(''), pk = '', anims = [];
    // a note stands under the name of its object, and it ends before the edge of the frame
    var note = function (k, text, tone, from) { var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + w, Math.min(F.right - w, O[k].x)), y: under(k) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s < 2) over += S({ x: F.ask[0], y: F.ask[1], text: 'Someone changed my email. I cannot log in.', tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: s === 0 && now(0) });
    if (s === 0) {
      if (b === 1) over += note('end', 'the wrong queue', 'danger', 1);
      if (at(2)) over += note('llm', 'fraud / high', 'mint', 2);
      if (now(0)) go('c', 't', 'req');
      if (now(1)) go('e', 't', 'poison');
      if (now(2)) { go('m', 'a', 'back', { back: true }); go('e', 't', 'back', { delay: 1000 }); }
    }
    if (s === 1) {
      if (b === 1) over += note('llm', 'login or fraud?', 'sand', 1);
      if (at(2)) over += note('aid', 'fraud wins', 'mint', 2) + note('llm', 'fraud / high', 'mint', 2);
      if (now(0)) { go('a', 'r', 'msg'); go('m', 'r2', 'msg', { delay: 1000 }); }
      if (now(1)) go('m', 'q', 'req');
      if (now(2)) { go('a', 'r', 'msg'); go('e', 't', 'back', { delay: 1000 }); }
    }
    if (s === 2) {
      over += note('aid', ['zero-shot', '7, always the same', '4 for each ticket'][b], ['sand', 'violet', 'violet'][b], b);
      if (now(0)) go('e', 't', 'req');
      go('a', 'x', 'msg', { delay: now(0) ? 1000 : 0 }); go('m', 'x2', 'msg', { delay: now(0) ? 2000 : 1000 });
    }
    if (s === 3) {
      over += note('app', 'finds the JSON', 'violet', 0);
      if (at(1)) over += note('llm', 'billing: wrong', 'danger', 1);
      if (at(2)) over += note('aid', 'chosen by a person', 'mint', 2);
      if (now(0)) go('m', 'a', 'back', { back: true });
      if (now(1)) go('m', 'x', 'poison', { back: true });
      if (now(2)) go('a', 'g', 'msg');
    }
    if (s === 4) {
      over += b < 1 ? note('aid', '19 or 18 of 20', 'sand', 0) : note('aid', 'can be luck', 'danger', 1);
      if (at(2)) over += note('end', 'more tickets', 'mint', 2);
      if (now(0)) go('a', 'g', 'back', { back: true });
      if (now(2)) go('e', 't', 'req');
    }
    if (s === 5) {
      over += note('aid', 'only these labels', 'violet', 0);
      if (at(1)) over += note('app', 'one more try', 'sand', 1);
      if (at(2)) over += note('llm', 'fraud / high', 'mint', 2);
      if (now(0)) { go('a', 'g', 'msg'); go('m', 'g2', 'msg', { delay: 1000 }); }
      if (now(1)) go('e', 't', 'poison');
      if (now(2)) { go('m', 'a', 'back', { back: true }); go('e', 't', 'back', { delay: 1000 }); }
    }
    if (s === 6) {
      over += b < 1 ? note('end', '3 are fraud', 'sand', 0) : b < 2 ? note('aid', '11 gets lost', 'danger', 1) + note('llm', 'names only', 'sand', 1) : note('aid', '3 of 3 caught', 'mint', 2) + note('llm', 'with the rules', 'mint', 2);
      if (now(0)) go('e', 't', 'req');
      if (now(1)) { go('m', 'x', 'back', { back: true }); go('a', 'p', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('m', 'x', 'back', { back: true }); go('a', 'p', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 7) {
      over += b < 1 ? note('app', 'if "E102" in text', 'mint', 0) : b < 2 ? note('llm', 'your own texts', 'violet', 1) : note('llm', 'reads the rules', 'mint', 2);
      if (now(0)) { go('c', 't', 'req'); go('e', 'l', 'back', { delay: 1000 }); }
      if (now(1)) go('m', 't', 'req');
      if (now(2)) { go('a', 'r', 'msg'); go('m', 't', 'req', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['A customer writes a ticket, the classifier puts it in the login queue, but the right label is fraud.', 'The rules go into the prompt. The ticket fits login and fraud, and fraud wins.', 'The same 20 test tickets run with the rules only, with 7 fixed examples, and with 4 similar examples.', 'The code finds the JSON in each reply, and compares the labels with the gold labels.', 'Two prompts get 19 and 18 of 20 tickets right. The gap can be luck, and more tickets make it clear.', 'A schema allows only the labels of the set, and a person takes the tickets that fail two times.', 'Three test tickets are fraud. Without rules one of them gets lost, with the rules all three are caught.', 'Normal code finds an error code. A trained model or a model with rules reads the other texts.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d7', title: 'Build: ticket classifier', level: 'Beginner',
    legend: [['ticket', '#f3b47f'], ['label', '#9fd28f'], ['rules or examples', '#efb041', 1], ['bad reply', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.29, "beats": [{"t": 0.5, "d": 4.777, "text": "A customer writes a ticket: a stranger changed the email, and the login fails."}, {"t": 6.027, "d": 4.183, "text": "The classifier knows only the names of the labels, so it takes the login queue."}, {"t": 10.96, "d": 5.031, "text": "The reply that Helen wants has two labels: the category fraud, and the priority high."}], "rule": ["insight", "Key idea", "Well-defined labels make a good classifier."]}, {"dur": 14.606, "beats": [{"t": 0.5, "d": 4.153, "text": "The prompt holds the rules, with one line for each of the 7 categories."}, {"t": 5.403, "d": 3.645, "text": "This ticket fits two of them, the login problem and the fraud."}, {"t": 9.799, "d": 3.507, "text": "One rule decides it: fraud wins over each other category."}], "rule": ["warn", "Watch out", "A missed fraud case costs the customer money."]}, {"dur": 15.044, "beats": [{"t": 0.5, "d": 4.334, "text": "Your code takes the JSON out of each reply, and it drops the thinking."}, {"t": 5.584, "d": 3.375, "text": "A label outside the set, such as billing, counts as wrong."}, {"t": 9.709, "d": 4.035, "text": "Then your code compares each label with the gold label that a person chose."}], "rule": ["next", "Rule", "A test ticket never stands in the prompt."]}, {"dur": 12.405, "beats": [{"t": 0.5, "d": 3.45, "text": "Three of the test tickets are fraud: 6, 11 and 20."}, {"t": 4.7, "d": 3.415, "text": "With only the names of the labels, ticket 11 gets lost."}, {"t": 8.866, "d": 2.239, "text": "With the rules, the model catches all three."}], "rule": ["warn", "Watch out", "The same accuracy can hide a lost fraud ticket."]}, {"dur": 15.885, "beats": [{"t": 0.5, "d": 4.76, "text": "Now 20 test tickets go through three prompts, and the first one has only the rules."}, {"t": 6.01, "d": 4.259, "text": "The second prompt adds 7 solved examples, the same ones for each ticket."}, {"t": 11.019, "d": 3.566, "text": "The third prompt adds the 4 examples that are most similar to the ticket."}], "rule": ["tip", "Tip", "Change one thing per run, and hold the rest still."]}, {"dur": 14.148, "beats": [{"t": 0.5, "d": 6.237, "text": "The prompt with examples gets 19 tickets right, and the prompt with rules only gets 18."}, {"t": 7.487, "d": 2.489, "text": "The gap is one ticket, so it can be luck."}, {"t": 10.726, "d": 2.122, "text": "A larger test set makes the answer clear."}], "rule": ["tip", "Tip", "Compare ticket by ticket, not only the two scores."]}, {"dur": 17.213, "beats": [{"t": 0.5, "d": 5.168, "text": "In the service, a JSON schema lets the model write only the labels of your set."}, {"t": 6.418, "d": 3.94, "text": "A bad reply gets one more try, and then a person takes the ticket."}, {"t": 11.108, "d": 4.805, "text": "And the ticket about the changed email now gets the label fraud, with a high priority."}], "rule": ["insight", "Key idea", "A schema guarantees the shape. It cannot guarantee the right label."]}, {"dur": 15.188, "beats": [{"t": 0.5, "d": 3.839, "text": "An error code needs no model, because normal code can find it."}, {"t": 5.089, "d": 3.733, "text": "With thousands of labeled texts, a small trained model is faster."}, {"t": 9.572, "d": 4.316, "text": "For messy text and rules that change, send the rules and the ticket to a model."}], "rule": ["next", "Rule", "Take the simplest tool that reads your text well enough."]}]} };
  window.LESSON_STAGE = keep;
})();
