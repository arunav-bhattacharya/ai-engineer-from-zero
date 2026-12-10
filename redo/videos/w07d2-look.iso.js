/* House 3D frames for "Look before you measure" (w07d2-look).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', score: 'The obvious move', dates: 'A real team', outage: 'After an outage', count: 'Make a guess', name: 'Name it', guard: 'What it costs', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function you(o, face, hi) { return D.Person({ x: o.x, y: o.y, role: 'engineer', face: face || 'right', highlight: hi }); }
  var LABELS = ['bad', 'ok', 'bad', 'ok', 'ok', 'bad'];
  var TALLY = ['5 · wrong chunk retrieved', '4 · missed a second chunk', '2 · answered out of scope', '1 · no citation', '1 · leaked card number'];

  // layouts (top-face centres on grid nodes)
  var A = { log: G.ledger(-224, 0), you: G.person(0, 112), mate: G.person(224, 0) };
  var B = { log: G.ledger(-252, -56), you: G.person(-112, 14), form: G.form(28, -56) };
  var C = { log: G.ledger(-252, -14), lens: G.lens(-112, 56), trays: G.trays(28, -14) };
  var E = { docs: G.docs(-252, -14), trays: G.trays(-112, 56), pod: G.podium(28, -14) };
  // the error-analysis chain, reused by the last four scenes: log -U-> lens -V-> labels -U-> trays
  var F = { log: G.ledger(-308, -56), lens: G.lens(-168, 14), tab: G.table(-28, -56, 6, 3), trays: G.trays(112, 14), bot: G.person(252, -56), card: G.card(252, 84) };

  var S = {
    ask: function (lt, L) {
      var a = D.Connect(A.log, A.you, { variant: lt >= L[0] && lt < L[1] ? 'solid' : 'dashed' });
      var ents = D.Ledger({ x: A.log.x, y: A.log.y, rows: 12, highlight: lt < L[1] }) + you(A.you, 'right', lt >= L[2]) +
        fade(D.Person({ x: A.mate.x, y: A.mate.y, role: 'person', face: 'left', highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1] - .4));
      var over = name(A.log, 'outputs.jsonl: 30 answers', 'file') + name(A.you, 'You', 'user') + fade(name(A.mate, 'Teammate', 'user'), inA(lt, L[1] - .4));
      over += bub(236, -112, 'So, what is our score?', 'person', null, inA(lt, L[1] + .6), 180);
      over += rail('What do you write first?', 'ink', inA(lt, L[2]));
      ['a score?', 'a rubric?', 'something else?'].forEach(function (t, i) { over += fade(P({ x: -150 + 150 * i, y: 214, text: t, tone: 'sand' }), inA(lt, L[2] + .7 + .6 * i)); });
      over += fade(P({ x: 224, y: G.under(A.mate) + 30, text: 'the answer: in 2 minutes', tone: 'violet' }), inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[0], L[1], 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    score: function (lt, L) {
      var a = D.Connect(B.log, B.you, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var b = D.Connect(B.you, B.form, { variant: lt >= L[1] ? 'solid' : 'off' });
      var filled = lt >= L[1] + 1;
      var ents = D.Ledger({ x: B.log.x, y: B.log.y, rows: 12 }) + you(B.you, 'right', lt >= L[3] && lt < L[4]) +
        fade(D.Form({ x: B.form.x, y: B.form.y, title: 'Helpfulness', rows: [{ label: filled ? '4 of 5' : '' }, { label: filled ? '4 of 5' : '' }, { label: filled ? '3 of 5' : '' }], highlight: lt >= L[0] && lt < L[3] }), inA(lt, L[0]));
      var over = name(B.log, 'outputs.jsonl: 30', 'file') + name(B.you, 'You', 'user') + fade(name(B.form, 'A score from 1 to 5', 'check'), inA(lt, L[0]));
      over += fade(P({ x: 224, y: -56, text: 'average: 3.9 (a made-up number)', tone: 'sand' }), inA(lt, L[2]));
      over += bub(-150, -150, 'What do I fix on Monday?', 'person', null, inA(lt, L[3]), 200);
      over += rail('A number with no address', 'danger', inA(lt, L[4]), 1);
      var pk = loop(a.pts, lt, L[1], L[3], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .6, L[3], 1.1, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    dates: function (lt, L) {
      var a = D.Connect(C.log, C.lens, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var b = D.Connect(C.lens, C.trays, { variant: lt >= L[2] ? 'solid' : 'off' });
      var bins = [{ n: 2 }, { n: 2 }, { n: 4, hit: lt >= L[3] }, { n: 1 }, { n: 1 }, { n: 0 }];
      var ents = D.Ledger({ x: C.log.x, y: C.log.y, rows: 12, highlight: lt < L[1] }) + D.Lens({ x: C.lens.x, y: C.lens.y, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Trays({ x: C.trays.x, y: C.trays.y, bins: bins, highlight: lt >= L[2] && lt < L[4] }), inA(lt, L[2]));
      var over = name(C.log, 'Leasing assistant: chats', 'file') + name(C.lens, 'A note on each', 'eye', null, 24) + fade(name(C.trays, 'Failure groups', 'file'), inA(lt, L[2]));
      var G3 = [['lost the thread', 'sand'], ['failed handoff to a human', 'sand'], ['dates and rescheduling', lt >= L[3] ? 'danger' : 'sand']];
      G3.forEach(function (g, i) { over += fade(P({ x: 262, y: -112 + 34 * i, text: g[0], tone: g[1] }), inA(lt, L[2] + .5 + .5 * i)); });
      over += fade(P({ x: 262, y: -146, text: 'over 60% of all failures', tone: 'violet' }), inA(lt, L[2] + 2));
      over += bub(-252, -132, 'Can I see it next Tuesday?', 'person', null, inA(lt, L[3]), 200);
      over += fade(P({ x: 262, y: 0, text: 'dates failed 66% of the time', tone: 'danger' }), inA(lt, L[3] + .6));
      over += fade(P({ x: 262, y: 34, text: 'after fixes: 33% → 95%', tone: 'mint' }), inA(lt, L[4]));
      over += fade(P({ x: 0, y: 196, text: 'No helpfulness score ever pointed at dates.', tone: 'ink' }), inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[2], L[3], 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    outage: function (lt, L) {
      var a = D.Connect(E.docs, E.trays, { variant: lt >= L[3] ? 'solid' : 'off' });
      var b = D.Connect(E.trays, E.pod, { variant: lt >= L[4] ? 'solid' : 'off' });
      var ents = D.Docs({ x: E.docs.x, y: E.docs.y, count: 40, highlight: lt >= L[1] && lt < L[3] }) +
        fade(D.Trays({ x: E.trays.x, y: E.trays.y, bins: [{ n: 4, hit: lt >= L[4] }, { n: 2 }, { n: 1 }, { n: 3 }, { n: 1 }, { n: 0 }], highlight: lt >= L[3] && lt < L[4] }), inA(lt, L[3])) +
        fade(D.Podium({ x: E.pod.x, y: E.pod.y, highlight: lt >= L[4] && lt < L[5] }), inA(lt, L[4]));
      var over = name(E.docs, 'Failed transaction tickets', 'file') + fade(name(E.trays, 'Root-cause buckets', 'file'), inA(lt, L[3])) + fade(name(E.pod, 'Biggest first', 'check'), inA(lt, L[4]));
      over += rail('The morning after a payment outage', 'sand', span(lt, L[0], L[5]));
      over += fade(P({ x: 230, y: -100, text: 'a dashboard called helpfulness', tone: 'danger' }), span(lt, L[1], L[2]));
      over += fade(P({ x: 230, y: -64, text: 'raw note per ticket = note per trace', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: 230, y: -30, text: 'buckets = failure groups', tone: 'violet' }), inA(lt, L[3] + .6));
      over += fade(P({ x: 230, y: 4, text: 'bars, biggest first = what to fix first', tone: 'violet' }), inA(lt, L[4] + .6));
      over += bub(-252, -132, 'timeout at the issuer', 'person', null, span(lt, L[2] + .6, L[5]), 180);
      over += rail('Tickets come with error codes. Bot failures come with none.', 'danger', inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[3], L[5], 1.2, 'mine') + loop(b.pts, lt, L[4], L[5], 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    count: function (lt, L) { return chain(lt, L, 'count'); },
    name: function (lt, L) { return chain(lt, L, 'name'); },
    guard: function (lt, L) { return chain(lt, L, 'guard'); },
    moral: function (lt, L) { return chain(lt, L, 'moral'); }
  };
  function chain(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var a = D.Connect(F.log, F.lens, { variant: 'solid' }), b = D.Connect(F.lens, F.tab, { variant: 'solid' }), c = D.Connect(F.tab, F.trays, { variant: 'solid' });
    var bot = k === 'guard' && on(2), card = k === 'guard' && on(3);
    var m = bot ? D.Connect(F.bot, F.trays, { variant: 'dashed' }) : null, x = card ? D.Connect(F.trays, F.card, { variant: 'solid' }) : null;
    var hiLens = (k === 'name' && during(1, 2)) || (k === 'moral' && during(1, 2)), hiTrays = (k === 'name' && during(2, 3)) || (k === 'count' && during(2, 4));
    var bins = [{ n: 4, hit: k === 'count' ? on(2) : true }, { n: 4, hit: k === 'count' && on(3) }, { n: 2 }, { n: 1 }, { n: 1, hit: card }, { n: 0 }];
    var ents = D.Ledger({ x: F.log.x, y: F.log.y, rows: 12, highlight: k === 'count' && during(0, 1) }) + D.Lens({ x: F.lens.x, y: F.lens.y, highlight: hiLens }) +
      D.Table({ x: F.tab.x, y: F.tab.y, rows: 6, cols: 3, status: LABELS, highlight: k === 'name' && during(1, 2) }) +
      D.Trays({ x: F.trays.x, y: F.trays.y, bins: bins, highlight: hiTrays }) +
      (bot ? fade(D.Person({ x: F.bot.x, y: F.bot.y, role: 'bot', face: 'left' }), inA(lt, L[2])) : '') +
      (card ? fade(D.Card({ x: F.card.x, y: F.card.y, mat: 'orange', highlight: during(3, 4) }), inA(lt, L[3])) : '');
    var over = name(F.log, k === 'count' ? 'outputs: 40 traces' : 'outputs.jsonl', 'file') + name(F.lens, 'You read', 'eye', null, 24) + name(F.tab, 'labels.csv', 'file') + name(F.trays, 'Failure groups', 'file');
    if (bot) over += fade(name(F.bot, 'A model, first', 'zap', 'danger'), inA(lt, L[2]));
    if (card) over += fade(name(F.card, 'Leaked card number', 'lock', 'danger'), inA(lt, L[3]));
    var links = a.svg + b.svg + c.svg + (m ? m.svg : '') + (x ? x.svg : ''), pk = '';
    if (k === 'count') {
      over += fade(P({ x: -28, y: 160, text: '40 traces → 13 fail notes → 5 groups', tone: 'sand' }), inA(lt, L[0] + .8));
      over += rail('The prompt, or the search?', 'ink', span(lt, L[1], L[3]));
      TALLY.forEach(function (t, i) { over += fade(P({ x: 300, y: -150 + 30 * i, text: t, tone: on(3) && i < 2 ? 'mint' : 'sand' }), inA(lt, L[2] + .35 * i)); });
      over += fade(P({ x: 300, y: 4, text: '9 of 13 (69%): both search', tone: 'mint' }), inA(lt, L[3] + .6));
      over += rail('First fix: search. The prompt can wait.', 'mint', inA(lt, L[4]), 1);
      pk = loop(a.pts, lt, L[0], L[2], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[0] + .5, L[2], 1.1, 'mine') + loop(c.pts, lt, L[0] + 1, L[2], 1.1, 'mine');
    }
    if (k === 'name') {
      over += fade(P({ x: F.lens.x, y: G.under(F.lens, 24) + 30, text: 'open coding: one note per trace', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: F.trays.x, y: G.under(F.trays) + 30, text: 'axial coding: groups and counts', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: 0, y: 196, text: 'Read before you decide what to measure.', tone: 'ink' }), inA(lt, L[3]));
      pk = loop(b.pts, lt, L[1], L[2], 1.1, 'mine') + loop(c.pts, lt, L[2], L[3], 1.1, 'mine');
    }
    if (k === 'guard') {
      over += rail('Now the costs', 'ink', span(lt, L[0], L[4]));
      over += fade(P({ x: -168, y: -118, text: '60% to 80% of development time', tone: 'sand' }), inA(lt, L[1]));
      over += bub(252, -150, 'Groups: unhelpful, hallucination', 'bot', 'wrong', inA(lt, L[2] + .6), 200, 'bl');
      over += fade(P({ x: 0, y: 196, text: 'one leaked card number > five clumsy sentences', tone: 'danger' }), inA(lt, L[3] + .6));
      over += rail('Code 30 traces yourself · a check for rare harm', 'mint', inA(lt, L[4]), 0);
      pk = (m ? loop(m.pts, lt, L[2], L[3], 1.2, 'mine') : '') + (x ? loop(x.pts, lt, L[3], 99, 1.2, 'poison', false, 'rect') : '');
    }
    if (k === 'moral') {
      over += rail('What do you write first?', 'ink', span(lt, L[0], L[3]));
      over += bub(-224, -110, 'One plain note per trace.', 'person', null, inA(lt, L[1]), 200);
      over += fade(P({ x: -28, y: 160, text: 'read · note · group · count', tone: 'mint' }), inA(lt, L[2]));
      over += fade(P({ x: 0, y: 196, text: 'fix the biggest group · guard the harmful one', tone: 'violet' }), inA(lt, L[2] + .8));
      over += rail('Look before you measure.', 'ink', inA(lt, L[3]));
      over += fade(P({ x: F.trays.x, y: G.under(F.trays) + 30, text: 'next: one good note per trace', tone: 'sand' }), inA(lt, L[4]));
      pk = loop(a.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .6, 99, 1.2, 'mine') + loop(c.pts, lt, L[2], 99, 1.2, 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Error analysis', 'Open coding', 'Axial coding'].map(function (w, i) {
      var lit = i === 0 ? (lt >= L[0] && lt < L[1]) || lt >= L[3] : i === 1 ? (lt >= L[1] && lt < L[2]) : (lt >= L[2] && lt < L[3]);
      return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
