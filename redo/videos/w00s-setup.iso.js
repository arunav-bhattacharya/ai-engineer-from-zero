/* House 3D frames for "The model runs outside the containers, so it can use the GPU" (w00s-setup).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   One layout for the whole video, so the viewer learns it once. Symmetry about x = 0:
   - Your code, alone on the centre line at the top (0, -84).
   - The Ollama app (-168, 0) and the containers, Postgres and Phoenix (168, 0): a mirror pair.
   - The graphics processor, alone on the centre line at the bottom (0, 84). It appears in scene 2 with the two regions.
   - Two floor regions, a mirror pair around the pair: Normal Mac apps (left) and Linux virtual machine (right).
   Links run on the grid axes: code -> Ollama along -V, code -> containers along +U, Ollama -> GPU along +U,
   VM -> GPU along -V (cut: the VM gets no GPU). The trap link (an app in a container -> Ollama at host.docker.internal)
   is the one straight link across the middle, on the centre of the frame.
   Highlight (explainer-video rules): the part in speech is at full strength with one accent bar under its name card;
   the other parts stay visible at 0.45. One part in speech per line; the last line has none.
   Facts (w00s record, parts 1, 5 and 6): on a Mac a container runs in a small Linux VM that does not get the GPU; the
   Ollama app runs as a normal app and serves at localhost:11434; Postgres (data) and Phoenix (traces) run in containers;
   each port binds to 127.0.0.1; inside a container, localhost means that container, and Ollama is at
   host.docker.internal:11434. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400', INK = '#17233F';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + .6); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }

  // ---- the places ------------------------------------------------------------------------------------------------------
  var CODE = G.app(0, -84), OLL = G.model(-168, 0), CON = G.container(168, 0), GPU = G.gpu(0, 84);
  var CON2 = { x: 168, y: -26 };                     // the second container stands on the first one
  var NAME_Y = 80, REG_Y = -78, NOTE_Y = 150, RAIL_Y = -184;
  var NAMES = { code: 'Your code', oll: 'Ollama app', con: 'Postgres · Phoenix', gpu: 'Graphics processor' };
  var NAMEAT = { code: [0, G.under(CODE)], oll: [-168, NAME_Y], con: [168, NAME_Y], gpu: [0, G.under(GPU)] };
  var REG = { mac: { x: -168, text: 'Normal Mac apps' }, vm: { x: 168, text: 'Linux virtual machine' } };
  var H = 56;                                         // half size of a region, in grid px along U and V

  // The part in speech for each line of each scene ('vm' is the right region with its containers).
  var NOW = { ask: ['code', 'oll', 'con', 'con', 'oll'], vm: ['vm', 'gpu'], gpu: ['oll', 'gpu', 'vm'], split: ['oll', 'gpu', 'con'],
    call: ['code', 'oll', 'con'], trap: ['con', 'oll'], moral: ['code', 'oll', 'con', null] };
  var RAIL = { ask: 'Three programs, one Mac', vm: 'A container gets no graphics processor', gpu: 'A model run needs the graphics processor',
    split: 'The model runs outside the containers', call: 'Each call stays on your Mac', trap: 'In a container, localhost is that container',
    moral: 'Code, model and services, each in its place' };

  function card(key, text, x, y, now) {   // a name card; the part in speech gets the accent bar under it
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function region(r, now, a) {
    var x = r.x, y = 0;
    var pts = [[x - 2 * H, y], [x, y - H], [x + 2 * H, y], [x, y + H]].map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
    var poly = '<polygon points="' + pts + '" fill="' + (now ? '#F1EDE3' : '#F6F2EA') + '" fill-opacity=".9" stroke="' + INK + '" stroke-width="' + (now ? 2.2 : 1.3) +
      '" stroke-dasharray="' + (now ? 'none' : '6 5') + '" stroke-linejoin="round"/>';
    return fade(poly, a);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k], has = function (p) { return now === p || (now === 'vm' && p === 'con'); };
    var dim = function (p) { return now == null || has(p) ? 1 : .45; };
    var whole = sid !== 'ask';                       // the regions and the GPU come in with scene 2, together
    var inA = cl(lt / .5);
    var Lk = { co: D.Connect(CODE, OLL, {}), cc: D.Connect(CODE, CON, {}) };
    if (whole) { Lk.og = D.Connect(OLL, GPU, {}); Lk.vg = D.Connect(CON, GPU, { variant: 'cut', heads: 'none' }); }
    var floor = '';
    if (whole) floor = region(REG.mac, now === 'oll' && sid === 'split', sid === 'vm' ? inA : 1) + region(REG.vm, now === 'vm', sid === 'vm' ? inA : 1);
    var links = fade(Lk.co.svg, Math.min(dim('code'), dim('oll')) < 1 ? .6 : 1) + fade(Lk.cc.svg, Math.min(dim('code'), dim('con')) < 1 ? .6 : 1);
    if (whole) links += fade(Lk.og.svg, (sid === 'vm' ? inA : 1) * (has('gpu') || has('oll') ? 1 : .6)) + fade(Lk.vg.svg, (sid === 'vm' ? inA : 1) * (has('gpu') || has('con') ? 1 : .6));
    var trap = sid === 'trap' || sid === 'moral';
    if (trap) links += fade(D.Link({ from: [118, 8], to: [-122, 8], heads: 'end', variant: 'solid' }), sid === 'trap' ? cl((lt - L[1] + .2) / .4) : .6);
    var ents = fade(D.App({ x: CODE.x, y: CODE.y }), dim('code')) +
      fade(D.Model({ x: OLL.x, y: OLL.y, mat: 'purple' }), dim('oll')) +
      fade(D.Container({ x: CON.x, y: CON.y, mat: 'blue' }) + D.Container({ x: CON2.x, y: CON2.y, mat: 'green' }), dim('con'));
    if (whole) ents += fade(D.Gpu({ x: GPU.x, y: GPU.y }), (sid === 'vm' ? inA : 1) * dim('gpu'));
    var over = '';
    ['code', 'oll', 'con'].forEach(function (p) { over += fade(card(p, NAMES[p], NAMEAT[p][0], NAMEAT[p][1], has(p) && now !== 'vm'), dim(p)); });
    if (whole) {
      over += fade(card('gpu', NAMES.gpu, NAMEAT.gpu[0], NAMEAT.gpu[1], has('gpu')), (sid === 'vm' ? inA : 1) * dim('gpu'));
      over += fade(card('mac', REG.mac.text, REG.mac.x, REG_Y, false), (sid === 'vm' ? inA : 1) * (now == null || now === 'oll' ? 1 : .45));
      over += fade(card('vm', REG.vm.text, REG.vm.x, REG_Y, now === 'vm'), (sid === 'vm' ? inA : 1) * (now == null || now === 'vm' || now === 'con' ? 1 : .45));
    }
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    // values: mirror pairs on the bottom row, both cards at once
    if (sid === 'call') over += P({ x: -250, y: NOTE_Y, text: 'localhost:11434', tone: 'plain' }) + P({ x: 250, y: NOTE_Y, text: 'ports on 127.0.0.1 only', tone: 'plain' });
    if (sid === 'trap') over += fade(P({ x: 0, y: 30, text: 'host.docker.internal:11434', bare: true }), cl((lt - L[1]) / .4));
    if (sid === 'ask') over += fade(P({ x: 0, y: RAIL_Y + 34, text: 'Should the model go in a container?', tone: 'sand' }), cl((lt - L[4]) / .4));
    // packets: a request out and an answer back, on the line that names them
    var pk = '';
    if (sid === 'call') { pk += loop(Lk.co.pts, lt, L[0] + .3, L[1] - .2, 1.1, 'req') + loop(Lk.co.pts, lt, L[1] + .2, L[2] - .2, 1.1, 'back', true); }
    if (sid === 'split' || sid === 'gpu') pk += loop(Lk.og.pts, lt, L[1] + .2, L[2] - .2, .9, 'heavy');
    if (sid === 'trap') { var tp = [[118, 8], [-96, 8]]; pk += loop(tp, lt, L[1] + .5, 99, 1.2, 'req'); }
    return { floor: floor, links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';   // no corner label: the frame stays a mirror image
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
