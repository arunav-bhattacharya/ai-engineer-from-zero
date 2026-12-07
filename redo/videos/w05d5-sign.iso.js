/* House 3D frames for "Search is a sort: read the sign" (w05d5-sign).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', sort: 'Search is a sort', compass: 'Two hikers', three: 'Name it', guess: 'Make a guess', bug: 'The bug', guard: 'Read the sign', moral: 'The moral' };
  var BLUE = '#a9c5e8', ORANGE = '#f3b47f', RED = '#f2a7a0', GREEN = '#b3d79f';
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (lt < t1 ? 1 : 0); };
  function chat(x, y, text, tone, a, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-196, 42), db: G.vdb(-56, -28), t: G.table(84, 42, 3, 3) };                       // Question -(V)-> Postgres
  var R = { you: G.person(-322, 35), t: G.table(-196, -28, 3, 3), f: G.funnel(-70, 35), g: G.gate(56, -28), d: G.docs(182, 35) };  // zigzag, 9 cells a hop
  var MAP = G.meaningMap(0, 14, 84);
  var B = { t: G.table(-168, 0, 3, 3), g: G.gate(-28, 70), d: G.docs(112, 0) };                              // scores -(U)-> rule -(V)-> prompt
  var C = { you: G.person(0, 56), t: G.table(-140, -14, 3, 3), db: G.vdb(140, -14) };                         // Question -(-U)-> numpy, -(V)-> Postgres
  var ROWS = [['A', '0.96', '0.04'], ['B', '0.80', '0.20'], ['C', '0.36', '0.64']];

  function values(lt, L, showSim, showDist, tone) {  // the three chunks as a small table of notes on the left
    var o = note(-300, -44, 'chunk · similarity' + (showDist ? ' · distance' : ''), 'ink', 1);
    ROWS.forEach(function (r, i) { o += note(-300, -10 + i * 32, r[0] + ' · ' + r[1] + (showDist ? ' · ' + r[2] : ''), tone ? tone(i) : 'plain', showSim ? 1 : 0); });
    return o;
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var q = D.Connect(A.you, A.db, { variant: 'solid' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, highlight: !on(1) }) + D.VectorDB({ x: A.db.x, y: A.db.y, highlight: on(1) && !on(3) }) +
        (on(3) ? fade(D.Table({ x: A.t.x, y: A.t.y, rows: 3, cols: 3, highlight: true }), inA(lt, L[3])) : '');
      var over = name(A.you, 'Question', 'user') + name(A.db, 'Postgres', 'database');
      over += chat(-330, -40, 'When does automatic payment happen?', 'ask', win(lt, L[0], L[2]));
      over += note(A.db.x + 96, A.db.y - 20, 'best chunk: 0.18', 'sand', inA(lt, L[1]));
      over += rail('Is that good, or bad?', 'ink', inA(lt, L[2]));
      if (on(3)) over += fade(name(A.t, 'numpy, last week', 'database', 'mint'), inA(lt, L[3]));
      var pk = loop(q.pts, lt, L[0] + .3, L[1], 1.2, 'req') + loop(q.pts, lt, L[1], 99, 1.2, 'back', true);
      return { links: q.svg, ents: ents, packets: pk, over: over };
    },
    sort: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(R.you, R.t, { variant: 'solid' }), b = D.Connect(R.t, R.f, { variant: on(2) ? 'solid' : 'dashed' });
      var c = D.Connect(R.f, R.g, { variant: on(3) ? 'solid' : 'dashed' }), d = D.Connect(R.g, R.d, { variant: on(3) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: R.you.x, y: R.you.y }) + D.Table({ x: R.t.x, y: R.t.y, rows: 3, cols: 3, status: on(1) ? ['ok', 'ok', 'bad'] : null, highlight: on(1) && !on(2) }) +
        D.Funnel({ x: R.f.x, y: R.f.y, in: 7, out: 3, highlight: on(2) && !on(3) }) + D.Gate({ x: R.g.x, y: R.g.y, state: 'open' }) +
        D.Docs({ x: R.d.x, y: R.d.y, count: on(3) ? 2 : null, highlight: on(4) });
      var over = name(R.you, 'Question', 'user') + P({ x: R.t.x, y: R.t.y - 34, text: 'one score per chunk', tone: on(1) ? 'violet' : 'plain' }) +
        name(R.f, 'Top k', 'zap', on(2) ? 'mint' : 'plain') + P({ x: R.g.x, y: R.g.y - 52, text: 'minimum score', tone: on(3) ? 'sand' : 'plain' }) + name(R.d, 'Prompt', 'file');
      over += rail('Search is a sort.', 'ink', win(lt, L[0], L[4]));
      over += note(0, 150, 'embed · score · sort · keep the top k · drop the weak ones', 'violet', inA(lt, L[3]));
      over += rail('the whole retriever: about 10 lines of numpy', 'mint', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'req') + loop(b.pts, lt, L[2], 99, 1.2, 'mine') + loop(c.pts, lt, L[3], 99, 1.2, 'mine') + loop(d.pts, lt, L[3] + .5, 99, 1.2, 'back');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    compass: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var pts = [];
      if (on(1)) pts.push({ u: 10, v: 26, color: ORANGE, label: '2 km', tx: -30, hi: !on(3) });
      if (on(1)) pts.push({ u: 32, v: 84, color: BLUE, label: '10 km', tx: 34, hi: !on(3) });
      var ents = D.MeaningMap({ x: MAP.x, y: MAP.y, s: 84, points: pts, arrows: pts.map(function (p, i) { return i; }), angle: null });
      var over = rail('two hikers walk north-east', 'sand', win(lt, L[0], L[2]));
      over += rail('the same way · different lengths', 'mint', win(lt, L[2], L[4]));
      over += note(270, -40, 'length = distance walked', 'sand', inA(lt, L[3]));
      over += note(270, -4, 'direction = heading', 'violet', inA(lt, L[3] + .5));
      over += rail('for an embedding, the heading carries the meaning', 'violet', inA(lt, L[4]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    three: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var pts = [{ u: 56, v: 14, color: ORANGE, label: 'question', tx: 40 }, { u: 16, v: 58, color: BLUE, label: 'A', tx: -16, hi: on(0) && !on(5) }];
      if (on(5)) pts.push({ u: 96, v: -20, color: RED, label: 'B: long', tx: 30, hi: true });
      var ents = D.MeaningMap({ x: MAP.x, y: MAP.y, s: 84, points: pts, arrows: pts.map(function (p, i) { return i; }), angle: on(0) && !on(3) ? [0, 1] : null });
      var over = note(280, -60, 'cosine: only the angle · 1 = same way', 'violet', inA(lt, L[0]));
      over += note(280, -26, 'dot product: multiply, then add up', 'sand', inA(lt, L[1]));
      over += note(280, 8, 'length 1: dot product = cosine', 'mint', inA(lt, L[2]));
      over += note(280, 42, 'Euclidean: the gap between the tips', 'sand', inA(lt, L[3]));
      over += rail('length 1: all three give one ranking', 'mint', win(lt, L[4], L[5]));
      over += rail('raw vectors: length wins · normalize first', 'danger', inA(lt, L[5]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guess: function (lt, L, dur) { return rule(lt, L, dur, false); },
    bug: function (lt, L, dur) { return rule(lt, L, dur, true); },
    guard: function (lt, L) { return pair(lt, L, false); },
    moral: function (lt, L) { return pair(lt, L, true); }
  };

  // guess and bug: three chunks, one rule ("keep above 0.5"), and what reaches the prompt
  function rule(lt, L, dur, bug) {
    var on = function (i) { return lt >= L[i]; };
    var a = D.Connect(B.t, B.g, { variant: bug || on(3) ? 'solid' : 'dashed' }), b = D.Connect(B.g, B.d, { variant: bug ? 'solid' : 'dashed' });
    var simRun = bug && on(1) && !on(2), distRun = bug && (!on(1) || on(2));
    var ents = D.Table({ x: B.t.x, y: B.t.y, rows: 3, cols: 3, highlight: !bug && on(0) && !on(3),
      status: simRun ? ['ok', 'ok', 'bad'] : distRun ? ['bad', 'bad', 'ok'] : null }) +
      D.Gate({ x: B.g.x, y: B.g.y, state: 'open', highlight: !bug && on(3) }) + D.Docs({ x: B.d.x, y: B.d.y, count: bug ? (simRun ? 2 : 1) : null, highlight: bug });
    var tone = function (i) { return simRun ? (i < 2 ? 'mint' : 'plain') : distRun ? (i === 2 ? 'danger' : 'plain') : 'plain'; };
    var over = (bug ? values(lt, L, true, true, tone) : values(lt, L, on(1), on(2))) +
      P({ x: B.t.x, y: B.t.y - 34, text: 'Scores', icon: 'database', tone: 'plain' }) + name(B.g, 'keep above 0.5', 'lock', bug || on(3) ? 'sand' : 'plain');
    var pk = '';
    if (!bug) {
      over += name(B.d, 'Prompt', 'file');
      over += rail('score three chunks by hand: A, B and C', 'violet', win(lt, L[0], L[2]));
      over += rail('Postgres reports 1 minus the similarity: a distance', 'sand', win(lt, L[2], L[3]));
      over += rail('keep above 0.5 · on the distance column', 'ink', inA(lt, L[3]));
      if (lt >= L[4] - .2) { var left = Math.max(0, Math.ceil(dur - 1.2 - lt)); over += P({ x: B.d.x, y: B.d.y - 40, text: '?', tone: 'sand' }); if (left > 0) over += P({ x: 300, y: -118, text: 'pause and guess · ' + left, tone: 'sand' }); }
      pk = loop(a.pts, lt, L[3], 99, 1.2, 'mine');
    } else {
      over += name(B.d, simRun ? 'A and B' : 'only C, the worst', 'file', simRun ? 'mint' : 'danger');
      over += rail('Only C. The worst chunk.', 'danger', win(lt, L[0], L[1]));
      over += rail('on the similarity column: A and B stay', 'mint', win(lt, L[1], L[2]));
      over += rail('on the distance column: only C', 'danger', win(lt, L[2], L[3]));
      over += rail('nothing fails · the answers just get worse', 'ink', inA(lt, L[3]));
      pk = loop(a.pts, lt, L[0], 99, 1.2, simRun ? 'mine' : 'poison') + loop(b.pts, lt, L[0] + .6, 99, 1.2, simRun ? 'back' : 'poison');
    }
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  // guard and moral: numpy returns similarities, Postgres returns distances
  function pair(lt, L, moral) {
    var on = function (i) { return lt >= L[i]; };
    var a = D.Connect(C.you, C.t, { variant: 'solid' }), b = D.Connect(C.you, C.db, { variant: 'solid' });
    var ents = D.Person({ x: C.you.x, y: C.you.y }) + D.Table({ x: C.t.x, y: C.t.y, rows: 3, cols: 3, highlight: !moral && on(2) && !on(3) }) +
      D.VectorDB({ x: C.db.x, y: C.db.y, highlight: !moral && on(1) && !on(2) || moral && on(1) && !on(2) });
    var over = name(C.you, 'Question', 'user') + P({ x: C.t.x, y: C.t.y - 34, text: 'numpy: similarity', icon: 'database', tone: 'violet' }) + name(C.db, 'Postgres: distance', 'database', 'sand');
    over += note(C.t.x, C.t.y + 50, 'higher is better', 'mint', moral ? inA(lt, L[2]) : inA(lt, L[2]));
    over += note(C.db.x, C.db.y + 92, 'lower is better', 'mint', moral ? inA(lt, L[2]) : inA(lt, L[1]));
    if (!moral) {
      over += rail('So read the sign before you sort.', 'ink', inA(lt, L[0]));
      over += rail('name each column · convert in one place', 'violet', win(lt, L[3], L[4]), 1);
      over += rail('Oracle: check that COSINE = 1 minus similarity', 'sand', inA(lt, L[4]), 1);
      over += note(C.db.x + 20, C.db.y - 64, 'test it on two known vectors', 'sand', inA(lt, L[5]));
    } else {
      over += rail('0.18: good, or bad?', 'ink', win(lt, L[0], L[3]));
      over += note(C.db.x + 30, C.db.y - 64, 'distance 0.18 = similarity 0.82 · close', 'mint', inA(lt, L[1]));
      over += rail('Read the sign before you sort.', 'mint', inA(lt, L[3]));
    }
    var pk = loop(a.pts, lt, L[0], 99, 1.3, 'req') + loop(b.pts, lt, L[0] + .4, 99, 1.3, 'req');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, s.end - s.start);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'three' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">cosine similarity</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
