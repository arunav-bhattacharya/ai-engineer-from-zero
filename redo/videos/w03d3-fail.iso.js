/* House 3D frames for "When a stream fails after HTTP 200" (w03d3-fail).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the phone call of "Why stream: time to first token", called back after the line drops. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Is HTTP 200 safe?', late: 'A failure after 200', already: 'Two things already true', except: 'Which except runs?', phone: 'The line drops',
    choose: 'What did the user see?', example: 'Our broken stream', rules: 'Rules for any recovery', moral: 'The moral' };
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

  // the stream: Claude -(V, 12)-> your code -(V, 12)-> the user's screen, all on one V line
  var F = { model: G.model(140, -84), app: G.app(-28, 0), who: G.person(-196, 84) };
  function stream(o) {
    var a = D.Connect(F.model, F.app, { heads: 'end', variant: o.cut ? 'cut' : 'solid' }), b = D.Connect(F.app, F.who, { heads: 'end' });
    var ents = D.Model({ x: F.model.x, y: F.model.y, mat: o.bad ? 'orange' : 'blue', glow: !o.cut, highlight: o.hiModel }) + D.App({ x: F.app.x, y: F.app.y, highlight: o.hiApp }) +
      D.Person({ x: F.who.x, y: F.who.y, role: 'customer', hold: 'laptop', face: 'right', highlight: o.hiWho });
    var over = name(F.model, 'Claude') + name(F.app, 'Your code') + name(F.who, 'The user');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  var HALF = 'Your late fee is waived if you pa';   // 33 characters, cut off
  // the phone call: you -(U, 12)-> the other person; your notes of the call
  var PH = { you: G.person(-252, -14), them: G.person(-84, 70), notes: G.ledger(-252, 140) };
  // the choice: one signpost with three roads
  var CH = { post: G.signpost(-140, -14) };
  // the history gate: your code -(U, 8)-> a check -(U, 8)-> the history
  var HG = { app: G.app(-196, 14), gate: G.gate(-84, 70), led: G.ledger(28, 126) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = stream({ hiApp: lt < L[1] });
      var over = b.over + rail('A normal call: one answer, at one moment', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += pill(F.app.x + 10, F.app.y - 66, 'HTTP 200', 'mint', inA(lt, L[1] + .2), 'check');
      over += rail('Is the reply safe now? Pause, and make a guess.', 'violet', inA(lt, f(1, .5)), 1);
      var pk = loop(b.a.pts, lt, L[1] + .3, 99, .9, 'msg', false, 'rect');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    late: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var err = lt >= f(1, .3);
      var b = stream({ bad: err, hiModel: err });
      var over = b.over + pill(F.app.x + 10, F.app.y - 66, 'HTTP 200 first', 'mint', 1, 'check');
      over += rail('200 first. Then the events.', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('A failure can arrive later, mid-reply', 'sand', inA(lt, L[1] + .2));
      over += pill(F.who.x + 20, F.who.y - 64, err ? 'Your late fee is' : 'Your late', 'plain', inA(lt, .6));
      if (err) over += pill(COL(1).x, COL(1).y, 'event: error', 'danger', inA(lt, f(1, .3)));
      over += pill(COL(2).x, COL(2).y, 'overloaded_error', 'danger', inA(lt, L[2] + .2));
      over += pill(COL(3).x, COL(3).y, 'a normal call: 529', 'sand', inA(lt, f(2, .6)));
      var pk = (err ? ride(b.a.pts, lt, f(1, .3), 1.4, 'poison') : loop(b.a.pts, lt, .3, 99, .9, 'msg', false, 'rect')) + loop(b.b.pts, lt, .6, f(1, .3) + .9, .9, 'msg', false, 'rect');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    already: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = stream({ bad: true, hiApp: lt >= L[1] && lt < L[2], hiWho: lt >= L[2] });
      var over = b.over + rail('By then, two things are already true', 'ink', inA(lt, L[0] + .2));
      over += pill(F.app.x + 10, F.app.y - 66, 'SDK retries: never start', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(1).x, COL(1).y, 'the HTTP layer said: success', 'sand', inA(lt, f(1, .5)));
      over += pill(F.who.x + 20, F.who.y - 64, HALF, 'plain', inA(lt, L[2] + .2));
      over += pill(F.who.x + 10, F.who.y + 96, 'halfway through an answer', 'danger', inA(lt, f(2, .5)));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },

    except: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var b = stream({ bad: true, hiApp: true });
      var over = b.over;
      over += pill(COL(0).x - 20, COL(0).y, 'except anthropic.OverloadedError:', k >= 1 ? 'danger' : 'violet', inA(lt, L[0] + .3));
      over += rail('Does it run? Pause, and make a guess.', 'violet', inA(lt, f(0, .55)) * (lt < L[1] ? 1 : 0), 1);
      over += pill(COL(1).x - 20, COL(1).y, 'never runs', 'danger', inA(lt, L[1] + .2));
      over += pill(COL(2).x - 20, COL(2).y + 10, 'a plain APIStatusError', 'sand', inA(lt, f(1, .55)));
      over += pill(COL(3).x - 20, COL(3).y + 10, 'e.status_code == 200', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(4).x - 20, COL(4).y + 10, 'e.body: "overloaded_error"', 'violet', inA(lt, f(2, .6)));
      over += pill(COL(6).x - 20, COL(6).y, 'except anthropic.APIStatusError as e:', 'mint', inA(lt, L[3] + .2), 'check');
      return { links: b.links, ents: b.ents, packets: ride(b.a.pts, lt, .4, 1.4, 'poison'), over: over };
    },

    phone: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var drop = lt >= f(0, .55), back = lt >= L[1] && lt < L[2], brk = lt >= L[2];
      var l = D.Connect(PH.you, PH.them, { heads: 'both', variant: drop && !back ? 'cut' : 'solid' });
      var ents = D.Person({ x: PH.you.x, y: PH.you.y, role: 'person', hold: 'phone', face: 'right', highlight: back }) + D.Person({ x: PH.them.x, y: PH.them.y, role: 'customer', hold: 'phone', face: 'left' });
      var over = name(PH.you, 'You') + name(PH.them, 'The other person');
      over += fade(Say({ x: -40, y: -60, text: drop ? 'So the fee is...' : 'So the fee is waived if...', tone: 'ask', tail: 'bl', max: 200 }), inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      if (back) over += fade(Say({ x: -40, y: -60, text: 'Where were we? The fee...', tone: 'ask', tail: 'bl', max: 200 }), inA(lt, L[1] + .2));
      over += pill(COL(0).x, COL(0).y, 'both of you remember', 'mint', inA(lt, f(1, .5)) * (brk ? 0 : 1));
      if (brk) {
        over += rail('The picture breaks: a stream has no built-in resume', 'sand', inA(lt, L[2]));
        ents += fade(D.Ledger({ x: PH.notes.x, y: PH.notes.y, rows: 3, highlight: lt >= L[3] }), inA(lt, L[3]));
        over += fade(name(PH.notes, 'The text that you saved', 'file'), inA(lt, L[3]));
        over += pill(COL(1).x, COL(1).y, 'restart the call', 'plain', inA(lt, f(3, .25)));
        over += pill(COL(2).x, COL(2).y, 'or ask it to continue', 'mint', inA(lt, f(3, .55)));
      }
      var pk = drop && !back ? '' : loop(l.pts, lt, .4, 99, 1.3, back ? 'req' : 'msg', false, back ? null : 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    choose: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[3] ? 2 : lt >= L[2] ? 1 : lt >= L[1] ? 0 : -1;
      var ents = D.Signpost({ x: CH.post.x, y: CH.post.y, arms: [{ dir: 'V', label: 'retry', on: k === 0 }, { dir: '-U', label: 'restart', on: k === 1 }, { dir: 'U', label: 'continue', on: k === 2 }], highlight: k < 0 });
      var over = name(CH.post, 'What did the user see?');
      over += rail('It depends on what the user already saw', 'ink', inA(lt, L[0] + .3) * (k < 0 ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'nothing shown: retry the call', k === 0 ? 'mint' : 'plain', inA(lt, L[1] + .2));
      over += pill(COL(1).x, COL(1).y, 'some text: clear and restart', k === 1 ? 'mint' : 'plain', inA(lt, L[2] + .2));
      over += pill(COL(2).x, COL(2).y, 'or keep it, marked: cut off', k === 1 ? 'sand' : 'plain', inA(lt, f(2, .6)));
      over += pill(COL(3).x, COL(3).y + 10, 'keep it: ask Claude to continue', k === 2 ? 'mint' : 'plain', inA(lt, L[3] + .2));
      if (k === 2) over += pill(0, 168, '"...ended with [the text so far]. Continue from where you left off."', 'violet', inA(lt, f(3, .45)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    example: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var retry = lt >= L[1] && lt < L[2], safe = lt >= L[2];
      var b = stream({ hiWho: retry });
      var over = b.over + pill(F.who.x + 20, F.who.y - 98, HALF, safe ? 'sand' : 'plain', 1);
      over += pill(F.who.x + 20, F.who.y - 64, '33 characters on screen', 'plain', inA(lt, f(0, .4)) * (retry || safe ? 0 : 1));
      if (retry) over += pill(F.who.x + 20, F.who.y - 64, 'Late fees can be removed when...', 'danger', inA(lt, L[1] + .3));
      if (retry) over += rail('A silent retry: a second, different answer', 'sand', inA(lt, L[1] + .2));
      if (safe) {
        over += pill(F.who.x + 20, F.who.y - 64, 'marked: cut off', 'sand', inA(lt, L[2] + .2));
        over += rail('Mark it cut off. Keep it out of the history.', 'mint', inA(lt, L[2] + .2));
        over += pill(COL(1).x, COL(1).y, 'then restart', 'plain', inA(lt, f(2, .55)));
        over += pill(COL(2).x, COL(2).y, 'or continue from the saved text', 'mint', inA(lt, f(2, .75)), 'check');
      }
      var pk = retry ? loop(b.b.pts, lt, L[1] + .2, 99, 1, 'msg', false, 'rect') + loop(b.a.pts, lt, L[1], 99, 1, 'msg', false, 'rect') : '';
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var fin = lt >= L[3];
      var a = D.Connect(HG.app, HG.gate, {}), c = D.Connect(HG.gate, HG.led, { variant: fin && lt >= f(3, .6) ? 'solid' : 'off' });
      var ents = D.App({ x: HG.app.x, y: HG.app.y }) + D.Gate({ x: HG.gate.x, y: HG.gate.y, state: fin && lt >= f(3, .6) ? 'open' : 'closed', highlight: fin }) + D.Ledger({ x: HG.led.x, y: HG.led.y, rows: 4 });
      var over = name(HG.app, 'Your code') + name(HG.gate, 'Final event?') + name(HG.led, 'The history', 'file');
      over += rail('Rules for any recovery', 'ink', inA(lt, L[0] + .2) * (fin ? 0 : 1));
      over += pill(COL(0).x, COL(0).y, 'no prefill to continue', 'danger', inA(lt, L[1] + .2));
      over += pill(COL(1).x, COL(1).y, 'Claude 4.6 and later: rejected', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(2).x, COL(2).y + 10, 'tool use, thinking: restart', 'sand', inA(lt, L[2] + .2));
      over += rail('Save only after the final event', 'mint', inA(lt, L[3] + .2));
      over += pill(COL(4).x, COL(4).y + 10, 'Claude: message_stop', 'violet', inA(lt, f(3, .55)));
      over += pill(COL(5).x, COL(5).y + 10, 'OpenAI: response.completed', 'violet', inA(lt, f(3, .75)));
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'msg', false, 'rect') + (fin && lt >= f(3, .6) ? loop(c.pts, lt, f(3, .6), 99, 1.2, 'write', false, 'rect') : '');
      return { links: a.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var b = stream({ hiApp: true });
      var over = b.over + rail('For a stream, 200 is not success', 'ink', inA(lt, L[0] + .2));
      over += rail('Save the reply only after the final event', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(F.app.x + 10, F.app.y - 66, 'message_stop: now save it', 'mint', inA(lt, L[1] + .5), 'check');
      var pk = loop(b.a.pts, lt, .4, 99, .9, 'msg', false, 'rect') + loop(b.b.pts, lt, .8, 99, .9, 'msg', false, 'rect');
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
