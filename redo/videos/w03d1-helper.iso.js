/* House 3D frames for "llm.py: one function, three providers" (w03d1-helper).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a payment gateway adapter; its parts stand on the same spots as the real parts, so the map is a swap:
   bill payment code -> your scripts, the adapter -> llm.py, the processors -> Ollama, Claude and OpenAI. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Twenty scripts, twenty clients', adapter: 'A payment gateway adapter', switch: 'One variable picks the provider', chat: 'chat(): messages in, text out',
    lines: 'Two lines that matter most', local: 'Lines for the local model', run: 'Run it, then break it', why: 'Why not a framework?', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the hub: scripts -(U, 12)-> llm.py; llm.py -(V, 12)-> Claude, -(U, 12)-> OpenAI, -(U back, 12)-> Ollama
  var H = { code: G.docs(-168, -70), app: G.app(0, 14), cl: G.model(168, -70), oa: G.model(168, 98), ol: G.model(-168, 98) };
  var KEYS = ['ol', 'cl', 'oa'];
  function hub(o) {
    o = o || {}; var act = o.act || {}, v = function (k) { return o.variant && o.variant[k] ? o.variant[k] : (act[k] === false ? 'dashed' : 'solid'); };
    var c = D.Connect(H.code, H.app, { variant: o.codeVariant || 'solid' }), L = {};
    KEYS.forEach(function (k) { L[k] = D.Connect(H.app, H[k], { heads: 'both', variant: v(k) }); });
    var ents = (o.codeEnt || D.Docs({ x: H.code.x, y: H.code.y, count: o.count == null ? 20 : o.count, highlight: o.hiCode })) +
      D.App({ x: H.app.x, y: H.app.y, highlight: o.hiApp }) +
      D.Model({ x: H.ol.x, y: H.ol.y, mat: 'green', highlight: o.hi === 'ol', glow: act.ol !== false, dim: o.dimK && o.dimK.ol }) +
      D.Model({ x: H.cl.x, y: H.cl.y, highlight: o.hi === 'cl', glow: act.cl !== false, dim: o.dimK && o.dimK.cl }) +
      D.Model({ x: H.oa.x, y: H.oa.y, highlight: o.hi === 'oa', glow: act.oa !== false, dim: o.dimK && o.dimK.oa });
    var over = name(H.code, o.codeName || 'Your scripts', 'file') + name(H.app, 'llm.py') + name(H.cl, 'Claude') + name(H.oa, 'OpenAI') + name(H.ol, 'Ollama (local)');
    return { c: c, L: L, links: c.svg + L.ol.svg + L.cl.svg + L.oa.svg, ents: ents, over: over };
  }
  // lines: Claude -(U, 12)-> the text filter; the max_tokens budget on the right
  var LN = { cl: G.model(-280, 28), fun: G.funnel(-112, 112), bud: G.budget(140, 28, 16) };
  // local: llm.py -(U, 12)-> Ollama; llm.py -(V, 12)-> the embedder
  var LO = { app: G.app(-140, 28), ol: G.model(28, 112), emb: G.embedder(28, -56) };
  // why: a lens over a short file; a framework box, dimmed
  var WY = { lens: G.lens(-252, -14), file: G.docs(-112, 56), fw: G.container(140, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var n = Math.round(1 + 19 * ease((lt - .3) / 2.2)), ch = lt >= L[1];
      var ents = D.Docs({ x: -140, y: 42, count: n, highlight: ch }) + D.Model({ x: 84, y: -70, mat: ch ? 'orange' : 'blue', highlight: ch });
      var l = D.Connect(G.docs(-140, 42), G.model(84, -70), { heads: 'both', variant: 'solid' });
      var over = P({ x: -140, y: G.under(G.docs(-140, 42)), text: n + ' scripts, ' + n + ' clients', tone: 'plain', icon: 'file' }) + P({ x: 84, y: G.under(G.model(84, -70)), text: ch ? 'a model name changes' : 'A model', tone: ch ? 'sand' : 'plain' });
      over += rail('Each script builds its own client', 'ink', inA(lt, L[0] + .3) * (ch ? 0 : 1));
      over += rail('How many files do you edit? Pause, and make a guess.', 'violet', inA(lt, f(1, .5)) * (lt < L[2] ? 1 : 0), 1);
      over += rail('Twenty. One short helper saves that afternoon.', 'mint', inA(lt, L[2] + .2));
      over += pill(-140, -16, '20 files to edit', 'danger', inA(lt, L[2] + .2));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, .6, 99, 1.4, 'req'), over: over };
    },

    adapter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var m = inA(lt, L[3] + .2), brk = lt >= L[4];
      var pick = lt >= L[2] ? 1 : 0, act = pick ? { ol: false, cl: true, oa: false } : { ol: true, cl: false, oa: false };
      var real = hub({ act: act });
      var c = D.Connect(H.code, H.app, {}), Lk = {};
      KEYS.forEach(function (k) { Lk[k] = D.Connect(H.app, H[k], { heads: 'both', variant: act[k] ? 'solid' : 'dashed' }); });
      var B = function (o, lab, hi) { return D.Block({ x: o.x, y: o.y, a: 40, t: 30, mat: 'blue', label: lab, highlight: hi }); };
      var ana = D.App({ x: H.code.x, y: H.code.y, highlight: lt < L[1] }) + D.Socket({ x: H.app.x, y: H.app.y, ports: 3, plugged: [pick ? 1 : 0], highlight: lt >= L[1] && lt < L[3] }) +
        B(H.ol, 'A', act.ol && lt >= L[1]) + B(H.cl, 'B', act.cl && lt >= L[2]) + B(H.oa, 'C', false);
      var ents = fade(ana, 1 - m) + fade(real.ents, m);
      var anaNames = name(H.code, 'Bill payment code') + name(H.app, 'Adapter: charge()') + name(H.ol, 'Processor A') + name(H.cl, 'Processor B') + name(H.oa, 'Processor C');
      var over = fade(anaNames, 1 - m) + fade(real.over, m);
      over += rail('One charge() call. The adapter knows the processor.', 'ink', inA(lt, L[0] + .3) * (lt < L[3] ? 1 : 0));
      over += pill(0, -62, lt >= L[3] ? 'config = LLM_PROVIDER' : (pick ? 'config: processor B' : 'config: processor A'), lt >= L[3] ? 'violet' : 'sand', inA(lt, L[1]));
      over += pill(-168, -136, 'the business code stays the same', 'mint', inA(lt, L[2] + .3) * (lt < L[3] ? 1 : 0), 'check');
      over += rail('Map it, part by part', 'ink', inA(lt, L[3]) * (brk ? 0 : 1));
      over += pill(0, 110, 'chat() = charge()', 'violet', inA(lt, f(3, .35)));
      if (brk) {
        over += rail('The picture breaks: a model usually varies its answer', 'sand', inA(lt, L[4]));
        ents += fade(D.Dice({ x: 0, y: 154, value: Math.floor(lt * 2) % 6 + 1 }), inA(lt, f(4, .4)));
      }
      var pk = loop(c.pts, lt, L[0] + .4, 99, 1.2, 'req') + loop(Lk[pick ? 'cl' : 'ol'].pts, lt, L[1] + .2, 99, 1.2, 'req');
      return { links: c.svg + Lk.ol.svg + Lk.cl.svg + Lk.oa.svg, ents: ents, packets: pk, over: over };
    },

    switch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var sw = lt >= f(1, .25), k = sw ? 'cl' : 'ol', act = { ol: !sw, cl: sw, oa: false };
      var b = hub({ act: act, hi: k, hiCode: lt >= f(1, .5) && lt < L[2] });
      var over = b.over + pill(0, -62, sw ? 'LLM_PROVIDER=claude' : 'LLM_PROVIDER=ollama', 'violet', inA(lt, L[0] + .3));
      over += rail('One environment variable picks the provider', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(H.ol.x - 40, H.ol.y + 70, 'the default: practice stays free', 'mint', inA(lt, f(0, .6)) * (sw ? 0 : 1), 'check');
      over += pill(H.code.x - 40, H.code.y - 64, 'no script code changes', 'mint', inA(lt, f(1, .55)), 'check');
      over += rail('MODELS: a cheap default model for each provider', 'ink', inA(lt, L[2] + .2));
      over += pill(H.cl.x + 30, H.cl.y - 66, 'model="..." overrides one call', 'sand', inA(lt, f(2, .55)));
      var pk = loop(b.c.pts, lt, L[0] + .3, 99, 1.2, 'req') + loop(b.L[k].pts, lt, L[0] + .9, 99, 1.2, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    chat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var br = lt >= L[3] ? 2 : lt >= L[2] ? 1 : 0;
      var act = br === 1 ? { ol: false, cl: true, oa: false } : br === 2 ? { ol: true, cl: false, oa: true } : {};
      var b = hub({ act: act, hiApp: br === 0 });
      var over = b.over;
      over += pill(H.code.x - 10, H.code.y - 64, 'messages: [{role, content}, ...]', 'violet', inA(lt, L[0] + .3));
      over += pill(-300, -2, 'role "user": you', 'plain', inA(lt, L[1] + .2));
      over += pill(0, -62, 'returns plain text', 'mint', inA(lt, f(1, .55)));
      over += pill(H.cl.x + 30, H.cl.y - 66, 'Claude: its own branch', 'violet', inA(lt, L[2] + .2));
      over += pill(H.oa.x + 20, H.oa.y + 92, 'Chat Completions branch', 'sand', inA(lt, L[3] + .2));
      over += pill(H.ol.x - 20, H.ol.y + 92, 'Chat Completions branch', 'sand', inA(lt, L[3] + .2));
      var pk = loop(b.c.pts, lt, L[0] + .3, 99, 1.2, 'msg', false, 'rect') + loop(b.c.pts, lt, f(1, .55), L[2], 1.2, 'back', true) +
        (br === 1 ? loop(b.L.cl.pts, lt, L[2] + .3, 99, 1.2, 'req') : '') + (br === 2 ? loop(b.L.ol.pts, lt, L[3] + .3, 99, 1.2, 'req') + loop(b.L.oa.pts, lt, L[3] + .5, 99, 1.2, 'req') : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    lines: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bud = lt >= L[3], full = lt >= f(3, .55);
      var l = D.Connect(LN.cl, LN.fun, { heads: 'end' });
      var ents = D.Model({ x: LN.cl.x, y: LN.cl.y, glow: true }) + D.Funnel({ x: LN.fun.x, y: LN.fun.y, in: 2, out: lt >= f(1, .5) ? 1 : 0, highlight: lt >= L[1] && lt < L[3] });
      if (bud) {
        var parts = full ? [{ n: 16, label: 'thinking', mat: 'purple' }] : [{ n: 11, label: 'thinking', mat: 'purple' }, { n: 5, label: 'answer', mat: 'green' }];
        ents += fade(D.Budget({ x: LN.bud.x, y: LN.bud.y, cap: 16, parts: parts, highlight: true }), inA(lt, L[3]));
      }
      var over = name(LN.cl, 'Claude') + name(LN.fun, 'keep type "text"', 'check', 'mint');
      over += rail('Two lines in the helper matter most', 'ink', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(LN.cl.x + 10, LN.cl.y - 64, 'thinking block: empty text', 'sand', inA(lt, f(1, .3)));
      over += pill(LN.fun.x + 140, LN.fun.y + 40, 'the filter skips it', 'plain', inA(lt, f(1, .7)) * (bud ? 0 : 1));
      over += rail('Pick content blocks by type, never by position', 'mint', inA(lt, L[2] + .1), 1);
      if (bud) {
        over += fade(P({ x: LN.bud.x, y: LN.bud.y + 80, text: 'max_tokens=1024: thinking + answer', tone: 'violet' }), inA(lt, f(3, .2)));
        over += pill(LN.bud.x + 10, LN.bud.y - 70, full ? 'empty reply: raise max_tokens' : 'one cap for both', full ? 'danger' : 'plain', inA(lt, f(3, .3)));
      }
      var pk = loop(l.pts, lt, L[1] + .3, L[3], 1.3, 'msg', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var em = lt >= L[3];
      var a = D.Connect(LO.app, LO.ol, { heads: 'both' }), b = D.Connect(LO.app, LO.emb, { heads: 'both', variant: em ? 'solid' : 'dashed' });
      var ents = D.App({ x: LO.app.x, y: LO.app.y }) + D.Model({ x: LO.ol.x, y: LO.ol.y, mat: 'green', highlight: !em, glow: true }) +
        fade(D.Embedder({ x: LO.emb.x, y: LO.emb.y, highlight: em }), em ? 1 : .35);
      var over = name(LO.app, 'llm.py') + name(LO.ol, 'Ollama: qwen3.5:4b') + fade(name(LO.emb, 'embed()'), em ? 1 : .35);
      over += rail('A few lines only for the local model', 'ink', inA(lt, L[0] + .2) * (em ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'thinks before it answers', 'sand', inA(lt, f(0, .55)));
      over += pill(COL(3).x, COL(3).y, 'reasoning_effort="none": fast', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, 'think=True: let it think', 'plain', inA(lt, f(1, .7)));
      over += pill(COL(5).x, COL(5).y, 'temperature: Ollama only', 'violet', inA(lt, L[2] + .2));
      if (em) {
        over += rail('embed() returns vectors', 'ink', inA(lt, L[3] + .2));
        over += pill(LO.emb.x + 10, LO.emb.y - 64, 'Claude: no embedding model', 'danger', inA(lt, f(3, .4)));
        over += pill(COL(7).x, COL(7).y, 'on Claude: falls back to Ollama', 'sand', inA(lt, f(3, .7)));
      }
      var pk = loop(a.pts, lt, L[1] + .3, 99, 1.3, 'req') + (em ? loop(b.pts, lt, L[3] + .4, 99, 1.2, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    run: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var brk = lt >= f(1, .2);
      var v = brk ? { oa: 'cut', ol: 'off', cl: 'cut' } : null;
      var b = hub({ variant: v, count: 0, codeName: 'hello_all.py', dimK: brk ? { ol: true } : null, act: brk ? { ol: false } : {} });
      var over = b.over + rail('One question to all three providers', 'ink', inA(lt, L[0] + .3) * (brk ? 0 : 1));
      over += rail('Which error comes back for each? Pause, and make a guess.', 'violet', inA(lt, f(1, .6)) * (lt < L[2] ? 1 : 0), 1);
      if (brk) {
        over += pill(H.oa.x + 20, H.oa.y + 92, lt >= L[2] ? 'AuthenticationError' : 'a wrong key', lt >= L[2] ? 'danger' : 'sand', inA(lt, f(1, .25)));
        over += pill(H.ol.x - 20, H.ol.y + 92, lt >= f(2, .5) ? 'APIConnectionError' : 'Ollama switched off', lt >= f(2, .5) ? 'danger' : 'sand', inA(lt, f(1, .35)));
        over += pill(H.cl.x + 30, H.cl.y - 78, lt >= L[3] ? 'NotFoundError' : 'a wrong model name', lt >= L[3] ? 'danger' : 'sand', inA(lt, f(1, .45)));
      }
      over += pill(COL(1).x - 40, COL(1).y - 38, 'Opus 4.1: retired, calls fail', 'sand', inA(lt, f(3, .55)));
      over += rail('The error class names the layer that broke', 'mint', inA(lt, L[4] + .1));
      var pk = brk ? '' : KEYS.map(function (k, i) { return loop(b.L[k].pts, lt, L[0] + .5 + .2 * i, 99, 1.3, 'req'); }).join('') + loop(b.c.pts, lt, L[0] + .3, 99, 1.2, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var l = D.Connect(WY.lens, WY.file, { heads: 'none', variant: 'dashed' });
      var ents = D.Lens({ x: WY.lens.x, y: WY.lens.y, highlight: lt >= L[1] && lt < L[2] }) + D.Docs({ x: WY.file.x, y: WY.file.y, highlight: lt >= L[1] }) +
        fade(D.Container({ x: WY.fw.x, y: WY.fw.y, label: 'framework' }), lt < L[1] ? 1 : .35);
      var over = name(WY.file, 'llm.py: one short file', 'file') + name(WY.lens, 'You can read it') + fade(name(WY.fw, 'A framework?'), lt < L[1] ? 1 : .35);
      over += rail('Why not a framework?', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('You see every request that goes out', 'mint', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(WY.file.x + 20, WY.file.y - 64, 'every request in plain sight', 'mint', inA(lt, f(1, .5)), 'check');
      over += rail('Every later lesson imports it: copy it exactly', 'violet', inA(lt, L[2] + .2));
      return { links: l.svg, ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var b = hub({ hiApp: true });
      var over = b.over + rail('One function, one switch, three providers', 'ink', inA(lt, L[0] + .2));
      over += rail('Only the helper talks to the providers', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(b.c.pts, lt, L[0] + .3, 99, 1.2, 'req') + KEYS.map(function (k, i) { return loop(b.L[k].pts, lt, L[0] + .8 + .25 * i, 99, 1.3, 'req'); }).join('');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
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
