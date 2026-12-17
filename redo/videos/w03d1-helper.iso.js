/* House 3D frames for "Each script calls chat(), and one setting picks the provider" (w03d1-helper).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   One layout for the whole video, a mirror image about x = 0:
   - Two scripts of the course (-168, -84) and (168, -84): a mirror pair at the top.
   - llm.py (0, 0), alone on the centre line.
   - Claude (-168, 84) and OpenAI (168, 84): a mirror pair at the bottom; the local model in the Ollama app (0, 112),
     alone on the centre line between them.
   Links run on the grid axes: each script -> llm.py, llm.py -> Claude and llm.py -> OpenAI. The default path,
   llm.py -> Ollama, is the one straight link down the centre line.
   Highlight (explainer-video rules): the part in speech is at full strength with one accent bar under its name card;
   the other parts stay visible at 0.45. A line with no part in speech keeps every part at full strength.
   Facts (w03d1 part 2): each script calls chat() in llm.py; chat() takes messages and returns the answer text;
   LLM_PROVIDER picks ollama (default, no key, no cost), claude or openai (paid APIs); Ollama and OpenAI share Chat
   Completions, Claude uses the Messages API; embed() returns lists of numbers and uses Ollama, because Claude has no
   embedding model. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }

  // ---- the places ------------------------------------------------------------------------------------------------------
  var SA = G.app(-168, -84), SB = G.app(168, -84), LLM = G.app(0, 0), CLA = G.server(-168, 84), OAI = G.server(168, 84), OLL = G.model(0, 112);
  var NOTE_Y = 176, RAIL_Y = -184;
  var NAMES = { sa: 'A script', sb: 'Another script', llm: 'llm.py: chat()', cla: 'Claude (paid)', oai: 'OpenAI (paid)', oll: 'Ollama: local' };
  var NAMEAT = { sa: [-168, -128], sb: [168, -128], llm: [0, -46], cla: [-252, 126], oai: [252, 126], oll: [0, 156] };

  // The part in speech for each line ('paid' = Claude and OpenAI, 'cc' = Ollama and OpenAI, 'scripts' = both scripts).
  var NOW = { ask: ['scripts', null], helper: ['llm', 'llm'], switch: ['llm', 'oll', 'paid'], formats: [null, 'cc', 'cla', 'llm'],
    embed: ['llm', 'oll'], moral: [null, 'oll', null] };
  var RAIL = { ask: 'Each script calls a model', helper: 'One function: chat() in llm.py', switch: 'One setting picks the provider',
    formats: 'Two request formats, one function', embed: 'embed() uses Ollama', moral: 'One function, one setting' };

  function card(text, x, y, now) {
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al) {
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var has = function (p) { return now === p || (now === 'paid' && (p === 'cla' || p === 'oai')) || (now === 'cc' && (p === 'oll' || p === 'oai')) || (now === 'scripts' && (p === 'sa' || p === 'sb')); };
    var dim = function (p) { return now == null || has(p) ? 1 : .45; };
    var Lk = { a: D.Connect(SA, LLM, {}), b: D.Connect(SB, LLM, {}), c: D.Connect(LLM, CLA, {}), o: D.Connect(LLM, OAI, {}) };
    var down = D.Link({ from: [0, 54], to: [0, 84], heads: 'end', variant: 'solid' });
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('sa', 'llm')) + fade(Lk.b.svg, lk('sb', 'llm')) + fade(Lk.c.svg, lk('llm', 'cla')) + fade(Lk.o.svg, lk('llm', 'oai')) + fade(down, lk('llm', 'oll'));
    var ents = fade(D.App({ x: SA.x, y: SA.y }), dim('sa')) + fade(D.App({ x: SB.x, y: SB.y }), dim('sb')) +
      fade(D.App({ x: LLM.x, y: LLM.y, mat: 'purple' }), dim('llm')) +
      fade(D.Server({ x: CLA.x, y: CLA.y, mat: 'orange' }), dim('cla')) + fade(D.Server({ x: OAI.x, y: OAI.y, mat: 'green' }), dim('oai')) +
      fade(D.Model({ x: OLL.x, y: OLL.y, mat: 'purple' }), dim('oll'));
    var over = '';
    ['sa', 'sb', 'llm', 'cla', 'oai', 'oll'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], has(p) && now !== 'paid' && now !== 'cc' && now !== 'scripts'), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    // values: mirror pairs on the bottom row
    if (sid === 'helper' && k === 1) over += pair('in: a list of messages', 'out: the answer text', cl((lt - L[1] - .3) / .4));
    if (sid === 'switch') over += k === 0 ? pair('LLM_PROVIDER', 'default: ollama', cl((lt - L[0] - .3) / .4))
      : k === 1 ? pair('no key', 'no cost', cl((lt - L[1] - .3) / .4)) : pair('LLM_PROVIDER=claude', 'LLM_PROVIDER=openai', cl((lt - L[2] - .3) / .4));
    if (sid === 'formats' && k >= 1) over += pair('Claude: Messages API', 'Ollama, OpenAI: Chat Completions', k === 1 ? cl((lt - L[1] - .3) / .4) : 1);
    if (sid === 'embed') over += k === 0 ? pair('embed(): texts in', 'lists of numbers out', cl((lt - L[0] - .3) / .4))
      : pair('Claude: no embedding model', 'embed() uses Ollama', cl((lt - L[1] - .3) / .4));
    // packets: a call from a script through llm.py to the provider in speech
    var pk = '', dpts = [[0, 54], [0, 84]];
    var via = function (t0, to, from) { return ride((from || Lk.a).pts, lt, t0, .7, 'req') + ride(to, lt, t0 + .7, .6, 'req'); };
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[0] + .4, .7, 'req') + ride(Lk.b.pts, lt, L[0] + .9, .7, 'req');
    if (sid === 'helper') pk += ride(Lk.a.pts, lt, L[0] + .4, .7, 'req') + ride(Lk.b.pts, lt, L[0] + 1.2, .7, 'req');
    if (sid === 'switch' && k === 1) pk += via(L[1] + .3, dpts);
    if (sid === 'switch' && k === 2) pk += via(L[2] + .3, Lk.c.pts) + via(L[2] + .9, Lk.o.pts, Lk.b);
    if (sid === 'embed' && k === 1) pk += via(L[1] + .3, dpts, Lk.b);
    if (sid === 'moral' && k === 1) pk += via(L[1] + .3, dpts);
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
