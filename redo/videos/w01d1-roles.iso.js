/* House 3D frames for "Four jobs that sound alike" (w01d1-roles).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   One chain shape carries most scenes: a start -U(10)-> a role -V(10)-> what it ships.
   The API line is a dashed rule along U, halfway between the model and the product. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', ads: 'Monday at PayRiver', title: 'Read the title?', engine: 'A car and its engine', sort: 'Two questions', name: 'Name it', limits: 'Where it stops', moral: 'The moral' };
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

  // layouts (top-face centres on grid nodes)
  var Q = { model: G.model(0, 14), p: [G.person(-140, -56), G.person(140, -56), G.person(-140, 84), G.person(140, 84)] };   // four roles around one model
  var A = { boss: G.person(-196, -14), ads: G.docs(-56, 56), you: G.person(84, -14) };                                        // boss -U(10)-> ads -V(10)-> you
  var C = { start: G.docs(-224, -28), role: G.person(-84, 42), ship: G.docs(56, -28) };                                        // start -U(10)-> role -V(10)-> ship
  var E = { sup: G.person(-252, -56), eng: G.model(-112, 14), car: { x: 28, y: 84, a: 44, t: 30 }, team: G.person(168, 14), trip: G.docs(28, -56), an: G.person(168, -126) };
  var N = { data: G.docs(-252, 98), ml: G.person(-252, -42), model: G.model(-112, 28), app: G.app(28, -42), ai: G.person(168, 28) };  // the stage layout

  function apiLine(a, soft) {
    return fade('<path d="M-252,-95 L-33,14.5" stroke="#7c5cc4" stroke-width="2.4" stroke-dasharray="' + (soft ? '3 7' : '9 6') + '" fill="none"/>', a * (soft ? .7 : 1));
  }
  function chainN(lt, o) {  // training data -> model -> product, with the ML engineer and the AI engineer
    var a = D.Connect(N.data, N.model, {}), b = D.Connect(N.model, N.app, { busy: o.busy }), m = D.Connect(N.ml, N.model, { heads: 'none', variant: 'dashed' }),
      i = D.Connect(N.ai, N.app, { heads: 'none', variant: 'dashed' });
    var ents = D.Docs({ x: N.data.x, y: N.data.y, count: 12 }) + D.Model({ x: N.model.x, y: N.model.y, mat: 'purple', highlight: o.hiModel, glow: o.hiModel }) +
      D.App({ x: N.app.x, y: N.app.y, highlight: o.hiApp }) + D.Person({ x: N.ml.x, y: N.ml.y, role: 'engineer', face: 'right', highlight: o.hiMl }) +
      D.Person({ x: N.ai.x, y: N.ai.y, role: 'engineer', face: 'left', highlight: o.hiAi });
    var over = name(N.data, 'Training data', 'file') + name(N.model, 'Foundation model', null, o.hiModel ? 'mint' : 'plain') + name(N.app, 'Product feature', null, o.hiApp ? 'mint' : 'plain') +
      name(N.ml, 'ML engineer', 'user', o.hiMl ? 'mint' : 'plain') + name(N.ai, 'AI engineer', 'user', o.hiAi ? 'mint' : 'plain');
    return { a: a, b: b, links: a.svg + b.svg + m.svg + i.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var names = ['Data scientist', 'ML engineer', 'AI engineer', 'AI researcher'], roles = ['person', 'engineer', 'engineer', 'teacher'];
      var links = '', ents = D.Model({ x: Q.model.x, y: Q.model.y, mat: 'purple', glow: on(1) }), over = name(Q.model, 'A model'), pk = '';
      Q.p.forEach(function (p, i) {
        var a = inA(lt, L[0] + .3 + .9 * i), l = D.Connect(p, Q.model, { heads: 'none', variant: 'dashed' });
        links += fade(l.svg, a); ents += fade(D.Person({ x: p.x, y: p.y, role: roles[i], face: p.x < 0 ? 'right' : 'left', highlight: i === 2 && on(2) }), a);
        over += fade(name(p, names[i], 'user', i === 2 && on(2) ? 'mint' : 'plain'), a);
      });
      over += rail('Four titles. All four work with models.', 'ink', inA(lt, L[1] + .4) * (on(2) ? 0 : 1), 0);
      over += rail('So what does an AI engineer do?', 'violet', inA(lt, L[2]), 1);
      return { links: links, ents: ents, packets: pk, over: over };
    },
    ads: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.boss, A.ads, {}), b = D.Connect(A.ads, A.you, {});
      var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'person', face: 'right', highlight: on(1) && !on(2) }) + D.Docs({ x: A.ads.x, y: A.ads.y, count: 3, highlight: on(2) && !on(3) }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'left', highlight: (on(0) && !on(1)) || on(3) });
      var over = name(A.boss, 'Your manager', 'user') + name(A.ads, '3 job ads', 'file') + name(A.you, 'You: a backend developer', 'user');
      over += rail('PayRiver, a made-up bill-payment company', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      over += pill(-196, 92, 'wants: a support assistant', 'mint', inA(lt, L[1] + .6));
      over += chat(-170, -120, 'Which one is the job that we need?', 'ask', inA(lt, L[1] + 4.2), 'manager');
      over += pill(250, -60, 'AI Engineer, Payments Support', 'sand', inA(lt, L[2]));
      over += pill(250, -28, 'Machine Learning Engineer', 'sand', inA(lt, L[2] + .5));
      over += pill(250, 4, 'Data Scientist, AI', 'sand', inA(lt, L[2] + 1));
      over += pill(250, 36, 'the titles mix them up', 'danger', inA(lt, L[2] + 2));
      over += rail('The wish: a quick test that sorts any role', 'mint', inA(lt, L[3]), 0);
      var pk = ride(a.pts, lt, L[1] + 2.4, 1.2, 'msg') + ride(b.pts, lt, L[1] + 3.6, 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    title: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.start, C.role, {}), b = on(2) ? D.Connect(C.role, C.ship, {}) : null;
      var ents = D.Docs({ x: C.start.x, y: C.start.y, count: 12, highlight: on(1) && !on(2) }) + D.Person({ x: C.role.x, y: C.role.y, role: 'engineer', face: 'right', highlight: on(2) }) +
        (on(2) ? D.Model({ x: C.ship.x, y: C.ship.y, mat: 'purple', highlight: on(2) }) : '');
      var ml = lt >= L[2] + 3;
      var over = name(C.start, on(1) ? 'Labeled transactions' : 'One ad', 'file') + name(C.role, ml ? 'ML engineer' : 'Title: AI engineer', 'user', ml ? 'mint' : 'plain') +
        (on(2) ? name(C.ship, 'Fraud model') : '');
      over += rail('Just read the title?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += chat(110, -110, 'Train and retrain fraud models on labeled transactions.', 'bot', inA(lt, L[1] + 3), 'one duty in the ad');
      over += rail('Which job is that? Pause and guess.', 'violet', inA(lt, L[2] - 3.4) * (on(2) ? 0 : 1), 0);
      over += pill(250, 60, 'starts from data', 'violet', inA(lt, L[2] + .3));
      over += pill(250, 92, 'ships a model', 'violet', inA(lt, L[2] + 1.6));
      over += pill(250, 124, 'ML engineering, whatever the title', 'danger', inA(lt, L[2] + 3));
      over += rail('The title is a label. The duties tell the truth.', 'mint', inA(lt, L[3]), 0);
      var pk = ride(a.pts, lt, L[1] + 3.2, 1.2, 'write') + (b ? ride(b.pts, lt, L[2] + 1.4, 1.2, 'msg') : '');
      return { links: a.svg + (b ? b.svg : ''), ents: ents, packets: pk, over: over };
    },
    engine: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(E.sup, E.eng, {}), b = D.Connect(E.eng, E.car, {}), t = D.Connect(E.team, E.car, { heads: 'none', variant: 'dashed' }), d = D.Connect(E.trip, E.an, {});
      var ents = D.Person({ x: E.sup.x, y: E.sup.y, role: 'engineer', face: 'right', highlight: during(3, 4) }) + D.Model({ x: E.eng.x, y: E.eng.y, mat: 'orange', highlight: during(2, 3), glow: during(2, 3) }) +
        D.Block({ x: E.car.x, y: E.car.y, a: 44, t: 30, mat: 'blue', label: 'CAR', highlight: during(5, 6) }) + D.Person({ x: E.team.x, y: E.team.y, role: 'engineer', face: 'left', highlight: during(5, 6) }) +
        D.Docs({ x: E.trip.x, y: E.trip.y, count: 6 }) + D.Person({ x: E.an.x, y: E.an.y, role: 'person', face: 'left', highlight: during(4, 5) });
      var over = name(E.sup, 'Engine supplier', 'user') + name(E.eng, 'Engine') + name(E.car, 'Car') + name(E.team, 'Car team', 'user') + name(E.trip, 'Trip data', 'file') + name(E.an, 'Analyst', 'user');
      over += rail('A car company buys its engines', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[1]) * (on(6) ? 0 : 1), 0);
      over += pill(-250, 110, 'engine = the model', 'violet', inA(lt, L[2]));
      over += pill(-250, 142, 'supplier = ML engineer', 'violet', inA(lt, L[3]));
      over += pill(-250, 174, 'analyst = data scientist', 'violet', inA(lt, L[4]));
      over += pill(270, 140, 'car team = AI engineer', 'mint', inA(lt, L[5]));
      over += pill(270, 172, 'crash tests = evals', 'mint', inA(lt, L[5] + 2.5));
      over += rail('This engine can answer the same question differently', 'danger', inA(lt, L[6] + 1.5), 0);
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.4, 'msg') + loop(b.pts, lt, L[0] + 1.2, 99, 1.4, 'msg') + loop(d.pts, lt, L[4], 99, 1.4, 'write');
      return { links: a.svg + b.svg + t.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    sort: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = on(3) ? 2 : on(2) ? 1 : on(1) ? 0 : -1;   // which role the chain shows
      var R = [['Business data', 'Data scientist', 'Answers', 'person'], ['Training data', 'ML engineer', 'A trained model', 'engineer'], ['A trained model', 'AI engineer', on(4) ? 'The assistant' : 'A product', 'engineer']][Math.max(0, k)];
      var a = D.Connect(k === 2 ? G.model(C.start.x, C.start.y) : C.start, C.role, {}), b = D.Connect(C.role, k === 2 ? G.app(C.ship.x, C.ship.y) : k === 1 ? G.model(C.ship.x, C.ship.y) : C.ship, {});
      var ch = inA(lt, L[1]);
      var ents = fade((k === 2 ? D.Model({ x: C.start.x, y: C.start.y, mat: 'purple' }) : k === 0 ? D.Cylinder({ x: C.start.x, y: C.start.y, rx: 30, h: 26 }) : D.Docs({ x: C.start.x, y: C.start.y, count: 12 })) +
        D.Person({ x: C.role.x, y: C.role.y, role: R[3], face: 'right', highlight: true }) +
        (k === 1 ? D.Model({ x: C.ship.x, y: C.ship.y, mat: 'purple' }) : k === 2 ? D.App({ x: C.ship.x, y: C.ship.y }) : D.Docs({ x: C.ship.x, y: C.ship.y, count: 3 })), ch);
      var over = fade(name(C.start, R[0]) + name(C.role, R[1], 'user', 'mint') + (on(4) ? P({ x: C.ship.x + 22, y: G.under(C.ship), text: R[2], tone: 'mint' }) : name(C.ship, R[2])), ch);
      over += rail('What does it start with? What does it ship?', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), 0);
      over += pill(270, -60, 'data scientist: business data → answers', 'sand', inA(lt, L[1] + .8));
      over += pill(270, -28, 'ML engineer: training data → a model', 'sand', inA(lt, L[2] + .8));
      over += pill(270, 4, 'AI engineer: a model → a product', 'mint', inA(lt, L[3] + .8));
      over += rail('The support assistant needs an AI engineer', 'mint', inA(lt, L[4] + .3), 0);
      var pk = '';
      [1, 2, 3].forEach(function (i) { pk += ride(a.pts, lt, L[i] + .5, 1.0, 'write') + ride(b.pts, lt, L[i] + 1.6, 1.0, 'msg'); });
      [4].forEach(function (i) { pk += ride(a.pts, lt, L[i] + 2.4, 1.0, 'write') + ride(b.pts, lt, L[i] + 3.5, 1.0, 'msg'); });
      return { links: fade(a.svg + b.svg, ch), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var n = chainN(lt, { hiModel: during(1, 2), hiMl: on(3), hiAi: on(3), busy: on(3) });
      var over = n.over;
      over += rail('These ideas have names', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += pill(-14, 150, 'foundation model: a lab trains it', 'violet', inA(lt, L[1] + .4));
      over += pill(-14, 182, 'months, millions of dollars', 'sand', inA(lt, L[1] + 2.6));
      over += apiLine(inA(lt, L[2]), false) + pill(-130, -104, 'the API line', 'violet', inA(lt, L[2] + .4));
      over += pill(270, -150, 'above: AI engineers', 'mint', inA(lt, L[3] + 1.6));
      over += pill(-226, -150, 'below: ML engineers, researchers', 'violet', inA(lt, L[3]));
      var pk = ride(n.a.pts, lt, L[1] + .4, 1.2, 'write') + loop(n.b.pts, lt, L[3], 99, 1.1, 'msg');
      return { links: n.links, ents: n.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = chainN(lt, { hiAi: on(1) && !on(2), hiMl: on(1) && !on(2), hiApp: on(2) && !on(3) });
      var over = n.over + apiLine(1, on(1)) + pill(-130, -104, 'the API line', 'violet', 1);
      over += rail('Where does this picture stop working?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      over += rail('The line is soft', 'ink', inA(lt, L[1]) * (on(3) ? 0 : 1), 0);
      over += pill(270, -150, 'AI engineers fine-tune sometimes', 'sand', inA(lt, L[1] + 1.2));
      over += pill(270, -118, 'researchers build apps sometimes', 'sand', inA(lt, L[1] + 2.6));
      over += pill(-14, 150, 'one ad: app work + platform work', 'violet', inA(lt, L[2]));
      over += rail('Ads lag the work: evals fill the week', 'danger', inA(lt, L[3]), 0);
      var pk = loop(n.b.pts, lt, L[0], 99, 1.2, 'msg');
      return { links: n.links, ents: n.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = chainN(lt, { hiAi: on(2), busy: on(1) });
      var over = n.over + apiLine(1, false);
      over += rail('What does an AI engineer do?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(270, -150, 'data scientists ship answers', 'sand', inA(lt, L[1] + .2));
      over += pill(270, -118, 'ML engineers ship models', 'sand', inA(lt, L[1] + 1.4));
      over += pill(270, -86, 'AI engineers ship products on models', 'mint', inA(lt, L[1] + 2.6));
      over += rail('Sort a role by what it starts with, and what it ships', 'mint', inA(lt, L[2]), 0);
      over += pill(-14, 150, 'How many real jobs have each shape?', 'sand', inA(lt, L[3] + .8));
      over += pill(-14, 182, 'next: count a big pile of job ads', 'violet', inA(lt, L[3] + 5));
      var pk = loop(n.a.pts, lt, L[1], 99, 1.2, 'write') + loop(n.b.pts, lt, L[1] + .6, 99, 1.2, 'msg');
      return { links: n.links, ents: n.ents, packets: pk, over: over };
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
