/* House 3D frames for "Five trade-offs, then the hard limits" (w02d6-shortlist).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The same picture as the lesson stage, 4 cells lower: five candidate chips in a row along V (5 cells apart), the support
   bot along -U from the middle chip, a Gate (the hard limits) halfway, and the test set along U on the far side.
   Prices come from the worked example (10,000 replies a month, December 2026 list prices): Haiku 5.5 $3.50, Opus 5.5 $140.
   In "hire" the chips become people: candidates for a role, a clearance gate and a work sample. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', top: 'Just take the top model?', hire: 'A hire for a role', five: 'Five things to weigh',
    limits: 'Hard limits', shortlist: 'What a hard limit does not do', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 290, y: -161 + 33 * k }; };

  var CH = [{ name: 'qwen3.5:4b', x: -196, y: 126, local: true }, { name: 'nomic-embed-text', x: -126, y: 91, local: true },
    { name: 'Haiku 5.5', x: -56, y: 56 }, { name: 'Sonnet 5.5', x: 14, y: 21 }, { name: 'Opus 5.5', x: 84, y: -14 }];
  var NOMIC = 1, HAIKU = 2, OPUS = 4, MID = 2;
  var APP = { x: -280, y: -56 }, GATE = { x: -168, y: 0 }, TEST = { x: 56, y: 112 };
  var tag = function (k) { return { x: CH[k].x - 4, y: CH[k].y - 40 }; };

  // the base picture: o = {gate: 'none' | 'closed' | 'open', out: bool, hi: [k], pick: k, dimGate}
  function base(lt, o) {
    var l1 = D.Connect(G.app(APP.x, APP.y), G.gate(GATE.x, GATE.y), { heads: 'end', variant: o.gate === 'none' ? 'dashed' : 'solid' });
    var l2 = D.Connect(G.gate(GATE.x, GATE.y), G.model(CH[MID].x, CH[MID].y), { heads: 'end', variant: o.gate === 'open' ? 'solid' : 'dashed' });
    var ents = D.App({ x: APP.x, y: APP.y }) + D.Gate({ x: GATE.x, y: GATE.y, state: o.gate === 'open' ? 'open' : 'closed', dim: o.gate === 'none', highlight: o.hiGate });
    for (var k = CH.length - 1; k >= 0; k--) {
      var c = CH[k];
      ents += D.Model({ x: c.x, y: c.y, label: c.local ? 'local' : '', mat: 'blue', dim: k === NOMIC && o.out, highlight: (o.hi || []).indexOf(k) >= 0 });
    }
    var over = P({ x: APP.x, y: G.under(G.app(APP.x, APP.y)), text: 'Support bot', tone: 'plain' });
    CH.forEach(function (c, k) { over += P({ x: c.x + 46 + ((D.measure ? D.measure(c.name) : c.name.length * 6.3) * 11.5 / 10.5 + 16) / 2, y: c.y + 12, text: c.name, tone: k === NOMIC && o.out ? 'danger' : ((o.hi || []).indexOf(k) >= 0 ? 'mint' : 'plain') }); });
    if (o.gate !== 'none') over += P({ x: GATE.x + 58, y: GATE.y - 26, text: 'hard limits', tone: o.gate === 'open' ? 'mint' : 'danger' });
    return { l1: l1, l2: l2, links: l1.svg + l2.svg, ents: ents, over: over };
  }

  // the hire: four people stand where the chips stand, a gate is the clearance, a stack of pages is the work sample
  var PEOPLE = [1, 2, 3, 4];

  var S = {
    ask: function (lt, L) {
      var b = base(lt, { gate: 'none', hi: lt >= L[0] + .6 ? (lt >= L[1] ? [HAIKU, OPUS] : [HAIKU]) : [] });
      var over = b.over;
      over += pill(tag(HAIKU).x, tag(HAIKU).y, '$3.50 a month', 'mint', inA(lt, L[0] + 1.2));
      over += pill(tag(OPUS).x, tag(OPUS).y, '$140 a month', 'danger', inA(lt, L[1] + .4));
      over += pill(COL(0).x, COL(0).y, 'same bot, same job', 'plain', inA(lt, L[1] + 1.6));
      over += rail('Which one do you ship?', 'violet', inA(lt, L[2] + 1.6), 1);
      var pk = ride(b.l1.pts, lt, L[0] + .2, 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    top: function (lt, L) {
      var blocked = lt >= L[2];
      var b = base(lt, { gate: blocked ? 'closed' : 'none', hi: [OPUS], hiGate: blocked && lt < L[3] });
      var over = b.over;
      over += pill(tag(OPUS).x, tag(OPUS).y, '#1 on the leaderboard', 'violet', inA(lt, L[0] + .8));
      over += pill(COL(0).x, COL(0).y, 'it must be the safe pick?', 'plain', inA(lt, L[0] + 2.4));
      over += pill(tag(HAIKU).x, tag(HAIKU).y, '$3.50 a month', 'mint', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'Opus: 40× the cost here', 'danger', inA(lt, L[1] + .6));
      over += pill(COL(2).x, COL(2).y, 'card data: cleared setups only', 'sand', inA(lt, L[2] + .6));
      over += rail('A leaderboard knows nothing about your job', 'ink', inA(lt, L[3] + 1.2));
      var pk = blocked ? ride(b.l1.pts, lt, L[2] + 1.6, 1.0, 'req') : '';
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    hire: function (lt, L) {
      var screened = lt >= L[0] + 2.4, sample = lt >= L[1], hired = lt >= L[2];
      var l1 = D.Connect(G.gate(GATE.x, GATE.y), G.person(CH[MID].x, CH[MID].y), { heads: 'end', variant: screened ? 'solid' : 'dashed' });
      var l3 = sample ? D.Connect(G.docs(TEST.x, TEST.y), G.person(CH[MID].x, CH[MID].y), { heads: 'end', variant: 'solid' }) : null;
      var items = [{ y: GATE.y, svg: D.Gate({ x: GATE.x, y: GATE.y, state: screened ? 'open' : 'closed', highlight: lt < L[1] }) }];
      PEOPLE.forEach(function (k) {
        var c = CH[k];
        items.push({ y: c.y, svg: D.Person({ x: c.x, y: c.y, role: 'person', face: 'left', dim: screened && k === NOMIC, highlight: hired && k === HAIKU }) });
      });
      if (sample) items.push({ y: TEST.y, svg: D.Docs({ x: TEST.x, y: TEST.y, count: 30 }) });
      items.sort(function (a, b) { return a.y - b.y; });
      var ents = items.map(function (it) { return it.svg; }).join('');
      var over = P({ x: GATE.x + 58, y: GATE.y - 26, text: 'clearance check', tone: screened ? 'mint' : 'danger' });
      if (screened) over += pill(CH[NOMIC].x - 86, CH[NOMIC].y - 12, 'no clearance: out', 'danger', 1);
      if (sample) over += P({ x: TEST.x + 10, y: G.under(G.docs(TEST.x, TEST.y)), text: 'work sample', tone: 'sand' });
      if (hired) over += rail('Hire the one who does it well and costs least', 'mint', inA(lt, L[2]) * (lt < L[4] ? 1 : 0), 1);
      over += pill(COL(0).x, COL(0).y, 'candidate = a model', 'plain', inA(lt, L[3] + .6));
      over += pill(COL(1).x, COL(1).y, 'clearance = a hard limit', 'danger', inA(lt, L[3] + 2.0));
      over += pill(COL(2).x, COL(2).y, 'work sample = your test set', 'sand', inA(lt, L[3] + 3.4));
      over += rail('It breaks: you swap a model in an afternoon', 'ink', inA(lt, L[4]));
      over += rail('so run the hire again for each new model', 'violet', inA(lt, L[4] + 2.4), 1);
      var pk = ride(l1.pts, lt, L[0] + 2.6, 1.0, 'req') + (l3 ? ride(l3.pts, lt, L[1] + .4, 1.1, 'write') + ride(l3.pts, lt, L[1] + 1.2, 1.1, 'write') : '');
      return { links: l1.svg + (l3 ? l3.svg : ''), ents: ents, packets: pk, over: over };
    },
    five: function (lt, L) {
      var b = base(lt, { gate: 'none', hi: lt >= L[5] ? [HAIKU, OPUS] : [] });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, '1  quality: right often enough?', 'mint', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, '2  cost: per request × volume', 'sand', inA(lt, L[1] + 2.4));
      over += pill(COL(2).x, COL(2).y, '3  latency: first token, full reply', 'plain', inA(lt, L[2]));
      over += pill(COL(3).x, COL(3).y, '4  context: prompt + reply fit?', 'violet', inA(lt, L[2] + 2.6));
      over += pill(COL(4).x, COL(4).y, '5  privacy: may the data leave?', 'danger', inA(lt, L[3]));
      over += pill(COL(5).x, COL(5).y, '+ effort: a sixth dial', 'plain', inA(lt, L[3] + 2.6));
      over += rail('Pause and guess: classifier or reviewer?', 'ink', inA(lt, L[4]) * (lt < L[5] ? 1 : 0));
      over += rail('Classifier: speed and a low price', 'mint', inA(lt, L[5]));
      over += rail('Reviewer: quality and a long window', 'violet', inA(lt, L[5] + 1.6), 1);
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var out = lt >= L[4] + 1.6;
      var b = base(lt, { gate: 'closed', out: out, hiGate: true });
      var over = b.over + rail('Pass or fail: hard limits', 'ink', inA(lt, L[0] + .8));
      over += pill(COL(0).x, COL(0).y, 'card data: approved setups only', 'sand', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'OpenAI: no training on API data', 'plain', inA(lt, L[2]));
      over += pill(COL(2).x, COL(2).y, 'abuse logs: up to 30 days', 'plain', inA(lt, L[2] + 2.4));
      over += pill(COL(3).x, COL(3).y, 'OpenAI zero retention: after approval', 'violet', inA(lt, L[3]));
      over += pill(COL(4).x, COL(4).y, 'free-tier Gemini data: used', 'danger', inA(lt, L[3] + 2.6));
      over += pill(COL(5).x, COL(5).y, 'no fit, no feature: out', 'danger', inA(lt, L[4]));
      if (out) over += pill(CH[NOMIC].x - 110, CH[NOMIC].y - 12, 'embedding only: out', 'danger', inA(lt, L[4] + 1.6));
      var pk = ride(b.l1.pts, lt, L[0] + .3, 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    shortlist: function (lt, L) {
      var b = base(lt, { gate: 'open', out: true, hi: lt < L[2] ? [0, HAIKU, 3, OPUS] : [] });
      var over = b.over;
      over += pill(CH[NOMIC].x - 110, CH[NOMIC].y - 12, 'embedding only: out', 'danger', 1);
      over += pill(COL(0).x, COL(0).y, 'shortlist: 4 candidates', 'mint', inA(lt, L[0] + .4));
      over += pill(COL(1).x, COL(1).y, 'mask more fields (PII and privacy)', 'sand', inA(lt, L[1]));
      over += rail('A hard limit removes. It never picks.', 'danger', inA(lt, L[2]));
      over += rail('Vendor terms change: read the current page', 'ink', inA(lt, L[3]), 1);
      var pk = ride(b.l2.pts, lt, L[0] + .2, 1.2, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var b = base(lt, { gate: 'open', out: true, hi: lt >= L[1] ? [0, HAIKU, 3, OPUS] : [] });
      var over = b.over;
      over += rail('Write down five trade-offs, plus effort', 'ink', inA(lt, L[0] + .8));
      over += rail('Hard limits first. Then test what is left.', 'violet', inA(lt, L[1]), 1);
      over += pill(COL(0).x, COL(0).y, 'next: public scores, your own test', 'plain', inA(lt, L[1] + 2.4));
      return { links: b.links, ents: b.ents, packets: '', over: over };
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
    document.getElementById('big').innerHTML = s.id === 'hire' && lt < L[3] ? '<div class="big" style="top:22px;font-size:30px">A hire for a role</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
