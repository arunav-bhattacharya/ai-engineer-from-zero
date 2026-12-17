/* House 3D frames for "The version trap, and when to use a framework" (w06d8-pins).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The version trap, and when to use a framework. Packages are containers: an integration package depends on a provider SDK, which your other code also uses. The one real case from the tests of the lesson is a zigzag of three containers. The fix is one uv project per framework (a diamond from setup_envs.sh to two envs, both to uv.lock). The choice is a signpost with two arms (framework, plain code). The advice is a pair of scales. Meal kit cast returns for the oil analogy. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; rails sit on that centre line. The notes of a scene form two columns at the
  // same distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: col(k) goes left for
  // k < SPL[scene] (the first line of the scene), right for the rest.
  // CENX: scenes with a hub between a mirror pair keep the hub on the centre line (symfit fits only y there).
  window.CENX = { trap: -112, case1: -112, case2: -112, case3: -112, fix: -112, when: -112, plain: -112, voices: -112, moral: -112 };
  window.CEN = { pickup: [-176, 143], trap: [-112, 98], case1: [-112, 98], case2: [-112, 98], case3: [-112, 112], fix: [-112, 148], when: [-112, 149], plain: [-112, 149], voices: [-112, 145], moral: [-112, 149] };
  var CX = 0, CY = 11, NS = '';
  var NL = { pickup: [190, 218, -63], trap: [190, 161, -65], case1: [190, 161, -65], case2: [190, 161, -65], case3: [190, 218, -63], fix: [190, 231, -65], when: [190, 235, -67], plain: [190, 235, -67], voices: [190, 182, -53], moral: [190, 235, -67] };
  var SPL = {pickup: 5,  trap: 4,  case1: 4,  case2: 4,  case3: 3,  fix: 4,  when: 5,  plain: 5,  voices: 6,  moral: 5};
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Swap the model', trap: 'The version trap', case1: 'One real case', case2: 'Case two: an old release', case3: 'Case three: a temperature', fix: 'Pin and separate', when: 'When a framework pays off', plain: 'When plain code wins', voices: 'Two sides', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { var sp = SPL[NS] || 0, m = NL[NS] || [190, 150], R = k >= sp; return { x: CX + (R ? m[0] : -m[0]), y: m[1] + 30 * (R ? k - sp : k) }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }


  // the provider setting -(V)-> init_chat_model, -(U)-> one class per provider
  var Sw = { app: G.app(-252, 56), lc: G.model(-112, -14), li: G.model(-112, 126) };
  // integration package -(U)-> provider SDK <-(V)- your other code
  var Tp = { pkg: G.container(-252, -14), sdk: G.container(-112, 56), code: G.app(28, -14) };
  // your code -(V)-> the older class, -(U)-> the newer class; both -> gpt-6-luna
  var Tc = { app: G.app(-252, 56), old: G.model(-112, -14), neu: G.model(-112, 126), gpt: G.model(28, 56) };
  // setup_envs.sh -(V)-> envs/langchain, -(U)-> envs/llamaindex; both -> uv.lock
  var Fx = { sh: G.tool(-252, 56), lc: G.container(-112, -14), li: G.container(-112, 126), lock: G.ledger(28, 56) };
  // you -(U)-> the signpost -(V)-> a framework, -(U)-> plain code
  var Ch = { you: G.person(-252, -14), post: G.signpost(-112, 56), fw: G.container(28, -14), plain: G.app(28, 126) };
  // Anthropic, Octomind -(U)-> the scales <-(V)- the downloads
  var Vo = { a: G.docs(-252, -14), sc: G.scales(-112, 56), b: G.docs(28, -14) };

  function pkgs(lt, o) {
    var a = D.Connect(Tp.pkg, Tp.sdk, {}), b = D.Connect(Tp.code, Tp.sdk, {});
    var ents = D.Container({ x: Tp.pkg.x, y: Tp.pkg.y, mat: o.matP || 'orange', label: o.lp || 'package', highlight: o.hi === 0 }) +
      D.Container({ x: Tp.sdk.x, y: Tp.sdk.y, mat: 'blue', label: o.ls || 'SDK', highlight: o.hi === 1 }) + D.App({ x: Tp.code.x, y: Tp.code.y, highlight: o.hi === 2 });
    var over = name(Tp.pkg, o.n0, 'file') + name(Tp.sdk, o.n1, 'file', o.bad ? 'danger' : 'plain', -24) + name(Tp.code, o.n2, 'user');
    var pk = loop(a.pts, lt, .3, 99, 1.3, o.bad ? 'poison' : 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function fork(lt, o) {
    var a = D.Connect(Ch.you, Ch.post, {}), b = D.Connect(Ch.post, Ch.fw, {}), c = D.Connect(Ch.post, Ch.plain, {});
    var ents = D.Person({ x: Ch.you.x, y: Ch.you.y, role: 'engineer', face: 'right' }) +
      D.Signpost({ x: Ch.post.x, y: Ch.post.y, arms: [{ dir: 'V', label: 'framework', on: o.k === 0 }, { dir: 'U', label: 'plain', on: o.k === 1 }] }) +
      D.Container({ x: Ch.fw.x, y: Ch.fw.y, mat: 'orange', label: 'framework', highlight: o.k === 0 }) + D.App({ x: Ch.plain.x, y: Ch.plain.y, highlight: o.k === 1 });
    var over = name(Ch.you, 'Your team', 'user') + name(Ch.fw, 'A framework') + name(Ch.plain, 'Plain SDK code');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (o.k === 1 ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect')) + (o.k === 0 ? '' : loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect'));
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Sw.app, Sw.lc, {}), b = D.Connect(Sw.app, Sw.li, {});
      var ents = D.App({ x: Sw.app.x, y: Sw.app.y, highlight: lt >= L[1] }) + D.Model({ x: Sw.lc.x, y: Sw.lc.y, highlight: lt >= f(0, .2) && lt < f(0, .55) }) +
        D.Model({ x: Sw.li.x, y: Sw.li.y, highlight: lt >= f(0, .55) && lt < L[1] });
      var over = name(Sw.app, 'LLM_PROVIDER', 'file') + name(Sw.lc, 'init_chat_model') + name(Sw.li, 'One class per provider');
      over += col(0, 'swap the chat model: short', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, 'LangChain: provider name', 'plain', inA(lt, f(0, .4)));
      over += col(2, 'LlamaIndex: a class each', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'from its own package', 'plain', inA(lt, f(0, .9)), 'file');
      over += col(5, 'both read the setting', 'violet', inA(lt, f(1, .3)));
      over += col(6, 'just like llm.py', 'violet', inA(lt, f(1, .7)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, kit = lt >= L[1];
      var r = pkgs(lt, kit ? { hi: 1, bad: true, lp: 'kit', ls: 'oil', n0: 'A meal kit', n1: 'The oil in your pantry', n2: 'Your own cooking' }
                           : { hi: lt < f(0, .5) ? 0 : 1, bad: lt >= f(0, .5), n0: 'Integration package', n1: 'Provider SDK', n2: 'Your other code' });
      r.over += col(0, 'the trap: versions', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'integrations trail the SDKs', 'sand', inA(lt, f(0, .35)));
      r.over += col(2, 'install one: the SDK changes', 'danger', inA(lt, f(0, .8)));
      r.over += col(4, 'kit swaps your oil', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'pantry: your project', 'violet', inA(lt, f(1, .7)));
      r.over += col(6, 'oil: the SDK of your code', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    case1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var nw = lt >= L[2], r = pkgs(lt, { hi: lt < f(0, .5) ? 0 : lt < L[1] ? 1 : 2, bad: lt >= f(0, .5) && !nw, lp: nw ? '1.9.1' : '1.7.6', ls: nw ? 'no cap' : '< 2.0', n0: 'langchain-anthropic ' + (nw ? '1.9.1' : '1.7.6'), n1: nw ? 'anthropic 2.3 or newer' : 'anthropic below 2.0', n2: 'Your project: >=2.3' });
      r.over += col(0, 'one real case', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'requires anthropic < 2.0', 'sand', inA(lt, f(0, .45)));
      r.over += col(3, 'uv add: no solution found', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'project: anthropic>=2.3', 'plain', inA(lt, f(1, .65)), 'file');
      r.over += col(6, '1.9.1: no such limit', 'mint', inA(lt, L[2] + .2), 'check');
      r.over += col(7, 'it comes back with each SDK', 'sand', inA(lt, f(2, .6)));
      return r;
    },

    case2: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, old = lt >= L[1];
      var r = pkgs(lt, { hi: old ? 0 : 1, bad: old, lp: old ? '0.1.26' : '0.8.3', ls: '< 3', n0: old ? 'Picked: 0.1.26, old' : 'llama-index-llms-openai', n1: 'openai below 3', n2: 'Your project' });
      r.over += col(0, 'llama-index-llms-openai 0.8.3', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'requires openai < 3', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'uv does not fail', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'no version given', 'plain', inA(lt, f(1, .15)));
      r.over += col(5, 'uv picks 0.1.26, quietly', 'danger', inA(lt, f(1, .45)));
      r.over += col(6, 'the newest one that fits', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    case3: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tc.app, Tc.old, {}), b = D.Connect(Tc.app, Tc.neu, {}), c = D.Connect(Tc.old, Tc.gpt, {}), d = D.Connect(Tc.neu, Tc.gpt, {});
      var ents = D.App({ x: Tc.app.x, y: Tc.app.y }) + D.Model({ x: Tc.old.x, y: Tc.old.y, highlight: lt < f(0, .5) }) + D.Model({ x: Tc.neu.x, y: Tc.neu.y, highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Model({ x: Tc.gpt.x, y: Tc.gpt.y, highlight: lt >= L[1] });
      var over = name(Tc.app, 'Your code', 'user') + P({ x: Tc.old.x, y: Tc.old.y - 40, text: 'OpenAI class, older', tone: 'plain' }) + name(Tc.neu, 'OpenAIResponses') + name(Tc.gpt, 'gpt-6-luna');
      over += col(0, 'older class: a temperature', 'danger', inA(lt, f(0, .3)));
      over += col(1, 'OpenAIResponses: none sent', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(3, 'GPT-6 pages: no temperature', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'older class: sends it anyway', 'plain', inA(lt, f(1, .45)));
      over += col(5, 'a setting with no docs', 'danger', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'poison', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, pin = lt >= L[1];
      var a = D.Connect(Fx.sh, Fx.lc, {}), b = D.Connect(Fx.sh, Fx.li, {}), c = D.Connect(Fx.lc, Fx.lock, {}), d = D.Connect(Fx.li, Fx.lock, {});
      var ents = D.Tool({ x: Fx.sh.x, y: Fx.sh.y, highlight: !pin && lt >= f(0, .6) }) + D.Container({ x: Fx.lc.x, y: Fx.lc.y, mat: 'green', label: 'langchain', highlight: !pin && lt < f(0, .6) }) +
        D.Container({ x: Fx.li.x, y: Fx.li.y, mat: 'green', label: 'llamaindex', highlight: !pin && lt < f(0, .6) }) + D.Ledger({ x: Fx.lock.x, y: Fx.lock.y, rows: 6, highlight: pin });
      var over = name(Fx.sh, 'fw/setup_envs.sh', 'file') + name(Fx.lc, 'envs/langchain') + name(Fx.li, 'envs/llamaindex') + name(Fx.lock, 'uv.lock, each', 'file');
      over += col(0, 'the fix: plain, and it works', 'plain', inA(lt, f(0, .1)));
      over += col(1, 'one uv project each', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(2, 'setup_envs.sh creates both', 'plain', inA(lt, f(0, .85)), 'file');
      over += col(4, 'pin what you tested', 'mint', inA(lt, f(1, .15)), 'check');
      over += col(5, 'uv.lock records the rest', 'plain', inA(lt, f(1, .3)));
      over += col(6, 'lower bound: fails loudly', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(7, 'read the docs, then upgrade', 'violet', inA(lt, f(1, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    when: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fork(lt, { k: 0 });
      r.over += col(0, 'it must save real work', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'many loaders or stores, fast', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'PDFs, a wiki, tickets', 'plain', inA(lt, f(0, .55)));
      r.over += col(3, 'one shared team shape', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'ready agent features', 'mint', inA(lt, f(1, .25)), 'check');
      r.over += col(6, 'hosted tracing', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(7, 'a prototype, defaults checked', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    plain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fork(lt, { k: 1 });
      r.over += col(0, 'a small, fixed flow', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'like your two-step RAG', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'every prompt reviewed', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'payments or audits', 'plain', inA(lt, f(0, .92)));
      r.over += col(5, 'exact retries and timeouts', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(6, 'idempotency', 'plain', inA(lt, f(1, .5)));
      r.over += col(7, 'pins that fight your SDKs', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    voices: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[2] ? 0 : lt < f(2, .6) ? 1 : 2;
      var a = D.Connect(Vo.a, Vo.sc, {}), b = D.Connect(Vo.b, Vo.sc, {});
      var ents = D.Docs({ x: Vo.a.x, y: Vo.a.y, count: 2, highlight: k === 0 }) + D.Scales({ x: Vo.sc.x, y: Vo.sc.y, tilt: [-1, 1, 0][k], left: 'orange', right: 'green', highlight: k === 2 }) +
        D.Docs({ x: Vo.b.x, y: Vo.b.y, count: 3, highlight: k === 1 });
      var over = name(Vo.a, 'Start direct', 'file') + name(Vo.sc, k === 2 ? 'A middle path' : 'The advice differs', null, 'plain', -24) + name(Vo.b, 'Many teams use them', 'file');
      over += col(0, 'Anthropic: APIs directly', 'plain', inA(lt, f(0, .4)), 'file');
      over += col(1, 'framework? know its code', 'violet', inA(lt, f(0, .85)));
      over += col(2, 'Octomind: removed LangChain', 'sand', inA(lt, f(1, .3)));
      over += col(3, 'Thoughtworks: on Hold', 'sand', inA(lt, f(1, .55)));
      over += col(4, 'both: before version 1.0', 'plain', inA(lt, f(1, .85)));
      over += col(6, '90 million downloads a month', 'mint', inA(lt, f(2, .2)));
      over += col(7, 'the company figure', 'plain', inA(lt, f(2, .45)));
      over += col(8, 'middle path: one part only', 'violet', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fork(lt, { k: lt < f(0, .6) ? -1 : lt < f(0, .85) ? 0 : 1 });
      r.over += col(0, 'own uv project, pinned', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'framework: many integrations', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'or a team standard', 'violet', inA(lt, f(0, .72)));
      r.over += col(3, 'plain: small, reviewed flows', 'violet', inA(lt, f(0, .9)));
      r.over += col(5, 'next: RAG beyond text', 'plain', inA(lt, f(1, .4)));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
