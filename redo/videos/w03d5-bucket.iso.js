/* House 3D frames for "Rate limits are a token bucket" (w03d5-bucket).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a small bucket under a slow tap: the tap is the refill rate, and one cup is one unit of allowance. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Thirty in two seconds', measure: 'What the providers count', tap: 'A bucket under a tap', burst: 'The burst', cups: 'Two ways to count max_tokens',
    rules: 'A few more rules', queue: 'A queue with fixed workers', moral: 'The moral' };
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
  function stream(pts, lt, t0, t1, gap, dur, kind, back, shape) {  // a packet every gap seconds from t0 to t1
    if (lt < t0) return ''; var s = '', k0 = Math.max(0, Math.floor((lt - t0 - dur) / gap)), k1 = Math.floor((Math.min(lt, t1) - t0) / gap);
    for (var k = k0; k <= k1; k++) s += ride(pts, lt, t0 + k * gap, dur, kind, back, shape); return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the core: your job -(V, 10)-> your code -(U, 10)-> the bucket -(V, 10)-> the model
  var C = { job: G.docs(-336, 112), app: G.app(-196, 42), bkt: G.bucket(-56, 112), model: G.model(84, 42) };
  function core(o) {
    var j = D.Connect(C.job, C.app, {}), a = D.Connect(C.app, C.bkt, {}), b = D.Connect(C.bkt, C.model, {});
    var ents = (o.queue ? D.Conveyor({ x: C.job.x, y: C.job.y, cells: 6, axis: 'V', items: o.queue, highlight: o.hiJob }) : D.Docs({ x: C.job.x, y: C.job.y, count: o.count, highlight: o.hiJob })) +
      D.App({ x: C.app.x, y: C.app.y, highlight: o.hiApp }) + D.Bucket({ x: C.bkt.x, y: C.bkt.y, fill: o.fill, drip: o.drip, highlight: o.hiBkt }) +
      D.Model({ x: C.model.x, y: C.model.y, highlight: o.hiModel, glow: true });
    var over = name(C.job, o.queue ? 'The queue' : 'Your job', 'file') + name(C.app, o.appName || 'Your code') + name(C.bkt, 'The bucket') + name(C.model, 'Claude');
    return { j: j, a: a, b: b, links: j.svg + a.svg + b.svg, ents: ents, over: over };
  }
  // what the providers count: a model with a gauge for each limit, Claude on the left, OpenAI on the right
  var M = { cm: G.model(-308, -14), cg: [G.gauge(-224, 14), G.gauge(-168, 42), G.gauge(-112, 70)], om: G.model(28, -14), og: [G.gauge(112, 14), G.gauge(168, 42)] };
  // two ways to count: one request -(V)-> the OpenAI bucket, -(U)-> the Claude bucket
  var CU = { req: G.form(-252, 14), ob: G.bucket(-112, -56), cb: G.bucket(-112, 84) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tb = f(0, .55);
      var c = core({ count: 30, fill: .85, hiJob: lt < L[1], hiApp: lt >= tb && lt < L[1] });
      var over = c.over + rail('Your limit: 60 requests per minute', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, '30 requests in 2 seconds', 'sand', inA(lt, tb));
      over += pill(COL(2).x, COL(2).y, '30 is half the limit', 'plain', inA(lt, L[1] + .2));
      over += rail('Do all thirty get through? Pause, and make a guess.', 'violet', inA(lt, f(1, .45)), 1);
      var pk = stream(c.j.pts, lt, tb - .8, tb + 1.2, .2, .7, 'msg', false, 'rect') + stream(c.a.pts, lt, tb, tb + 2, .14, .8, 'req');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    measure: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, oa = lt >= L[2];
      var ents = D.Model({ x: M.cm.x, y: M.cm.y, glow: true, highlight: !oa }) + D.Model({ x: M.om.x, y: M.om.y, glow: oa, highlight: oa });
      var V = [.35, .55, .3], W = [.45, .6], over = '';
      M.cg.forEach(function (g, i) { ents += fade(D.Gauge({ x: g.x, y: g.y, value: V[i] + .05 * Math.sin(lt * 1.3 + i), highlight: !oa && lt >= L[1] + i * .9 && lt < L[1] + i * .9 + 1.2 }), inA(lt, f(0, .5) + i * .25)); });
      M.og.forEach(function (g, i) { ents += fade(D.Gauge({ x: g.x, y: g.y, value: W[i] + .05 * Math.sin(lt * 1.1 + i) }), inA(lt, L[2] + .3 + i * .3)); });
      over += name(M.cm, 'Claude') + name(M.om, 'OpenAI');
      ['RPM', 'ITPM', 'OTPM'].forEach(function (t, i) { over += pill(M.cg[i].x, G.under(M.cg[i]), t, 'plain', inA(lt, f(0, .5) + i * .25)); });
      ['RPM', 'TPM'].forEach(function (t, i) { over += pill(M.og[i].x, G.under(M.og[i]), t, 'plain', inA(lt, L[2] + .3 + i * .3)); });
      over += rail('Claude: three limits for each model', 'ink', inA(lt, L[0] + .3) * (oa ? 0 : 1));
      over += pill(-168, 176, 'requests · input tokens · output tokens', 'violet', inA(lt, L[1] + .2));
      over += pill(-168, 204, 'each one per minute', 'plain', inA(lt, L[1] + 1.2));
      over += rail('OpenAI: requests and tokens', 'ink', inA(lt, L[2] + .2));
      over += pill(140, 176, 'per minute, and per day', 'sand', inA(lt, f(2, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    tap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, t1 = L[1] + .3, gap = Math.max(.7, (E[1] - L[1] - .6) / 5);
      var used = lt < t1 ? 0 : Math.min(4, Math.floor((lt - t1) / gap + .55)), fill = lt < L[1] ? .3 + .5 * cl((lt - L[0]) / (E[0] - L[0])) : lt < L[2] ? Math.max(0, .8 - .2 * used) : .55;
      var empty = lt >= L[1] && lt < L[2] && used >= 4;
      var c = core({ fill: fill, drip: true, hiBkt: lt < L[2], hiApp: empty });
      var over = c.over + rail('A small bucket under a slow tap', 'sand', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(C.bkt.x, C.bkt.y - 62, 'the tap', 'plain', inA(lt, L[0] + .8));
      over += pill(COL(0).x, COL(0).y, 'one request takes one cup', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(1).x, COL(1).y, 'empty bucket: 429', 'danger', inA(lt, t1 + 4.4 * gap));
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(3).x, COL(3).y, 'the tap = the refill rate', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(4).x, COL(4).y, 'a cup = one unit of allowance', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(5).x, COL(5).y, 'that unit is the "token"', 'violet', inA(lt, f(2, .8)));
      over += pill(COL(6).x, COL(6).y, 'request limit: a cup = 1 request', 'plain', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'token limits: a cup = 1 token', 'plain', inA(lt, f(3, .55)));
      var pk = '';
      if (lt >= L[1] && lt < L[2]) {
        for (var k = 0; k < 5; k++) pk += ride(c.a.pts, lt, t1 + k * gap - .7, .7, 'req') + (k < 4 ? ride(c.b.pts, lt, t1 + k * gap, .7, 'req') : ride(c.a.pts, lt, t1 + k * gap, .7, 'poison', true, 'rect'));
      } else if (lt >= L[2]) pk = loop(c.a.pts, lt, L[2], 99, 1.1, 'req') + loop(c.b.pts, lt, L[2] + 1.1, 99, 1.1, 'req');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    burst: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tb = L[1] + 1.2;
      var fill = lt < tb ? .9 : Math.min(.3, Math.max(0, .9 - (lt - tb) * .9)) + (lt > tb + 1 ? .04 * (lt - tb - 1) : 0);
      var c = core({ fill: Math.min(.9, fill), drip: true, hiBkt: lt >= tb, hiApp: lt >= tb + 1.6 && lt < L[2] });
      var over = c.over + rail('60 per minute is about 1 per second', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, '30 requests in 2 seconds', 'sand', inA(lt, tb - .2));
      over += pill(COL(2).x, COL(2).y, 'the rest get a 429', 'danger', inA(lt, tb + 1.6));
      over += pill(COL(4).x, COL(4).y, 'total for the minute: fine', 'mint', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, 'the bucket: empty', 'danger', inA(lt, f(2, .45)));
      over += rail('The bucket does not care about the total', 'violet', inA(lt, f(2, .55)), 1);
      var pk = lt < tb ? loop(c.a.pts, lt, .3, tb - .3, 1, 'req') + loop(c.b.pts, lt, 1.3, tb - .3, 1, 'req') :
        stream(c.a.pts, lt, tb, tb + 2, .12, .7, 'req') + stream(c.b.pts, lt, tb + .7, tb + 1.5, .12, .7, 'req') + stream(c.a.pts, lt, tb + 1.6, tb + 2.8, .14, .7, 'poison', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    cups: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var lo = D.Connect(CU.req, CU.ob, {}), lc = D.Connect(CU.req, CU.cb, {});
      var cf = lt < f(1, .3) ? .8 : .74, of = lt < f(2, .3) ? .8 : .15;
      var ents = D.Form({ x: CU.req.x, y: CU.req.y, title: 'request', rows: [{ label: 'max' }, {}, {}], mat: 'blue', highlight: lt < L[1] }) +
        D.Bucket({ x: CU.ob.x, y: CU.ob.y, fill: of, highlight: lt >= L[2] && lt < L[3] }) + D.Bucket({ x: CU.cb.x, y: CU.cb.y, fill: cf, highlight: lt >= L[1] && lt < L[2] });
      var over = name(CU.req, 'max_tokens: 4,000') + name(CU.ob, 'OpenAI bucket') + name(CU.cb, 'Claude bucket');
      over += rail('The model writes 300 tokens', 'ink', inA(lt, f(0, .6)));
      over += pill(84, CU.cb.y, 'counts the 300 it writes', 'mint', inA(lt, f(1, .3)), 'check');
      over += pill(84, CU.cb.y + 32, 'max_tokens: no cost on the limit', 'plain', inA(lt, f(1, .7)));
      over += pill(84, CU.ob.y, 'a high limit: rate limit errors', 'danger', inA(lt, f(2, .3)));
      over += pill(84, CU.ob.y + 32, 'can throttle you early', 'danger', inA(lt, f(2, .7)));
      over += rail('At OpenAI a big cup can cost you. Claude takes what you drink.', 'violet', inA(lt, L[3] + .2), 1);
      var pk = ride(lc.pts, lt, f(1, .05), 1.2, 'req') + ride(lo.pts, lt, f(2, .05), 1.2, 'heavy');
      return { links: lo.svg + lc.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sp = f(1, .2);
      var c = core({ fill: lt >= sp && lt < L[2] ? .1 : .6, drip: true, hiBkt: lt >= L[1] && lt < L[2], hiApp: lt >= L[3] });
      var over = c.over + rail('A few more rules', 'ink', inA(lt, L[0] + .2) * (lt < L[3] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'Claude: cached reads not in ITPM', 'mint', inA(lt, f(0, .4)));
      over += pill(COL(2).x, COL(2).y, 'a spike: 429 below the limit', 'danger', inA(lt, sp));
      over += pill(COL(3).x, COL(3).y, 'Claude: acceleration limits', 'sand', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y, 'OpenAI: slow_down', 'sand', inA(lt, f(1, .8)));
      over += pill(COL(6).x, COL(6).y, 'OpenAI: failed requests count', 'danger', inA(lt, L[2] + .3));
      over += rail('anthropic-ratelimit-requests-remaining', 'violet', inA(lt, L[3] + .3));
      over += pill(COL(7).x, COL(7).y, 'slow down before the limit', 'mint', inA(lt, f(3, .6)), 'check');
      var pk = (lt < sp || lt >= L[2] ? loop(c.a.pts, lt, .3, 99, 1.1, 'req') + loop(c.b.pts, lt, 1.4, 99, 1.1, 'req') : '') +
        (lt >= sp && lt < L[2] ? stream(c.a.pts, lt, sp, sp + 1.2, .12, .7, 'req') + stream(c.a.pts, lt, sp + .9, L[2] - .7, .3, .7, 'poison', true, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    queue: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[1];
      var c = core({ queue: q ? ['orange', 'orange', 'orange'] : null, appName: q ? 'A fixed set of workers' : 'Your code', fill: q ? .6 : .2, drip: true, hiJob: q, hiApp: q && lt < f(1, .5) });
      var over = c.over + rail('Never fire everything at once', 'danger', inA(lt, L[0] + .2) * (q ? 0 : 1));
      over += rail('A queue, a fixed number of workers', 'ink', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'ramp up slowly', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(3).x, COL(3).y, 'read the headers as you go', 'mint', inA(lt, f(1, .75)), 'check');
      var gap = q ? Math.max(.55, 1.5 - .12 * (lt - L[1])) : .12, pk = '';
      if (!q) pk = stream(c.j.pts, lt, .3, L[1] - .6, .12, .6, 'msg', false, 'rect') + stream(c.a.pts, lt, .6, L[1] - .4, .12, .7, 'req');
      else pk = loop(c.j.pts, lt, L[1] + .2, 99, gap, 'msg', false, 'rect') + loop(c.a.pts, lt, L[1] + .6, 99, gap, 'req') + loop(c.b.pts, lt, L[1] + 1.4, 99, gap, 'req');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tb = L[0] + .4, calm = lt >= L[1];
      var fill = calm ? .6 : Math.max(0, .9 - (lt - tb) * .6);
      var c = core({ fill: fill, drip: true, hiBkt: !calm, hiApp: calm });
      var over = c.over + rail('Thirty at once: the bucket empties', 'danger', inA(lt, L[0] + .3) * (calm ? 0 : 1));
      over += rail('A bucket that refills at a steady rate', 'ink', inA(lt, L[1] + .2));
      over += rail('Spread your calls out. Watch the headers.', 'violet', inA(lt, f(1, .5)), 1);
      var pk = calm ? loop(c.a.pts, lt, L[1] + .2, 99, 1, 'req') + loop(c.b.pts, lt, L[1] + 1.2, 99, 1, 'req') :
        stream(c.a.pts, lt, tb, tb + 2, .12, .7, 'req') + stream(c.a.pts, lt, tb + 1.8, E[0], .2, .7, 'poison', true, 'rect');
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
