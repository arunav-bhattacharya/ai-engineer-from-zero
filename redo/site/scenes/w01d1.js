/* w01d1 · What an AI engineer does, in the new form: the stage is the map of the page. Seven steps, with the names and the order of
   the seven parts (content/w01d1.tour.json). The assistant is in the middle, and the same four things stand around it:
   Chat model -(U)-> Assistant -(V)-> Customers; Sam -(V)-> Assistant; the fourth place holds the thing of the step
   (reports, the job ads, the evals, the six lines). Step 4 is about the order of a week, so it is a sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -154, 492, 352],
      O: { app: G.app(0, 0), llm: G.model(-154, -77), cust: G.person(154, -77), sam: G.person(-154, 77), side: [154, 77], ads: G.docs(-84, 112) },
      at: { llm: [-154, -120], cust: [154, -128], app: [0, -44], appLow: [0, 100], side: [154, 182], sam: [-142, 176], a1: [20, -130, 190, 'none'], a2: [20, -92, 190, 'none'], msg: [96, -128, 190, 'br'] },
      seq: { x: 0, y: -132, w: 476, row: 38 } },
    phone: { viewBox: [-180, -194, 360, 400],
      O: { app: G.app(0, 0), llm: G.model(-119, -59.5), cust: G.person(119, -59.5), sam: G.person(-119, 59.5), side: [119, 59.5], ads: G.docs(-42, 98) },
      at: { llm: [-112, -104], cust: [112, -112], app: [0, -44], appLow: [0, 96], side: [112, 166], sam: [-104, 158], a1: [0, -166, 200, 'none'], a2: [0, -134, 200, 'none'], msg: [66, -138, 170, 'br'] },
      seq: { x: 0, y: -176, w: 350, row: 48 } }
  };
  var STEPS = ['Three ads that sound alike', 'What the ads ask for', 'What you already know', 'A week with real outputs', 'Does it need a model?', 'Six lines before code', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 3, 4, 3];
  var SIDE = ['Reports', '889 job ads', 'Evals', '', 'Plain code', 'Six lines', 'Evals'];
  var HOT = [[[], ['as'], [], ['la', 'ac']], [[], ['la'], []], [['la'], ['sa'], ['ac'], ['as']], [], [['la'], ['as'], ['la', 'ac']], [['sa'], ['as'], ['as'], ['as']], [['ac', 'sa'], ['sa', 'as'], ['ac']]];
  var HI = [[['sam'], ['side'], ['llm'], ['app']], [['side'], ['app'], ['llm']], [['llm'], ['sam'], ['cust'], ['side']], [], [['llm'], ['side'], ['cust']], [['side'], ['cust'], ['app'], ['side']], [['sam'], ['side'], ['app']]];

  // Step 4 is about the order of the work in one week: a sequence (flat, no floor)
  function week(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: 20, idp: 'wk', upto: [0, 1, 2, 4][b], hot: [0, 1, 2, 4][b], hiActors: [['sam'], ['app'], ['sam'], ['app']][b],
      actors: [{ id: 'app', name: 'Assistant', mat: 'blue' }, { id: 'sam', name: 'Sam', mat: 'yellow' }, { id: 'ev', name: 'Evals', mat: 'green' }],
      phases: [{ at: 0, label: 'first: read' }, { at: 2, label: 'then: change one thing' }, { at: 4, label: 'last: ship' }],
      msgs: [{ from: 'app', to: 'sam', text: '40 real chats' }, { from: 'app', to: 'sam', text: 'wrong part found' }, { from: 'sam', to: 'ev', text: 'one line changed' }, { from: 'ev', to: 'sam', text: '9 of 10 pass', reply: true }, { from: 'sam', to: 'app', text: 'the good change' }] };
    var pk = '', anims = [], go = function (k, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push(['wk' + k, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (b === 0) go(0, 'c', 'msg');
    if (b === 1) go(1, 'w', 'msg');
    if (b === 2) go(2, 'n', 'msg');
    if (b === 3) { go(3, 'r', 'back'); go(4, 'g', 'back', { delay: 1100 }); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram of one week. Sam reads 40 real chats of the assistant, and he finds a wrong answer. Then he changes one line, and the evals pass 9 of 10. Last, the change goes to the assistant.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, sx = F.O.side[0], sy = F.O.side[1];
    if (s === 3) return week(b, F);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var side = s === 1 ? G.docs(sx, sy) : s === 0 || s === 5 ? G.form(sx, sy) : s === 4 ? G.tool(sx, sy) : G.gate(sx, sy);
    var L = { la: D.Connect(O.llm, O.app, { id: 'la', heads: s === 0 ? 'end' : 'both', variant: v('la') }), ac: D.Connect(O.app, O.cust, { id: 'ac', heads: 'both', variant: v('ac') }), sa: D.Connect(O.sam, O.app, { id: 'sa', variant: v('sa') }) };
    if (s !== 1) L.as = D.Connect(O.app, side, { id: 'as', variant: v('as') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (s === 0 ? D.Docs({ x: O.ads.x, y: O.ads.y }) : '') +
      (s === 1 ? D.Docs({ x: sx, y: sy, highlight: hi.side }) : s === 0 || s === 5 ? D.Form({ x: sx, y: sy, highlight: hi.side, enter: s === 5 && b === 0 }) : s === 4 ? D.Tool({ x: sx, y: sy, highlight: hi.side }) : D.Gate({ x: sx, y: sy, state: 'open', highlight: hi.side })) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'person', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', hold: 'laptop', face: 'right', highlight: hi.sam });
    var names = [['llm', O.llm, 'Chat model'], ['app', O.app, 'Assistant'], ['cust', O.cust, 'Customers'], ['sam', O.sam, 'Sam'], ['side', side, SIDE[s]]];
    var over = names.map(function (n) { return P({ x: n[1].x, y: G.under(n[1]) + (n[0] === 'side' && (s === 2 || s === 6) ? 7 : 0), text: n[2], tone: hi[n[0]] ? 'mint' : 'plain' }); }).join('') + (s === 0 ? P({ x: O.ads.x, y: G.under(O.ads), text: '3 job ads' }) : '');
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
    if (s === 2) {
      over += note(T.llm, 'a call can fail', 'danger', 0);
      if (at(1)) over += note(T.sam, 'retry, wait, log', 'mint', 1);
      if (at(2)) over += say(T.a1, 'It is due on the 5th.', 'bot', 2) + say(T.a2, 'Your payment is due March 5.', 'bot', 2);
      if (at(3)) over += note([T.side[0] - (phone ? 0 : 26), T.side[1]], 'both say the 5th: pass', 'mint', 3);
      if (now(0)) go('la', 'm', 'msg');
      if (now(2)) { go('ac', 'r1', 'back', { duration: 900 }); go('ac', 'r2', 'back', { duration: 900, delay: 900 }); }
      if (now(3)) go('as', 'e', 'msg');
    }
    if (s === 4) {
      if (now(0)) over += note(T.app, 'does it need a model?', 'sand', 0);
      if (at(1)) over += note(T.side, 'exact amounts', 'mint', 1);
      if (at(2)) over += say(T.msg, 'my autopay didnt go thru??', 'ask', 2) + note(T.llm, 'fits messy text', 'mint', 2);
      if (now(0)) go('la', 'm', 'msg');
      if (now(1)) go('as', 'c', 'msg');
      if (now(2)) { go('ac', 'q', 'req', { back: true }); go('la', 'q2', 'req', { back: true, delay: 1200 }); }
    }
    if (s === 5) {
      if (at(1)) over += note(T.cust, 'who may do what', 'sand', 1);
      if (at(2)) over += note(T.app, 'a cost limit, a stop', 'danger', 2);
      if (at(3)) over += note(T.side, 'each line: a test', 'mint', 3);
      if (now(0)) go('sa', 'w', 'write');
      if (b >= 1) go('as', 'l', 'msg', { back: true });
    }
    if (s === 6) {
      over += note(T.sam, 'reads real chats', 'mint', 0);
      if (at(1)) over += note(T.side, 'after each change', 'mint', 1);
      if (at(2)) over += note(T.app, 'a demo: not tested', 'danger', 2);
      if (now(0)) { go('ac', 'c', 'msg', { back: true }); go('sa', 'c2', 'msg', { back: true, delay: 1200 }); }
      if (now(1)) { go('sa', 'n', 'write'); go('as', 'e', 'msg', { delay: 1200 }); }
      if (now(2)) go('ac', 'g', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A support assistant stands in the middle. It uses a chat model and answers customers. Sam builds it.' + (SIDE[s] ? ' In front stands: ' + SIDE[s] + '.' : '') };
  }
  window.LESSON_STAGE = { id: 'w01d1', title: 'What an AI engineer does', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['work of the team', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
