/* House 3D frames for "What a model call is, and where the key lives" (w03d1-call).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', request: 'One web request', bill: 'The bill', providers: 'Three providers', paste: 'The quick way', card: 'A company card', limit: 'A limit on the card', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -170 : y, text: text, tone: tone }), a); }  // statements at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // layouts (top-face centres on grid nodes)
  var A = { lead: G.person(-336, -14), you: G.person(-196, 56), model: G.model(112, -98) };
  var B = { app: G.app(-168, 56), svc: G.model(140, -98) };
  var Hb = { app: G.app(0, 14), claude: G.model(168, -70), openai: G.model(168, 98), ollama: G.model(-168, 98), key: G.dot(-168, -70, 34) };
  var Pa = { docs: G.docs(-224, 42), git: G.dot(-56, -42, 34), anyone: G.person(112, 42) };
  var Ca = { drawer: G.dot(-224, -28, 34), clerk: G.person(-56, 56), till: G.app(112, -28), code: G.docs(280, 56) };
  var Li = { app: G.app(-28, 14), g1: G.gate(84, -42), claude: G.model(224, -112), g2: G.gate(-140, 70), openai: G.model(-280, 140), key: G.dot(-154, -49, 34) };  // gates on V lines, so each arm lies across its road

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(A.you, A.model, { heads: 'both', variant: lt >= L[2] ? 'dashed' : 'off' });
      var ents = D.Person({ x: A.lead.x, y: A.lead.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] }) +
        fade(D.Model({ x: A.model.x, y: A.model.y, glow: lt >= L[2] }), lt >= L[2] ? 1 : .3);
      var over = name(A.lead, 'Team lead', 'user') + name(A.you, 'You', 'user') + fade(name(A.model, 'A model', 'zap'), lt >= L[2] ? 1 : .3);
      over += fade(Say({ x: -250, y: -112, text: 'Call a model from your own code.', tone: 'ask', tail: 'bl', max: 220 }), inA(lt, L[0] + .3));
      over += rail('a big new skill?', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0), -150);
      over += fade(P({ x: G.pathMid(l.pts)[0], y: G.pathMid(l.pts)[1] - 30, text: '?', tone: 'ink' }), inA(lt, L[2]));
      over += rail('What happens when your code calls a model?', 'ink', inA(lt, L[2]), -168);
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, L[2] + .6, 99, 1.4, 'req'), over: over };
    },
    request: function (lt, L) {
      var isModel = lt >= L[2], swap = cl((lt - L[2]) / .6);
      var l = D.Connect(B.app, B.svc, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt < L[2] }) +
        fade(D.Server({ x: B.svc.x, y: B.svc.y + 12, units: 2, mat: 'blue' }), 1 - swap) + fade(D.Model({ x: B.svc.x, y: B.svc.y, highlight: isModel && lt < L[5], glow: isModel }), swap);
      var over = name(B.app, 'Your code', 'server') + fade(name(B.svc, 'A web service', 'globe'), 1 - swap) + fade(name(B.svc, 'Claude API', 'zap'), swap);
      over += rail('one web request, with JSON inside', 'violet', inA(lt, L[2]), -178);
      over += pill(-196, -64, 'model · max_tokens · messages', 'violet', inA(lt, L[3]));
      over += pill(214, 8, 'content blocks · stop_reason · usage', 'mint', inA(lt, L[4]));
      over += pill(-168, 156, 'API key: the owner of the key pays', 'danger', inA(lt, L[5]));
      var pk = loop(l.pts, lt, L[0] + .3, L[2], 1.2, 'req') + loop(l.pts, lt, L[1], L[2], 1.2, 'back', true) +
        loop(l.pts, lt, L[3], L[4], 1.3, 'req') + loop(l.pts, lt, L[4], L[5], 1.3, 'back', true) + loop(l.pts, lt, L[5], 99, 1.3, 'mine');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    bill: function (lt, L) {
      var l = D.Connect(B.app, B.svc, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt >= L[1] && lt < L[2] }) + D.Model({ x: B.svc.x, y: B.svc.y, highlight: lt >= L[1] && lt < L[2], glow: true });
      var over = name(B.app, 'Your code', 'server') + name(B.svc, 'Claude API', 'zap');
      over += rail('the question, the answer, or both?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('both: tokens in and tokens out', 'violet', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += pill(-196, -64, lt >= L[2] ? '15 tokens in' : 'tokens in', 'violet', inA(lt, L[1]));
      over += pill(214, 8, lt >= L[2] ? '12 tokens out' : 'tokens out', 'mint', inA(lt, L[1]));
      over += rail('every call has a price', 'sand', inA(lt, L[3]));
      var pk = loop(l.pts, lt, L[1], L[3] + 2, 1.1, 'req') + loop(l.pts, lt, L[1] + .8, L[3] + 2, 1.1, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    providers: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = D.Connect(Hb.app, Hb.claude, { heads: 'both', variant: on(2) ? 'solid' : 'dashed' }), p = D.Connect(Hb.app, Hb.openai, { heads: 'both', variant: on(2) ? 'solid' : 'dashed' }),
        o = D.Connect(Hb.app, Hb.ollama, { heads: 'both', variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Model({ x: Hb.ollama.x, y: Hb.ollama.y, mat: 'green', highlight: on(1) && !on(2), glow: on(1) }) + D.App({ x: Hb.app.x, y: Hb.app.y }) +
        D.Model({ x: Hb.claude.x, y: Hb.claude.y, highlight: on(2) && !on(3), glow: on(2) }) + D.Model({ x: Hb.openai.x, y: Hb.openai.y, highlight: on(2) && !on(3), glow: on(2) });
      var over = name(Hb.app, 'Your code', 'server') + name(Hb.claude, 'Claude', 'zap') + name(Hb.openai, 'OpenAI', 'zap') + name(Hb.ollama, 'Ollama (your Mac)', 'zap');
      over += rail('three providers', 'ink', inA(lt, L[0]), -178);
      over += pill(-290, 34, 'free · private · a bit slower', 'mint', inA(lt, L[1]));
      over += pill(300, -70, 'paid · its own SDK', 'violet', inA(lt, L[2]));
      over += pill(300, 98, 'paid · its own SDK', 'violet', inA(lt, L[2]));
      over += pill(0, 192, 'the openai package talks to both', 'sand', inA(lt, L[3]));
      var pk = loop(o.pts, lt, L[1], L[2], 1.2, 'req') + loop(c.pts, lt, L[2], L[3], 1.2, 'req') + loop(p.pts, lt, L[2], L[3], 1.2, 'req') +
        loop(p.pts, lt, L[3], 99, 1.3, 'msg', false, 'rect') + loop(o.pts, lt, L[3], 99, 1.3, 'msg', false, 'rect');
      return { links: c.svg + p.svg + o.svg, ents: ents, packets: pk, over: over };
    },
    paste: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Pa.docs, Pa.git, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(Pa.git, Pa.anyone, { variant: on(3) ? 'solid' : 'off' });
      var ents = D.Docs({ x: Pa.docs.x, y: Pa.docs.y, highlight: lt < L[1] }) + D.Cylinder({ x: Pa.git.x, y: Pa.git.y, mat: 'purple', icon: 'database' }) +
        fade(D.Person({ x: Pa.anyone.x, y: Pa.anyone.y, role: 'person', face: 'left', highlight: on(3) }), on(3) ? 1 : .3);
      var over = name(Pa.docs, 'Your code', 'file') + name(Pa.git, 'Git history', 'database') + fade(name(Pa.anyone, 'Anyone with the repo', 'user'), on(3) ? 1 : .3);
      over += pill(-224, -16, on(2) ? 'line deleted' : 'api_key="sk-ant-..."', on(2) ? 'mint' : 'danger', inA(lt, L[0] + .4));
      over += pill(-196, -96, 'git commit', 'sand', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(-56, -128, 'the key stays in history', 'danger', inA(lt, L[3]));
      over += rail('Well. Not the quick win we wanted.', 'ink', inA(lt, L[4]), -178);
      var pk = loop(a.pts, lt, L[1] + .3, L[2], 1.2, 'write', false, 'rect') + loop(b.pts, lt, L[3] + .3, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    card: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(Ca.drawer, Ca.clerk, { variant: on(2) ? 'solid' : 'dashed' }), b = D.Connect(Ca.clerk, Ca.till, { variant: on(2) ? 'solid' : 'dashed' }),
        c = D.Connect(Ca.code, Ca.till, { heads: 'none', variant: 'dashed' });
      var ents = D.Cylinder({ x: Ca.drawer.x, y: Ca.drawer.y, mat: 'yellow', icon: 'lock' }) +
        D.Person({ x: Ca.clerk.x, y: Ca.clerk.y, role: 'agent', face: 'right', highlight: during(2, 3) || during(4, 5) }) +
        D.App({ x: Ca.till.x, y: Ca.till.y, highlight: during(5, 6) }) + fade(D.Docs({ x: Ca.code.x, y: Ca.code.y, highlight: on(6) }), on(6) ? 1 : .35);
      var over = name(Ca.drawer, 'Locked drawer', 'lock', during(1, 2) || during(3, 4) ? 'mint' : 'plain') + name(Ca.clerk, 'Clerk', 'user') + name(Ca.till, 'Till', 'server') +
        fade(name(Ca.code, 'Your code', 'file'), on(6) ? 1 : .35);
      over += rail('a company card', 'sand', inA(lt, L[0]), -178);
      over += pill(-224, -110, 'never taped to the screen', 'danger', inA(lt, L[1]) * (on(3) ? 0 : 1));
      over += pill(-224, -110, 'drawer = the Keychain', 'violet', inA(lt, L[3]));
      over += pill(-56, 168, 'clerk = direnv', 'violet', inA(lt, L[4]));
      over += pill(112, -110, 'till = the SDK', 'violet', inA(lt, L[5]));
      over += pill(290, -10, 'never touches the key', 'mint', inA(lt, L[6]));
      var pk = ride(a.pts, lt, L[2] + .2, 1.2, 'mine') + ride(b.pts, lt, L[2] + 1.5, 1.2, 'mine') + loop(a.pts, lt, L[4], L[5], 1.2, 'mine') + loop(b.pts, lt, L[5], L[6], 1.2, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    limit: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, shut = on(2);
      var a1 = D.Connect(Li.app, Li.g1, {}), a2 = D.Connect(Li.g1, Li.claude, { variant: shut ? 'cut' : 'solid' }),
        b1 = D.Connect(Li.app, Li.g2, { variant: on(1) ? 'solid' : 'dashed' }), b2 = D.Connect(Li.g2, Li.openai, { variant: shut ? 'cut' : (on(1) ? 'solid' : 'dashed') }),
        k = D.Connect(Li.key, Li.app, { variant: on(4) ? 'solid' : 'off' });
      var ents = fade(D.Cylinder({ x: Li.key.x, y: Li.key.y, mat: 'yellow', icon: 'lock' }), on(4) ? 1 : .3) + D.App({ x: Li.app.x, y: Li.app.y, highlight: during(lt, L, 3, 4) }) +
        D.Gate({ x: Li.g1.x, y: Li.g1.y, state: shut ? 'closed' : 'open', highlight: during(lt, L, 0, 2) }) +
        fade(D.Gate({ x: Li.g2.x, y: Li.g2.y, state: shut ? 'closed' : 'open', highlight: during(lt, L, 1, 2) }), on(1) ? 1 : .3) +
        D.Model({ x: Li.claude.x, y: Li.claude.y }) + fade(D.Model({ x: Li.openai.x, y: Li.openai.y }), on(1) ? 1 : .3);
      var over = name(Li.app, 'Your code', 'server') + name(Li.g1, 'Spend limit', 'lock', 'mint') + fade(name(Li.g2, 'Spend limit', 'lock', 'mint'), on(1) ? 1 : .3) +
        name(Li.claude, 'Claude', 'zap') + fade(name(Li.openai, 'OpenAI', 'zap'), on(1) ? 1 : .3) + fade(name(Li.key, 'Keychain', 'lock'), on(4) ? 1 : .3);
      over += pill(340, -112, 'past it: HTTP 400', 'danger', inA(lt, L[2]));
      over += pill(-100, 166, 'past it: HTTP 429, not instant', 'danger', inA(lt, L[2]));
      over += rail('runaway loop → a failed call', 'sand', inA(lt, L[3]) * (on(4) ? 0 : 1), -186);
      over += pill(-296, -104, 'leak? revoke it first', 'danger', inA(lt, L[4]));
      var pk = loop(a1.pts, lt, L[0] + .3, L[2], 1.2, 'req') + loop(a2.pts, lt, L[0] + 1.0, L[2], 1.2, 'req') + loop(b1.pts, lt, L[1] + .3, L[2], 1.2, 'req') +
        loop(a1.pts, lt, L[3], L[4], .7, 'req') + loop(a1.pts, lt, L[3] + .35, L[4], .7, 'poison', false, 'rect') + loop(b1.pts, lt, L[3] + .2, L[4], .7, 'poison', false, 'rect') +
        loop(k.pts, lt, L[4] + .6, 99, 1.4, 'mine');
      return { links: a1.svg + a2.svg + b1.svg + b2.svg + k.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = D.Connect(Hb.app, Hb.claude, { heads: 'both' }), p = D.Connect(Hb.app, Hb.openai, { heads: 'both', variant: 'dashed' }),
        o = D.Connect(Hb.app, Hb.ollama, { heads: 'both', variant: 'dashed' }), k = D.Connect(Hb.key, Hb.app, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Cylinder({ x: Hb.key.x, y: Hb.key.y, mat: 'yellow', icon: 'lock' }) + D.Model({ x: Hb.ollama.x, y: Hb.ollama.y, mat: 'green' }) +
        D.App({ x: Hb.app.x, y: Hb.app.y, highlight: on(1) && !on(4) }) + D.Model({ x: Hb.claude.x, y: Hb.claude.y, glow: on(1) }) + D.Model({ x: Hb.openai.x, y: Hb.openai.y });
      var over = name(Hb.app, 'Your code', 'server') + name(Hb.claude, 'Claude', 'zap') + name(Hb.openai, 'OpenAI', 'zap') + name(Hb.ollama, 'Ollama', 'zap') + name(Hb.key, 'Keychain', 'lock');
      over += rail('What happens when your code calls a model?', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), -186);
      over += pill(300, -130, 'one web request', 'violet', inA(lt, L[1]));
      over += pill(-300, -150, 'one key, from the environment', 'mint', inA(lt, L[2]));
      over += pill(300, -98, 'one bill, in tokens', 'sand', inA(lt, L[3]));
      over += rail('next: three lines that break', 'sand', inA(lt, L[4]), -186);
      var pk = loop(c.pts, lt, L[1], 99, 1.3, 'req') + loop(c.pts, lt, L[1] + .7, 99, 1.3, 'back', true) + loop(k.pts, lt, L[2], 99, 1.4, 'mine');
      return { links: c.svg + p.svg + o.svg + k.svg, ents: ents, packets: pk, over: over };
    }
  };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
