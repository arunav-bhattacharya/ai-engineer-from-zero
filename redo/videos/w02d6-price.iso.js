/* House 3D frames for "Price it, then decide" (w02d6-price).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Bills are Coins (taller costs more) and Budget trays: in "split" one cell is 10% (tokens 87/13, bill 57/43, from
   the lesson's 13% and 43%); in "think" one cell is $10 of the Sonnet bill (input $40, output $30, thinking $50).
   "steps" is the one flat scene: the six steps of the decision process as 2.5D tiles. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Long prompts, short answers', job: 'The job', bill: 'Three bills', split: 'The split', think: 'Hidden thinking',
    effort: 'Effort, the second dial', decide: 'Quality first, then price', steps: 'One repeatable process', trap: 'Cost alone is a trap', moral: 'The moral' };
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
  // the token split and the bill split, as two trays of 10 cells (one cell = 10%): input purple, output orange
  var T1 = G.budget(-84, 0, 10), T2 = G.budget(28, 56, 10);
  function splits(hiOut) {
    var ents = D.Budget({ x: T1.x, y: T1.y, cap: 10, parts: [{ n: 8.7, label: 'input', mat: 'purple' }, { n: 1.3, mat: 'orange' }] });
    ents += D.Budget({ x: T2.x, y: T2.y, cap: 10, parts: [{ n: 5.7, label: 'input', mat: 'purple' }, { n: 4.3, label: 'output', mat: 'orange' }], highlight: hiOut });
    var over = P({ x: -236, y: 35, text: 'tokens', tone: 'plain' }) + P({ x: -124, y: 91, text: 'the bill', tone: hiOut ? 'danger' : 'plain' });
    return { ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var DC = G.docs(-280, 70), MD = G.model(-140, 0), FM = G.form(0, 70);
      var a1 = D.Connect(DC, MD, { heads: 'end' }), a2 = D.Connect(MD, FM, { heads: 'end' });
      var ents = D.Docs({ x: DC.x, y: DC.y, count: 9 }) + D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] }) + D.Form({ x: FM.x, y: FM.y, title: 'reply', rows: [{}, { short: true }] });
      ents += fade(D.Coins({ x: 154, y: 49, stacks: [5, 5] }), inA(lt, L[1] + .2));
      var over = name(DC, 'A long prompt') + name(MD, 'Support bot', 'zap') + name(FM, 'A short answer');
      over += rail('10,000 replies a month', 'ink', inA(lt, L[0] + .3));
      over += fade(P({ x: 154, y: 104, text: 'which part is bigger?', tone: 'sand' }), inA(lt, f(1, .3)));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      var pk = loop(a1.pts, lt, .5, 99, 1.2, 'req') + loop(a2.pts, lt, 1.2, 99, 1.2, 'back');
      return { links: a1.svg + a2.svg, ents: ents, packets: pk, over: over };
    },

    job: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var tot = lt >= L[2];
      var ents = D.Brick({ x: -140, y: 28, n: 6, label: tot ? '20M in' : 'input', mat: 'purple', highlight: tot }) + D.Brick({ x: -154, y: 91, n: 1, label: tot ? '3M' : 'out', mat: 'orange', highlight: tot });
      var over = rail('A fake PayRiver support bot', 'ink', inA(lt, L[0] + .3));
      over += cp(0, '10,000 replies a month', 'plain', inA(lt, f(0, .5)));
      over += cp(1, 'per reply: 2,000 in, 300 out', 'plain', inA(lt, L[1] + .3));
      over += rail('Prices are per million tokens: total those first', 'violet', inA(lt, L[2] + .2), 1);
      over += cp(3, '10,000 × 2,000 = 20M in', 'mint', inA(lt, f(2, .55)));
      over += cp(4, '10,000 × 300 = 3M out', 'sand', inA(lt, f(2, .8)));
      over += pill(-196, 150, 'one month of tokens', 'plain', 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    bill: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var CN = [{ x: -238, y: 84, k: 1, t: 'Haiku 5.5: $3.50' }, { x: -98, y: 14, k: 5, t: 'Sonnet 5.5: $70' }, { x: 42, y: -56, k: 10, t: 'Opus 5.5: $140' }];
      var ents = '', over = '';
      CN.forEach(function (c, i) {
        var on = inA(lt, L[2] + .3 + 1.2 * i);
        ents += fade(D.Coins({ x: c.x, y: c.y, stacks: [c.k], highlight: i === 0 }), on);
        over += fade(P({ x: c.x, y: c.y + 56, text: c.t + ' a month', tone: i === 0 ? 'mint' : 'plain' }), on);
      });
      over += rail('List prices per million tokens, as of October 2026', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'Haiku: $0.10 in, $0.50 out', 'plain', inA(lt, f(0, .4)));
      over += cp(1, 'Sonnet: $2 in, $10 out', 'plain', inA(lt, f(0, .6)));
      over += cp(2, 'Opus: $4 in, $20 out', 'plain', inA(lt, f(0, .8)));
      over += cp(4, '20 × input price', 'violet', inA(lt, L[1] + .3));
      over += cp(5, '+ 3 × output price', 'violet', inA(lt, f(1, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var sp = splits(lt >= f(0, .5));
      var over = sp.over + pill(-14, -84, 'one cell = 10%', 'plain', 1);
      over += cp(1, 'output: 13% of the tokens', 'plain', inA(lt, f(0, .25)));
      over += cp(2, 'output: about 43% of the bill', 'danger', inA(lt, f(0, .6)));
      over += cp(4, 'the same on every model', 'plain', inA(lt, L[1] + .3));
      over += cp(5, 'output costs 5 times input', 'sand', inA(lt, f(1, .6)));
      over += rail('Token for token, replies cost more than prompts', 'ink', inA(lt, L[2] + .3));
      return { links: '', ents: sp.ents, packets: '', over: over };
    },

    think: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var MD = G.model(-252, 126), T = G.budget(0, 0, 12), th = lt >= f(0, .6);
      var a = D.Connect(MD, T, { heads: 'end' });
      var parts = [{ n: 4, label: 'input', mat: 'purple' }, { n: 3, label: 'output', mat: 'orange' }];
      if (th) parts.push({ n: 5, label: 'thinking', mat: 'yellow' });
      var ents = D.Model({ x: MD.x, y: MD.y, highlight: true }) + D.Budget({ x: T.x, y: T.y, cap: 12, parts: parts, highlight: th });
      var over = name(MD, 'Sonnet 5.5, thinking', 'zap') + P({ x: -84, y: 84, text: 'one cell = $10 a month', tone: 'plain' });
      over += rail('What the list price hides', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'thinking tokens: billed as output', 'danger', inA(lt, f(0, .6)));
      over += cp(2, '500 per reply: +5M output tokens', 'plain', inA(lt, L[1] + .3));
      over += cp(3, '+$50 a month', 'danger', inA(lt, f(1, .7)));
      over += cp(5, 'Sonnet: $70 → $120', 'sand', inA(lt, L[2] + .3));
      over += cp(6, 'the user never sees them', 'plain', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .5, 99, 1.3, 'mine');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    effort: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var mOn = inA(lt, L[1] + .2), xOn = inA(lt, L[2] + .2), run = Math.max(0, lt - L[2] - .4);
      var ents = fade(D.Gauge({ x: -252, y: 35, value: .5, highlight: lt >= L[1] && lt < L[2] }) + D.Stopwatch({ x: -182, y: 70, value: .03 }), mOn);
      ents += fade(D.Gauge({ x: -28, y: -35, value: .96, highlight: lt >= L[2] && lt < L[3] }) + D.Stopwatch({ x: 42, y: 0, value: Math.min(.99, .2 + run / 6) }), xOn);
      var over = rail('Effort: the second dial', 'ink', inA(lt, L[0] + .3));
      over += rail('Claude Opus 5.5, measured by Artificial Analysis', 'violet', inA(lt, f(0, .5)), 1);
      over += fade(P({ x: -217, y: 128, text: 'medium effort: score 51', tone: 'mint' }) + P({ x: -217, y: 160, text: '$1.34 per task, first output ~10 s', tone: 'plain' }), mOn);
      over += fade(P({ x: 7, y: 58, text: 'max effort: score 58', tone: 'mint' }) + P({ x: 7, y: 90, text: '$5.98 per task, first output ~589 s', tone: 'danger' }), xOn);
      over += cp(5, 'about 4.5 times the cost', 'danger', inA(lt, L[3] + .3));
      over += cp(6, 'and far slower to start', 'sand', inA(lt, f(3, .3)));
      over += cp(7, 'times can include thinking', 'plain', inA(lt, f(3, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    decide: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var MD = G.model(-238, 35), FM = G.form(-98, 105), done = lt >= f(0, .7);
      var a = D.Connect(MD, FM, { heads: 'end' });
      var rows = [{ label: 'test', mark: done ? 'ok' : null }, { label: 'test', mark: done ? 'ok' : null }, { label: 'test', mark: done ? 'ok' : null }];
      var ents = D.Model({ x: MD.x, y: MD.y, highlight: !done }) + D.Form({ x: FM.x, y: FM.y, title: '30 tests', rows: rows, highlight: done });
      var over = name(MD, 'Haiku 5.5', 'zap') + name(FM, 'Your test set');
      over += rail('Quality first, then price', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'passes: about $66 a month saved, vs Sonnet', 'mint', inA(lt, L[1] + .3), 'check');
      over += cp(1, 'about $136 saved, vs Opus', 'mint', inA(lt, f(1, .6)));
      over += cp(3, 'fails: Sonnet is the next step up', 'sand', inA(lt, L[2] + .3));
      over += cp(5, 'the price gap matters only after a pass', 'violet', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .5, f(0, .7), 1.2, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    steps: function (lt, L, E) {
      var act = lt < L[1] ? 0 : (lt < L[2] ? 1 : (lt < f2(L, E) ? 2 : (lt < L[3] ? 3 : (lt < L[4] ? 4 : 5))));
      var steps = [{ title: 'Hard limits', text: 'A shortlist', mat: 'red' }, { title: 'The strongest', text: 'Can a model do it?', mat: 'blue' },
        { title: 'Cheaper, lower effort', text: 'The same test set', mat: 'blue' }, { title: 'The cheapest pass', text: 'Quality bar and latency', mat: 'green' },
        { title: 'In config', text: 'Model ID and effort', mat: 'yellow' }, { title: 'Route', text: 'Easy and hard apart', mat: 'purple' }];
      var ents = D.Tiles({ x: 0, y: -118, w: 168, h: 92, gap: 40, gapY: 46, cols: 3, steps: steps, active: act, fade: true });
      var over = rail('One repeatable process, not a pick by habit', 'ink', inA(lt, L[0] + .3));
      over += fade(P({ x: 0, y: 160, text: 'the lesson Cost control and model routing', tone: 'violet' }), inA(lt, L[4] + .8));
      return { links: '', ents: ents, packets: '', over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var SL = G.scales(-182, 35), hire = lt >= L[2], air = lt >= L[3], FM = G.form(126, 49);
      var ents = D.Scales({ x: SL.x, y: SL.y, tilt: lt >= f(1, .3) ? -1 : 0, left: 'orange', right: 'green', highlight: lt < L[2] });
      if (hire) [[-70, 105], [-14, 77]].forEach(function (p) { ents += D.Person({ x: p[0], y: p[1], role: 'agent', face: 'left' }); });
      ents += fade(D.Form({ x: FM.x, y: FM.y, title: 'refund', rows: [{ label: 'rule', mark: 'bad' }, {}, {}], highlight: air }), inA(lt, L[3] + .2));
      var over = name(SL, 'Cost against quality');
      over += rail('Cost alone is a trap too', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'a large payments company, 2024', 'plain', inA(lt, f(0, .3)));
      over += cp(1, 'an assistant on much of its chat', 'plain', inA(lt, f(0, .7)));
      over += cp(2, 'May 2025: the push went too far', 'danger', inA(lt, L[1] + .3));
      over += cp(3, 'cost weighed too much, quality dropped', 'sand', inA(lt, f(1, .6)));
      if (hire) over += pill(-42, 172, 'human agents, hired again', 'mint', inA(lt, L[2] + .2));
      over += fade(name(FM, 'Air Canada: a made-up refund rule', null, 'danger'), inA(lt, L[3] + .3));
      over += rail('A tribunal held the airline liable', 'danger', inA(lt, f(3, .5)), 1);
      over += pill(126, 162, 'quality failures cost money', 'danger', inA(lt, f(3, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var sp = splits(lt < L[1]);
      var over = sp.over;
      over += rail('Which part of the bill is bigger?', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'the short answers come close', 'sand', inA(lt, f(0, .5)));
      over += cp(1, 'output costs 5 times input', 'plain', inA(lt, f(0, .75)));
      over += cp(3, 'price each model', 'plain', inA(lt, L[1] + .3));
      over += cp(4, 'your own test decides', 'mint', inA(lt, f(1, .4)), 'check');
      over += cp(5, 'keep the cheapest that passes', 'mint', inA(lt, f(1, .75)));
      over += cp(7, 'a decision with an expiry date', 'violet', inA(lt, L[2] + .3));
      over += cp(8, 'write the date next to every price', 'violet', inA(lt, f(2, .7)));
      return { links: '', ents: sp.ents, packets: '', over: over };
    }
  };
  function f2(L, E) { return L[2] + .6 * (E[2] - L[2]); }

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
