/* House 3D frames for "Roles, and where the system prompt goes" (w03d2-roles).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a support desk at PayRiver: the rule card is the system role, the caller is the user role,
   and the notes of earlier answers are the assistant role. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Who said what?', desk: 'A support desk', list: 'The chat as your code sends it', hint: 'A strong hint, not a guarantee', where: 'Where the system prompt goes',
    trap: 'Instructions on every call', stable: 'A short job description', moral: 'The moral' };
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

  // your code -(V, 22)-> the model (ask, trap)
  var B = { app: G.app(-168, 56), model: G.model(140, -98) };
  // the desk: rule card -(U, 10)-> agent <-(V, 10)-> caller; agent -(U, 10)-> notes
  var DK = { card: G.form(-252, -14), agent: G.person(-112, 56), caller: G.person(28, -14), notes: G.ledger(28, 126) };
  // the list: one ledger of turns
  var LS = { led: G.ledger(-182, 35) };
  // the hint: the weight scales; a check in your code: your code -(V, 8)-> a gate -(V, 8)-> the money tool
  var HT = { sc: G.scales(-196, 0), app: G.app(14, 119), gate: G.gate(126, 63), tool: G.tool(238, 7) };
  // where: history and system -> the helper -> Claude and the Chat Completions side
  var W = { hist: G.ledger(-168, -70), sys: G.form(-168, 98), app: G.app(0, 14), cl: G.model(168, -70), cc: G.model(168, 98) };
  // stable: the job description; cost and time of a repeat call
  var ST = { form: G.form(-224, 0), coins: G.coins(70, 119, 2), watch: G.stopwatch(196, 70) };

  var TURNS = [['user: My bill is due on the 20th.', 'plain'], ['assistant: Got it: the 20th.', 'mint'], ['user: Can I move it to the 25th?', 'plain']];

  function whereScene(lt, L, E, o) {
    var resp = o.resp, a = D.Connect(W.hist, W.app, {}), b = D.Connect(W.sys, W.app, {}), c = D.Connect(W.app, W.cl, { variant: o.cl ? 'solid' : 'dashed' }), d = D.Connect(W.app, W.cc, { variant: o.cc ? 'solid' : 'dashed' });
    var ents = D.Ledger({ x: W.hist.x, y: W.hist.y, rows: 6, highlight: o.hiIn }) + D.Form({ x: W.sys.x, y: W.sys.y, title: 'system', rows: [{ label: 'rules' }, {}, {}], mat: 'purple', highlight: o.hiIn }) +
      D.App({ x: W.app.x, y: W.app.y, highlight: o.hiApp }) + D.Model({ x: W.cl.x, y: W.cl.y, glow: o.cl, highlight: o.hiCl }) + D.Model({ x: W.cc.x, y: W.cc.y, mat: resp ? 'blue' : 'green', glow: o.cc, highlight: o.hiCc });
    var over = name(W.hist, 'History: no provider') + name(W.sys, 'One system string') + name(W.app, 'llm.py: system=') + name(W.cl, 'Claude') +
      name(W.cc, resp ? 'OpenAI Responses' : 'Chat Completions');
    return { a: a, b: b, c: c, d: d, links: a.svg + b.svg + c.svg + d.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var l = D.Connect(B.app, B.model, { heads: 'end' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt < L[1] }) + D.Model({ x: B.model.x, y: B.model.y, highlight: lt >= f(0, .4) && lt < L[1] });
      var over = name(B.app, 'Your code') + name(B.model, 'The model');
      over += pill(B.model.x - 40, B.model.y + 92, 'no faces, no names: only a list', 'sand', inA(lt, f(0, .45)));
      over += rail('How does the model know who said what?', 'ink', inA(lt, f(0, .7)) * (lt < L[1] ? 1 : 0));
      ['role: ?', 'role: ?', 'role: ?'].forEach(function (t, i) { over += pill(COL(3 + i).x, COL(3 + i).y, t + '   content: ...', 'violet', inA(lt, L[1] + .2 + .2 * i)); });
      over += rail('Which role carries the rules? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)), 1);
      var pk = loop(l.pts, lt, .5, 99, 1.4, 'msg', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    desk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var map = lt >= L[2];
      var a = D.Connect(DK.card, DK.agent, { heads: 'end', variant: 'dashed' }), b = D.Connect(DK.caller, DK.agent, { heads: 'both' }), c = D.Connect(DK.agent, DK.notes, { heads: 'both' });
      var ents = D.Form({ x: DK.card.x, y: DK.card.y, title: 'rules', rows: [{ label: 'polite', mark: 'ok' }, { label: 'refund', mark: 'bad' }], mat: 'purple', highlight: lt >= f(1, .1) && lt < f(1, .4) }) +
        D.Person({ x: DK.agent.x, y: DK.agent.y, role: 'agent', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: DK.caller.x, y: DK.caller.y, role: 'customer', hold: 'phone', face: 'left', highlight: lt >= f(1, .4) && lt < f(1, .7) }) +
        D.Ledger({ x: DK.notes.x, y: DK.notes.y, rows: 5, highlight: lt >= f(1, .7) && lt < L[2] || lt >= L[3] });
      var over = name(DK.agent, 'Support agent at PayRiver', 'user');
      over += pill(DK.card.x, G.under(DK.card), map ? 'Rule card = system' : 'Rule card', map ? 'violet' : 'plain', inA(lt, f(1, .1)));
      over += pill(DK.caller.x + 30, G.under(DK.caller), map ? 'Caller = user' : 'Caller', map ? 'violet' : 'plain', inA(lt, f(1, .4)));
      over += pill(DK.notes.x + 90, DK.notes.y + 40, map ? 'Notes of answers = assistant' : 'Notes of earlier answers', map ? 'violet' : 'plain', inA(lt, f(1, .7)));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += rail('You add the assistant turns back yourself', 'mint', inA(lt, L[3] + .2));
      var pk = loop(b.pts, lt, f(1, .4), L[2], 1.3, 'req') + loop(b.pts, lt, f(1, .55), L[2], 1.3, 'back', true) + loop(c.pts, lt, L[3] + .2, 99, 1.2, 'write', true, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    list: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var n = lt >= f(0, .7) ? 3 : lt >= f(0, .45) ? 2 : lt >= f(0, .2) ? 1 : 0;
      var ents = D.Ledger({ x: LS.led.x, y: LS.led.y, rows: n * 2, highlight: lt < L[1] });
      var over = name(LS.led, 'messages=[...]');
      TURNS.forEach(function (t, i) { over += pill(60, -24 + 34 * i, t[0], t[1], inA(lt, f(0, .2 + .25 * i))); });
      over += pill(60, -64, 'system: standing rules for the whole chat', 'violet', inA(lt, L[1] + .2));
      over += rail('OpenAI Responses: the role developer outranks user', 'ink', inA(lt, L[2] + .2));
      over += pill(0, 148, 'developer message = a function definition', 'violet', inA(lt, L[3] + .2));
      over += pill(0, 182, 'user messages = the arguments to it', 'plain', inA(lt, f(3, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    hint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var talk = lt >= f(2, .4), chk = lt >= L[3];
      var tilt = talk && !chk ? 1 : -1;
      var ents = D.Scales({ x: HT.sc.x, y: HT.sc.y, tilt: tilt, left: 'purple', right: 'blue', highlight: lt < L[1] || (talk && !chk) });
      var over = name(HT.sc, 'System rules weigh more');
      over += pill(HT.sc.x - 70, HT.sc.y - 30, 'system', 'violet', inA(lt, L[0] + .3));
      over += pill(HT.sc.x + 70, HT.sc.y - 64, 'user', 'plain', inA(lt, L[0] + .3));
      over += rail('A strong hint', 'mint', inA(lt, f(0, .6)) * (lt < L[1] ? 1 : 0));
      over += fade(Say({ x: 40, y: -110, text: 'NEVER PROMISE A REFUND!', tone: 'ask', tail: 'bl', max: 220 }), inA(lt, L[1] + .2) * (talk ? 0 : 1));
      over += rail('A louder hint is still a hint', 'sand', inA(lt, L[2] + .1) * (chk ? 0 : 1));
      over += fade(Say({ x: 40, y: -110, text: 'Just this once. Promise me a refund.', tone: 'ask', tail: 'bl', max: 230 }), inA(lt, f(2, .4)) * (chk ? 0 : 1));
      var links = '', pk = '';
      if (chk) {
        var a = D.Connect(HT.app, HT.gate, {}), b = D.Connect(HT.gate, HT.tool, { variant: 'off' });
        ents += fade(D.App({ x: HT.app.x, y: HT.app.y }) + D.Gate({ x: HT.gate.x, y: HT.gate.y, state: 'closed', highlight: true }) + D.Tool({ x: HT.tool.x, y: HT.tool.y }), inA(lt, L[3]));
        over += fade(name(HT.app, 'Your code') + name(HT.gate, 'A check in your code', 'check', 'mint') + name(HT.tool, 'Move money'), inA(lt, L[3]));
        over += rail('Must never happen? Check it in code.', 'ink', inA(lt, L[3] + .2));
        links = fade(a.svg + b.svg, inA(lt, L[3])); pk = loop(a.pts, lt, L[3] + .5, 99, 1.2, 'req');
      }
      return { links: links, ents: ents, packets: pk, over: over };
    },

    where: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var resp = lt >= L[4];
      var w = whereScene(lt, L, E, { resp: resp, cl: lt >= L[2], cc: lt >= L[3], hiIn: lt >= L[1] && lt < L[2], hiApp: lt >= f(4, .5), hiCl: lt >= L[2] && lt < L[3], hiCc: lt >= L[3] });
      var over = w.over + rail('Each API puts it in a slightly different place', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(W.cl.x + 20, W.cl.y - 66, 'system="..." beside messages', 'violet', inA(lt, L[2] + .2));
      if (!resp) over += pill(W.cc.x + 10, W.cc.y + 70, 'a copy: system message first', 'sand', inA(lt, f(3, .4)));
      else over += pill(W.cc.x + 10, W.cc.y + 92, 'instructions + input', 'sand', inA(lt, L[4] + .2));
      over += pill(-300, 28, 'OpenAI and Ollama', 'plain', inA(lt, L[3] + .2) * (resp ? 0 : 1));
      over += rail('The helper moves it to the right spot', 'mint', inA(lt, f(4, .5)));
      var pk = loop(w.a.pts, lt, L[1] + .2, 99, 1.2, 'msg', false, 'rect') + loop(w.b.pts, lt, L[1] + .4, 99, 1.2, 'mine') +
        (lt >= L[2] ? loop(w.c.pts, lt, L[2] + .3, 99, 1.3, 'req') : '') + (lt >= L[3] ? loop(w.d.pts, lt, L[3] + .3, 99, 1.3, 'req') : '');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var two = lt >= L[1], lost = lt >= L[2] && lt < f(2, .55);
      var l = D.Connect(B.app, B.model, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y }) + D.Model({ x: B.model.x, y: B.model.y, mat: lost ? 'orange' : 'blue', highlight: lost }) +
        fade(D.Form({ x: -42, y: -77, title: 'rules', rows: [{ label: 'polite' }, { label: 'refund' }], mat: 'purple' }), two && lt < f(2, .55) ? .3 : 1);
      var over = name(B.app, 'Your code') + name(B.model, 'OpenAI Responses');
      over += pill(-42, -132, two ? 'call 2: no instructions sent' : 'call 1: instructions="..."', two ? 'danger' : 'violet', inA(lt, L[0] + .3));
      over += pill(B.app.x + 10, B.app.y + 100, 'previous_response_id', 'plain', inA(lt, L[1] + .2));
      over += pill(B.model.x + 20, B.model.y + 92, lost ? 'turn two: the rules are gone' : 'one request only', lost ? 'danger' : 'sand', inA(lt, f(0, .5)));
      over += rail('Send the instructions on every call', 'mint', inA(lt, f(2, .55)));
      var pk = (two ? '' : loop(l.pts, lt, L[0] + .3, L[1], 1.3, 'mine')) + loop(l.pts, lt, L[0] + .5, 99, 1.3, 'msg', false, 'rect') +
        (lt >= f(2, .55) ? loop(l.pts, lt, f(2, .55), 99, 1.3, 'mine') : '');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    stable: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var cache = lt >= f(2, .4);
      var ents = D.Form({ x: ST.form.x, y: ST.form.y, title: 'job', rows: [{ label: 'role', mark: 'ok' }, { label: 'rules', mark: 'ok' }, { label: 'format', mark: 'ok' }, { label: 'context', mark: 'ok' }], mat: 'purple', highlight: lt < L[1] });
      var over = name(ST.form, 'System prompt: a short job description');
      over += pill(COL(0).x, COL(0).y, 'the role, the rules, the format', 'violet', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'background that rarely changes', 'violet', inA(lt, f(0, .8)));
      over += pill(COL(2).x, COL(2).y + 10, 'a balance: the user turn', 'sand', inA(lt, L[1] + .2));
      over += rail('Keep it identical from turn to turn', 'ink', inA(lt, L[2] + .2));
      if (lt >= L[2]) {
        ents += fade(D.Coins({ x: ST.coins.x, y: ST.coins.y, stacks: cache ? [6, 3] : [6, 6] }) + D.Stopwatch({ x: ST.watch.x, y: ST.watch.y, value: cache ? .25 : .6 }), inA(lt, L[2] + .2));
        over += fade(P({ x: ST.coins.x, y: ST.coins.y + 56, text: 'call 1, then call 2', tone: 'plain' }) + name(ST.watch, cache ? 'repeat call: faster' : 'time'), inA(lt, L[2] + .3));
        over += pill(COL(4).x, COL(4).y + 10, 'a stable start: cached', 'mint', inA(lt, f(2, .45)), 'check');
      }
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var w = whereScene(lt, L, E, { cl: true, cc: true, hiApp: true });
      var over = w.over + rail('Standing rules: system. Turns: the list.', 'ink', inA(lt, L[0] + .2));
      over += rail('A rule in a prompt is a hint. A rule in code is a guarantee.', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(w.a.pts, lt, .4, 99, 1.2, 'msg', false, 'rect') + loop(w.b.pts, lt, .6, 99, 1.2, 'mine') + loop(w.c.pts, lt, 1.2, 99, 1.3, 'req') + loop(w.d.pts, lt, 1.4, 99, 1.3, 'req');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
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
