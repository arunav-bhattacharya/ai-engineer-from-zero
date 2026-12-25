/* w06d7 · Review: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w06d7.tour.json). The bot is the middle of an X: Kate -(-V)-> bot, search -(U)-> bot, bot -(-V)-> model, and the
   help pages stand behind the search on the U line. The fourth place holds what the step is about: the interviewer, the
   wrong answer, the test, the log, and in step 5 one tool for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-267, -186, 492, 362],
      O: { app: [34, 0], kate: [146, -56], side: [146, 56], vdb: [-78, -56], llm: [-78, 56], docs: [-190, -112] },
      at: { ask: [84, -150, 190, 'bl'], docs: [-180, -148], vdb: [-52, -98] } },
    phone: { viewBox: [-175, -196, 360, 376],
      O: { app: [0, -13], kate: [-126, -76], side: [-126, 50], vdb: [112, -69], llm: [126, 50], docs: [0, -125] },
      at: { ask: [-100, -158, 118, 'bl'], docs: [0, -160], vdb: [112, -112] } }
  };
  var STEPS = ['The pipeline in order', 'Symptom, stage, fix', 'When studies disagree', 'Old ideas, new fixes', 'Beyond a better search']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 3, 3, 4];
  var SIDE = [['Interviewer', 'person'], ['Wrong answer', 'form'], ['Own test', 'table'], ['Log', 'ledger']],
    TOOL = [['Database', 'db'], ['Framework', 'container'], ['Answer cache', 'db'], ['Answer cache', 'db']];
  var HOT = [[[], ['ka'], ['va', 'dv'], ['al']], [['sa'], ['dv'], ['va'], ['al']], [['va'], ['ka'], ['sa', 'va']], [['al'], ['va'], ['sa']], [['ka', 'sa'], ['sa'], ['sa', 'dv'], ['ka']]];
  var HI = [[['side'], ['app'], ['vdb'], ['llm']], [['side'], ['docs'], ['vdb'], ['llm']], [['vdb'], ['kate'], ['side']], [['llm'], ['vdb'], ['side']], [['side'], ['side'], ['side'], ['kate']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at, C = F.O, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var sd = s === 4 ? TOOL[b] : SIDE[s], x = C.side[0], y = C.side[1];
    var O = { app: G.app(C.app[0], C.app[1]), kate: G.person(C.kate[0], C.kate[1]), vdb: G.vdb(C.vdb[0], C.vdb[1]), llm: G.model(C.llm[0], C.llm[1]), docs: G.docs(C.docs[0], C.docs[1]),
      side: sd[1] === 'db' ? { x: x, y: y, a: 34, t: 30 } : sd[1] === 'table' ? G.table(x, y, 3, 2) : G[sd[1]](x, y) };
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', g1: s === 2 && id === 'sa' ? 6 : null, g2: s === 2 && id === 'sa' ? 6 : null, variant: v(id) }).svg; };
    var links = link('ka', 'kate', 'app') + link('va', 'vdb', 'app') + link('al', 'app', 'llm') + link('dv', 'docs', 'vdb', 'end') + (s ? s === 3 ? link('sa', 'app', 'side', 'end') : link('sa', 'side', 'app') : '');
    var put = function (o) { return Object.assign({ x: x, y: y, highlight: hi.side && !(phone && (s === 2 || s === 4)), enter: s === 4 ? b < 3 : now(0) }, o || {}); };
    var side = s === 0 ? D.Person(put({ role: 'person', hair: '#2B2523', cut: 'curly', shirt: '#7C5468', wears: 'jumper', skin: 'mid', face: phone ? 'right' : 'left' }))
      : s === 1 ? D.Form(put({ title: 'Wrong', rows: [row('page', at(1) ? 'ok' : null), row('search', at(2) ? 'ok' : null), row('answer', at(3) ? 'ok' : null)] }))
      : s === 2 ? D.Table(put({ rows: 3, cols: 2, status: at(2) ? ['ok', 'ok', 'bad'] : null })) : s === 3 ? D.Ledger(put({ rows: 6 }))
      : b === 1 ? D.Container(put({ mat: 'orange', label: 'parts' })) : D.Cylinder({ x: x, y: y, rx: 34, h: 30, mat: b ? 'yellow' : 'green', icon: b ? 'zap' : 'database' });
    var ents = D.Docs({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) + D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) + side +
      D.Person({ x: O.kate.x, y: O.kate.y, role: 'person', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: phone ? 'right' : 'left', highlight: hi.kate });
    var over = [['docs', 'Help pages'], ['vdb', 'Search'], ['llm', 'Chat model'], ['side', sd[0]], ['app', 'RAG bot'], ['kate', 'Kate']].map(function (n) {
      return P({ x: O[n[0]].x, y: G.under(O[n[0]]), text: n[1], tone: hi[n[0]] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var say = function (text, k) { over += S({ x: T.ask[0], y: T.ask[1], text: text, tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(k) }); };
    // a note: at its place (docs, vdb), or 23 units under the name of its object
    var note = function (key, text, tone, k) { var p = T[key] || [O[key].x, G.under(O[key]) + 23]; over += '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: p[0], y: p[1], text: text, tone: tone }) + '</g>'; };
    var go = function (id, name, kind, o) { pk += K({ id: name, kind: kind }); anims.push([id, name, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      note('side', 'one question', 'violet', 0);
      if (at(1)) { note('app', '1. measure', 'sand', 1); say('First, I measure.', 1); }
      if (at(2)) note('vdb', '2. search', 'mint', 2);
      if (at(3)) note('llm', '3. answer', 'mint', 3);
      if (now(1)) go('ka', 'q', 'req');
      if (now(2)) { go('dv', 'd', 'write'); go('va', 'c', 'msg', { delay: 1100 }); }
      if (now(3)) go('al', 'p', 'msg');
    }
    if (s === 1) {
      note('side', 'which stage?', 'danger', 0);
      if (at(1)) note('docs', 'write the page', 'mint', 1);
      if (at(2)) note('vdb', 'fix the search', 'mint', 2);
      if (at(3)) note('llm', 'fix the answer', 'mint', 3);
      if (now(1)) go('dv', 'd', 'write');
      if (now(2)) go('va', 'c', 'msg');
      if (now(3)) go('al', 'p', 'msg');
    }
    if (s === 2) {
      note('vdb', 'reranker: yes or no?', 'sand', 0);
      if (at(1)) say('I know both results.', 1);
      if (at(2)) { note('side', 'with and without', 'mint', 2); go('va', 'c', 'msg'); go('sa', 'r', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 3) {
      note('llm', 'ids, one refusal', 'violet', 0);
      if (at(1)) note('vdb', 'a lowest score', 'violet', 1);
      if (at(2)) note('side', 'a first test set', 'mint', 2);
      if (now(0)) go('al', 'p', 'msg');
      if (now(1)) go('va', 'c', 'msg');
      if (now(2)) go('sa', 'w', 'write');
    }
    if (s === 4) {
      if (now(0)) { say('How many bills are open?', 0); note('side', 'counts every row', 'mint', 0); go('ka', 'q', 'req'); go('sa', 'q2', 'req', { back: true, delay: 1100 }); }
      if (now(1)) note('side', 'hides choices', 'sand', 1);
      if (at(2)) note('side', 'only while fresh', 'sand', 2);
      if (now(2)) go('dv', 'd', 'write');
      if (now(3)) say('Symptom, stage, fix. Then I measure.', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Kate explains a RAG bot: a search finds text in the help pages, and a chat model writes the answer. The fourth place shows: ' + sd[0] + '.' };
  }
  window.LESSON_STAGE = { id: 'w06d7', title: 'Review', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['result', '#9fd28f'], ['text', '#efb041', 1], ['page or log', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
