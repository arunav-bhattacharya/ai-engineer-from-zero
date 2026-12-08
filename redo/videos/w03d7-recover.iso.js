/* House 3D frames for "A turn that breaks, then recovers" (w03d7-recover).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The layouts match the first video: the chat loop, and the switchboard for the hang-up. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Turn nine breaks', trace: 'Step by step', pop: 'Remove the question', again: 'The user asks again', rules: 'Two rules on an error',
    hangup: 'The caller hangs up', providers: 'Two provider details', trim: 'Trimming moves the prefix', moral: 'The moral' };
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
  function words(pts, lt, t0, t1, gap) { var s = ''; for (var t = t0; t <= Math.min(lt, t1); t += gap) s += ride(pts, lt, t, .7, 'back', true, 'rect'); return s; }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 210 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the chat, as in the first video: you -(U, 12)-> your loop -(V, 14)-> the model; your loop -(-V, 10)-> the history
  var A = { you: G.person(-280, -14), loop: G.app(-112, 70), model: G.model(84, -28), hist: G.docs(-252, 140), bill: G.receipt(140, 84) };
  function chat(o) {
    var ya = D.Connect(A.you, A.loop, { heads: 'both' }), am = D.Connect(A.loop, A.model, { heads: 'both', variant: o.cut ? 'cut' : 'solid' }), lh = D.Connect(A.loop, A.hist, { heads: 'both' });
    var ents = D.Docs({ x: A.hist.x, y: A.hist.y, count: o.n, highlight: o.hiHist }) + D.Person({ x: A.you.x, y: A.you.y, role: 'person', face: 'right', highlight: o.hiYou }) +
      D.App({ x: A.loop.x, y: A.loop.y, highlight: o.hiLoop }) + D.Model({ x: A.model.x, y: A.model.y, mat: o.mat || 'blue', highlight: o.hiModel, glow: !o.cut }) +
      (o.bill ? D.Receipt({ x: A.bill.x, y: A.bill.y, lines: 3, total: o.bill, highlight: o.hiBill }) : '');
    var over = name(A.you, 'You', 'user') + name(A.loop, 'Your loop') + name(A.model, o.modelName || 'Claude') + name(A.hist, 'History: ' + o.n + ' messages', 'file', o.hiHist ? 'mint' : 'plain') +
      (o.bill ? name(A.bill, 'The cost line') : '');
    return { ya: ya, am: am, lh: lh, links: ya.svg + am.svg + lh.svg, ents: ents, over: over };
  }
  // the switchboard, as in the first video: the caller -(U)-> the operator -(V)-> the exchange; the operator -(-V)-> the log
  var SW = { caller: G.person(-280, -14), op: G.person(-112, 70), ex: G.server(84, -28, 40), log: G.docs(-252, 140), ticket: G.form(112, 98) };
  var ASK = 'Does autopay pay the full statement balance?', CUT = 'Autopay pays the amount you', FULL = 'Autopay pays the full statement balance on the due date.';

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= f(0, .7);
      var c = chat({ n: 16, cut: brk, hiYou: lt < f(0, .4), hiModel: !brk && lt >= f(0, .4) });
      var over = c.over + rail('Turn 9 of a Claude chat', 'ink', inA(lt, L[0] + .2));
      over += say(-226, -112, ASK, 'person', 'bl', inA(lt, f(0, .4)), 200);
      over += say(214, -96, CUT, 'bot', 'bl', inA(lt, f(0, .6)), 190);
      over += pill(214, -40, 'the stream breaks', 'danger', inA(lt, f(0, .75)));
      over += rail('What happens to the question? Pause, and make a guess.', 'violet', inA(lt, f(1, .3)), 1);
      var pk = ride(c.ya.pts, lt, f(0, .4), .8, 'msg', false, 'rect') + ride(c.am.pts, lt, f(0, .45), .8, 'heavy') + words(c.am.pts, lt, f(0, .55), f(0, .7), .3);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    trace: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, err = lt >= f(1, .6);
      var c = chat({ n: lt >= f(0, .5) ? 17 : 16, cut: err, hiHist: lt < L[1], hiModel: lt >= L[1] && !err, hiLoop: lt >= L[2] });
      var over = c.over + pill(COL(1).x, COL(1).y, 'the last one: this question', 'sand', inA(lt, f(0, .6)));
      over += say(214, -128, CUT, 'bot', 'bl', inA(lt, f(1, .25)), 190);
      over += pill(COL(3).x, COL(3).y, 'overloaded_error, as an event', 'danger', inA(lt, f(1, .65)));
      over += rail('providers.py: APIStatusError, status 200', 'ink', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, 'raise StreamBroke', 'violet', inA(lt, f(2, .6)));
      var pk = ride(c.lh.pts, lt, f(0, .3), .9, 'write', true, 'rect') + (lt >= L[1] ? ride(c.am.pts, lt, L[1] + .1, .8, 'heavy') + words(c.am.pts, lt, f(1, .2), f(1, .55), .3) : '') +
        ride(c.am.pts, lt, f(1, .6), .9, 'poison', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    pop: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, gone = lt >= f(1, .3);
      var c = chat({ n: gone ? 16 : 17, cut: true, hiLoop: lt < L[1], hiHist: lt >= L[1] });
      var over = c.over + pill(COL(1).x, COL(1).y, 'get_reply(): status "broken"', 'danger', inA(lt, L[0] + .3));
      over += pill(COL(2).x, COL(2).y, 'some text already shown', 'sand', inA(lt, f(0, .35)));
      over += pill(COL(3).x, COL(3).y, 'a retry: a second answer', 'danger', inA(lt, f(0, .7)));
      over += rail('history.pop(): never save half a reply', 'violet', inA(lt, L[1] + .2));
      over += say(214, -128, '[reply was cut off and not saved; please ask again]', 'none', 'bl', inA(lt, f(1, .4)), 200);
      over += pill(COL(5).x, COL(5).y, 'as if the turn never happened', 'mint', inA(lt, f(1, .7)), 'check');
      var pk = ride(c.lh.pts, lt, f(1, .1), 1, 'kill', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    again: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, done = lt >= f(0, .7);
      var c = chat({ n: done ? 18 : 17, bill: lt >= L[1] ? '$0.00005' : null, hiBill: lt >= L[1], hiModel: !done, hiHist: done && lt < L[1] });
      var over = c.over + say(-226, -112, ASK, 'person', 'bl', inA(lt, L[0] + .2), 200);
      over += say(214, -128, FULL, 'bot', 'bl', inA(lt, f(0, .5)), 190);
      over += pill(100, 204, '[38 in, 1412 cached, 64 out, $0.00005 this turn, $0.0004 total]', 'ink', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y + 10, 'most of the input: cached', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(4).x, COL(4).y + 10, '(example output)', 'plain', inA(lt, f(1, .6)));
      var pk = ride(c.ya.pts, lt, L[0] + .2, .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + .9, .8, 'heavy') + words(c.am.pts, lt, f(0, .4), f(0, .75), .3) +
        ride(c.lh.pts, lt, f(0, .7), .9, 'write', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = chat({ n: 16, cut: lt < L[2], hiLoop: lt < L[2], hiHist: lt >= L[2] });
      var over = c.over + pill(COL(0).x, COL(0).y, 'API error: print the class', 'danger', inA(lt, L[0] + .4));
      over += pill(COL(1).x, COL(1).y, 'drop the user message', 'sand', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'no unanswered question', 'mint', inA(lt, f(0, .75)), 'check');
      over += pill(COL(4).x, COL(4).y, 'broke after text: drop the turn', 'sand', inA(lt, L[1] + .3));
      over += rail('Save a reply only when it is whole', 'violet', inA(lt, L[2] + .3));
      var pk = lt < L[2] ? loop(c.am.pts, lt, .4, 99, 1.2, 'poison', true, 'rect') : loop(c.lh.pts, lt, L[2] + .3, 99, 1.3, 'write', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    hangup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, hung = lt >= f(0, .55), map = lt >= L[2];
      var co = D.Connect(SW.caller, SW.op, { heads: 'both', variant: hung ? 'cut' : 'solid' }), oe = D.Connect(SW.op, SW.ex, { heads: 'both' }), ol = D.Connect(SW.op, SW.log, { heads: 'both' });
      var ents = D.Person({ x: SW.caller.x, y: SW.caller.y, role: 'customer', face: 'right', hold: 'phone', highlight: hung && lt < L[1] }) + D.Person({ x: SW.op.x, y: SW.op.y, role: 'agent', face: 'right', highlight: lt >= L[1] && !map }) +
        D.Server({ x: SW.ex.x, y: SW.ex.y, a: 40 }) + D.Docs({ x: SW.log.x, y: SW.log.y }) +
        fade(D.Form({ x: SW.ticket.x, y: SW.ticket.y, title: 'ticket', rows: [{ label: 'hung up', mark: 'bad' }, {}], mat: 'yellow', highlight: lt >= L[1] && !map }), inA(lt, L[1] + .2));
      var over = name(SW.caller, 'The caller', 'user') + name(SW.op, 'The operator', 'user') + name(SW.ex, 'The exchange') + name(SW.log, 'Call log', 'file') + fade(name(SW.ticket, 'note: the caller hung up'), inA(lt, f(1, .4)));
      over += rail('Back to the switchboard', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += say(-226, -112, 'So my question is about the', 'person', 'bl', inA(lt, f(0, .3)) * (map ? 0 : 1), 200);
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(0).x, COL(0).y, 'the hang-up = Ctrl+C', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(1).x, COL(1).y, 'keep the partial text', 'violet', inA(lt, f(2, .4)));
      over += pill(COL(2).x, COL(2).y, 'the note = [stopped by user]', 'violet', inA(lt, f(2, .6)));
      over += pill(COL(4).x, COL(4).y + 20, 'a stopped reply: can be billed', 'sand', inA(lt, L[3] + .2));
      over += pill(COL(5).x, COL(5).y + 20, 'the estimate misses it: fine', 'plain', inA(lt, f(3, .6)));
      var pk = (hung ? '' : loop(co.pts, lt, L[0] + .3, 99, 1, 'msg', false, 'rect')) + (lt >= L[1] ? ride(ol.pts, lt, L[1] + .3, 1, 'write', false, 'rect') : '') + loop(oe.pts, lt, .4, f(0, .55), 1, 'ping');
      return { links: co.svg + oe.svg + ol.svg, ents: ents, packets: pk, over: over };
    },

    providers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ol = lt >= L[1];
      var c = chat({ n: ol ? 24 : 4, modelName: ol ? 'Ollama (local)' : 'Claude', mat: ol ? 'green' : 'blue', hiModel: true, hiHist: ol && lt >= L[2] && lt < L[3] });
      var over = c.over + pill(COL(1).x, COL(1).y, 'nothing cached under 512 tokens', 'sand', inA(lt, L[0] + .4) * (ol ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'cached: 0 for the first turns', 'plain', inA(lt, f(0, .6)) * (ol ? 0 : 1));
      over += pill(COL(0).x, COL(0).y, 'default context: about 4,000', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(1).x, COL(1).y, 'under 24 GiB of GPU memory', 'plain', inA(lt, f(1, .6)));
      over += pill(COL(2).x, COL(2).y, 'your 32 GB Mac: under the line', 'danger', inA(lt, L[2] + .2));
      over += pill(COL(3).x, COL(3).y, 'the GPU: part of shared memory', 'plain', inA(lt, f(2, .45)));
      over += pill(COL(4).x, COL(4).y, 'longer prompts: cut, no warning', 'danger', inA(lt, f(2, .8)));
      over += pill(COL(6).x, COL(6).y, 'or: the context slider', 'mint', inA(lt, L[3] + .3), 'check');
      over += rail('launchctl setenv OLLAMA_CONTEXT_LENGTH 32768', 'violet', inA(lt, f(3, .45)), 1);
      var pk = loop(c.am.pts, lt, .4, 99, 1.2, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    trim: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, dropped = lt >= f(0, .35);
      var c = chat({ n: dropped ? 20 : 22, hiHist: lt < L[1], hiModel: lt >= L[1] });
      var over = c.over + pill(COL(0).x, COL(0).y, 'drop the oldest pair', 'sand', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'the start of the prompt changes', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'the cache misses', 'danger', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'the prompt is cached again', 'sand', inA(lt, f(1, .5)));
      var pk = ride(c.lh.pts, lt, f(0, .2), 1, 'kill') + (lt >= L[1] ? loop(c.am.pts, lt, L[1] + .2, 99, 1.2, 'heavy') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = chat({ n: 18, hiHist: lt < L[1], hiLoop: lt >= L[1] });
      var over = c.over + rail('One broken stream, one removed question, a clean history', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('Save a reply only when it is whole', 'mint', inA(lt, L[1] + .2));
      over += rail('Report the problem, and keep the chat alive', 'violet', inA(lt, f(1, .5)), 1);
      var pk = loop(c.ya.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + loop(c.am.pts, lt, .9, 99, 1.2, 'heavy') + loop(c.lh.pts, lt, 1.5, 99, 1.3, 'write', true, 'rect');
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
