/* House 3D frames for "Building the list, and why the model stopped" (w03d2-loop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a parcel with a note from the driver: the note is the stop reason. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A list that you own', steps: 'Append, call, append', rules: 'Rules that keep the list valid', fail: 'When a call fails', parcel: 'A note from the driver',
    reasons: 'The stop reason', think: 'Models that think', moral: 'The moral' };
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

  // the core: the list -(V, 10)-> your code -(V, 12)-> the model
  var C = { led: G.ledger(-196, 98), app: G.app(-56, 28), model: G.model(112, -56) };
  function core(o) {
    var a = D.Connect(C.led, C.app, { heads: 'both' }), b = D.Connect(C.app, C.model, { heads: 'both', variant: o.cut ? 'cut' : 'solid' });
    var ents = D.Ledger({ x: C.led.x, y: C.led.y, rows: o.rows, fresh: o.fresh !== false, highlight: o.hiLed }) + D.App({ x: C.app.x, y: C.app.y, highlight: o.hiApp }) +
      D.Model({ x: C.model.x, y: C.model.y, mat: o.bad ? 'orange' : 'blue', highlight: o.hiModel, glow: !o.cut });
    var over = name(C.led, 'messages: the list', 'file') + name(C.app, 'Your code') + name(C.model, o.modelName || 'The model');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  // the parcel: the driver -(U, 12)-> the door; the note on its own spot
  var PC = { drv: G.person(-294, 7), door: G.person(-126, 91), note: G.form(-266, 147) };
  // models that think: the model -(V, 10)-> the max_tokens budget
  var TK = { model: G.model(-224, 84), bud: G.budget(56, -56, 16) };
  var NOTES = [['delivered in full', 'end_turn'], ['truck full: part stays behind', 'max_tokens'], ['stopped at your address', 'stop_sequence'], ['waiting for your signature', 'tool_use'], ['refused at the door', 'refusal']];

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = core({ rows: Math.min(6, 1 + Math.floor(lt / .9)), hiLed: lt < L[1] });
      var over = b.over + rail('Your code owns the list', 'ink', inA(lt, f(0, .5)) * (lt < L[1] ? 1 : 0));
      over += pill(C.model.x + 40, C.model.y - 66, '"Your bill is due on the 2"', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'cut off, yet it looks fine', 'danger', inA(lt, f(1, .3)));
      over += rail('How does your code know? Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      var pk = loop(b.b.pts, lt, .5, L[1], 1.3, 'req') + loop(b.b.pts, lt, L[1] + .2, 99, 1.3, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    steps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var s1 = f(1, .05), s2 = f(1, .4), s3 = f(1, .72), grow = lt >= L[2] ? Math.floor((lt - L[2]) / 1.6) : 0;
      var rows = 4 + (lt >= s1 + 1.2 ? 1 : 0) + (lt >= s3 + 2 ? 1 : 0) + 2 * grow;
      var b = core({ rows: Math.min(12, rows), hiLed: lt >= s1 && lt < s2 || lt >= s3, hiApp: lt >= s2 && lt < s3, hiModel: lt >= s2 && lt < s3 });
      var over = b.over + rail('Each turn runs the same three steps', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, '1. append the user message', 'plain', inA(lt, s1));
      over += pill(COL(2).x, COL(2).y, '2. call with the whole list', 'violet', inA(lt, s2));
      over += pill(COL(3).x, COL(3).y, '3. append the reply', 'mint', inA(lt, s3));
      over += rail('Append, call, append: the list grows by two', 'mint', inA(lt, L[2] + .2));
      var pk = ride(b.a.pts, lt, s1, 1.2, 'write', true, 'rect') + ride(b.a.pts, lt, s2 - .2, 1, 'msg', false, 'rect') + ride(b.b.pts, lt, s2 + .8, 1.2, 'msg', false, 'rect') +
        ride(b.b.pts, lt, s3 - .3, 1.2, 'back', true) + ride(b.a.pts, lt, s3 + .9, 1.2, 'write', true, 'rect') +
        (lt >= L[2] ? loop(b.b.pts, lt, L[2] + .3, 99, 1.2, 'req') + loop(b.b.pts, lt, L[2] + 1, 99, 1.2, 'back', true) : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var pre = lt >= L[2], bad = lt >= L[3];
      var b = core({ rows: 5, fresh: pre, hiLed: pre && !bad, bad: bad, hiModel: bad, modelName: 'Claude' });
      var T = [['user', 'plain'], ['assistant', 'mint'], ['user', 'plain'], ['assistant', 'mint'], ['user: the turn it answers', 'plain']];
      var over = b.over;
      T.forEach(function (t, i) { over += pill(-290, -112 + 30 * i, t[0], i === 4 && lt >= L[1] ? 'violet' : t[1], inA(lt, f(0, .3 + .1 * i))); });
      over += rail('Start with user. Alternate. End with user.', 'ink', inA(lt, L[0] + .3) * (pre ? 0 : 1));
      if (pre) {
        over += pill(-290, 38, 'assistant: "Sure, the fee is..."', 'danger', inA(lt, L[2] + .2));
        over += rail('Prefill: you write the start of the reply', 'sand', inA(lt, L[2] + .2) * (bad ? 0 : 1));
      }
      over += pill(C.model.x + 30, C.model.y - 66, 'Claude 4.6 and later: error 400', 'danger', inA(lt, L[3] + .3));
      var pk = (bad ? ride(b.b.pts, lt, L[3] + .1, 1.4, 'poison', false, 'rect') : loop(b.b.pts, lt, .6, L[2], 1.3, 'msg', false, 'rect'));
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    fail: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var rm = lt >= f(1, .55), help = lt >= L[3];
      var b = core({ rows: rm ? 4 : 5, cut: lt < L[2], hiLed: lt >= L[1] && lt < L[2] });
      var over = b.over + pill(C.model.x + 30, C.model.y - 66, 'the call fails', 'danger', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(C.led.x - 20, C.led.y - 60, rm ? 'removed' : 'the new user message', rm ? 'mint' : 'sand', inA(lt, f(0, .35)), rm ? 'check' : null);
      over += rail('Keep it? Pause, and make a guess.', 'violet', inA(lt, f(0, .6)) * (lt < L[1] ? 1 : 0), 1);
      over += rail('A question that never got an answer: remove it', 'ink', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += rail('Keep the history append only', 'ink', inA(lt, L[2] + .2) * (help ? 0 : 1));
      over += pill(COL(4).x, COL(4).y, 'changed thinking block: rejected', 'danger', inA(lt, f(2, .45)) * (help ? 0 : 1));
      if (help) {
        over += rail('llm.py stores only the text of each reply', 'mint', inA(lt, L[3] + .2));
        over += pill(COL(4).x, COL(4).y, 'thinking blocks: dropped', 'sand', inA(lt, f(3, .3)));
        over += pill(COL(5).x, COL(5).y, 'one list for every provider', 'mint', inA(lt, f(3, .65)), 'check');
      }
      var pk = lt < L[2] ? ride(b.b.pts, lt, L[0] + .2, 1.6, 'req') : loop(b.b.pts, lt, L[2] + .3, 99, 1.3, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    parcel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var map = lt >= L[2], brk = lt >= L[3];
      var l = D.Connect(PC.drv, PC.door, { heads: 'end' });
      var ents = D.Person({ x: PC.drv.x, y: PC.drv.y, role: 'agent', face: 'right', highlight: lt < L[1] }) + D.Person({ x: PC.door.x, y: PC.door.y, role: 'customer', face: 'left', highlight: brk }) +
        D.Form({ x: PC.note.x, y: PC.note.y, title: 'note', rows: [{}, {}], mat: 'yellow', highlight: lt >= L[0] + 1 && lt < L[2] });
      var over = name(PC.drv, 'The driver') + name(PC.door, 'You') + P({ x: PC.note.x + 96, y: PC.note.y + 36, text: map ? 'the note = stop_reason' : 'a short note', tone: map ? 'violet' : 'plain' });
      var k = lt >= L[1] ? Math.min(4, Math.floor((lt - L[1]) / ((E[1] - L[1]) / 5))) : -1;
      NOTES.forEach(function (n, i) {
        over += pill(140, -100 + 38 * i, n[0], i === k && !map ? 'sand' : 'plain', inA(lt, L[1] + i * (E[1] - L[1]) / 5));
        over += pill(330, -100 + 38 * i, n[1], 'violet', inA(lt, L[2] + .5 + i * (E[2] - L[2] - .5) / 6));
      });
      if (brk) {
        over += rail('The picture breaks on cost', 'sand', inA(lt, L[3]));
        over += pill(140, 108, 'a refused parcel: free', 'mint', inA(lt, f(3, .3)));
        over += pill(140, 142, 'a refusal: you still pay', 'danger', inA(lt, f(3, .6)));
      }
      var pk = loop(l.pts, lt, L[0] + .3, 99, 1.6, 'heavy');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    reasons: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[4] ? 4 : lt >= f(3, .5) ? 3 : lt >= L[3] ? 2 : lt >= L[2] ? 1 : lt >= L[1] ? 0 : -1;
      var b = core({ rows: 6, bad: k === 1 || k === 4, hiApp: k < 0, modelName: 'Claude' });
      var over = b.over + rail('stop_reason: why the model stopped writing', 'ink', inA(lt, L[0] + .3));
      var TONE = ['mint', 'danger', 'plain', 'violet', 'danger'], SAY = ['finished', 'cut off', 'your stop string', 'run a tool', 'declined, still billed'];
      NOTES.forEach(function (n, i) {
        var on = i === k || (i === 3 && k === 3) || (i === 2 && k === 3);
        over += pill(COL(i).x + 8, COL(i).y, n[1] + ': ' + SAY[i], on ? TONE[i] : 'plain', inA(lt, i === 3 ? f(3, .5) : L[Math.min(4, i + 1)] + .1));
      });
      var pk = loop(b.b.pts, lt, .4, 99, 1.3, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    think: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var oa = lt >= L[2], small = lt >= L[1];
      var l = D.Connect(TK.model, TK.bud, { heads: 'end' });
      var parts = small ? [{ n: 16, label: 'thinking', mat: 'purple' }] : [{ n: 10, label: 'thinking', mat: 'purple' }, { n: 6, label: 'visible text', mat: 'green' }];
      var ents = D.Model({ x: TK.model.x, y: TK.model.y, glow: true, highlight: lt < L[1] }) + D.Budget({ x: TK.bud.x, y: TK.bud.y, cap: 16, parts: parts, highlight: small && !oa });
      var over = name(TK.model, oa ? 'OpenAI reasoning model' : 'A model that thinks') + P({ x: TK.bud.x + 10, y: TK.bud.y + 80, text: oa ? 'max_output_tokens' : 'max_tokens: one cap', tone: 'violet' });
      over += rail('The cap covers thinking plus visible text', 'ink', inA(lt, L[0] + .3) * (small ? 0 : 1));
      over += rail('Thinking is billed output, and can use up the cap', 'sand', inA(lt, L[1] + .2) * (oa ? 0 : 1));
      over += pill(TK.bud.x + 150, TK.bud.y + 40, small ? 'no room left for the answer' : 'thinking is billed too', small ? 'danger' : 'plain', inA(lt, f(0, .6)));
      if (oa) {
        over += rail('The same trap at OpenAI', 'ink', inA(lt, L[2] + .2));
        over += pill(COL(4).x, COL(4).y + 20, 'status: "incomplete"', 'danger', inA(lt, f(2, .4)));
        over += pill(COL(5).x, COL(5).y + 20, 'you pay, and get no answer', 'danger', inA(lt, f(2, .75)));
        over += pill(COL(6).x - 20, COL(6).y + 30, 'reserve 25,000 tokens to experiment', 'mint', inA(lt, L[3] + .2), 'check');
        over += pill(COL(7).x, COL(7).y + 30, 'output_text, never by position', 'mint', inA(lt, f(3, .7)), 'check');
      }
      var pk = loop(l.pts, lt, .5, 99, 1.4, 'mine');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var b = core({ rows: 8, hiApp: true });
      var over = b.over + rail('Append, call, append', 'ink', inA(lt, L[0] + .2));
      over += rail('Read the stop reason before you trust the text', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(C.model.x + 40, C.model.y - 66, 'stop_reason: end_turn', 'mint', inA(lt, L[1] + .5), 'check');
      var pk = loop(b.a.pts, lt, .4, 99, 1.2, 'write', true, 'rect') + loop(b.b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(b.b.pts, lt, 1.6, 99, 1.3, 'back', true);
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
