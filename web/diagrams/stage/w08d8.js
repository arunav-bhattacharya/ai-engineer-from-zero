/* w08d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d8 · Agentic RAG: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d8.tour.json). The bot is the hub: customer -(-V)-> bot; the place `in` (the model, the checks, the tests) -(-U)-> bot
   -(-U)-> router -(-U)-> the docs, and router -(-V)-> the payments. In steps 1 and 2 there is no router. In step 7 the two places
   behind the router are the two bots: the pipeline (a belt) and the agent (a model). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, the note of `in` at its left side,
  // and on the phone the note of the router above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], olivia: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -200, 360, 400], app: [0, 29], olivia: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-104, 6, 112, 'bl'], bot: [-6, 172, 120, 'tl'] }
  };
  var STEPS = ['Two bots, two half answers', 'Search becomes a tool', 'A router reads it first', 'The model writes the search', 'Read the trace, then the checks', 'Repair the checks', 'Count, then choose']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  // name and kind of the object at each place, in each step
  var DOCS = ['Help docs', 'docs'], PAY = ['Her payments', 'ledger'], ROUTER = ['Router', 'signpost'], MODEL = ['The model', 'model'];
  var CHECKS = ['The checks', 'form'];
  var OBJ = [
    { far: DOCS, low: PAY }, { far: DOCS, low: PAY, in: MODEL },
    { near: ROUTER, far: DOCS, low: PAY, in: MODEL }, { near: ROUTER, far: DOCS, low: PAY, in: MODEL },
    { near: ROUTER, far: DOCS, low: PAY, in: CHECKS }, { near: ROUTER, far: DOCS, low: PAY, in: CHECKS },
    { near: ROUTER, far: ['Pipeline', 'conveyor'], low: ['Agent', 'model'], in: ['21 tests', 'form'] }
  ];
  var BOT = ['RAG pipeline', 'Agent loop', 'Agent loop', 'Agent loop', 'Agent loop', 'Agent loop', 'Your bot'];
  var HOT = [[['ma'], ['af'], []], [['ai'], ['af'], ['al']], [['ma', 'an'], ['nf'], ['nl']], [['ai'], ['nf'], ['nf']], [['nl', 'an'], [], ['ai', 'ma']],
    [['ai'], ['an', 'nf'], ['ai', 'ma']], [['nf'], ['nl'], ['ma', 'an']]];
  var HI = [[['olivia'], ['far'], ['low']], [['in'], ['far'], ['low']], [['near'], ['far'], ['low']], [['in'], ['far'], ['far']], [['low'], ['far'], ['in']], [['in'], ['far'], ['olivia']], [['far'], ['low'], ['near']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], N = OBJ[s], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var pos = function (k) { return F[k]; };
    O.app = G.app(F.app[0], F.app[1]); O.olivia = G.person(F.olivia[0], F.olivia[1]);
    Object.keys(N).forEach(function (k) { var p = pos(k); O[k] = G[N[k][1]](p[0], p[1]); });
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: phone && id !== 'al' ? 'V' : 'U' }).svg : ''; };
    var links = link('ma', 'olivia', 'app') + link('ai', 'app', 'in') + (s < 2 ? link('af', 'app', 'far') + (s === 1 ? link('al', 'app', 'low') : '') : link('an', 'app', 'near') + link('nf', 'near', 'far') + link('nl', 'near', 'low'));
    var rows = s === 4 ? [r('ids', at(2) ? 'ok' : null), r('lookup', at(2) ? 'ok' : null), r('checker')] : s === 5 ? [r('rule', at(1) ? 'ok' : null), r('ids', at(2) ? 'ok' : null), r('checker', at(2) ? 'ok' : null)] : [r('pipeline', 'ok'), r('agent', at(1) ? 'ok' : null)];
    var route = s === 2 ? ['', '-U', '-V'][b] : s === 6 ? ['', '', '-U'][b] : '-V';
    var draw = function (k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k] };
      switch (N[k][1]) {
        case 'model': o.glow = hi[k]; o.mat = s === 6 ? 'green' : 'blue'; return D.Model(o);
        case 'form': o.rows = rows; return D.Form(o);
        case 'signpost': o.arms = [{ dir: '-U', label: 'docs', on: route === '-U' }, { dir: phone ? 'V' : '-V', label: 'account', on: route === '-V' }]; return D.Signpost(o);
        case 'ledger': o.rows = 3; o.dim = s === 0 && b < 2; return D.Ledger(o);
        case 'conveyor': return D.Conveyor(o);
        default: return D.Docs(o);
      }
    };
    var ents = ['far', 'low', 'near'].filter(function (k) { return N[k]; }).map(draw).join('') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.olivia.x, y: O.olivia.y, role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', face: phone ? 'right' : 'left', highlight: hi.olivia }) + (N.in ? draw('in') : '');
    var name = function (k) { return k === 'app' ? BOT[s] : k === 'olivia' ? 'Customer' : N[k][0]; };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: name(k), tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (k === 'in') { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }
      if (phone && k === 'near') y = o.y - 26;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'My payment PAY-0043 failed. Will you try it again?';
    if (s === 0) {
      over += say(F.ask, ASK, 'ask', 0);
      if (at(1)) over += note('far', 'found: the rule', 'violet', 1) + say(F.bot, 'We do not retry a payment.', 'good', 1);
      if (at(2)) over += note('low', 'no way to it', 'danger', 2);
      if (now(0)) go('ma', 'q', 'req');
      if (now(1)) { go('af', 's', 'msg'); go('af', 's2', 'back', { back: true, delay: 1000 }); go('ma', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 1) {
      over += note('in', 'asks for a tool', 'violet', 0);
      if (at(1)) over += note('far', '2 search tools', 'violet', 1);
      if (at(2)) over += note('low', '3 account tools', 'mint', 2);
      if (now(0)) go('ai', 'c', 'msg', { back: true });
      if (now(1)) { go('af', 's', 'msg'); go('af', 's2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('al', 't', 'msg'); go('al', 't2', 'mine', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += note('near', 'one small call', 'sand', 0);
      if (at(1)) over += note('far', 'label: docs', 'violet', 1);
      if (at(2)) over += note('low', 'label: account', 'mint', 2);
      if (now(0)) { go('ma', 'q', 'req'); go('an', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('nf', 's', 'msg');
      if (now(2)) go('nl', 't', 'msg');
    }
    if (s === 3) {
      over += note('in', '1 to 3 searches', 'violet', 0);
      if (b === 1) over += note('far', 'weak: no text', 'sand', 1);
      if (at(2)) over += note('far', 'weather: 0.56', 'danger', 2);
      if (now(0)) go('ai', 'c', 'msg', { back: true });
      if (now(1)) { go('nf', 's', 'msg'); go('nf', 'w', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('nf', 's', 'msg'); go('nf', 'w', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += say(F.ask, ASK, 'ask', -1) + note('low', 'state: failed', 'mint', 0);
      if (at(1)) over += note('far', 'nobody reads it', 'danger', 1);
      if (at(2)) over += note('in', 'a lookup is enough', 'sand', 2) + say(F.bot, 'The docs have no rule for that.', 'bad', 2);
      if (now(0)) { go('nl', 't', 'msg'); go('nl', 't2', 'mine', { back: true, delay: 1000 }); }
      if (now(2)) { go('ai', 'r', 'back'); go('ma', 'a', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += say(F.ask, ASK, 'ask', -1);
      if (!at(2)) over += note('in', 'no source', 'danger', 0);
      if (at(1)) over += note('far', 'here is the rule', 'mint', 1);
      if (at(2)) over += note('in', 'enough', 'mint', 2) + say(F.bot, 'No. Please make a new payment.', 'good', 2);
      if (now(0)) go('ai', 'r', 'poison', { back: true });
      if (now(1)) { go('an', 's0', 'msg'); go('nf', 's', 'msg', { delay: 1000 }); go('nf', 's2', 'back', { back: true, delay: 2000 }); }
      if (now(2)) { go('ai', 'c', 'back'); go('ma', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 6) {
      over += note('far', '18 of 21, 1 call', 'mint', 0);
      if (at(1)) over += note('low', '13 to 16, 4 calls', 'sand', 1);
      if (at(2)) over += say(F.ask, 'How much is the late fee?', 'ask', 2);
      if (now(0)) go('nf', 'p', 'msg');
      if (now(1)) [0, 1, 2, 3].forEach(function (i) { go('nl', 'c' + i, 'msg', { duration: 900, delay: 300 * i }); });
      if (now(2)) { go('ma', 'q', 'req'); go('an', 'q2', 'req', { delay: 1000 }); go('nf', 'q3', 'req', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks a RAG pipeline about a failed payment. It finds the rule in the help docs, but it has no way to the payments.',
        'The model stands beside the agent loop and asks for tools. Two tools search the help docs, and three tools work with the account.',
        'A router stands between the agent loop and its tools. One arm points to the help docs, the other to the payments.',
        'The model writes the searches. A weak match brings back no text, but a question about the weather gets through.',
        'The agent reads that the payment failed and skips the help docs. The checks let the reply go out, because it had an account lookup.',
        'A new check finds a rule question with no source. The agent searches the help docs, and the customer gets the rule.',
        'Both bots answer 21 test questions. The pipeline passes 18 with 1 call, the agent 13 to 16 with about 4. The router sends a rule question to the pipeline.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d8', title: 'Agentic RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['search or call', '#efb041', 1], ['payment row', '#b79ce6'], ['weak or wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.456, "beats": [{"t": 0.5, "d": 2.547, "text": "A customer writes to the bot about a failed payment."}, {"t": 3.797, "d": 3.45, "text": "The bot of today reads the help docs, and it finds the rule."}, {"t": 7.998, "d": 3.158, "text": "It has no way to the payments, so this half is missing."}], "rule": ["insight", "Key idea", "In a pipeline, your code picks the steps. In an agent, the model does."]}, {"dur": 12.954, "beats": [{"t": 0.5, "d": 3.339, "text": "The model now stands beside the bot, and it asks for a tool."}, {"t": 4.589, "d": 3.096, "text": "Your code runs the search in the docs, and the text goes back."}, {"t": 8.436, "d": 3.219, "text": "The payments get a tool too, and it reads only this customer."}], "rule": ["tip", "Tip", "The user ID comes from the login, never from the model."]}, {"dur": 14.65, "beats": [{"t": 0.5, "d": 4.75, "text": "A router stands before the tools, and it gives each message a label."}, {"t": 6.0, "d": 3.073, "text": "The label docs opens only the way to the help docs."}, {"t": 9.822, "d": 3.528, "text": "The label account opens the way to the payments too."}], "rule": ["tip", "Rule", "When the router is not sure, it picks the docs."]}, {"dur": 13.426, "beats": [{"t": 0.5, "d": 2.306, "text": "The model sends its own search words."}, {"t": 3.556, "d": 3.182, "text": "A weak match brings back a note, and no text."}, {"t": 7.489, "d": 4.637, "text": "A question about the weather still gets through, with a score of 0.56."}], "rule": ["warn", "Rule", "Measure the limit again for each embedding model."]}, {"dur": 13.385, "beats": [{"t": 0.5, "d": 3.156, "text": "The agent reads the payment, and its state is failed."}, {"t": 4.406, "d": 2.944, "text": "Then it stops, and nobody reads the docs."}, {"t": 8.1, "d": 3.985, "text": "The three checks see an account lookup, and the reply goes out."}], "rule": ["warn", "Rule", "Ask of each check: what does it not look at?"]}, {"dur": 13.06, "beats": [{"t": 0.5, "d": 2.92, "text": "A new check sees a rule question with no source."}, {"t": 4.17, "d": 2.978, "text": "It sends the agent back, and now the docs give the rule."}, {"t": 7.898, "d": 3.862, "text": "The checker says enough, and the customer gets the reply with its source."}], "rule": ["next", "Rule", "A checker needs words that cannot answer the customer."]}, {"dur": 15.344, "beats": [{"t": 0.5, "d": 4.225, "text": "The pipeline passes 18 of 21 test questions, with 1 call for each."}, {"t": 5.475, "d": 3.734, "text": "The agent passes 13 to 16, with about 4 calls."}, {"t": 9.958, "d": 4.086, "text": "So the pipeline keeps the rule questions, and the agent gets what nobody can plan."}], "rule": ["next", "Rule", "Give the model a choice only where your code cannot make it."]}]} };
  window.LESSON_STAGE = keep;
})();
