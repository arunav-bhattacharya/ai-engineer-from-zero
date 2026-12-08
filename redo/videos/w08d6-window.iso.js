/* House 3D frames for "The model remembers nothing: windows and summaries" (w08d6-window).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', chart: 'The doctor and the chart', forget: 'Make a guess', grow: 'The chat grows',
    fold: 'A window and a summary', details: 'Two details', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a, row) { return fade(Say({ x: -200, y: row ? -104 : -150, text: text, tone: tone, tail: 'bl', max: 240 }), a); }
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function col(items, x, y0, lt, gap) {  // a column of pills, each [text, tone, start, end?]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * (gap || 30), text: it[0], tone: it[1] }), span(lt, it[2], it[3])); }).join('');
  }

  // one straight V line: your code -(V, 11)-> the prompt of this call (a tray, 12 cells) -(V, 12)-> the model; the customer 7 cells down -U
  var Sy = { app: G.app(-154, 49), win: G.budget(0, -28, 12), llm: G.model(168, -112), user: G.person(-252, 0), ledger: G.ledger(-42, 105) };
  // the analogy on the same nodes: the patient, the front desk, the chart, the doctor
  var Dr = { desk: G.person(-154, 49), chart: G.form(0, -42), doc: G.person(168, -112), pat: G.person(-252, 0) };
  var WIN_NAME = { x: 98, y: 32 }, TOP = { x: 60, y: -188 }, RX = 250, RY = 66, LOW = { x: 40, y: 206 }, LOW2 = { x: 40, y: 174 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var sys = { n: 2, label: 'rules', mat: 'blue' }, summ = { n: 2, label: 'summary', mat: 'orange' }, facts = { n: 2, label: 'facts', mat: 'purple' };
  var q = function (n, label) { return { n: n || 1, label: label || '', mat: 'yellow' }; };
  var hist = function (n, label, dim) { return { n: n, label: label, mat: 'purple', dim: dim }; };
  var reply = { n: 2, label: 'reply', mat: 'green' };

  // the system floor, with the parts of the prompt and the packets the scene asks for
  function floor(lt, parts, o) {
    o = o || {};
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), a = D.Connect(Sy.app, Sy.win, { heads: 'end' }), m = D.Connect(Sy.win, Sy.llm, { heads: 'both' });
    var links = c.svg + a.svg + m.svg, l;
    if (o.ledger) { l = D.Connect(Sy.app, Sy.ledger, { heads: 'both' }); links += fade(l.svg, o.ledger); }
    var ents = (o.ledger ? fade(D.Ledger({ x: Sy.ledger.x, y: Sy.ledger.y, rows: 7 }), o.ledger) : '') +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right' }) + D.App({ x: Sy.app.x, y: Sy.app.y, highlight: o.hiA }) +
      D.Budget({ x: Sy.win.x, y: Sy.win.y, cap: 12, parts: parts, highlight: o.hiW }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, mat: o.bad ? 'orange' : 'blue', highlight: o.hiM, glow: o.hiM });
    var over = name(Sy.app, 'Your code', 'server', o.hiA ? 'mint' : 'plain') + name(Sy.user, 'Customer', 'user') + name(Sy.llm, 'The model', 'zap', o.hiM ? 'mint' : 'plain') +
      P({ x: WIN_NAME.x, y: WIN_NAME.y, text: 'The prompt of this call', tone: o.hiW ? 'mint' : 'plain' });
    if (o.ledger) over += fade(name(Sy.ledger, 'Next: threads in a database', 'database', 'sand'), o.ledger);
    return { links: links, ents: ents, over: over, c: c, a: a, m: m };
  }
  function trip(F, lt, t0, kind) {  // a question out to the model, and the answer back
    return ride(F.c.pts, lt, t0, .9, 'req') + ride(F.a.pts, lt, t0 + .9, .8, 'msg') + ride(F.m.pts, lt, t0 + 1.7, .8, 'msg') +
      ride(F.m.pts, lt, t0 + 2.5, .8, kind || 'back', true) + ride(F.c.pts, lt, t0 + 3.3, .9, kind || 'back', true);
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, lt < L[0] + 4.6 ? [q(3, 'I pay on the 1st')] : [q(2, 'a week later')], { hiM: lt >= L[2] && lt < L[2] + 4.0 });
      var over = chat('I always pay on the 1st.', 'ask', span(lt, L[0], L[0] + 4.6)) + chat('When do I pay?', 'ask', inA(lt, L[0] + 4.6));
      over += chat('You pay on the 1st.', 'good', inA(lt, L[0] + 6.4), 1);
      over += pill(TOP, 'a week later, it still knows', 'sand', inA(lt, L[0] + 4.6));
      over += pill(R(0), 'did the model learn it?', 'ink', span(lt, L[1], L[2]));
      over += pill(R(0), 'no: each call starts blank', 'danger', inA(lt, L[2] + .6));
      over += pill(LOW, 'so where does the memory live?', 'ink', inA(lt, L[2] + 4.0));
      return out(F, trip(F, lt, L[0] + .4) + trip(F, lt, L[0] + 4.8), over);
    },
    chart: function (lt, L) {
      var c = D.Connect(Dr.pat, Dr.desk, { heads: 'both', variant: 'dashed' }), a = D.Connect(Dr.desk, Dr.chart, {}), m = D.Connect(Dr.chart, Dr.doc, {});
      var map = lt >= L[1] + 3.0, rowsOn = lt >= L[2];
      var rows = [{ label: 'rules' }, { label: 'history' }, { label: 'visits' }, { label: 'allergy' }].map(function (r, i) { return rowsOn && lt >= L[2] + i * 1.3 ? { label: r.label, mark: 'ok' } : r; });
      var ents = D.Person({ x: Dr.pat.x, y: Dr.pat.y, role: 'customer', face: 'right' }) + D.Person({ x: Dr.desk.x, y: Dr.desk.y, role: 'agent', face: 'right', highlight: map && lt < L[2] }) +
        D.Form({ x: Dr.chart.x, y: Dr.chart.y, title: 'chart', rows: rows, highlight: rowsOn }) +
        D.Person({ x: Dr.doc.x, y: Dr.doc.y, role: 'person', shirt: 'green', face: 'left', highlight: lt >= L[1] && lt < L[1] + 3.0 });
      var over = name(Dr.pat, 'Patient', 'user') + name(Dr.desk, map ? 'Front desk = your code' : 'Front desk', 'user', map && lt < L[2] ? 'mint' : 'plain') +
        name(Dr.doc, lt >= L[1] ? 'Doctor = the model' : 'A doctor who never met you', 'user', lt >= L[1] && lt < L[1] + 3.0 ? 'mint' : 'plain');
      over += name(Dr.chart, rowsOn ? 'Chart = the prompt' : 'Your chart', null, rowsOn ? 'mint' : 'plain');
      over += pill(TOP, 'the doctor remembers nothing', 'sand', inA(lt, L[1]));
      over += col([['rules = the system prompt', 'violet', L[2]], ['short history = the summary', 'violet', L[2] + 1.3],
        ['last few visits = the window', 'violet', L[2] + 2.6], ['allergies = saved facts', 'violet', L[2] + 3.9]], RX, RY, lt);
      var pk = ride(c.pts, lt, L[0] + 2.0, .9, 'req') + ride(a.pts, lt, L[0] + 3.4, 1.0, 'msg', false, 'rect') + ride(m.pts, lt, L[0] + 4.4, 1.0, 'msg', false, 'rect') +
        ride(a.pts, lt, L[1] + 3.2, 1.0, 'msg', false, 'rect') + ride(m.pts, lt, L[1] + 4.2, 1.0, 'msg', false, 'rect');
      return { links: c.svg + a.svg + m.svg, ents: ents, packets: pk, over: over };
    },
    forget: function (lt, L) {
      var call = lt < L[1] ? 1 : (lt < L[2] ? 2 : 3);
      var parts = call === 1 ? [q(3, 'call 1')] : (call === 2 ? [q(2, 'call 2')] : [hist(3, 'call 1'), reply, q(2, 'call 3')]);
      var F = floor(lt, parts, { hiW: call === 3 && lt < L[3], hiM: lt >= L[3], bad: call === 2 && lt >= L[1] + 6.2 });
      var over = chat(call === 1 ? 'My favorite payment day is the 1st. Please remember it.' : 'What is my favorite payment day?', 'ask', 1);
      over += chat('Noted: the 1st.', 'good', span(lt, L[0] + 4.4, L[1]), 1);
      over += pill(TOP, ['call 1', 'call 2: a new call, no history', 'call 3: call 1 sent again'][call - 1], ['sand', 'danger', 'mint'][call - 1], 1);
      over += pill(LOW, 'does the model know the day?', 'ink', span(lt, L[1] + 2.6, L[2]));
      over += chat('I do not know your payment day.', 'bad', span(lt, L[2], L[2] + 99) * (call === 3 && lt < L[2] + 2.6 ? 1 : 0), 1);
      over += chat('Your favorite payment day is the 1st.', 'good', inA(lt, L[2] + 5.2), 1);
      over += col([['same model, same question', 'sand', L[3]], ['only the messages differ', 'mint', L[3] + 2.0]], RX, RY, lt);
      var pk = trip(F, lt, L[0] + .6) + trip(F, lt, L[1] + .4, 'poison') + trip(F, lt, L[2] + 1.6);
      return out(F, pk, over);
    },
    grow: function (lt, L) {
      var n = Math.min(14, 2 + Math.floor(Math.max(0, lt - L[0]) / 0.9));
      var cut = lt >= L[1] + 4.6, parts = cut ? [sys, hist(3, 'start'), hist(5, 'cut', true), hist(1, ''), q()] : [sys, hist(n, n > 5 ? (n - 1) + ' messages' : ''), q()];
      var F = floor(lt, parts, { hiW: lt >= L[0] && lt < L[2] });
      var over = pill(TOP, 'every call: the whole chat again', 'sand', inA(lt, L[0]));
      over += col([['longer', 'sand', L[1] + .4], ['more expensive', 'sand', L[1] + 1.6]], RX, RY, lt);
      over += pill(R(2), 'a local window: about 4,000 tokens', 'danger', inA(lt, L[1] + 4.6));
      over += pill(R(3), 'it cuts without a warning', 'danger', inA(lt, L[1] + 5.6));
      over += pill(LOW, 'keep the memory, lose the bulk?', 'ink', inA(lt, L[2]));
      var pk = '';
      for (var k = 0; k < 4; k++) pk += ride(F.a.pts, lt, L[0] + .4 + k * 1.6, .8, 'msg') + ride(F.m.pts, lt, L[0] + 1.2 + k * 1.6, .8, 'msg');
      return out(F, pk, over);
    },
    fold: function (lt, L) {
      var folded = lt >= L[1] + 6.0, turn7 = lt >= L[2] + 3.2;
      var parts = lt < L[1] ? [sys, hist(5, 'older turns', true), hist(4, 'last few'), q()] :
        (!folded ? [sys, hist(11, '12 messages'), q()] : (turn7 ? [sys, facts, summ, hist(5, 'newest 6'), q()] : [sys, summ, hist(5, 'newest 6'), q()]));
      var F = floor(lt, parts, { hiW: true, hiM: lt >= L[1] + 4.0 && lt < L[1] + 6.0 });
      var over = col([['a window: the last few messages, word for word', 'mint', L[0] + .4], ['a rolling summary: a short text at the top', 'violet', L[0] + 4.0]], RX, RY, lt, 32);
      over = fade(over, lt < L[1] ? 1 : 0);
      over += pill(R(0), 'keep 6 · over 10: fold', 'sand', span(lt, L[1], L[2]));
      over += pill(R(1), '12 messages: over the limit', 'danger', span(lt, L[1] + 2.0, L[1] + 6.0));
      over += pill(R(1), 'the oldest 6 → a summary, under 80 words', 'violet', span(lt, L[1] + 6.0, L[2]));
      over += pill(TOP, 'the short history at the top of the chart', 'sand', inA(lt, L[2]));
      over += col([['turn 7: rules', 'mint', L[2] + 3.2], ['+ saved facts', 'mint', L[2] + 4.0], ['+ the summary', 'mint', L[2] + 4.8], ['+ the newest 6', 'mint', L[2] + 5.6]], RX, RY, lt);
      var pk = ride(F.a.pts, lt, L[1] + 4.0, .8, 'msg') + ride(F.m.pts, lt, L[1] + 4.8, .7, 'msg') + ride(F.m.pts, lt, L[1] + 5.5, .7, 'back', true) +
        ride(F.a.pts, lt, L[2] + 3.6, .9, 'msg') + ride(F.m.pts, lt, L[2] + 4.5, .9, 'msg');
      return out(F, pk, over);
    },
    details: function (lt, L) {
      var tool = lt >= L[1];
      var parts = tool ? (lt < L[1] + 3.6 ? [sys, { n: 2, label: 'tool call', mat: 'green' }, { n: 2, label: 'result', mat: 'green' }, hist(4, 'newest'), q()] :
        [sys, { n: 2, label: 'tool call', mat: 'green', dim: true }, { n: 2, label: 'result', mat: 'green', dim: true }, hist(4, 'newest'), q()]) : [sys, summ, hist(5, 'newest 6'), q()];
      var F = floor(lt, parts, { hiW: true });
      var over = pill(R(0), 'the rules: outside the window', 'mint', inA(lt, L[0] + 2.2)) + pill(R(1), 'so they never drop', 'mint', inA(lt, L[0] + 3.4));
      over = fade(over, lt < L[1] ? 1 : 0);
      over += pill(R(0), 'drop a tool call: drop its results too', 'sand', inA(lt, L[1] + 1.0));
      over += pill(R(1), 'a result with no request: rejected', 'danger', inA(lt, L[1] + 3.6));
      return out(F, '', over);
    },
    moral: function (lt, L) {
      var F = floor(lt, [sys, facts, summ, hist(5, 'newest 6'), q()], { hiA: lt >= L[0] + 3.0 && lt < L[2], hiM: lt >= L[1] && lt < L[1] + 2.4, ledger: inA(lt, L[2] + 4.0) });
      var over = pill(TOP, 'where does the memory live?', 'ink', inA(lt, L[0]));
      over += pill(R(0), 'in your code, not in the model', 'mint', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'the model reads the chart', 'sand', inA(lt, L[1]));
      over += pill(R(2), 'your code writes the chart', 'mint', inA(lt, L[1] + 2.4));
      over += col([['a window for the recent turns', 'mint', L[2]], ['a summary for the rest', 'violet', L[2] + 1.6]], -260, -140, lt);
      var pk = ride(F.a.pts, lt, L[1] + 2.4, .9, 'msg') + ride(F.m.pts, lt, L[1] + 3.3, .9, 'msg');
      return out(F, pk, over);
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
