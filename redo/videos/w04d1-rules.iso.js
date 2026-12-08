/* House 3D frames for "Rules that a model can follow" (w04d1-rules).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a note for a babysitter: a rule without its reason covers only the cases that it lists. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'One rule, and a surprise', sitter: 'A note for a babysitter', why: 'Say what to do, and why', what: 'Say what to do', exact: 'Be exact',
    missing: 'Plan for missing data', calm: 'Say it calmly', clash: 'Rules that fight', moral: 'The moral' };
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
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the voice assistant: the rules -(U)-> the model -(V)-> the speech engine
  var V = { rules: G.form(-252, -14), llm: G.model(-112, 56), mic: G.mic(28, -14) };
  function voice(o) {
    var r = D.Connect(V.rules, V.llm, {}), m = D.Connect(V.llm, V.mic, {});
    var ents = D.Form({ x: V.rules.x, y: V.rules.y, title: o.title || 'Rules', rows: o.rows, mat: 'purple', highlight: o.hiRules }) +
      D.Model({ x: V.llm.x, y: V.llm.y, mat: o.bad ? 'orange' : 'blue', glow: true, highlight: o.hiLlm }) + D.Mic({ x: V.mic.x, y: V.mic.y, highlight: o.hiMic });
    var over = name(V.rules, o.rulesName || 'System prompt', 'file') + name(V.llm, 'The model') + name(V.mic, 'Speech engine');
    return { r: r, m: m, links: r.svg + m.svg, ents: ents, over: over };
  }
  // the babysitter: the note -(U)-> the sitter -(V)-> the kids
  var B = { note: G.form(-252, -14), sitter: G.person(-112, 56), kids: G.person(28, -14) };
  // a plain prompt: the prompt -(U)-> the model -(V)-> what comes back (reply docs or a summary receipt)
  var Q = { prompt: G.form(-252, -14), llm: G.model(-112, 56), out: G.docs(28, -14), rc: G.receipt(28, -14), gauge: G.gauge(56, -28) };
  // one rule, two readers: the rule -(V)-> reader A, the rule -(U)-> reader B
  var R2 = { rule: G.form(-196, 56), a: G.person(-56, -14), b: G.person(-56, 126) };
  // two rules that fight: rule 1 -(U)-> the model <-(V)- rule 2
  var F = { r1: G.form(-252, -14), r2: G.form(-252, 126), llm: G.model(-112, 56), coins: G.coins(28, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = voice({ rows: [{ label: 'never …' }], hiRules: lt < L[1], hiMic: lt >= L[1] && lt < L[2] });
      var over = c.over + rail('Rule: never use ellipses', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'no ellipses', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(2).x, COL(2).y, 'but other symbols instead', 'danger', inA(lt, f(1, .45)));
      over += pill(COL(3).x, COL(3).y, 'the engine cannot say them', 'danger', inA(lt, f(1, .75)));
      over += rail('Why did it fail? Pause, and make a guess.', 'violet', inA(lt, L[2] + .3));
      var pk = loop(c.m.pts, lt, L[1] - .2, 99, 1.4, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    sitter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cola = lt >= L[1], why = lt >= L[2], map = lt >= L[3];
      var n = D.Connect(B.note, B.sitter, {}), k = D.Connect(B.sitter, B.kids, {});
      var rows = [{ label: 'no sweets' }, { label: 'after 7' }].concat(why ? [{ label: 'why: sleep', mark: 'ok' }] : []);
      var ents = D.Form({ x: B.note.x, y: B.note.y, title: 'Note', rows: rows, mat: 'yellow', highlight: lt < L[1] || (why && !map) }) +
        D.Person({ x: B.sitter.x, y: B.sitter.y, role: 'agent', face: 'right', highlight: cola && !why }) +
        D.Person({ x: B.kids.x, y: B.kids.y, role: 'person', face: 'left' });
      var over = name(B.note, 'Note on the fridge', 'file') + name(B.sitter, 'Babysitter', 'user') + name(B.kids, 'The kids', 'user');
      over += rail('A note for a babysitter', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      var hide = map ? 0 : 1;
      over += pill(COL(1).x, COL(1).y, 'a cola at eight', 'danger', inA(lt, L[1] + .3) * hide);
      over += pill(COL(2).x, COL(2).y, 'the note: nothing about cola', 'danger', inA(lt, f(1, .6)) * hide);
      over += pill(COL(4).x, COL(4).y, 'skips the cola too', 'mint', inA(lt, f(2, .7)) * hide, 'check');
      over += rail('Map it, part by part', 'violet', inA(lt, L[3] + .1));
      ['the sitter = the model', 'the note = the prompt'].forEach(function (t, i) { over += pill(COL(i).x, COL(i).y, t, 'violet', inA(lt, f(3, .3 + .35 * i))); });
      over += pill(COL(3).x, COL(3).y, 'the sweets = the ellipses', 'violet', inA(lt, L[4] + .2));
      over += pill(COL(4).x, COL(4).y, 'the cola = other symbols', 'violet', inA(lt, f(4, .35)));
      over += pill(COL(6).x, COL(6).y, 'the reason covers them all', 'mint', inA(lt, f(4, .75)), 'check');
      var pk = ride(n.pts, lt, .4, 1.3, 'msg', false, 'rect') + (cola && !why ? loop(k.pts, lt, L[1] + .3, L[2], 1.3, 'poison') : '') +
        (why ? ride(n.pts, lt, L[2] + .2, 1.3, 'mine') : '');
      return { links: n.svg + k.svg, ents: ents, packets: pk, over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = voice({ rows: [{ label: 'never …' }, { label: 'why: speech', mark: 'ok' }], hiRules: lt < L[1], hiMic: lt >= L[1] && lt < L[2] });
      var over = c.over + pill(COL(1).x, COL(1).y, 'a speech engine reads it', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'other symbols: dropped', 'mint', inA(lt, L[1] + .4), 'check');
      over += rail('Two habits: say what to do, and say why', 'mint', inA(lt, f(2, .45)));
      var pk = ride(c.r.pts, lt, .3, 1.3, 'mine') + loop(c.m.pts, lt, L[1] - .2, 99, 1.4, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    what: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, md = lt >= L[1];
      var p = D.Connect(Q.prompt, Q.llm, {}), o = D.Connect(Q.llm, Q.out, {});
      var rows = md ? [{ label: '# Rules' }, { label: '- **bold**' }, { label: '- *more*' }] : [{ label: 'role' }, { label: 'rules' }];
      var ents = D.Form({ x: Q.prompt.x, y: Q.prompt.y, title: 'Prompt', rows: rows, mat: 'purple', highlight: md && lt < L[2] }) +
        D.Model({ x: Q.llm.x, y: Q.llm.y, glow: true }) + D.Docs({ x: Q.out.x, y: Q.out.y, highlight: lt >= f(1, .5) });
      var over = name(Q.prompt, md ? 'Prompt: full of markdown' : 'Prompt', 'file') + name(Q.llm, 'The model') + name(Q.out, md ? 'Reply: markdown too' : 'Reply', 'file');
      over += pill(COL(0).x, COL(0).y, 'do not use markdown', 'danger', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, 'write in plain paragraphs', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'match the style you want', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'markdown in, markdown out', 'sand', inA(lt, f(1, .6)));
      over += rail('The model continues the style that it reads', 'violet', inA(lt, L[2] + .2));
      var pk = loop(p.pts, lt, .4, 99, 1.3, 'mine') + loop(o.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: p.svg + o.svg, ents: ents, packets: pk, over: over };
    },

    exact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[2];
      var a = D.Connect(R2.rule, R2.a, {}), b = D.Connect(R2.rule, R2.b, {});
      var rows = fix ? [{ label: '3 bullets', mark: 'ok' }, { label: '≤ 15 words', mark: 'ok' }] : [{ label: 'short' }];
      var ents = D.Form({ x: R2.rule.x, y: R2.rule.y, title: 'Rule', rows: rows, mat: 'purple', highlight: lt < L[1] || fix }) +
        D.Person({ x: R2.a.x, y: R2.a.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < f(1, .5) }) +
        D.Person({ x: R2.b.x, y: R2.b.y, role: 'customer', face: 'right', highlight: lt >= f(1, .5) && !fix });
      var over = name(R2.rule, 'The rule', 'file') + name(R2.a, 'Reader A', 'user') + name(R2.b, 'Reader B', 'user');
      over += rail('Short: for whom?', 'ink', inA(lt, L[0] + .3) * (fix ? 0 : 1));
      over += say(70, -76, fix ? 'short = 3 bullets, 15 words' : 'short = one line', 'person', 'bl', inA(lt, L[1] + .2), 220);
      over += say(90, 100, fix ? 'short = 3 bullets, 15 words' : 'short = a whole page', 'person', 'bl', inA(lt, f(1, .55)), 220);
      over += rail('One meaning for everyone', 'mint', inA(lt, L[2] + .3));
      var pk = ride(a.pts, lt, L[1] - .1, 1.3, 'msg', false, 'rect') + ride(b.pts, lt, f(1, .45), 1.3, 'msg', false, 'rect') +
        (fix ? ride(a.pts, lt, L[2] + .2, 1.3, 'mine') + ride(b.pts, lt, L[2] + .2, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    missing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, inv = lt >= L[1], fix = lt >= L[2];
      var p = D.Connect(Q.prompt, Q.llm, {}), o = D.Connect(Q.llm, Q.rc, {});
      var ents = D.Docs({ x: Q.prompt.x, y: Q.prompt.y, highlight: lt < f(0, .4) }) + D.Model({ x: Q.llm.x, y: Q.llm.y, glow: true, mat: inv && !fix ? 'orange' : 'blue' }) +
        D.Receipt({ x: Q.rc.x, y: Q.rc.y, lines: 2, total: fix ? 'unknown' : inv ? '$120.00' : '?', highlight: inv });
      var over = name(Q.prompt, 'Ticket: no amount', 'file') + name(Q.llm, 'The model') + name(Q.rc, 'Summary', 'file');
      over += rail('Pause, and make a guess', 'violet', inA(lt, f(0, .75)) * (inv ? 0 : 1), 1);
      over += pill(COL(2).x, COL(2).y, 'an invented amount', 'danger', inA(lt, L[1] + .4) * (fix ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'if no amount: write unknown', 'mint', inA(lt, f(2, .5)), 'check');
      over += rail('Plan for missing data', 'mint', inA(lt, L[2] + .3));
      var pk = loop(p.pts, lt, .4, 99, 1.3, 'req') + loop(o.pts, lt, 1, 99, 1.3, inv && !fix ? 'poison' : 'msg', false, 'rect');
      return { links: p.svg + o.svg, ents: ents, packets: pk, over: over };
    },

    calm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, loud = lt >= L[1] && lt < L[2], fix = lt >= L[2];
      var p = D.Connect(Q.prompt, Q.llm, {});
      var rows = fix ? [{ label: 'plain rule', mark: 'ok' }] : loud ? [{ label: 'CRITICAL', mark: 'bad' }, { label: 'you MUST' }] : [{ label: 'rule' }];
      var ents = D.Form({ x: Q.prompt.x, y: Q.prompt.y, title: 'System', rows: rows, mat: 'purple', highlight: loud || fix }) +
        D.Model({ x: Q.llm.x, y: Q.llm.y, glow: true, mat: loud ? 'orange' : 'blue', highlight: lt < L[1] }) +
        D.Gauge({ x: Q.gauge.x, y: Q.gauge.y, value: loud ? .97 : .5, highlight: loud });
      var over = name(Q.prompt, 'System prompt', 'file') + name(Q.llm, 'Newer Claude model') + name(Q.gauge, 'How hard it applies a rule');
      over += pill(COL(1).x, COL(1).y, 'follows the prompt closely', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(3).x, COL(3).y, 'CRITICAL: you MUST', 'danger', inA(lt, L[1] + .2) * (fix ? 0 : 1));
      over += pill(COL(4).x, COL(4).y, 'overdoes the rule', 'danger', inA(lt, f(1, .65)) * (fix ? 0 : 1));
      over += pill(COL(4).x, COL(4).y, 'a plain sentence is enough', 'mint', inA(lt, L[2] + .2), 'check');
      var pk = loop(p.pts, lt, .4, 99, 1.3, 'mine');
      return { links: p.svg, ents: ents, packets: pk, over: over };
    },

    clash: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, both = lt >= L[3], wins = lt >= f(3, .55);
      var a = D.Connect(F.r1, F.llm, {}), b = D.Connect(F.r2, F.llm, {});
      var ents = D.Form({ x: F.r1.x, y: F.r1.y, title: 'Rule 1', rows: [{ label: 'consent', mark: wins ? 'ok' : null }], mat: 'purple', highlight: (lt >= L[1] && lt < L[2]) || wins }) +
        D.Form({ x: F.r2.x, y: F.r2.y, title: 'Rule 2', rows: [{ label: 'book now' }], mat: 'purple', highlight: lt >= L[2] && lt < L[3] }) +
        D.Model({ x: F.llm.x, y: F.llm.y, glow: true, mat: both && !wins ? 'orange' : 'blue', highlight: both && !wins }) +
        fade(D.Coins({ x: F.coins.x, y: F.coins.y, stacks: [1 + Math.min(4, Math.floor(cl((lt - L[3]) / 3) * 5)), Math.min(5, Math.floor(cl((lt - L[3] - .8) / 3) * 6))], highlight: both && !wins }), inA(lt, L[3]));
      var over = name(F.r1, 'Rule 1', 'file') + name(F.r2, 'Rule 2', 'file') + name(F.llm, 'A reasoning model') + fade(name(F.coins, 'Thinking tokens'), inA(lt, L[3]));
      over += rail('Rules that fight each other', 'danger', inA(lt, L[0] + .2) * (wins ? 0 : 1));
      over += pill(COL(0).x, COL(0).y, 'OpenAI GPT-5 guide', 'plain', inA(lt, f(0, .6)), 'file');
      over += pill(COL(2).x, COL(2).y, 'never book without consent', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'book the earliest slot now', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(5).x, COL(5).y, 'tokens spent to satisfy both', 'danger', inA(lt, L[3] + .5));
      over += pill(COL(7).x, COL(7).y, 'say which rule wins', 'mint', inA(lt, f(3, .55)), 'check');
      over += rail('Rule 1 wins', 'mint', inA(lt, f(3, .6)));
      var pk = (lt >= L[1] ? loop(a.pts, lt, L[1] + .2, wins ? f(3, .55) + 2 : 99, 1.3, 'mine') : '') + (lt >= L[2] && !wins ? loop(b.pts, lt, L[2] + .2, 99, 1.3, 'req') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var rows = fix ? [{ label: 'do this', mark: 'ok' }, { label: 'why', mark: 'ok' }, { label: 'how much', mark: 'ok' }, { label: 'who wins', mark: 'ok' }] : [{ label: 'never …' }];
      var c = voice({ rows: rows, hiRules: true });
      var over = c.over + rail('Why did the rule fail?', 'ink', inA(lt, L[0] + .2) * (fix ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'what not to do, never why', 'danger', inA(lt, f(0, .7)) * (fix ? 0 : 1));
      over += rail('What to do, and why. How much. Which rule wins.', 'mint', inA(lt, L[1] + .2));
      over += rail('Next: old tricks to drop', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.r.pts, lt, .3, 99, 1.3, 'mine') + loop(c.m.pts, lt, 1, 99, 1.4, 'msg', false, 'rect');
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
