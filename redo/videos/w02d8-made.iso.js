/* House 3D frames for "Where a model comes from: the data mix" (w02d8-made).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The pre-training line of the lesson stage, 4 cells right and 14 rows lower: a library of text -(V, 11)-> the data mix
   (a Budget tray, 10 cells) -(V, 9)-> the model -(V, 8)-> the next-token odds. A person stands 7 cells along U from the model,
   and in "cutoff" the private documents stand 7 cells along -U from it. In "student" a student stands where the model goes.
   The bot replies, the code-heavy mix and the raised bar are illustrative. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', student: 'A student and a library', step: 'One step, one token', scale: 'Trillions of steps',
    mix: 'The data mix', follow: 'What the mix decides', cutoff: 'Not in the library', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, every, kind) {  // one packet every `every` seconds from t0 on
    if (lt < t0) return ''; var f = ((lt - t0) % every) / every, p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 280, y: -150 + 34 * k }; };

  var SH = { x: -294, y: 161 }, MIX = { x: -140, y: 84 }, M = { x: -14, y: 21 };
  var O = { shelf: G.shelf(SH.x, SH.y), mix: G.budget(MIX.x, MIX.y, 10), llm: G.model(M.x, M.y), odds: G.odds(98, -35, 1, 3),
    who: G.person(84, 70), docs: G.docs(-112, -28) };
  var FULL = [{ n: 5, label: 'general', mat: 'purple' }, { n: 2.5, label: 'math', mat: 'blue' }, { n: 1.7, label: 'code', mat: 'green' }, { n: 0.8, mat: 'yellow' }];
  var CODEY = [{ n: 3, label: 'general', mat: 'purple' }, { n: 1.2, mat: 'blue' }, { n: 5.3, label: 'code', mat: 'green' }, { n: 0.5, mat: 'yellow' }];
  var BOT_AT = { x: -262, y: 4 }, WHO_AT = { x: 204, y: 94 };

  // the base picture. o: line (alpha of the shelf, tray and their links), parts, live [link ids drawn solid], hi {name: true},
  // odds (bars or null), who (alpha of the person), docs (alpha), student (0..1: 1 = a student where the model stands), mixPill
  function base(o) {
    var live = o.live || [], v = function (id) { return live.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { sm: D.Connect(O.shelf, O.mix, { variant: v('sm') }), mm: D.Connect(O.mix, O.llm, { variant: v('mm') }),
      mo: D.Connect(O.llm, O.odds, { variant: v('mo') }), wm: D.Connect(O.who, O.llm, { variant: v('wm') }),
      dm: D.Connect(O.docs, O.llm, { variant: v('dm') }) };
    var hi = o.hi || {}, line = o.line == null ? 1 : o.line, st = o.student || 0;
    var links = fade(L.sm.svg + L.mm.svg, line) + (o.odds ? L.mo.svg : '') + fade(L.wm.svg, o.who || 0) + fade(L.dm.svg, o.docs || 0);
    var ents = (o.odds ? D.Odds({ x: O.odds.x, y: O.odds.y, gap: 3, max: 60, pct: true, bars: o.odds, highlight: hi.odds }) : '') +
      fade(D.Docs({ x: O.docs.x, y: O.docs.y, count: 12, highlight: hi.docs, dim: !hi.docs }), o.docs || 0) +
      fade(D.Model({ x: M.x, y: M.y, highlight: hi.llm, glow: hi.llm }), 1 - st) +
      fade(D.Person({ x: M.x, y: M.y, role: 'student', face: 'left', highlight: hi.student }), st) +
      fade(D.Person({ x: O.who.x, y: O.who.y, role: 'customer', face: 'left' }), o.who || 0) +
      fade(D.Budget({ x: MIX.x, y: MIX.y, cap: 10, parts: o.parts || [], highlight: hi.mix }), line) +
      fade(D.Shelf({ x: SH.x, y: SH.y, highlight: hi.shelf }), line);
    var over = fade(P({ x: SH.x + 88, y: SH.y + 28, text: 'Training text', tone: hi.shelf ? 'mint' : 'plain' }), line);
    if (o.mixPill) over += fade(P({ x: MIX.x - 54, y: MIX.y - 36, text: o.mixPill, tone: hi.mix ? 'mint' : 'plain' }), line * (o.mixA == null ? 1 : o.mixA));
    over += fade(P({ x: M.x + 64, y: M.y + 11, text: 'Model', tone: hi.llm ? 'mint' : 'plain' }), 1 - st) +
      fade(P({ x: M.x + 64, y: M.y + 11, text: 'Student', tone: 'sand' }), st);
    if (o.docs) over += fade(P({ x: O.docs.x - 6, y: O.docs.y - 38, text: 'Your private documents', tone: hi.docs ? 'mint' : 'plain' }), o.docs);
    return { L: L, links: links, ents: ents, over: over };
  }
  var BAR = function (p, t) { return [{ label: ' due', p: p, t: t }]; };

  var S = {
    ask: function (lt, L) {
      var b = base({ line: inA(lt, L[3] + .6), who: 1, live: ['wm'], hi: { llm: lt >= L[2] && lt < L[3] } });
      var over = b.over;
      over += fade(Say({ x: WHO_AT.x, y: WHO_AT.y, text: 'Is there a late fee?', from: 'person', tail: 'bl', max: 200 }), inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += fade(Say({ x: BOT_AT.x, y: BOT_AT.y, text: 'Yes: it doubles after 3 days.', from: 'bot', verdict: 'wrong', tail: 'br', max: 200 }), inA(lt, L[0] + 1.6) * (lt < L[1] ? 1 : 0));
      over += fade(Say({ x: WHO_AT.x, y: WHO_AT.y, text: 'I think that is wrong.', from: 'person', tail: 'bl', max: 200 }), inA(lt, L[1] + .4));
      over += fade(Say({ x: BOT_AT.x, y: BOT_AT.y, text: 'You are right. My mistake.', from: 'bot', verdict: 'wrong', tail: 'br', max: 200 }), inA(lt, L[1] + 2.4));
      over += rail('Where do habits like these come from?', 'violet', inA(lt, L[2]));
      over += rail('Not from the code: from training', 'ink', inA(lt, L[3] + .2), 1);
      return { links: b.links, ents: b.ents, packets: ride(b.L.wm.pts, lt, L[0] + .3, 1.0, 'req'), over: over };
    },
    student: function (lt, L) {
      var st = 1 - cl((lt - (L[4] + 2.2)) / .6);
      var b = base({ student: st, live: ['sm', 'mm'], hi: { shelf: lt >= L[3] && lt < L[3] + 2.4, student: lt >= L[1] && lt < L[3] } });
      var over = b.over + rail('A student, a library and a card', 'ink', inA(lt, L[0] + .3));
      var guess = lt >= L[1] + 2.4;
      over += fade(Say({ x: M.x + 30, y: M.y - 70, text: guess ? 'Your payment is ... due?' : 'Your payment is ▢', from: 'none', max: 220 }), inA(lt, L[1]) * (lt < L[2] + 2 ? 1 : 0));
      over += pill(M.x + 30, M.y - 70, 'lift the card: "due" ✓', 'mint', inA(lt, L[2] + 2) * (lt < L[3] ? 1 : 0));
      over += rail('The book is the answer key', 'mint', inA(lt, L[2] + .4), 1);
      [['library → training text', 0, L[3] + .6], ['guess → next-token odds', 1, L[3] + 2.6], ['check → one training step', 2, L[4] + .4], ['what sticks → the weights', 3, L[4] + 2.6]]
        .forEach(function (r) { over += pill(COL(r[1]).x, COL(r[1]).y, r[0], 'violet', inA(lt, r[2])); });
      var pk = loop(b.L.sm.pts, lt, L[0] + .6, 1.6, 'write') + loop(b.L.mm.pts, lt, L[0] + 1.4, 1.6, 'write');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    step: function (lt, L) {
      var grown = lt >= L[5] + 1.8;
      var b = base({ live: ['sm', 'mm', 'mo'], odds: lt >= L[2] ? (grown ? BAR(0.16, 'a bit higher') : BAR(0.1, '10%')) : null,
        hi: { odds: lt >= L[2] && lt < L[3], llm: lt >= L[5] } });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, '"Your payment is due on the 5th"', 'sand', inA(lt, L[0] + .4));
      over += rail('"Your payment is" → ?', 'violet', inA(lt, L[1] + .6));
      over += rail('Pause and guess: who labeled it?', 'violet', inA(lt, L[3] + .3) * (lt < L[4] ? 1 : 0), 1);
      over += pill(COL(1).x, COL(1).y, 'nobody: the answer is in the text', 'mint', inA(lt, L[4] + .4));
      over += pill(COL(2).x, COL(2).y, 'a tiny change to every weight', 'violet', inA(lt, L[5] + 1));
      var pk = ride(b.L.sm.pts, lt, L[0] + .2, 1.2, 'write') + ride(b.L.mm.pts, lt, L[0] + 1.4, 1.1, 'write') +
        ride(b.L.mo.pts, lt, L[2] - .2, 1.0, 'req') + ride(b.L.mo.pts, lt, L[5] + .4, 1.2, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    scale: function (lt, L) {
      var b = base({ live: ['sm', 'mm'], hi: { llm: lt >= L[1] && lt < L[2] } });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'every position, trillions of tokens', 'plain', inA(lt, L[0] + 1.6));
      over += pill(COL(1).x, COL(1).y, 'grammar, facts and habits', 'mint', inA(lt, L[1] + .4));
      over += rail('1  Pre-training: long and costly', 'ink', inA(lt, L[2] + .3));
      over += rail('2  Post-training: shorter stages', 'violet', inA(lt, L[3] + .4), 1);
      over += pill(COL(2).x, COL(2).y, 'text predictor → assistant', 'violet', inA(lt, L[3] + 2.6));
      var every = lt < L[0] + 1.6 ? 1.4 : .7;
      var pk = loop(b.L.sm.pts, lt, L[0] + .2, every, 'write') + loop(b.L.mm.pts, lt, L[0] + .2 + every / 2, every, 'write');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    mix: function (lt, L) {
      var n = lt < L[2] + 1.6 ? 0 : lt < L[3] + .4 ? 1 : lt < L[3] + 2.6 ? 2 : lt < L[4] + .3 ? 3 : 4;
      var b = base({ live: ['sm', 'mm'], parts: FULL.slice(0, n), hi: { mix: lt >= L[1] }, mixPill: lt >= L[2] ? 'Data mix (Llama 3)' : 'Data mix', mixA: inA(lt, L[1] + .4) });
      var over = b.over + rail('Pre-training learns only what is in the data', 'danger', inA(lt, L[0] + .8));
      over += rail('which kinds of text, in what share', 'violet', inA(lt, L[1] + 2.4), 1);
      [['about 50%: general knowledge', 'plain', L[2] + 1.6], ['about 25%: math and reasoning', 'plain', L[3] + .4],
        ['about 17%: code', 'plain', L[3] + 2.6], ['about 8%: other languages', 'plain', L[4] + .3]]
        .forEach(function (r, k) { over += pill(COL(k).x, COL(k).y, r[0], ['violet', 'sand', 'mint', 'sand'][k], inA(lt, r[2])); });
      return { links: b.links, ents: b.ents, packets: loop(b.L.sm.pts, lt, L[0], 1.4, 'write'), over: over };
    },
    follow: function (lt, L) {
      var codey = lt >= L[2] + .6 && lt < L[3];
      var b = base({ live: ['sm', 'mm'], parts: codey ? CODEY : FULL, hi: { mix: lt >= L[1] && lt < L[3] }, mixPill: codey ? 'A code model (illustrative)' : 'Data mix (Llama 3)' });
      var over = b.over + rail('Three things follow from the mix', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, '1  little data: weaker answers', 'danger', inA(lt, L[1] + .6));
      over += pill(COL(1).x, COL(1).y, 'and more tokens (w02d1)', 'sand', inA(lt, L[1] + 3.2));
      over += pill(COL(2).x, COL(2).y, '2  a domain model: more domain text', 'violet', inA(lt, L[2] + .6));
      over += pill(COL(3).x, COL(3).y, '3  after the data cutoff: nothing', 'danger', inA(lt, L[3] + 1.2));
      over += fade(P({ x: SH.x + 14, y: SH.y - 70, text: 'the text ends here: the cutoff', tone: 'danger' }), inA(lt, L[3] + 1.8));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    cutoff: function (lt, L) {
      var fixed = lt >= L[4] + 1.2;
      var b = base({ live: ['sm', 'mm', 'wm'].concat(fixed ? ['dm'] : []), parts: FULL, who: 1, docs: inA(lt, L[2] + 1.4), mixPill: 'Data mix (Llama 3)',
        hi: { docs: fixed, llm: lt >= L[3] && lt < L[4] } });
      var over = b.over;
      over += fade(Say({ x: WHO_AT.x, y: WHO_AT.y, text: 'What is the new fee rule?', from: 'person', tail: 'bl', max: 200 }), inA(lt, L[0] + .3));
      over += rail('The easy fix: a bigger model?', 'ink', inA(lt, L[1] + .3) * (lt < L[2] ? 1 : 0));
      over += rail('Never in the library', 'danger', inA(lt, L[2] + .3));
      over += fade(Say({ x: BOT_AT.x, y: BOT_AT.y, text: 'It doubles after 3 days.', from: 'bot', verdict: 'wrong', tail: 'br', max: 200 }), inA(lt, L[3] + .8) * (lt < L[4] + .6 ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'still predicts: still fluent', 'danger', inA(lt, L[3] + 1.6));
      over += rail('Retrieval adds the right page (Week 5)', 'mint', inA(lt, L[4] + 1.2), 1);
      var pk = ride(b.L.wm.pts, lt, L[0] + .4, 1.0, 'req') + (fixed ? loop(b.L.dm.pts, lt, L[4] + 1.4, 1.6, 'write') : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var b = base({ live: ['sm', 'mm'], parts: FULL, mixPill: 'Data mix (Llama 3)', hi: { mix: lt >= L[1] && lt < L[2] } });
      var over = b.over + rail('A student, a library, one covered word', 'ink', inA(lt, L[0] + 1.2));
      over += rail('The data decides what a model knows', 'mint', inA(lt, L[1] + .2), 1);
      over += pill(COL(0).x, COL(0).y, 'next: what it costs to run', 'plain', inA(lt, L[2] + 1));
      var pk = loop(b.L.sm.pts, lt, L[0] + .2, 1.4, 'write') + loop(b.L.mm.pts, lt, L[0] + .9, 1.4, 'write');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
