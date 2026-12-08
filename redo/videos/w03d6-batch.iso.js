/* House 3D frames for "Batch: half price for work that can wait" (w03d6-batch).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is an overnight laundry: the bag is the batch, and each tag is a custom id. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Work that can wait', file: 'Like a settlement file', laundry: 'An overnight laundry', order: 'Match by custom_id', details: 'The details differ',
    bill: 'Where the picture breaks', wait: 'Nobody waits on a batch', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the core loop: your code -(V)-> the batch -(U)-> the provider -(-V)-> the results -(-U)-> your code; the notes feed your code
  var C = { notes: G.docs(-308, 84), app: G.app(-196, 28), job: G.container(-56, -42), prv: G.model(84, 28), res: G.trays(-56, 98) };
  function core(o) {
    var n = D.Connect(C.notes, C.app, {}), j = D.Connect(C.app, C.job, {}), p = D.Connect(C.job, C.prv, {}), r = o.res ? D.Connect(C.prv, C.res, {}) : null, b = o.res ? D.Connect(C.res, C.app, {}) : null;
    var bins = []; for (var i = 0; i < 6; i++) bins.push({ n: i < (o.bins || 0) ? 2 : 0, hit: o.hit === i });
    var ents = D.Docs({ x: C.notes.x, y: C.notes.y, highlight: o.hiNotes }) + D.App({ x: C.app.x, y: C.app.y, highlight: o.hiApp }) + D.Container({ x: C.job.x, y: C.job.y, label: 'batch', highlight: o.hiJob }) +
      D.Model({ x: C.prv.x, y: C.prv.y, glow: true, highlight: o.hiPrv }) + (o.res ? D.Trays({ x: C.res.x, y: C.res.y, bins: bins, mat: 'green', highlight: o.hiRes }) : '');
    var over = name(C.notes, 'Dispute notes of the day', 'file') + name(C.app, 'Your code') + name(C.job, 'One batch job') + name(C.prv, o.prvName || 'The provider') +
      (o.res ? name(C.res, 'Results, by custom_id') : '');
    return { n: n, j: j, p: p, r: r, b: b, links: n.svg + j.svg + p.svg + (r ? r.svg + b.svg : ''), ents: ents, over: over };
  }
  // the laundry: you -(U, 10)-> the laundry -(V, 10)-> the shirts, sorted by tag
  var LA = { you: G.person(-252, 14), shop: G.person(-112, 84), shirts: G.trays(28, 14) };
  function laundry(o) {
    var a = D.Connect(LA.you, LA.shop, {}), b = D.Connect(LA.shop, LA.shirts, {});
    var bins = []; for (var i = 0; i < 6; i++) bins.push({ n: i < (o.bins || 0) ? 2 : 0, hit: o.hit === i });
    var ents = D.Person({ x: LA.you.x, y: LA.you.y, role: 'customer', face: 'right', highlight: o.hiYou }) + D.Person({ x: LA.shop.x, y: LA.shop.y, role: 'agent', face: 'right', highlight: o.hiShop }) +
      D.Trays({ x: LA.shirts.x, y: LA.shirts.y, bins: bins, mat: 'yellow', highlight: o.hiShirts });
    var over = name(LA.you, 'You', 'user') + name(LA.shop, 'The laundry', 'user') + name(LA.shirts, 'Shirts, sorted by tag');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ hiNotes: lt < L[1], prvName: 'The provider' });
      var over = c.over + rail('No person waits for these labels', 'ink', inA(lt, L[0] + .3));
      over += pill(-336, 20, 'made overnight', 'sand', inA(lt, f(0, .6)));
      over += rail('The same price as a live chat? Pause, and make a guess.', 'violet', inA(lt, f(1, .3)), 1);
      var pk = loop(c.n.pts, lt, .3, 99, 1.2, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    file: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, run = lt >= L[2];
      var c = core({ hiJob: lt >= L[1] && !run, hiPrv: run, prvName: run ? 'The provider: within 24 hours' : null });
      var over = c.over + rail('Both providers offer a batch API', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(0).x, COL(0).y, 'like a settlement file', 'sand', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'many requests, one job', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'each with your custom_id', 'violet', inA(lt, f(1, .55)));
      over += pill(COL(5).x, COL(5).y, 'within 24 hours', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'half the normal price', 'mint', inA(lt, f(2, .55)), 'check');
      var pk = loop(c.j.pts, lt, L[1] + .2, 99, 1.4, 'heavy', false, 'rect') + (run ? loop(c.p.pts, lt, L[2] + .3, 99, 1.6, 'slow', false, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    laundry: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, back = lt >= L[1], map = lt >= L[2];
      var w = laundry({ bins: back ? 1 + Math.min(5, Math.floor((lt - L[1]) / .5)) : 0, hit: back && !map ? Math.floor(lt * 1.7) % 6 : null, hiYou: lt < f(0, .4), hiShop: lt >= f(0, .4) && !back, hiShirts: back && !map });
      var over = w.over + rail('An overnight laundry', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += pill(-252, -50, 'one bag, a tag on each shirt', 'plain', inA(lt, f(0, .3)));
      over += pill(84, -60, 'back tomorrow, cheaper than express', 'mint', inA(lt, f(0, .7)));
      over += pill(COL(4).x, COL(4).y, 'back in any order: sort by tag', 'sand', inA(lt, L[1] + .3));
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(0).x, COL(0).y, 'the bag = the batch', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(1).x, COL(1).y, 'a tag = a custom_id', 'violet', inA(lt, f(2, .45)));
      over += pill(COL(2).x, COL(2).y, 'express = the normal API', 'violet', inA(lt, f(2, .7)));
      var pk = ride(w.a.pts, lt, f(0, .3), 1.4, 'heavy', false, 'rect') + (back ? loop(w.b.pts, lt, L[1] + .1, 99, .9, 'msg', false, 'rect') : '');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ res: true, bins: Math.min(6, 1 + Math.floor(lt / .7)), hit: Math.floor(lt * 1.3) % 6, hiRes: true, hiApp: lt >= L[1] });
      var over = c.over + rail('Never trust the position of a result', 'danger', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      ['note-17', 'note-03', 'note-41'].forEach(function (t, i) { over += pill(COL(i + 1).x, COL(i + 1).y, 'custom_id: ' + t, 'plain', inA(lt, L[0] + .6 + .4 * i)); });
      over += rail('Any order: match each result by custom_id', 'violet', inA(lt, L[1] + .2));
      var pk = loop(c.r.pts, lt, .4, 99, 1, 'back', false, 'rect') + (lt >= L[1] ? loop(c.b.pts, lt, L[1] + .4, 99, 1.1, 'back', false, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    details: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, oa = lt >= L[2];
      var c = core({ res: true, bins: 4, prvName: oa ? 'OpenAI Batch' : 'Claude Message Batches', hiPrv: true });
      var over = c.over;
      if (!oa) {
        over += pill(COL(0).x, COL(0).y, 'up to 100,000 requests', 'plain', inA(lt, L[0] + .6));
        over += pill(COL(1).x, COL(1).y, 'or 256 MB per batch', 'plain', inA(lt, f(0, .5)));
        over += pill(COL(2).x, COL(2).y, 'most finish in under an hour', 'mint', inA(lt, f(0, .8)));
        over += pill(COL(4).x, COL(4).y, 'caching stacks with the discount', 'mint', inA(lt, L[1] + .2), 'check');
        over += pill(COL(5).x, COL(5).y, 'cache hits: best effort', 'sand', inA(lt, f(1, .5)));
        over += pill(COL(6).x, COL(6).y, 'from 30% to 98%', 'sand', inA(lt, f(1, .75)));
      } else {
        over += pill(COL(0).x, COL(0).y, 'a JSONL file', 'plain', inA(lt, L[2] + .2));
        over += pill(COL(1).x, COL(1).y, 'one JSON request per line', 'plain', inA(lt, f(2, .3)));
        over += pill(COL(2).x, COL(2).y, 'up to 50,000 requests', 'plain', inA(lt, f(2, .45)));
        over += pill(COL(3).x, COL(3).y, 'or 200 MB', 'plain', inA(lt, f(2, .55)));
        over += pill(COL(5).x, COL(5).y, 'its own pool of rate limits', 'violet', inA(lt, f(2, .8)));
      }
      var pk = loop(c.j.pts, lt, .3, 99, 1.4, 'heavy', false, 'rect') + loop(c.p.pts, lt, 1, 99, 1.6, 'slow', false, 'rect') + loop(c.r.pts, lt, 1.6, 99, 1.2, 'back', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    bill: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt < L[1]) {
        var w = laundry({ bins: 5, hit: 2, hiShirts: true });
        var o2 = w.over + rail('The picture breaks on the bill', 'sand', inA(lt, L[0] + .2));
        o2 += pill(84, -60, 'a ruined shirt: you still pay', 'danger', inA(lt, f(0, .5)));
        return { links: w.links, ents: w.ents, packets: '', over: o2 };
      }
      var c = core({ res: true, bins: 4, prvName: 'Claude', hiPrv: true });
      var over = c.over + rail('Claude: nothing to pay for these', 'mint', inA(lt, L[1] + .1));
      ['errored', 'canceled', 'expired'].forEach(function (t, i) { over += pill(COL(i + 1).x, COL(i + 1).y, 'a request that ' + (i ? 'was ' : '') + t + ': $0', 'mint', inA(lt, f(1, .25 + .2 * i)), 'check'); });
      var pk = loop(c.p.pts, lt, L[1] + .2, 99, 1.3, 'poison', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    wait: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ res: true, bins: 3, hiJob: lt < L[1], hiApp: lt >= L[1] });
      var over = c.over + pill(COL(1).x, COL(1).y, 'a batch cannot stream', 'danger', inA(lt, L[0] + .3));
      over += pill(COL(2).x, COL(2).y, 'nobody watches it: fine', 'mint', inA(lt, f(0, .6)), 'check');
      over += rail('Never put a waiting person behind a batch', 'danger', inA(lt, L[1] + .2));
      over += say(-300, -40, 'Is my answer ready yet?', 'person', 'br', inA(lt, f(1, .3)), 170);
      over += pill(COL(4).x, COL(4).y, 'up to 24 hours', 'sand', inA(lt, f(1, .6)));
      var pk = loop(c.p.pts, lt, .3, 99, 2, 'slow', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = core({ res: true, bins: 6, hiJob: lt < L[1], hiRes: lt >= L[1] });
      var over = c.over + rail('If nobody waits, batch it, and pay half', 'mint', inA(lt, L[0] + .2));
      over += rail('Match by custom_id, never by order', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(c.j.pts, lt, .3, 99, 1.4, 'heavy', false, 'rect') + loop(c.p.pts, lt, .9, 99, 1.6, 'slow', false, 'rect') + loop(c.r.pts, lt, 1.5, 99, 1.2, 'back', false, 'rect') + loop(c.b.pts, lt, 2.1, 99, 1.2, 'back', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
