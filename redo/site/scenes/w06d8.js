/* w06d8 · Frameworks: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w06d8.tour.json). Grace -(-V)-> Help bot -(U)-> Chat model; Help bot -(-U)-> Framework -(-U)-> Help files.
   One place on the V line of the framework holds what the step is about: the embedding model, the settings, the lock file or
   the prompt. On a phone, this object takes the place of the help files. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-263, -186, 492, 340],
      O: { app: [34, 0], cust: [146, -56], llm: [146, 56], fw: [-64, -49], docs: [-176, -105], side: [-176, 7] },
      at: { ask: [88, -162, 190, 'bl'], bot: [80, -122, 180, 'none'], fw: [-50, -99] } },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { app: [0, -13], cust: [-124, 49], llm: [124, 49], fw: [112, -69], docs: [0, -125], side: [0, -125] },
      at: { ask: [-106, -25, 104, 'bl'], bot: [84, 156, 150, 'tr'], fw: [112, -118], side: [0, -166] } }
  };
  var STEPS = ['What a framework gives', 'LangChain: four packages', 'LlamaIndex: read the defaults', 'Same bot, same score', 'A project for each framework', 'Read the prompt, then decide']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4];
  var FW = ['Framework', 'LangChain', 'LlamaIndex', 'Framework', 'LangChain', 'LlamaIndex'], MAT = ['orange', 'green', 'purple', 'orange', 'green', 'purple'];
  var SIDE = ['', 'Embedding model', 'Settings', '', 'Lock file', 'Prompt'];
  var HOT = [[['ca', 'da'], ['df', 'fa'], ['al']], [['fa'], ['df', 'fa', 'al'], ['sf']], [['sf'], ['df', 'fa', 'al'], ['sf', 'df', 'fa', 'al']],
    [['ca', 'fa'], ['al'], ['ca', 'al']], [[], [], ['sf'], ['ca', 'al']], [['sf'], ['sf', 'al'], ['df', 'fa'], ['ca']]];
  var HI = [[['app'], ['fw'], ['app']], [['fw'], ['app'], ['side']], [['side'], ['fw'], ['side']],
    [['cust'], ['llm'], ['llm']], [['fw'], ['app'], ['fw', 'app'], ['cust']], [['side'], ['side'], ['fw'], ['app']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F.O[k][0], F.O[k][1]); };
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), fw: g('container', 'fw'), docs: g('docs', 'docs'), side: g(s === 1 ? 'embedder' : 'form', 'side') };
    var hasFw = s > 0 || at(1), side = !!SIDE[s] && (s === 1 ? at(2) : s === 4 ? at(2) : true), docs = !(phone && side);
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; }, L = {};
    var link = function (id, a, z, o) { L[id] = D.Connect(O[a], O[z], Object.assign({ id: id, variant: v(id) }, o || {})); };
    link('ca', 'cust', 'app', { heads: 'both' }); link('al', 'app', 'llm', { heads: 'both' });
    if (hasFw) { link('fa', 'fw', 'app', { heads: 'both' }); if (docs) link('df', 'docs', 'fw'); } else link('da', 'docs', 'app', { prefer: 'U' });
    if (side) link('sf', 'side', 'fw', { heads: 'both' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var set = s === 2 ? { title: 'Settings', rows: ['splitter', 'top k', 'prompt'].map(function (r) { return row(r, at(2) ? 'ok' : null); }) }
      : s === 4 ? { title: 'uv.lock', rows: ['1.7.6', 'exact', 'tested'].map(function (r) { return row(r, 'ok'); }) }
      : { title: 'Prompt', rows: [row('role'), row('rule', at(1) ? 'bad' : null), row('docs', 'ok'), row('question', 'ok')] };
    var ents = (docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 9, highlight: hi.docs }) : '') +
      (hasFw ? D.Container({ x: O.fw.x, y: O.fw.y, mat: MAT[s], label: 'parts', highlight: hi.fw, enter: s === 0 && now(1) }) : '') +
      (!side ? '' : s === 1 ? D.Embedder({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: now(2) })
        : D.Form(Object.assign({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: now(s === 4 ? 2 : 0) }, set))) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'person', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: 'deep', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = [['docs', 'Help files', docs], ['fw', FW[s], hasFw], ['side', SIDE[s], side], ['app', 'Help bot', 1], ['cust', 'Grace', 1], ['llm', 'Chat model', 1]].map(function (n) {
      return n[2] ? P({ x: O[n[0]].x, y: G.under(O[n[0]]), text: n[1], tone: hi[n[0]] ? 'mint' : 'plain' }) : '';
    }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { over += S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note: at its place (fw, side), or 23 units under the name of its object
    var note = function (key, text, tone, k) { var p = T[key] || [O[key].x, G.under(O[key]) + 23]; over += '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: p[0], y: p[1], text: text, tone: tone }) + '</g>'; };
    var go = function (id, name, kind, o) { pk += K({ id: name, kind: kind }); anims.push([id, name, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      say(T.ask, 'Is a framework better?', 'ask', 0);
      if (at(2)) note('app', 'four choices stay hers', 'sand', 2); else note('app', 'five stages, by hand', 'violet', 0);
      if (at(1)) note('fw', 'five ready parts', 'mint', 1);
      if (now(0)) go('da', 'd', 'write');
      if (now(1)) { go('df', 'd', 'write'); go('fa', 'p', 'write', { delay: 1100 }); }
    }
    if (s === 1) {
      note('fw', 'four packages', 'mint', 0);
      if (at(1)) note('app', 'no agent', 'sand', 1);
      if (at(2)) note('side', 'wants a prefix', 'danger', 2);
      if (now(1)) { go('df', 'd', 'write', { duration: 900 }); go('fa', 'c', 'write', { duration: 900, delay: 900 }); go('al', 'p', 'msg', { duration: 900, delay: 1800 }); }
      if (now(2)) go('sf', 'x', 'req', { back: true });
    }
    if (s === 2) {
      if (at(2)) note('side', 'she chose these', 'mint', 2); else note('side', 'nobody chose these', 'danger', 0);
      if (at(2)) { note('fw', '34 nodes', 'mint', 2); note('llm', 'reads 4 nodes', 'mint', 2); }
      else if (at(1)) { note('fw', '9 nodes', 'sand', 1); note('llm', 'reads 2 nodes', 'sand', 1); }
      if (at(1)) { go('fa', 'c', 'write'); go('al', 'p', 'msg', { delay: 1200 }); }
    }
    if (s === 3) {
      say(T.ask, 'How much is the late fee?', 'ask', 0);
      note('app', 'the same 18 questions', 'violet', 0);
      if (at(2)) { note('llm', 'no source', 'danger', 2); say(T.bot, 'The late fee is $30.', 'bot', 2); }
      else if (at(1)) note('llm', '15 to 17 right', 'sand', 1);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'p', 'msg');
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 4) {
      if (at(2)) { note('fw', 'its own project', 'mint', 2); note('app', 'the main project', 'mint', 2); }
      else { note('fw', 'SDK below 2', 'danger', 0); if (at(1)) note('app', 'SDK 2.3 or newer', 'danger', 1); }
      if (at(2)) note('side', 'exact versions', 'mint', 2);
      if (at(3)) { say(T.ask, 'How much is the late fee?', 'ask', 3); go('ca', 'q', 'req'); go('al', 'p', 'msg', { delay: 1200 }); }
    }
    if (s === 5) {
      if (at(1)) note('side', 'rule: no source', 'danger', 1); else note('side', 'a part is not hers', 'sand', 0);
      if (at(2)) note('fw', 'for many sources', 'mint', 2);
      if (at(3)) { note('app', 'plain code fits', 'mint', 3); say(T.ask, 'I keep my own code.', 'ask', 3); }
      if (now(1)) go('sf', 'r', 'msg', { back: true });
      if (now(2)) go('df', 'd', 'write');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Grace asks her help bot, and the bot uses ' + (hasFw ? 'the parts of a framework' : 'her own code') + ' to search nine help files. A chat model writes the answer.' + (side ? ' Next to the framework stands: ' + SIDE[s] + '.' : '') };
  }
  window.LESSON_STAGE = { id: 'w06d8', title: 'Frameworks: LangChain and LlamaIndex', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
