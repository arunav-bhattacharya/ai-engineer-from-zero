/* House 3D frames for "What the 2026 job ads ask for" (w01d1-ads).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a mail room: each ad is a letter, each cubby (Trays) is one kind of role. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A fair follow-up', pile: 'A pile of ads', sort: 'A mail room', prod: 'In production', guess: 'Make a guess', trust: 'How far to trust it', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }

  var SHARE = [{ n: 4 }, { n: 2 }, { n: 0 }], BIG = 1.5;
  // Trays drawn BIG times larger about its top-face centre: the prism stays on its grid node and its edges stay on the axes.
  function bigTrays(o) {
    var svg = D.Trays(o).replace(/stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke-width="' + (w / BIG).toFixed(2) + '"'; });
    return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(' + BIG + ') translate(' + (-o.x) + ' ' + (-o.y) + ')">' + svg + '</g>';
  }
  function trayBox(x, y) { var g = G.trays(x, y); return { x: x, y: y, a: g.a * BIG, t: g.t * BIG, hu: 21 * BIG, hv: 9 * BIG }; }

  // layouts (top-face centres on grid nodes)
  var A = { boss: G.person(-196, -14), ad: G.docs(-56, 56), you: G.person(84, -14) };                       // manager -U(10)-> one ad -V(10)-> you
  var B = { globe: G.globe(-252, -42), pile: G.docs(-112, 28), lens: G.lens(28, -42) };                     // the web -U(10)-> 889 ads -V(10)-> a reader
  var M = { pile: G.docs(-252, -14), trays: trayBox(-112, 56), app: G.app(56, -28), llm: G.model(196, 42) };   // ads -U(10)-> cubbies -V(12)-> a system -U(10)-> its model
  var O = { pile: G.docs(-224, -84), odds: G.odds(56, 56, 6, 3, 'U') };                                     // ads -U(20)-> the skill chart (a falling row, along U)
  var R = { s1: G.docs(-140, 0), s2: G.docs(140, 0), sc: G.scales(0, 70), sorter: G.model(-28, -56) };      // study 1 -U(10)-> scales <-(-V)(10)- study 2; study 1 -V(8)-> the sorter
  var Z = { boss: G.person(-252, -14), trays: trayBox(-112, 56), you: G.person(56, -28) };                     // manager -U(10)-> cubbies -V(12)-> you

  function bins(k, hit) { return SHARE.map(function (b, i) { return { n: i < k ? b.n : 0, hit: i === hit }; }); }

  // the skill chart: share of the 889 ads that asked for each AI skill
  var SKILL = [['RAG', .359, '35.9%'], ['prompts', .291, '29.1%'], ['APIs', .254, '25.4%'], ['agents', .144, '14.4%'], ['fine-tune', .085, '8.5%'], ['training', .064, '6.4%']];

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.boss, A.ad, {}), b = D.Connect(A.ad, A.you, {});
      var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'person', face: 'right', highlight: on(0) && !on(2) }) +
        D.Docs({ x: A.ad.x, y: A.ad.y, count: 3, highlight: on(1) && !on(2) }) + D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'left' });
      var over = name(A.boss, 'Your manager', 'user') + name(A.ad, 'The 3 ads from Monday', 'file') + name(A.you, 'You', 'user');
      over += rail('PayRiver: a fair follow-up', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += chat(-170, -120, 'How many real jobs have each shape?', 'ask', inA(lt, L[0] + .4), 'manager');
      over += pill(-56, 146, 'one team', 'sand', inA(lt, L[1] + 1.6));
      over += pill(-56, 178, 'one wish list', 'sand', inA(lt, L[1] + 2.8));
      over += rail('What does a big pile of ads say?', 'violet', inA(lt, L[2] + .3), 0);
      var pk = ride(a.pts, lt, L[0] + .6, 1.2, 'msg') + ride(b.pts, lt, L[1] + .3, 1.2, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    pile: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(B.globe, B.pile, {}), b = D.Connect(B.pile, B.lens, {});
      var ents = fade(D.Globe({ x: B.globe.x, y: B.globe.y, highlight: during(1, 2) }), on(1) ? 1 : .35) +
        D.Docs({ x: B.pile.x, y: B.pile.y, count: on(1) ? 889 : 12, highlight: during(0, 1) || on(3) }) +
        fade(D.Lens({ x: B.lens.x, y: B.lens.y, highlight: during(2, 3) }), on(2) ? 1 : .35);
      var over = name(B.globe, 'AI Shipping Labs', 'globe') + name(B.pile, on(1) ? '889 AI engineer ads' : 'A pile of job ads', 'file', on(3) ? 'mint' : 'plain') +
        fade(pill(116, -14, 'Read one at a time', 'plain', 1), on(2) ? 1 : .35);
      over += rail('Start with a pile of job ads', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += pill(-250, 110, '5 cities, US and Europe', 'sand', inA(lt, L[1] + 2.4));
      over += pill(-250, 142, 'January 2026', 'sand', inA(lt, L[1] + 4.4));
      over += pill(250, -60, 'the titles change', 'danger', inA(lt, L[2] + 2.6));
      over += pill(250, -28, 'the tools change', 'danger', inA(lt, L[2] + 3.6));
      over += pill(250, 4, 'the wish lists change', 'danger', inA(lt, L[2] + 4.6));
      over += rail('The wish: a count that shows the shape of the pile', 'mint', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, L[1] + .3, L[2], 1.2, 'write') + loop(b.pts, lt, L[2] + .2, L[3], 1.2, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    sort: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = on(3) ? 2 : on(2) ? 1 : 0, f = on(2) ? 0 : 1;
      var a = D.Connect(M.pile, M.trays, {});
      var ents = D.Docs({ x: M.pile.x, y: M.pile.y, count: 889 }) + bigTrays({ x: M.trays.x, y: M.trays.y, bins: bins(k, on(4) ? 2 : -1), highlight: on(0) });
      var over = name(M.pile, '889 ads = letters', 'file') + name(M.trays, 'Three cubbies = roles', null, on(1) ? 'mint' : 'plain');
      over += rail('A mail room with three cubbies', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += pill(-230, -130, 'each ad = a letter', 'violet', inA(lt, L[1] + .2));
      over += pill(-230, -98, 'each cubby = one kind of role', 'violet', inA(lt, L[1] + 1.6));
      over += pill(-230, -66, 'letters in a cubby = its share', 'violet', inA(lt, L[1] + 3.6));
      over += pill(230, -60, '1 · apps on models (RAG, agents): about 70%', 'mint', inA(lt, L[2] + .4));
      over += pill(230, -92, 'the PayRiver assistant goes here', 'plain', inA(lt, L[2] + 4) * (on(3) ? 0 : 1));
      over += pill(230, -28, '2 · platform and backend: about 28.5%', 'sand', inA(lt, L[3] + .4));
      over += pill(230, 4, '3 · classic model training: under 2%', 'danger', inA(lt, L[4] + .4));
      var pk = '';
      [2, 3].forEach(function (i) { pk += ride(a.pts, lt, L[i] + .2, 1.0, 'write') + ride(a.pts, lt, L[i] + 1.0, 1.0, 'write'); });
      pk += loop(a.pts, lt, L[1] + .4, L[2], 1.0, 'write');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    prod: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.pile, M.trays, {}), b = D.Connect(M.trays, M.app, { busy: on(1) }), c = D.Connect(M.app, M.llm, { heads: 'both', busy: on(2) });
      var ents = D.Docs({ x: M.pile.x, y: M.pile.y, count: 889 }) + bigTrays({ x: M.trays.x, y: M.trays.y, bins: bins(3, -1), highlight: on(0) && !on(1) }) +
        fade(D.App({ x: M.app.x, y: M.app.y, highlight: on(1) }), inA(lt, L[1])) + fade(D.Model({ x: M.llm.x, y: M.llm.y, glow: on(2), highlight: on(2) }), inA(lt, L[2]));
      var over = name(M.pile, '889 ads', 'file') + name(M.trays, 'All three cubbies', null, on(0) && !on(1) ? 'mint' : 'plain') +
        fade(name(M.app, 'A system in production', 'server'), inA(lt, L[1])) + fade(name(M.llm, 'A model inside', 'zap'), inA(lt, L[2]));
      over += rail('Look across all three cubbies at once', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(-200, -110, '95.6% of the roles: systems in production', 'mint', inA(lt, L[1] + .6));
      over += rail('Systems that run for real, with a model inside', 'mint', inA(lt, L[2] + .4), 0);
      var pk = loop(b.pts, lt, L[1] + .4, 99, 1.2, 'msg') + loop(c.pts, lt, L[2] + .4, 99, 1.2, 'req');
      return { links: fade(a.svg, 1) + fade(b.svg, inA(lt, L[1])) + fade(c.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var when = [L[1] + .4, L[2] + .3, L[2] + 3.2, L[2] + 6.4, L[3] + .3, L[3] + 2.6];
      var bars = SKILL.map(function (s, i) {
        var g = ease((lt - when[i]) / .8);
        return lt < when[i] ? { label: s[0], p: .03, t: '?' } : { label: s[0], p: Math.max(.03, s[1] * g), t: s[2] };
      });
      var a = D.Connect(O.pile, O.odds, { busy: on(0) && !on(1) });
      var ents = D.Docs({ x: O.pile.x, y: O.pile.y, count: 889 }) +
        D.Odds({ x: O.odds.x, y: O.odds.y, axis: 'U', gap: 3, max: 250, pct: true, bars: bars, pick: on(1) ? 0 : null, highlight: on(0) && !on(1) });
      var over = P({ x: O.pile.x, y: O.pile.y - 50, text: '889 ads', icon: 'file', tone: 'plain' }) + P({ x: -40, y: 120, text: 'AI skills the ads asked for' });
      over += rail('Which AI skill did the ads ask for most? Pause and guess.', 'violet', inA(lt, L[0] + .3) * (on(1) ? 0 : 1), 0);
      over += pill(250, -110, 'RAG: look up your own documents', 'mint', inA(lt, L[1] + 2.4));
      over += pill(250, -78, 'and hand the right parts to the model', 'mint', inA(lt, L[1] + 3.4));
      over += pill(250, -46, 'PayRiver: its help documents', 'sand', inA(lt, L[1] + 7.2));
      over += pill(270, 96, 'small asks', 'sand', inA(lt, L[3] + 3.6));
      var pk = loop(a.pts, lt, L[0] + .6, L[1], 1.2, 'write');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    trust: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(R.s1, R.sorter, {}), b = D.Connect(R.s1, R.sc, {}), c = D.Connect(R.s2, R.sc, {});
      var s2 = inA(lt, L[2]);
      var ents = D.Docs({ x: R.s1.x, y: R.s1.y, count: 889, highlight: during(1, 2) }) +
        fade(D.Model({ x: R.sorter.x, y: R.sorter.y, glow: during(1, 2), highlight: during(1, 2) }), on(2) ? .45 : inA(lt, L[1])) +
        fade(D.Docs({ x: R.s2.x, y: R.s2.y, count: '43,480', highlight: during(2, 4) }), s2) +
        fade(D.Scales({ x: R.sc.x, y: R.sc.y, tilt: on(4) ? -1 : 0, left: on(4) ? 'blue' : null, right: on(4) ? 'blue' : null, highlight: during(4, 6) }), inA(lt, L[4] - .6));
      var over = P({ x: R.s1.x - 64, y: G.under(R.s1), text: 'Study 1: AI Shipping Labs', icon: 'file' }) +
        fade(P({ x: -150, y: -72, text: 'An AI model sorted them', icon: 'zap', tone: during(1, 2) ? 'mint' : 'plain' }), on(2) ? .45 : inA(lt, L[1])) +
        fade(P({ x: R.s2.x + 64, y: G.under(R.s2), text: 'Study 2: Axial Search', icon: 'file' }), s2) + fade(name(R.sc, 'Python, two counts'), inA(lt, L[4]));
      over += rail('How far can you trust these numbers?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += pill(-250, -120, 'a real clerk reads each letter', 'sand', inA(lt, L[1] + 1.4) * (on(2) ? 0 : 1));
      over += rail('Treat its numbers as close estimates', 'danger', inA(lt, L[1] + 4.6) * (on(2) ? 0 : 1), 0);
      over += pill(260, -130, '43,480 US ads', 'sand', inA(lt, L[2] + 1.2));
      over += pill(260, -98, 'January to early July 2026', 'sand', inA(lt, L[2] + 3.4));
      over += pill(260, -66, 'about 1,550 ads a week', 'sand', inA(lt, L[3] + .2));
      over += pill(260, -34, 'median posted salary $176,000', 'sand', inA(lt, L[3] + 2.2));
      over += pill(-160, 116, 'study 1: Python 82.5%', 'violet', inA(lt, L[4] + 2.6));
      over += pill(160, 86, 'study 2: Python 62%', 'violet', inA(lt, L[4] + 3.8));
      over += pill(0, 196, 'Java and other JVM languages: not in the study 1 skill list', 'danger', inA(lt, L[5] + .4));
      over += rail('Two counts, two answers', 'ink', inA(lt, L[6] + .3) * (lt >= L[6] + 2.4 ? 0 : 1), 0);
      over += rail('Trust the shape of the pile more than each decimal', 'mint', inA(lt, L[6] + 2.4), 0);
      var pk = loop(a.pts, lt, L[1] + .4, L[2], 1.2, 'write') + loop(b.pts, lt, L[4], 99, 1.3, 'write') + loop(c.pts, lt, L[4] + .6, 99, 1.3, 'write');
      return { links: fade(a.svg, on(2) ? .45 : inA(lt, L[1])) + fade(b.svg, inA(lt, L[4] - .6)) + fade(c.svg, inA(lt, L[4] - .6)), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Z.boss, Z.trays, {}), b = D.Connect(Z.trays, Z.you, {});
      var ents = D.Person({ x: Z.boss.x, y: Z.boss.y, role: 'person', face: 'right', highlight: on(0) && !on(1) }) +
        bigTrays({ x: Z.trays.x, y: Z.trays.y, bins: bins(3, on(1) ? 0 : -1), highlight: on(1) && !on(3) }) +
        D.Person({ x: Z.you.x, y: Z.you.y, role: 'engineer', face: 'left', highlight: on(3) });
      var over = name(Z.boss, 'Your manager', 'user') + name(Z.trays, '889 ads, sorted') + name(Z.you, 'You', 'user', on(3) ? 'mint' : 'plain');
      over += chat(-226, -120, 'How many real jobs have each shape?', 'ask', inA(lt, L[0] + .3) * (on(1) ? 0 : 1), 'manager');
      over += pill(240, -110, 'about 70% build apps on models', 'mint', inA(lt, L[1] + .2));
      over += pill(240, -78, 'under 2% train them', 'sand', inA(lt, L[1] + 2.4));
      over += pill(240, -46, 'top skills: RAG, prompts, model APIs', 'violet', inA(lt, L[2] + .2));
      over += pill(240, -14, 'barely there: evals', 'danger', inA(lt, L[2] + 3.4));
      over += pill(200, 150, 'next: a week with the PayRiver assistant team', 'violet', inA(lt, L[3] + .4));
      over += rail('What the ads ask for', 'ink', inA(lt, L[1]), 0);
      var pk = loop(a.pts, lt, L[0] + .4, L[1] + 2, 1.2, 'msg') + loop(b.pts, lt, L[1] + .4, 99, 1.2, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
