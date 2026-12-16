/* w08d8 · Agentic RAG: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your loop sits where two axis lines cross, with two mirror pairs of spokes. The customer is 10 cells up the -U line,
   with the router (a signpost) halfway, at 5 cells, and the model is 10 cells along V; the search tools are 8 cells
   along -V and the bill-pay tools 8 cells along U, with their table further down that line (14 cells). In step 1 the
   pipeline has no router and no bill-pay tools.
   The story, in seven lines:
   1. The place: the Acme BillPay help chat, and your RAG bot answers it.
   2. The people: Mia, a customer, and you, who build the bot.
   3. The stake: Mia asks if PAY-0043 will be tried again; the pipeline cites the rule and never reads her payment.
   4. The search: give the model the choice: a router, its own queries, a WEAK note.
   5. The first fix: the agent reads PAY-0043, sees FAILED and stops before the rule; gate 2 lets the reply out.
   6. The turn: measure both on 21 evals: the pipeline passes 18 with 1 call, the agent 13 to 16 with about 4.
   7. The return: back to Mia: doc questions go to the pipeline, the loop keeps account steps; your router decides.
   Bubbles stand in a column top left (x 28 - 272) and notes in its
   mirror top right (x 28 + 272); a step that ends with no bubble puts one note top left.
   Each step is a run of beats (content/w08d8.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(-84, 0), user: G.person(-224, -70), post: G.signpost(-154, -35), llm: G.model(56, -70),
    docs: G.shelf(-196, 56), tool: G.tool(28, 56), db: G.ledger(112, 98) };
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: LX, y: -146 }, BOT_SAY = { x: LX, y: -138 }, POST_NAME = { x: -234, y: 3 };   // the two bubbles never show at once
  var LN0 = { x: LX, y: -150 };   // a step that ends with no bubble puts one note where the bubbles stand
  var R = function (i) { return { x: RX, y: -150 + i * 28 }; };   // the right column of notes, the mirror of the bubbles
  var STEPS = [
    { t: 'The pipeline cites the rule, and never sees the payment', short: 'Router', sec: 0 },
    { t: 'A router gives each message a path and its tools', short: 'Queries', sec: 1 },
    { t: 'The model writes the queries, and a WEAK note is rare', short: 'The stop', sec: 2 },
    { t: 'The agent reads the payment and stops before the rule', short: 'Measure', sec: 3 },
    { t: 'The pipeline wins on the doc questions', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // the route that the router picks, per step and beat ('' = no router yet, or no pick)
  var ROUTE = [['', '', '', ''], ['', 'docs', 'account', 'docs'], ['docs', 'docs', 'docs', 'docs'],
    ['account', 'account', 'account', 'account'], ['', '', '', 'account']];
  var HI = [[['user'], ['docs'], ['docs'], ['user']], [['post'], ['post', 'docs'], ['post', 'tool'], ['post']], [['llm'], ['docs'], ['docs'], ['user']],
    [['tool'], ['llm'], ['user'], ['app']], [['user'], ['docs'], ['llm'], ['user']]];
  var HOT = [[['ua'], ['ad'], ['am'], ['ua']], [['up', 'pa'], ['pa', 'ad'], ['pa', 'at'], ['up', 'pa']], [['am'], ['ad'], ['ad'], ['up', 'pa']],
    [['at', 'tl'], ['am'], ['pa', 'up'], ['pa']], [['up', 'pa'], ['ad'], ['am', 'at'], ['up', 'pa']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var route = ROUTE[s][b], pipe = s === 0;
    var noDocs = false, noTool = pipe || (s === 1 && b !== 2) || s === 2;   // tools the path does not get
    var L = pipe ? { ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }) } :
      { up: D.Connect(O.user, O.post, { id: 'up', heads: 'end', variant: v('up') }), pa: D.Connect(O.post, O.app, { id: 'pa', heads: 'both', variant: v('pa') }) };
    L.am = D.Connect(O.app, O.llm, { id: 'am', heads: 'both', variant: v('am') });
    L.ad = D.Connect(O.app, O.docs, { id: 'ad', heads: 'both', variant: noDocs ? 'off' : v('ad') });
    L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: noTool ? 'off' : v('at') });
    L.tl = D.Connect(O.tool, O.db, { id: 'tl', heads: 'both', variant: noTool ? 'off' : v('tl') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var arm = function (dir, label) { return { dir: dir, label: label, on: route === label }; };
    var ents = D.Ledger({ x: O.db.x, y: O.db.y, rows: 3, highlight: hi.db, dim: noTool }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, mat: 'orange', highlight: hi.tool, dim: noTool }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs, dim: noDocs }) +
      (pipe ? '' : D.Signpost({ x: O.post.x, y: O.post.y, highlight: hi.post, arms: [arm('V', 'direct'), arm('-V', 'docs'), arm('U', 'account')] })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: s === 4 && b < 3 ? 'bot' : 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: O.app.x, y: G.under(O.app), text: pipe ? 'RAG pipeline' : s === 4 ? 'Both bots' : 'Your agent loop', tone: tone('app') }) +
      P({ x: O.user.x - 64, y: O.user.y + 20, text: s === 4 && b < 3 ? 'compare.py' : 'Mia', tone: tone('user') }) +
      P({ x: O.llm.x, y: G.under(O.llm), text: 'The model', tone: tone('llm') }) +
      P({ x: O.docs.x, y: G.under(O.docs), text: '2 search tools: the docs', tone: tone('docs') }) +
      P({ x: O.tool.x - 24, y: G.under(O.tool), text: '3 bill-pay tools', tone: tone('tool') }) +
      P({ x: O.db.x + 40, y: G.under(O.db), text: 'billpay.db', tone: tone('db') });
    if (!pipe) over += P({ x: POST_NAME.x, y: POST_NAME.y, text: 'Router', tone: hi.post ? 'violet' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'PAY-0043 failed. Will you try it again?';
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, ASK, 'ask', 0);
      if (at(1)) over += note(R(0), 'fixed steps · search once', 'sand', 1);
      if (at(2)) { over += note(R(1), 'found: failed-payments.md#3', 'mint', 2); over += say(BOT_SAY, 'No, we do not retry a returned payment. [failed-payments.md#3]', 'good', 2); }
      if (at(3)) over += note(R(2), 'PAY-0043: never looked up', 'danger', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ad', 's', 'msg'); go('ad', 's2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'c', 'msg'); go('am', 'c2', 'back', { back: true, delay: 1000 }); go('ua', 'r', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 1) {
      over += note(R(0), 'router: direct · docs · account', 'violet', 0);
      if (now(1)) over += say(USER_SAY, 'How much is the late fee?', 'ask', 1);
      if (now(2)) over += say(USER_SAY, ASK, 'ask', 2);
      if (at(1)) over += note(R(1), 'docs: only the 2 search tools', route === 'docs' ? 'violet' : 'plain', 1);
      if (at(2)) over += note(R(2), 'account: + the 3 bill-pay tools', route === 'account' ? 'violet' : 'plain', 2);
      if (at(3)) over += note(LN0, 'unsure? docs · 6 of 6 labels right', 'sand', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('ad', 's', 'msg', { delay: 2000 }); }
      if (now(2)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('at', 't', 'msg', { delay: 2000 }); }
    }
    if (s === 2) {
      over += note(R(0), 'model: 1 to 3 queries, one per part', 'violet', 0);
      if (at(1)) over += note(R(1), 'best score under 0.5: WEAK, no chunks', 'sand', 1);
      if (at(2)) over += note(R(2), 'world cup 0.44: WEAK · weather 0.56: chunks', 'danger', 2);
      if (at(3)) over += note(LN0, 'for Mia, the search depends on her payment', 'sand', 3);
      if (now(0)) { go('am', 'c', 'msg', { back: true }); go('ad', 's', 'msg', { delay: 1000 }); }
      if (now(1)) go('ad', 'w', 'poison', { back: true });
      if (now(2)) { go('ad', 's2', 'msg'); go('ad', 'w2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, ASK, 'ask', 0);
      over += note(R(0), 'get_payment_status → FAILED', 'mint', 0);
      if (at(1)) over += note(R(1), 'model stops: no doc search', 'danger', 1);
      if (now(2) || now(3)) over += say(BOT_SAY, 'The documentation does not contain information about retrying failed payments.', 'bad', 2);
      if (at(2)) over += note(R(2), 'the rule: failed-payments.md#3', 'mint', 2);
      if (at(3)) over += note(R(3), 'gate 2: an account lookup, so it passes', 'sand', 3);
      if (now(0)) { go('up', 'q', 'req'); go('at', 't', 'msg', { delay: 1000 }); go('tl', 't2', 'mine', { delay: 2000 }); go('tl', 't3', 'back', { back: true, delay: 3000 }); }
      if (now(1)) go('am', 'c', 'msg');
      if (now(2)) { go('pa', 'r', 'back', { back: true }); go('up', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note(R(0), 'the same 21 evals → both bots', 'sand', 0);
      if (at(1)) over += note(R(1), 'pipeline, 9b: 18 of 21 · 1 call', 'mint', 1);
      if (at(2)) over += note(R(2), 'agent, 9b: 13 to 16 · about 4 calls', 'violet', 2);
      if (at(3)) over += note(LN0, 'docs → the pipeline · account → the loop', 'ink', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('ad', 's', 'msg'); go('am', 'c', 'msg', { delay: 1000 }); }
      if (now(2)) { go('am', 'c', 'msg'); go('ad', 's', 'msg', { delay: 600 }); go('at', 't', 'msg', { delay: 1200 }); go('am', 'c2', 'msg', { delay: 1800 }); }
      if (now(3)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('at', 't', 'msg', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An agentic RAG bot on an isometric floor. The customer talks through a router to your agent loop. The loop talks to the model, to two search tools over the docs, and to three bill-pay tools over billpay.db. In the first step the RAG pipeline has no router and searches once.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['Your code, fixed', 'warn'], ['The docs, once', 'warn'], b < 2 ? ['Not yet', 'warn'] : ['Yes, but no account', 'warn']],
      [['The router', 'good'], b === 0 ? ['Not picked yet', 'warn'] : b === 2 ? ['Docs + bill-pay tools', 'good'] : ['The docs only', 'good'], ['Not yet', 'warn']],
      [['The model', 'good'], ['The docs', 'good'], b < 1 ? ['Not yet', 'warn'] : ['WEAK only far off', 'warn']],
      [['The model', 'good'], b < 1 ? ['The payment', 'good'] : ['The payment only', 'warn'], b < 3 ? ['No doc search', 'warn'] : ['Gate 2 lets it out', 'warn']],
      [['Your numbers', 'good'], ['The same 21 evals', 'good'], b < 1 ? ['Count the passes', 'warn'] : ['Pipeline: 18 of 21', 'good']]
    ][s];
    return [['Who picks the path?', C[0][0], C[0][1]], ['What can it search?', C[1][0], C[1][1]], ['Is the evidence enough?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d8', title: 'Agentic RAG', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#efb041', 1], ['database row', '#b79ce6'], ['weak or refused', '#e5534b', 1]],
    viewBox: [-412, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
