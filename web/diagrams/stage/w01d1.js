/* w01d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d1 · What an AI engineer does, in the new form: the stage is the map of the page. Six steps, with the names and the order of
   the six parts (content/w01d1.tour.json). The assistant is in the middle, and the same four things stand around it:
   Chat model -(U)-> Assistant -(V)-> Customers; Sam -(V)-> Assistant; the fourth place holds the thing of the step
   (reports, the job ads, the evals, the six lines). Step 3 is about the order of a week, so it is a sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -154, 492, 352],
      O: { app: G.app(0, 0), llm: G.model(-154, -77), cust: G.person(154, -77), sam: G.person(-154, 77), side: [154, 77], ads: G.docs(-84, 112) },
      at: { llm: [-154, -120], cust: [154, -128], app: [0, -44], appLow: [0, 100], side: [154, 182], sam: [-142, 176], a1: [20, -130, 190, 'none'], a2: [20, -92, 190, 'none'], msg: [96, -128, 190, 'br'] },
      seq: { x: 0, y: -132, w: 476, row: 48 } },
    phone: { viewBox: [-180, -194, 360, 400],
      O: { app: G.app(0, 0), llm: G.model(-119, -59.5), cust: G.person(119, -59.5), sam: G.person(-119, 59.5), side: [119, 59.5], ads: G.docs(-42, 98) },
      at: { llm: [-112, -104], cust: [112, -112], app: [0, -44], appLow: [0, 96], side: [112, 166], sam: [-104, 158], a1: [0, -166, 200, 'none'], a2: [0, -134, 200, 'none'], msg: [66, -138, 170, 'br'] },
      seq: { x: 0, y: -176, w: 350, row: 58 } }
  };
  var STEPS = ['Three ads that sound alike', 'What the ads ask for', 'A week with real outputs', 'What you already know', 'Does it need AI?', 'Six lines before code']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 3, 4];
  var SIDE = ['Reports', '889 job ads', '', 'Evals', 'Evals', 'Six lines'];
  var HOT = [[[], ['as'], [], ['la', 'ac']], [[], ['la'], []], [], [['la'], ['sa'], ['ac'], ['as']], [['ac'], ['la', 'ac'], ['ac']], [['sa'], ['as'], ['as'], ['as']]];
  var HI = [[['sam'], ['side'], ['llm'], ['app']], [['side'], ['app'], ['llm']], [], [['llm'], ['sam'], ['cust'], ['side']], [['app'], ['llm'], ['side']], [['sam'], ['side'], ['side'], ['side']]];

  // Step 3 is about the order of the work in one week: a sequence (flat, no floor)
  function week(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: 26, idp: 'wk', upto: [-1, 0, 2, 3][b], hot: [-1, 0, 2, 3][b], hiActors: [['app'], ['sam'], ['ev'], ['app']][b],
      actors: [{ id: 'app', name: 'Assistant', mat: 'blue' }, { id: 'sam', name: 'Sam', mat: 'yellow' }, { id: 'ev', name: 'Evals', mat: 'green' }],
      phases: [{ at: 0, label: 'first: read' }, { at: 1, label: 'then: change one thing' }, { at: 3, label: 'last: ship' }],
      msgs: [{ from: 'app', to: 'sam', text: '40 real chats' }, { from: 'sam', to: 'ev', text: 'a new search' }, { from: 'ev', to: 'sam', text: 'better or worse', reply: true }, { from: 'sam', to: 'app', text: 'the good change' }] };
    var pk = '', anims = [], go = function (k, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push(['wk' + k, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (b === 1) go(0, 'c', 'msg');
    if (b === 2) { go(1, 'n', 'msg'); go(2, 'r', 'back', { delay: 1100 }); }
    if (b === 3) go(3, 'g', 'back');
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram of one week. Sam reads 40 real chats of the assistant. Then he sends a new search to the evals, and they tell him if it is better or worse. Last, the good change goes to the assistant.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, sx = F.O.side[0], sy = F.O.side[1];
    if (s === 2) return week(b, F);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var side = s === 1 ? G.docs(sx, sy) : s === 0 || s === 5 ? G.form(sx, sy) : G.gate(sx, sy);
    var L = { la: D.Connect(O.llm, O.app, { id: 'la', heads: s === 0 ? 'end' : 'both', variant: v('la') }), ac: D.Connect(O.app, O.cust, { id: 'ac', heads: 'both', variant: v('ac') }), sa: D.Connect(O.sam, O.app, { id: 'sa', variant: v('sa') }) };
    if (s !== 1) L.as = D.Connect(O.app, side, { id: 'as', variant: v('as') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (s === 0 ? D.Docs({ x: O.ads.x, y: O.ads.y }) : '') +
      (s === 1 ? D.Docs({ x: sx, y: sy, highlight: hi.side }) : s === 0 || s === 5 ? D.Form({ x: sx, y: sy, highlight: hi.side, enter: s === 5 && b === 0 }) : D.Gate({ x: sx, y: sy, state: 'open', highlight: hi.side })) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'person', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', hold: 'laptop', face: 'right', highlight: hi.sam });
    var names = [['llm', O.llm, 'Chat model'], ['app', O.app, 'Assistant'], ['cust', O.cust, 'Customers'], ['sam', O.sam, 'Sam'], ['side', side, SIDE[s]]];
    var over = names.map(function (n) { return P({ x: n[1].x, y: G.under(n[1]) + (n[0] === 'side' && (s === 3 || s === 4) ? 7 : 0), text: n[2], tone: hi[n[0]] ? 'mint' : 'plain' }); }).join('') + (s === 0 ? P({ x: O.ads.x, y: G.under(O.ads), text: '3 job ads' }) : '');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      if (at(1)) over += note(T.side, 'by a data scientist', 'sand', 1);
      if (at(2)) over += note(T.llm, 'by an ML engineer', 'violet', 2);
      if (at(3)) over += note(T.app, 'by an AI engineer', 'mint', 3);
      if (now(1)) go('as', 'd', 'write');
      if (now(3)) { go('la', 'm', 'msg'); go('ac', 'p', 'back', { delay: 1200 }); }
    }
    if (s === 1) {
      if (at(1)) over += note(T.app, 'about 70% build here', 'mint', 1);
      if (at(2)) over += note(T.llm, 'under 2% train it', 'danger', 2);
      if (now(1)) go('la', 'm', 'msg');
    }
    if (s === 3) {
      over += note(T.llm, 'slow and costly', 'danger', 0);
      if (at(1)) over += note(T.sam, 'retries, limits, logs', 'mint', 1);
      if (at(2)) over += say(T.a1, 'It is due on the 5th.', 'bot', 2) + say(T.a2, 'Your payment is due March 5.', 'bot', 2);
      if (at(3)) over += note(T.side, 'both say the 5th: pass', 'mint', 3);
      if (now(0)) go('la', 'm', 'msg');
      if (now(2)) { go('ac', 'r1', 'back', { duration: 900 }); go('ac', 'r2', 'back', { duration: 900, delay: 900 }); }
      if (now(3)) go('as', 'e', 'msg');
    }
    if (s === 4) {
      over += note(T.app, 'an amount: plain code', 'sand', 0);
      if (at(1)) over += say(T.msg, 'my autopay didnt go thru??', 'ask', 1) + note(T.llm, 'fits messy text', 'mint', 1);
      if (at(2)) over += note(T.side, 'months of work', 'violet', 2);
      if (now(0)) go('ac', 'c', 'back');
      if (now(1)) { go('ac', 'q', 'req', { back: true }); go('la', 'q2', 'req', { back: true, delay: 1200 }); }
    }
    if (s === 5) {
      if (at(1)) over += note(T.cust, 'who may do what', 'sand', 1);
      if (at(2)) over += note(T.app, 'a cost limit, a stop', 'danger', 2);
      if (at(3)) over += note(T.side, 'each line: a test', 'mint', 3);
      if (now(0)) go('sa', 'w', 'write');
      if (b >= 1) go('as', 'l', 'msg', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A support assistant stands in the middle. It uses a chat model and answers customers. Sam builds it.' + (SIDE[s] ? ' In front stands: ' + SIDE[s] + '.' : '') };
  }
  window.LESSON_STAGE = { id: 'w01d1', title: 'What an AI engineer does', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['work of the team', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.577, "beats": [{"t": 0.5, "d": 3.445, "text": "Sam gets three job ads, and the titles all sound alike."}, {"t": 4.695, "d": 3.683, "text": "A data scientist starts with business data, and ships reports."}, {"t": 9.127, "d": 4.743, "text": "An ML engineer starts with training data, and ships a trained model."}, {"t": 14.62, "d": 3.656, "text": "An AI engineer starts with that model, and ships a product."}], "rule": ["insight", "Key idea", "Two questions sort a role: what does it start with, and what does it ship?"]}, {"dur": 11.344, "beats": [{"t": 0.5, "d": 3.513, "text": "A study read 889 ads for AI engineers."}, {"t": 4.763, "d": 2.814, "text": "About 70% of the roles build an app on a model."}, {"t": 8.327, "d": 1.716, "text": "Under 2% of them train the model."}], "rule": ["tip", "Learn this first", "The ads ask most for RAG, prompts and model APIs. Start there, and leave model training for later."]}, {"dur": 15.936, "beats": [{"t": 0.5, "d": 3.147, "text": "So Sam spends his week with the outputs of the support assistant."}, {"t": 4.397, "d": 2.827, "text": "He reads 40 real chats and writes down each error."}, {"t": 7.973, "d": 2.78, "text": "Then he changes one thing, and the evals test it."}, {"t": 11.503, "d": 3.133, "text": "A good change goes to the customers, and he watches the cost."}], "rule": ["warn", "The gap", "Two teachers of evals spend 60 to 80% of their time on errors and evals. Only 4.5% of the ads mention evaluation."]}, {"dur": 19.295, "beats": [{"t": 0.5, "d": 3.987, "text": "The model is slow, it costs money, and it is sometimes wrong."}, {"t": 5.237, "d": 3.487, "text": "Sam knows how to handle that, with retries, limits and logs."}, {"t": 9.475, "d": 3.678, "text": "One thing is new: the same question can get two right answers."}, {"t": 13.902, "d": 4.092, "text": "So an eval checks the due date, and the other words can change."}], "rule": ["insight", "The new part", "An exact assert fails on a right answer in other words. An eval checks the fact."]}, {"dur": 15.693, "beats": [{"t": 0.5, "d": 4.325, "text": "A payment amount must be exact each time, so plain code computes it."}, {"t": 5.575, "d": 4.449, "text": "But customers write one problem in many ways, and there a model fits."}, {"t": 10.774, "d": 3.62, "text": "A demo takes a weekend, and reliable behavior takes months."}], "rule": ["tip", "Ask first", "Does the feature need a model at all? If a simple rule works, use the rule."]}, {"dur": 17.444, "beats": [{"t": 0.5, "d": 3.624, "text": "Before Sam writes code, he writes six lines about the project."}, {"t": 4.874, "d": 3.823, "text": "They name the user, the allowed action and the work by hand today."}, {"t": 9.447, "d": 3.922, "text": "They also name the cost limit, the worst error and when to stop."}, {"t": 14.118, "d": 2.026, "text": "Later, each line becomes a test."}], "rule": ["next", "Rule", "Put a number in each limit. A limit with no number cannot become a test."]}]} };
  window.LESSON_STAGE = keep;
})();
