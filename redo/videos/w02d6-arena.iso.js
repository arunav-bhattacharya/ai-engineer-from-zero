/* House 3D frames for "Arena votes, then your own test" (w02d6-arena).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A vote is a person who sees two anonymous answers (Forms A and B). The analogy is a blind taste test with two cups.
   Bar heights in "taste" and "limits" are illustrative; the Arena numbers in the pills come from the lesson. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A ranking by votes', vote: 'Two anonymous answers', taste: 'A blind taste test', rating: 'Ratings from head-to-head results',
    limits: 'Know the limits', gap: 'Strong in general', test: 'Your own test set', pattern: 'A common pattern', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // a pill in the right column: left edge at x 170, or moved left so that its right edge stays at 388
  function cp(k, text, tone, a, icon, dy) {
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18 + (icon ? 16 : 0), x = Math.min(170 + w / 2, 388 - w / 2);
    return pill(x, -100 + 34 * k + (dy || 0), text, tone, a, icon);
  }
  var TICKET = [{ label: 'card' }, { label: 'refund' }, { label: 'login' }, {}];
  function cup(x, y, mat) { return D.Cylinder({ x: x, y: y, rx: 13, ry: 6.5, h: 24, mat: mat, icon: false }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PD = G.podium(-140, 49), V1 = G.person(-280, 119), V2 = G.person(-280, -21), TK = G.form(98, 63);
      var a1 = D.Connect(V1, PD, { heads: 'end' }), a2 = D.Connect(V2, PD, { heads: 'end' });
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: lt < L[1] }) + D.Person({ x: V1.x, y: V1.y, role: 'customer', face: 'right' }) + D.Person({ x: V2.x, y: V2.y, role: 'engineer', face: 'right' });
      ents += fade(D.Form({ x: TK.x, y: TK.y, title: 'ticket', rows: TICKET, highlight: lt >= L[1] }), inA(lt, L[1] + .2));
      var over = name(PD, 'A ranking by votes') + name(V2, 'People vote');
      over += fade(name(TK, 'Your ticket bot'), inA(lt, L[1] + .2));
      over += rail('A ranking that changes every day', 'ink', inA(lt, L[0] + .3));
      over += pill(-14, 0, 'the right model for you?', 'sand', inA(lt, f(1, .3)));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      var pk = loop(a1.pts, lt, .6, 99, 1.3, 'msg') + loop(a2.pts, lt, 1.2, 99, 1.3, 'msg');
      return { links: a1.svg + a2.svg, ents: ents, packets: pk, over: over };
    },

    vote: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var U = G.person(-252, 35), FA = G.form(-112, -35), FB = G.form(-112, 105), voted = lt >= f(0, .75);
      var aA = D.Connect(U, FA, { heads: 'end' }), aB = D.Connect(U, FB, { heads: 'end' });
      var ents = D.Person({ x: U.x, y: U.y, role: 'person', face: 'right', highlight: lt < f(0, .4) });
      ents += D.Form({ x: FA.x, y: FA.y, title: 'A', rows: [{}, {}, { short: true }], highlight: voted }) + D.Form({ x: FB.x, y: FB.y, title: 'B', rows: [{}, {}, {}, { short: true }] });
      var over = name(U, 'You send a prompt') + P({ x: FA.x, y: G.under(FA) - 6, text: 'Answer A', tone: voted ? 'mint' : 'plain', icon: voted ? 'check' : null }) + name(FB, 'Answer B');
      over += rail('Arena: called LMArena until January 2026', 'ink', inA(lt, L[0] + .3));
      over += cp(1, 'two anonymous answers', 'plain', inA(lt, f(0, .3)));
      over += cp(2, 'vote for the better one', 'mint', inA(lt, f(0, .75)));
      over += cp(4, 'text board: over 5 million votes', 'violet', inA(lt, L[1] + .2));
      var pk = ride(aA.pts, lt, .7, 1.2, 'req') + ride(aB.pts, lt, .7, 1.2, 'req') + loop(aA.pts, lt, f(0, .8), 99, 1.2, 'back', true);
      return { links: aA.svg + aB.svg, ents: ents, packets: pk, over: over };
    },

    taste: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var U = G.person(-280, 49), C1 = { x: -154, y: -14 }, C2 = { x: -154, y: 112 }, many = lt >= L[2];
      var ents = D.Person({ x: U.x, y: U.y, role: 'customer', face: 'right', highlight: lt < L[2] }) + cup(C1.x, C1.y, 'orange') + cup(C2.x, C2.y, 'yellow');
      ents += fade(D.Odds({ x: 70, y: 84, bars: [{ label: 'cup 1', p: .62, t: '' }, { label: 'cup 2', p: .38, t: '' }], gap: 4, max: 150, pick: 0, mat: 'blue' }), inA(lt, L[2] + .3));
      var over = name(U, 'A blind taste test') + pill(C1.x + 4, C1.y + 52, 'no label', 'plain', 1) + pill(C2.x + 4, C2.y + 52, 'no label', 'plain', 1);
      over += pill(-210, -42, 'pick the one you like', 'mint', inA(lt, f(0, .6)));
      over += rail('A blind taste test at a fair', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'the cups = the two answers', 'violet', inA(lt, L[1] + .5));
      over += cp(1, 'hidden labels = model names', 'violet', inA(lt, f(1, .45)));
      over += cp(2, 'your pick = one vote', 'violet', inA(lt, f(1, .75)));
      over += fade(P({ x: 70, y: 150, text: 'thousands of picks', tone: 'plain' }), inA(lt, L[2] + .3));
      over += cp(4, 'which drink people like', 'mint', inA(lt, f(2, .35)));
      over += cp(5, 'not what suits your recipe', 'sand', inA(lt, f(2, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    rating: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var SL = G.scales(-140, 28), tilt = lt < L[1] ? 0 : (lt < L[2] ? -1 : 0), flip = lt >= L[2];
      var ents = D.Scales({ x: SL.x, y: SL.y, tilt: tilt, left: 'blue', right: 'green', highlight: lt < L[1] }) + fade(D.Coins({ x: 70, y: 70, stacks: [1] }), inA(lt, L[2] + .2));
      var over = name(SL, 'Head to head');
      over += rail('Bradley-Terry ratings: a cousin of chess Elo', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'many head-to-head results', 'plain', inA(lt, f(0, .55)));
      over += cp(1, 'the strength of each model', 'plain', inA(lt, f(0, .8)));
      over += cp(3, 'bigger gap: wins more often', 'mint', inA(lt, L[1] + .2));
      over += cp(4, '100 points: about 64% of votes', 'mint', inA(lt, f(1, .6)));
      over += fade(P({ x: 70, y: 126, text: '4 points: a coin flip', tone: 'sand' }), inA(lt, L[2] + .2));
      return { links: '', ents: ents, packets: '', over: over };
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bars = [{ label: '3rd', p: .93, t: '1500' }, { label: '2nd', p: .93, t: '1500' }, { label: '1st', p: .95, t: '1504' }];
      var style = lt >= L[2], priv = lt >= L[3];
      var ents = D.Odds({ x: -210, y: 70, bars: bars, gap: 3, max: 130, pct: true, mat: 'blue', highlight: lt < L[2] });
      ents += fade(D.Form({ x: -14, y: 63, title: 'short', rows: [{}, { short: true }] }) + D.Form({ x: 42, y: 35, title: 'long', rows: [{}, {}, {}, {}], highlight: style }), inA(lt, L[2] + .2));
      ents += fade(D.Docs({ x: 154, y: 133, count: 27 }), inA(lt, L[3] + .2));
      var over = pill(-210, 150, 'Arena, October 2026', 'plain', 1);
      over += rail('Know the limits', 'ink', inA(lt, L[0] + .2));
      over += cp(0, 'top scores sit close', 'plain', inA(lt, f(0, .3)));
      over += cp(1, 'plus or minus 7 to 9 points', 'plain', inA(lt, L[1] + .2));
      over += cp(2, 'the ranges overlap', 'sand', inA(lt, f(1, .6)));
      over += fade(P({ x: 14, y: 146, text: 'the long one tends to win', tone: 'sand' }), inA(lt, f(2, .4)));
      over += cp(3, 'votes reward style', 'sand', inA(lt, L[2] + .3));
      over += cp(4, 'a style-controlled view', 'mint', inA(lt, f(2, .8)), 'check');
      over += cp(6, 'vendors publish the best', 'danger', inA(lt, L[3] + .3));
      over += fade(P({ x: 140, y: 186, text: '27 private Meta variants, before Llama 4', tone: 'plain' }), inA(lt, f(3, .55)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    gap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PD = G.podium(-182, 49), TK = G.form(-42, 119), TB = G.table(126, 49, 4, 3), own = lt >= L[1];
      var a = D.Connect(PD, TK, { heads: 'end', variant: 'dashed' });
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: !own }) + D.Form({ x: TK.x, y: TK.y, title: 'ticket', rows: TICKET });
      ents += fade(D.Table({ x: TB.x, y: TB.y, rows: 4, cols: 3, highlight: own }), inA(lt, L[1] + .2));
      var over = name(PD, 'Arena: strong in general') + P({ x: TK.x, y: G.under(TK) - 8, text: 'Your ticket format', tone: 'plain' });
      over += pill(-56, 56, 'no answer here', 'danger', inA(lt, f(0, .6)));
      over += fade(name(TB, 'A test set that you write'), inA(lt, L[1] + .2));
      over += rail('Votes: who is strong in general', 'ink', inA(lt, L[0] + .3));
      over += rail('Only your own test set tells you', 'mint', inA(lt, L[1] + .2), 1);
      return { links: a.svg, ents: ents, packets: '', over: over };
    },

    test: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var TB = G.table(0, 42, 6, 3), LN = G.lens(84, -28), M = [G.model(-266, 105), G.model(-210, 77), G.model(-154, 49)];
      var st = lt >= L[2] ? ['ok', 'bad', 'ok', '', 'ok', 'bad'] : ['', '', '', '', '', ''];
      var ents = D.Table({ x: TB.x, y: TB.y, rows: 6, cols: 3, status: st, hl: lt >= L[3] ? [1, 5] : [] });
      M.forEach(function (m, i) { ents += fade(D.Model({ x: m.x, y: m.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1] + .2 + .3 * i)); });
      ents += fade(D.Lens({ x: LN.x, y: LN.y, highlight: true }), inA(lt, L[3] + .2));
      var over = name(TB, 'Your test set') + fade(P({ x: -210, y: 160, text: 'every shortlisted model', tone: 'plain' }), inA(lt, L[1] + .2));
      over += cp(0, '20 to 30 realistic examples', 'plain', inA(lt, L[0] + .3));
      over += cp(1, 'each with the answer you expect', 'plain', inA(lt, f(0, .5)));
      over += cp(2, 'fake data', 'sand', inA(lt, f(0, .8)));
      over += cp(3, 'same examples, same prompt', 'plain', inA(lt, L[1] + .3));
      over += cp(4, 'right, wrong or unclear', 'mint', inA(lt, L[2] + .3));
      over += cp(6, 'read the wrong ones', 'violet', inA(lt, L[3] + .3));
      over += cp(7, 'they teach more than the score', 'violet', inA(lt, f(3, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    pattern: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var SM = G.model(-224, 28), FS = G.form(-84, 98), LG = G.model(0, -28), FL = G.form(140, 42), big = lt >= L[1];
      var a1 = D.Connect(SM, FS, { heads: 'end' }), a2 = D.Connect(LG, FL, { heads: 'end' });
      var ents = D.Model({ x: SM.x, y: SM.y, highlight: !big }) + D.Form({ x: FS.x, y: FS.y, title: 'small', rows: [{ label: 'classify', mark: 'ok' }, { label: 'extract', mark: 'ok' }, { label: 'steps', mark: big ? 'bad' : null }, { label: 'tools', mark: big ? 'bad' : null }] });
      ents += fade(D.Model({ x: LG.x, y: LG.y, highlight: big }) + D.Form({ x: FL.x, y: FL.y, title: 'larger', rows: [{ label: 'classify', mark: 'ok' }, { label: 'extract', mark: 'ok' }, { label: 'steps', mark: 'ok' }, { label: 'tools', mark: 'ok' }] }), inA(lt, L[1] + .2));
      var over = name(SM, 'Small model', 'zap') + fade(name(LG, 'Larger model', 'zap'), inA(lt, L[1] + .2));
      over += rail('You often see a pattern', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'small: classification, extraction', 'mint', inA(lt, f(0, .6)));
      over += cp(1, 'larger: multi-step reasoning, tools', 'mint', inA(lt, L[1] + .3));
      over += rail('Later: the lesson Build: eval suite for your bot', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(a1.pts, lt, .5, 99, 1.3, 'req') + (big ? loop(a2.pts, lt, L[1] + .5, 99, 1.3, 'req') : '');
      return { links: a1.svg + (big ? a2.svg : ''), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PD = G.podium(-182, 49), TB = G.table(70, 42, 5, 3), own = lt >= L[1];
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: !own }) + D.Table({ x: TB.x, y: TB.y, rows: 5, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'ok'], highlight: own });
      var over = name(PD, 'Millions of votes') + name(TB, 'Your own small test set');
      over += rail('Can millions of votes pick your model?', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'who is strong in general', 'plain', inA(lt, f(0, .6)));
      over += cp(1, 'who fits your task', 'mint', inA(lt, L[1] + .3), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
