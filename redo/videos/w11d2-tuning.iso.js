/* House 3D frames for "Tuning and locking down a local model" (w11d2-tuning).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A few settings', alive: 'Keep alive', ps: 'Make a guess', cache: 'Settings for the cache', size: 'How big a model?', break: 'Share it with the team?', risks: 'What Cisco found', analogy: 'A database with no password', fix: 'Lock it down', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // K: your laptop (Ollama) -V-> the network gate -V-> the internet
  var KL = { dev: G.device(-140, 28), gate: G.gate(-28, -28), web: G.globe(84, -84) };
  // H: your laptop and an hourglass (the five minutes)
  var HL = { dev: G.device(-182, 35), glass: G.hourglass(0, -56) };
  // U: the model -V-> the GPU share -U-> the CPU (the part that did not fit)
  var UL = { model: G.model(-266, 35), gpu: G.gpu(-126, -35), cpu: G.server(70, 63) };
  // R: three requests -> Ollama -V-> the memory tray (16 cells, 1 GB each)
  var RL = { a: G.person(-238, -21), b: G.person(-238, 91), c: G.person(-14, 91), app: G.app(-126, 35), tray: G.budget(84, -70, 16) };
  // Z: a PC graphics card, a Mac, a stopwatch
  var ZL = { gpu: G.gpu(-182, -21), mac: G.device(84, 28), clock: G.stopwatch(252, 98) };
  // B: your laptop -V-> an open gate -V-> the internet; strangers -> the internet
  var BL = { dev: G.device(-210, 49), gate: G.gate(-98, -7), web: G.globe(14, -63), s1: G.person(126, -7), s2: G.person(126, -119) };
  // X: the internet in the middle, four risks around it
  var XL = { web: G.globe(-42, -21), who: G.person(-210, 63), gpu: G.gpu(126, 63), copy: G.docs(126, -105), bad: G.model(-210, -105) };
  // A: a database -U-> an open gate -V-> the internet
  var AL = { db: { x: -196, y: -28, a: 40, t: 42 }, gate: G.gate(-56, 42), web: G.globe(84, -28) };
  // F: the internet -U-> a rate limit -U-> an auth gate -U-> your laptop... along V from the laptop: laptop, gate, bucket, internet
  var FL = { dev: G.device(-238, 63), gate: G.gate(-126, 7), bucket: G.bucket(-14, -49), web: G.globe(98, -105), lens: G.lens(-126, 119) };

  function home(lt, o) {  // the laptop, a closed gate, the internet
    var L = { dg: D.Connect(KL.dev, KL.gate, { variant: 'solid' }), gw: D.Connect(KL.gate, KL.web, { variant: 'off' }) };
    var ents = D.Device({ x: KL.dev.x, y: KL.dev.y, screen: 'green', highlight: o.hiD }) + D.Gate({ x: KL.gate.x, y: KL.gate.y, state: 'closed', highlight: o.hiG }) + D.Globe({ x: KL.web.x, y: KL.web.y, dim: true });
    var over = name(KL.dev, 'your laptop: Ollama', 'user', 'mint') + pill(KL.gate.x, KL.gate.y - 62, 'who can reach it?', 'plain', 1, 'lock') + name(KL.web, 'the internet', 'globe');
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    pickup: function (lt, L) {
      var k = home(lt, { hiD: lt < 4, hiG: lt > 4 });
      var over = k.over + rail('Your model fits. A few settings change how it behaves.', 'ink', inA(lt, .3));
      over += pill(-200, -110, 'settings from the Ollama FAQ', 'plain', inA(lt, 2));
      over += pill(220, 40, 'one setting decides who else can reach it', 'violet', inA(lt, 4.4));
      var pk = loop(k.L.dg.pts, lt, .4, 99, 1.4, 'req');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },
    alive: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Device({ x: HL.dev.x, y: HL.dev.y, screen: on(1) && lt > L[1] + 3 ? 'violet' : 'green', highlight: lt < L[1] }) + D.Hourglass({ x: HL.glass.x, y: HL.glass.y, highlight: lt < L[1] });
      var over = name(HL.dev, 'the model: loaded', 'user', 'mint') + pill(HL.glass.x + 50, G.under(HL.glass), 'keep alive: 5 minutes after the last request', 'plain', 1);
      over += col([['a negative value: it stays loaded', 'mint'], ['0: it unloads at once', 'sand'], ['then the next request waits for a reload', 'danger']], 200, 40, lt, L[1] + .2, 1.6);
      return { links: '', ents: ents, packets: '', over: over };
    },
    ps: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var mg = D.Connect(UL.model, UL.gpu, { variant: 'solid' }), gc = D.Connect(UL.gpu, UL.cpu, { variant: on(2) ? 'beat' : 'dashed' });
      var ents = D.Model({ x: UL.model.x, y: UL.model.y, mat: 'blue' }) + D.Gpu({ x: UL.gpu.x, y: UL.gpu.y, memory: [{ f: 1, mat: 'green' }], highlight: on(1) && lt < L[2] }) +
        D.Server({ x: UL.cpu.x, y: UL.cpu.y, units: 2, mat: 'slab', highlight: on(2) });
      var over = name(UL.model, 'loaded model', 'file') + name(UL.gpu, 'GPU: 52%', null, 'mint') + name(UL.cpu, 'CPU: 48%', null, 'sand');
      over += rail('ollama ps: each loaded model, and where it sits', 'ink', span(lt, .3, L[1]));
      over += rail('Pause and guess: 48% CPU, 52% GPU?', 'violet', span(lt, L[1] + .2, L[2]));
      over += pill(220, -110, 'part did not fit in the GPU share of memory', 'danger', inA(lt, L[2] + .3));
      over += pill(220, -76, 'that part runs on the CPU: much slower', 'danger', inA(lt, L[2] + 2.8));
      over += pill(220, -42, 'you want 100% GPU', 'mint', inA(lt, L[2] + 5.4));
      var pk = loop(mg.pts, lt, .4, 99, 1.2, 'req') + (on(2) ? loop(gc.pts, lt, L[2] + .4, 99, 2.4, 'slow') : '');
      return { links: mg.svg + gc.svg, ents: ents, packets: pk, over: over };
    },
    cache: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = on(1) && lt > L[1] + 4 ? 2 : 4;
      var Lk = { a: D.Connect(RL.a, RL.app, { variant: 'solid' }), b: D.Connect(RL.b, RL.app, { variant: 'solid' }), t: D.Connect(RL.app, RL.tray, { variant: 'solid' }) };
      var ents = D.Person({ x: RL.a.x, y: RL.a.y, role: 'customer', face: 'right' }) + D.Person({ x: RL.b.x, y: RL.b.y, role: 'customer', face: 'right' }) + D.App({ x: RL.app.x, y: RL.app.y, highlight: on(2) }) +
        D.Budget({ x: RL.tray.x, y: RL.tray.y, cap: 16, parts: [{ n: 5, label: 'weights', mat: 'blue' }, { n: c, label: c > 2 ? 'request 1' : '', mat: 'orange' }, { n: c, label: c > 2 ? 'request 2' : '', mat: 'orange' }], highlight: on(1) && lt < L[2] });
      var over = name(RL.app, 'Ollama') + P({ x: RL.tray.x, y: G.under(RL.tray), text: 'the laptop: 16 GB, 1 GB a cell' });
      over += pill(-170, -150, 'the parallel setting: a cache per request', 'plain', inA(lt, .6));
      over += pill(-170, -116, 'the cache type: 8 or 4 bits, not 16', 'sand', inA(lt, L[1] + .3));
      over += pill(220, 110, 'the cache type needs Flash Attention', 'violet', inA(lt, L[1] + 6));
      over += pill(-150, 170, 'read at start: set it, close Ollama, open it again', 'plain', inA(lt, L[2] + .6));
      over += pill(220, 170, 'a restart of the Mac resets it', 'danger', inA(lt, L[2] + 4.4));
      var pk = loop(Lk.a.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.b.pts, lt, .9, 99, 1.4, 'req') + loop(Lk.t.pts, lt, 1.4, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    size: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Gpu({ x: ZL.gpu.x, y: ZL.gpu.y, memory: [{ f: .7, mat: 'blue' }], highlight: lt < L[1] }) + fade(D.Device({ x: ZL.mac.x, y: ZL.mac.y, screen: 'green', highlight: on(1) }), inA(lt, L[1])) +
        fade(D.Stopwatch({ x: ZL.clock.x, y: ZL.clock.y, value: .3, highlight: on(2) }), inA(lt, L[2]));
      var over = name(ZL.gpu, 'a GPU with 10 to 16 GB', null) + pill(-182, -96, 'models of 7B to 14B', 'mint', inA(lt, 3.2));
      over += fade(name(ZL.mac, 'a Mac: 24 to 48 GB of unified memory', 'user', 'mint'), inA(lt, L[1] + .2));
      over += pill(130, -120, 'Simon Willison: gpt-oss-20b on a 32 GB Mac', 'violet', inA(lt, L[1] + 4.6));
      over += fade(name(ZL.clock, 'about 12 to 13 GB, 39 to 55 tokens a second', null, 'sand'), inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dg: D.Connect(BL.dev, BL.gate, { variant: 'solid' }), gw: D.Connect(BL.gate, BL.web, { variant: 'solid' }), s1: on(1) ? D.Connect(BL.s1, BL.web, { variant: 'solid' }) : null, s2: on(1) ? D.Connect(BL.s2, BL.web, { variant: 'solid' }) : null };
      var ents = D.Device({ x: BL.dev.x, y: BL.dev.y, screen: 'green' }) + D.Gate({ x: BL.gate.x, y: BL.gate.y, state: 'open', highlight: lt < L[1] }) + D.Globe({ x: BL.web.x, y: BL.web.y, highlight: on(1) }) +
        fade(D.Person({ x: BL.s1.x, y: BL.s1.y, role: 'person', face: 'left' }) + D.Person({ x: BL.s2.x, y: BL.s2.y, role: 'person', face: 'left' }), inA(lt, L[1] + .4));
      var over = name(BL.dev, 'your laptop: Ollama', 'user') + pill(BL.gate.x + 50, G.under(BL.gate), 'listen on every interface', 'sand', 1, 'lock') + name(BL.web, 'the internet', 'globe');
      over += rail('The obvious fix: one setting, and done', 'ink', span(lt, .3, L[1]));
      over += rail('Cisco, September 2025: 1,139 Ollama servers open to the internet', 'danger', inA(lt, L[1]));
      over += fade(name(BL.s1, 'no login at all', null, 'danger'), inA(lt, L[1] + 4.6));
      var pk = loop(Lk.dg.pts, lt, .4, 99, 1.2, 'req') + loop(Lk.gw.pts, lt, .9, 99, 1.2, 'back', true) + (on(1) ? loop(Lk.s1.pts, lt, L[1] + .8, 99, 1.2, 'poison') + loop(Lk.s2.pts, lt, L[1] + 1.4, 99, 1.2, 'poison') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    risks: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var wl = D.Connect(XL.who, XL.web, { variant: 'solid' });
      var ents = D.Globe({ x: XL.web.x, y: XL.web.y }) + D.Person({ x: XL.who.x, y: XL.who.y, role: 'person', face: 'right', highlight: lt < 3 }) +
        fade(D.Gpu({ x: XL.gpu.x, y: XL.gpu.y, memory: [{ f: 1, mat: 'orange' }], highlight: lt > 3 && lt < L[1] }), inA(lt, 2.8)) +
        fade(D.Docs({ x: XL.copy.x, y: XL.copy.y, count: 4, highlight: on(1) && lt < L[1] + 2 }), inA(lt, L[1])) +
        fade(D.Model({ x: XL.bad.x, y: XL.bad.y, mat: 'orange', highlight: on(1) && lt > L[1] + 2 }), inA(lt, L[1] + 1.6));
      var over = name(XL.web, 'your open server', 'globe') + name(XL.who, 'strangers use your models', null, 'danger');
      over += fade(name(XL.gpu, 'resource hijacking: they burn your compute', null, 'danger'), inA(lt, 3));
      over += fade(name(XL.copy, 'model extraction: they copy it', null, 'danger'), inA(lt, L[1] + .2));
      over += fade(name(XL.bad, 'poisoning: they change a model', null, 'danger'), inA(lt, L[1] + 1.8));
      var pk = loop(wl.pts, lt, .4, 99, 1.2, 'poison');
      return { links: wl.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dg: D.Connect(AL.db, AL.gate, { variant: 'solid' }), gw: D.Connect(AL.gate, AL.web, { variant: 'solid' }) };
      var ents = D.Cylinder({ x: AL.db.x, y: AL.db.y - 20, rx: 34, h: 40, mat: 'purple', icon: 'file', }) + D.Gate({ x: AL.gate.x, y: AL.gate.y, state: 'open', highlight: lt < L[1] }) + D.Globe({ x: AL.web.x, y: AL.web.y });
      var over = P({ x: AL.db.x, y: AL.db.y + 44, text: 'a database' }) + name(AL.gate, 'no password', 'lock', 'danger') + name(AL.web, 'the open internet', 'globe');
      over += rail('You never put a database on the open internet with no password', 'ink', span(lt, .3, L[1]));
      over += col([['the open port = the open database port', 'mint'], ['the model and your compute = the data they take', 'mint']], 200, 90, lt, L[1] + .6, 2.4);
      over += rail('Treat it like any internal service that moves money', 'violet', inA(lt, L[1] + 6));
      var pk = loop(Lk.gw.pts, lt, .6, 99, 1.2, 'poison', true) + loop(Lk.dg.pts, lt, 1.4, 99, 1.2, 'poison', true);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    fix: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var shared = on(1);
      var Lk = { gd: D.Connect(FL.gate, FL.dev, { variant: 'solid' }), wb: shared ? D.Connect(FL.web, FL.bucket, { variant: 'solid' }) : null, bg: shared ? D.Connect(FL.bucket, FL.gate, { variant: on(2) ? 'solid' : 'dashed' }) : null };
      var ents = D.Device({ x: FL.dev.x, y: FL.dev.y, screen: 'green', highlight: lt < L[1] }) + D.Gate({ x: FL.gate.x, y: FL.gate.y, state: shared ? 'open' : 'closed', highlight: shared && lt < L[2] }) +
        fade(D.Globe({ x: FL.web.x, y: FL.web.y }), inA(lt, L[1])) + fade(D.Bucket({ x: FL.bucket.x, y: FL.bucket.y, highlight: on(2) }), inA(lt, L[2])) + fade(D.Lens({ x: FL.lens.x, y: FL.lens.y, highlight: on(2) && lt > L[2] + 1.6 }), inA(lt, L[2] + 1.4));
      var over = name(FL.dev, 'your laptop: Ollama', 'user', 'mint') + (shared ? pill(60, 60, 'a reverse proxy: checks authentication', 'violet', 1, 'lock') : name(FL.gate, 'only this machine', 'lock', 'mint'));
      over += rail('The default: 127.0.0.1, port 11434. Keep it there.', 'ink', span(lt, .3, L[1]));
      over += pill(FL.web.x + 110, FL.web.y + 56, 'only through a firewall or a VPN', 'sand', inA(lt, L[1] + 3.6), 'globe');
      over += fade(name(FL.bucket, 'rate limits', null, 'sand'), inA(lt, L[2] + .2));
      over += pill(44, 126, 'verify the hashes of the model files', 'sand', inA(lt, L[2] + 1.6));
      over += rail('A shared server: the fixes from Cisco', 'violet', inA(lt, L[1]));
      var pk = (shared ? loop(Lk.wb.pts, lt, L[1] + .4, 99, 1.2, 'req') + loop(Lk.bg.pts, lt, L[1] + 1.0, 99, 1.2, 'req') : '') + loop(Lk.gd.pts, lt, .6, 99, 1.2, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = home(lt, { hiG: on(0) && lt > 4 });
      var over = k.over;
      over += col([['keep alive: tuned', 'mint'], ['ollama ps: 100% GPU', 'mint'], ['the cache: sized on purpose', 'mint']], -290, -150, lt, .6, 1.4);
      over += pill(220, 60, 'on your machine, or behind auth and a firewall', 'violet', inA(lt, 5));
      over += rail('Next: When fine-tuning is worth it', 'violet', inA(lt, L[1] + .4));
      var pk = loop(k.L.dg.pts, lt, .4, 99, 1.4, 'req');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
