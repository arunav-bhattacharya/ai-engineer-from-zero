/* House 3D frames for "A model on your laptop" (w01d3-local).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The Postgres analogy is a hub: your code in the middle, the local target on its U line, the hosted one on its V line.
   In the map scene each target turns into its counterpart while the line that names it is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A habit you know', rewrite: 'The obvious fear', postgres: 'Map it', guess: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function dim(svg, on) { return on ? svg : '<g opacity=".4">' + svg + '</g>'; }
  var FORK = { x: 70, y: 0 };  // the open floor between the two links of the hub, for the one short label they share
  function fork(text, tone, a) { return pill(FORK.x, FORK.y, text, tone, a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-168, -42), api: G.server(0, 42, 40) };                       // you -U(12)-> paid API
  var H = { app: G.app(-112, -14), loc: G.model(56, 70), host: G.server(56, -98, 40) };  // hub: code -U(12)-> local, code -V(12)-> hosted
  var HC = { app: H.app, loc: { x: 56, y: 70, a: 34, t: 30 }, host: H.host };          // the same hub with a database on the U line
  var N = { ol: G.server(0, 0, 40), app: G.app(-140, -70), m4: G.model(140, 70), m9: G.model(140, -70), me: G.model(-140, 70) };

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(A.you, A.api, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed', busy: lt >= L[1] && lt < L[3] });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < L[3] }) +
        D.Server({ x: A.api.x, y: A.api.y, units: 3, mat: 'blue', highlight: lt >= L[2] && lt < L[3] });
      var over = name(A.you, 'You', 'user') + name(A.api, 'A paid API', 'globe');
      over += pill(230, -60, '1,000 tries, 1,000 mistakes', 'sand', inA(lt, L[1]));
      over += pill(230, -28, 'each call: money', 'danger', inA(lt, L[2]));
      over += pill(230, 4, 'each call: an API key', 'danger', inA(lt, L[2] + 1.4));
      over += rail('Can the model run on your own laptop?', 'ink', inA(lt, L[3]), 1);
      var pk = loop(l.pts, lt, L[1] + .3, L[3], .9, 'req');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var model = on(2), wish = on(3);
      var u = D.Connect(H.app, model ? H.loc : HC.loc, { variant: model && !wish ? 'off' : 'solid', heads: 'both' });
      var v = D.Connect(H.app, H.host, { variant: model ? 'solid' : 'off', heads: 'both', busy: model && !wish });
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: on(1) }) +
        dim(D.Server({ x: H.host.x, y: H.host.y, units: 2, mat: model ? 'blue' : 'purple' }), model && !wish) +
        (model ? (wish ? D.Model({ x: H.loc.x, y: H.loc.y, glow: true, highlight: true }) : '') :
          (on(1) ? D.Cylinder({ x: HC.loc.x, y: HC.loc.y, rx: 34, h: 30, highlight: true }) : ''));
      var over = name(H.app, 'Your code') + name(H.host, model ? 'A paid API' : 'Production database', model ? 'globe' : 'file');
      if (!model && on(1)) over += P({ x: HC.loc.x, y: G.under(HC.loc), text: 'Postgres in a container', tone: 'mint' });
      if (wish) over += name(H.loc, 'A model on your Mac', 'zap', 'mint');
      over += pill(-250, -150, 'what you already know', 'ink', inA(lt, L[0]) * (model ? 0 : 1));
      over += pill(250, 40, 'your laptop: dev and tests', 'sand', inA(lt, L[1] + 1) * (model ? 0 : 1));
      if (model && !wish) over += pill(H.loc.x, H.loc.y + 20, 'no local model', 'danger', inA(lt, L[2]));
      over += pill(250, -110, 'every small test: a paid call', 'danger', inA(lt, L[2] + 1.2) * (wish ? 0 : 1));
      over += pill(250, 40, 'the wish: no bill, no key', 'mint', inA(lt, L[3] + .6));
      var pk = model && !wish ? loop(v.pts, lt, L[2] + .3, L[3], .9, 'req') : wish ? loop(u.pts, lt, L[3] + .6, 99, 1.2, 'req') : loop(u.pts, lt, L[1] + .5, L[2], 1.2, 'write');
      return { links: (on(1) ? u.svg : '') + v.svg, ents: ents, packets: pk, over: over };
    },
    rewrite: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var u = D.Connect(H.app, H.loc, { heads: 'both', variant: on(2) ? 'solid' : 'dashed', busy: on(3) });
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: on(3) && lt < L[4] }) + D.Model({ x: H.loc.x, y: H.loc.y, highlight: on(2) && lt < L[3], glow: on(2) });
      var over = name(H.app, 'Your code') + name(H.loc, 'Ollama · qwen3.5:4b', 'zap');
      var fear = lt < L[2] ? 1 : 0;
      over += pill(-250, -150, 'a new client library?', 'danger', inA(lt, L[0] + .6) * fear);
      over += pill(-250, -120, 'new code?', 'danger', inA(lt, L[0] + 2) * fear);
      over += pill(230, -172, 'the same API format as OpenAI', 'violet', inA(lt, L[2]));
      over += pill(230, -140, 'from openai import OpenAI', 'ink', inA(lt, L[3]));
      over += pill(230, -108, 'base_url → localhost:11434/v1', 'mint', inA(lt, L[3] + 1.6));
      over += pill(230, -76, 'model → qwen3.5:4b', 'mint', inA(lt, L[3] + 2.4));
      over += pill(230, -44, 'every other line: unchanged', 'plain', inA(lt, L[3] + 3.2));
      over += pill(-250, 150, 'Well. Much less work than we feared.', 'sand', inA(lt, L[4]));
      var pk = on(2) ? loop(u.pts, lt, L[2] + .4, 99, 1.1, 'req') : '';
      return { links: u.svg, ents: ents, packets: pk, over: over };
    },
    postgres: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ol = on(4), url = on(5), api = on(6), cli = on(7);
      var u = D.Connect(H.app, ol ? H.loc : HC.loc, { heads: 'both', busy: during(1, 2) || during(5, 6) });
      var v = D.Connect(H.app, H.host, { heads: 'both', variant: on(2) ? 'solid' : 'off', busy: during(2, 3) || during(6, 7) });
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: during(1, 2) || during(7) }) +
        dim(D.Server({ x: H.host.x, y: H.host.y, units: 2, mat: api ? 'blue' : 'purple', highlight: during(2, 3) || during(6, 7) }), on(2)) +
        (ol ? D.Model({ x: H.loc.x, y: H.loc.y, highlight: during(4, 5), glow: during(4, 5) }) : D.Cylinder({ x: HC.loc.x, y: HC.loc.y, rx: 34, h: 30, highlight: during(0, 1) }));
      var over = name(H.app, cli ? 'Your code · the openai client' : 'Your code · one driver', null, during(7) ? 'mint' : 'plain') +
        name(H.host, api ? 'Hosted API (Claude)' : 'Managed Postgres', api ? 'globe' : 'file', during(6, 7) ? 'mint' : 'plain');
      over += ol ? name(H.loc, 'Ollama', 'zap', during(4, 5) ? 'mint' : 'plain') : P({ x: HC.loc.x, y: G.under(HC.loc), text: 'Postgres in a container', tone: 'plain' });
      over += fork(url ? 'base URL' : 'connection string', during(5, 6) ? 'mint' : 'sand', inA(lt, L[1]));
      over += pill(-250, -150, 'local: your laptop', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1));
      over += pill(-250, -120, 'production: the same code', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1));
      over += pill(-250, -150, 'map it, part by part', 'ink', inA(lt, L[3]));
      over += pill(260, 4, 'container → Ollama', 'violet', inA(lt, L[4]));
      over += pill(260, 36, 'connection string → base URL', 'violet', inA(lt, L[5]));
      over += pill(260, 68, 'managed service → hosted API', 'violet', inA(lt, L[6]));
      over += pill(260, 100, 'driver → openai client', 'violet', inA(lt, L[7]));
      var pk = loop(u.pts, lt, L[1] + .3, L[2], 1.1, ol ? 'req' : 'write') + loop(v.pts, lt, L[2] + .3, L[3], 1.1, 'write') +
        loop(u.pts, lt, L[4], L[6], 1.1, 'req') + loop(v.pts, lt, L[6], L[7], 1.1, 'req');
      return { links: u.svg + v.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var u = D.Connect(H.app, H.loc, { heads: 'both', busy: during(2, 3) });
      var load = during(2, 3), hourglass = G.hourglass(-224, 98);
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: during(0, 1) || during(3, 4) }) +
        D.Model({ x: H.loc.x, y: H.loc.y, highlight: load || during(4), glow: on(3) }) +
        (load ? D.Hourglass({ x: hourglass.x, y: hourglass.y, fill: cl((lt - L[2]) / Math.max(1, L[3] - L[2])), highlight: true }) : '');
      var over = name(H.app, 'Your code') + name(H.loc, 'Ollama · qwen3.5:4b', 'zap') + (load ? name(hourglass, 'loading into memory') : '');
      over += pill(-250, -150, 'the first call of the day', 'ink', inA(lt, L[0]));
      over += pill(0, -184, 'Fast or slow? Make a guess.', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(250, -60, 'first call: slow, the model loads first', 'danger', inA(lt, L[2]));
      over += pill(250, -28, 'second call: fast, already loaded', 'mint', inA(lt, L[3] + .6));
      over += pill(250, 4, 'kept in memory: 5 minutes after the last call', 'violet', inA(lt, L[4]));
      var pk = ride(u.pts, lt, L[0] + .3, 1.2, 'req') + (on(2) ? ride(u.pts, lt, L[3] - 1.4, 1.1, 'back', true) : '') +
        ride(u.pts, lt, L[3] + .2, .5, 'req') + ride(u.pts, lt, L[3] + .8, .5, 'back', true);
      return { links: u.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var big = on(3), serve = on(4);
      var a = D.Connect(N.ol, N.m4, { heads: 'none' }), b = big ? D.Connect(N.ol, N.m9, { heads: 'none' }) : null, c = big ? D.Connect(N.ol, N.me, { heads: 'none' }) : null;
      var s = serve ? D.Connect(N.app, N.ol, { heads: 'both', busy: true }) : null;
      var ents = D.Server({ x: N.ol.x, y: N.ol.y, units: 3, mat: 'green', highlight: during(1, 2) }) +
        (on(2) ? D.Model({ x: N.m4.x, y: N.m4.y, highlight: during(2, 3), glow: true }) : '') +
        (big ? D.Model({ x: N.m9.x, y: N.m9.y, highlight: during(3, 4) }) + D.Model({ x: N.me.x, y: N.me.y, highlight: during(3, 4) }) : '') +
        (serve ? D.App({ x: N.app.x, y: N.app.y, highlight: true }) : '');
      var over = name(N.ol, 'Ollama', null, during(1, 2) ? 'mint' : 'plain') + (on(2) ? name(N.m4, 'qwen3.5:4b', 'zap', during(2, 3) ? 'mint' : 'plain') : '') +
        (big ? name(N.m9, 'qwen3.5:9b', 'zap') + name(N.me, 'gemma4:e4b', 'zap') : '') + (serve ? name(N.app, 'Your code') : '');
      over += pill(-250, -150, 'a free app · open-weight models', 'violet', inA(lt, L[1]) * (serve ? 0 : 1));
      over += pill(-250, -120, 'anyone can download the weights', 'sand', inA(lt, L[1] + 2) * (serve ? 0 : 1));
      over += pill(230, 158, 'the course default · about 4 billion weights', 'mint', inA(lt, L[2]));
      over += pill(270, -150, 'a 32 GB Mac: these run well too', 'sand', inA(lt, L[3]));
      over += pill(-250, -150, 'Ollama serves at localhost:11434', 'violet', inA(lt, L[4]));
      var pk = (on(2) ? loop(a.pts, lt, L[2] + .2, 99, 1.2, 'msg') : '') + (s ? loop(s.pts, lt, L[4] + .3, 99, 1.1, 'req') : '');
      return { links: (on(2) ? a.svg : '') + (b ? b.svg + c.svg : '') + (s ? s.svg : ''), ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var checks = on(3);
      var u = D.Connect(H.app, H.loc, { heads: 'both' }), v = checks ? null : D.Connect(H.app, H.host, { heads: 'both' });
      var ents = D.App({ x: H.app.x, y: H.app.y }) + D.Model({ x: H.loc.x, y: H.loc.y, mat: during(2, 3) ? 'orange' : 'blue', highlight: during(1, 3) || during(4) }) +
        (checks ? '' : D.Server({ x: H.host.x, y: H.host.y, units: 4, mat: 'blue', highlight: during(1, 2) }));
      var over = name(H.app, 'Your code') + name(H.loc, 'A small local model', 'zap') + (checks ? '' : name(H.host, 'A big hosted model', 'globe'));
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (checks ? 0 : 1), 0);
      if (!checks) {
        over += pill(250, -40, 'local Postgres = managed Postgres', 'mint', inA(lt, L[1]));
        over += pill(250, -8, 'a small model ≠ a big model', 'danger', inA(lt, L[1] + 2.2));
        over += pill(250, 24, 'weaker answers', 'danger', inA(lt, L[2]));
        over += pill(250, 56, 'for now: learn the request and the reply', 'sand', inA(lt, L[2] + 1.6));
      } else {
        over += rail('Before the first call: four checks', 'ink', inA(lt, L[3]), 0);
        over += pill(250, -110, '1 · ollama --version', 'violet', inA(lt, L[4]));
        over += pill(250, -78, '2 · ollama ls: the model names', 'violet', inA(lt, L[4] + 1));
        over += pill(250, -46, '3 · /v1/models: the list from the server', 'violet', inA(lt, L[4] + 2));
        over += pill(250, -14, '4 · ollama ps: the share on the GPU', 'violet', inA(lt, L[4] + 3.6));
        over += pill(-230, 120, 'Connection refused → the app is not running', 'danger', inA(lt, L[5]));
        over += pill(-230, 152, 'model not found → the name does not match', 'danger', inA(lt, L[5] + 2.4));
      }
      var pk = loop(u.pts, lt, L[1], 99, 1.2, 'req') + (v ? loop(v.pts, lt, L[1], 99, 1.2, 'req') : '');
      return { links: u.svg + (v ? v.svg : ''), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var u = D.Connect(H.app, H.loc, { heads: 'both', busy: on(1) }), v = D.Connect(H.app, H.host, { heads: 'both', variant: on(3) ? 'dashed' : 'off' });
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: on(2) && !on(3) }) + D.Model({ x: H.loc.x, y: H.loc.y, glow: on(1), highlight: on(1) && !on(2) }) +
        dim(D.Server({ x: H.host.x, y: H.host.y, units: 2, mat: 'blue', highlight: on(3) && !on(4) }), on(3));
      var over = name(H.app, 'Your code') + name(H.loc, 'Ollama: your laptop now', 'zap') + name(H.host, 'Hosted API: a later lesson', 'globe');
      over += rail('Can the model run on your laptop?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(250, 110, 'Yes. The same API format.', 'mint', inA(lt, L[1]));
      over += rail('Only the base URL says where the model lives', 'violet', inA(lt, L[2]), 0);
      over += fork('localhost:11434/v1', 'sand', inA(lt, L[2] + 1));
      over += pill(-250, 150, 'next: the first real call from Python', 'sand', inA(lt, L[4]));
      var pk = loop(u.pts, lt, L[1], 99, 1.2, 'req') + (on(3) ? loop(v.pts, lt, L[3] + .4, 99, 1.4, 'req') : '');
      return { links: u.svg + v.svg, ents: ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = s.id === 'name' && lt >= L[0] && lt < L[1] + 1 ? '<div class="big" style="top:22px;font-size:34px;opacity:' + (cl((lt - L[0]) / .4) * cl((L[1] + 1 - lt) / .4)).toFixed(2) + '">Ollama</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
