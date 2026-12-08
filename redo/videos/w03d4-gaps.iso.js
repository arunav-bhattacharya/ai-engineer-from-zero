/* House 3D frames for "What a schema cannot check" (w03d4-gaps).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The dispute notes are fake. The analogy is a neat form with a confident guess in one box: the clerk checks the kind
   of each box, never its truth. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A typed object from a note', shape: 'Only the shape', refusal: 'One: a refusal', trunc: 'Two: truncation', casing: 'Three: casing drift',
    wrong: 'Four: a wrong value', forged: 'A neat form', rules: 'Your code checks the values', moral: 'The moral' };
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
  var FOUR = ['refusal', 'truncation', 'casing drift', 'a wrong value'];

  // the extraction: the notes -(U, 10)-> Claude -(V, 10)-> the parsed object
  var X = { notes: G.docs(-308, -28), model: G.model(-168, 42), obj: G.form(-28, -28) };
  function extract(o) {
    var a = D.Connect(X.notes, X.model, {}), b = D.Connect(X.model, X.obj, { variant: o.cut ? 'cut' : 'solid' });
    var ents = D.Docs({ x: X.notes.x, y: X.notes.y, count: 5, highlight: o.hiNotes }) + D.Model({ x: X.model.x, y: X.model.y, mat: o.bad ? 'orange' : 'blue', glow: true, highlight: o.hiModel }) +
      D.Form({ x: X.obj.x, y: X.obj.y, title: 'Dispute', rows: o.rows || [{ label: 'category' }, { label: 'urgent' }, { label: 'amount' }], mat: 'purple', highlight: o.hiObj });
    var over = P({ x: X.notes.x, y: X.notes.y - 46, text: 'Dispute notes (fake)', icon: 'file', tone: 'plain' }) + name(X.model, 'messages.parse') + name(X.obj, o.objName || 'A typed object');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  function four(lt, k, t0) { var s = ''; FOUR.forEach(function (t, i) { s += pill(COL(4 + i).x, COL(4 + i).y + 10, (i + 1) + '. ' + t, i === k ? 'violet' : 'plain', inA(lt, t0 + .2 * i)); }); return s; }
  // the casing fix: the reply -(U, 10)-> a small validator -(U, 10)-> the Literal check
  var CS = { model: G.model(-280, -28), fun: G.funnel(-140, 42), gate: G.gate(0, 112) };
  // the wrong value: the parsed object -(U, 10)-> a code rule -(U, 10)-> the router
  var WR = { obj: G.form(-224, -14), gate: G.gate(-84, 56), app: G.app(56, 126) };
  // the neat form: a writer -(U, 12)-> the form <-(V, 12)- the clerk
  var NF = { writer: G.person(-280, -14), form: G.form(-112, 70), clerk: G.person(56, -14) };
  // the rules: the object -(U, 8)-> rules in your code -(U, 8)-> move money; the log of raw text
  var RU = { obj: G.form(-252, -28), gate: G.gate(-140, 28), tool: G.tool(-28, 84), log: G.ledger(-140, -84) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var x = extract({ hiNotes: lt < L[1], hiObj: lt >= L[1] });
      var over = x.over + rail('Each note as a typed object, so code can route it', 'ink', inA(lt, f(0, .6)) * (lt < L[1] ? 1 : 0));
      over += rail('Is the object right now? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)), 1);
      var pk = loop(x.a.pts, lt, .4, 99, 1.2, 'msg', false, 'rect') + loop(x.b.pts, lt, 1, 99, 1.2, 'mine');
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var x = extract({ hiObj: true, rows: [{ label: 'category', mark: 'ok' }, { label: 'urgent', mark: 'ok' }, { label: 'amount', mark: 'ok' }] });
      var over = x.over + pill(COL(0).x, COL(0).y, 'additionalProperties: false', 'violet', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'the shape: guaranteed', 'mint', inA(lt, f(0, .7)), 'check');
      over += rail('A schema fixes the shape, and only the shape', 'ink', inA(lt, L[1] + .1));
      over += four(lt, -1, f(1, .5));
      return { links: x.links, ents: x.ents, packets: loop(x.b.pts, lt, .4, 99, 1.2, 'mine'), over: over };
    },

    refusal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var x = extract({ bad: true, hiModel: true, objName: 'Text that can miss the schema' });
      var over = x.over + pill(X.model.x + 10, X.model.y + 100, 'HTTP 200', 'mint', inA(lt, L[0] + .3));
      over += pill(X.obj.x + 20, X.obj.y - 70, 'stop_reason: "refusal"', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(1).x, COL(1).y, 'you still pay for it', 'danger', inA(lt, L[1] + .2));
      over += four(lt, 0, 0);
      return { links: x.links, ents: x.ents, packets: ride(x.b.pts, lt, .6, 1.4, 'poison', false, 'rect'), over: over };
    },

    trunc: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var x = extract({ cut: true, hiModel: lt < L[1], objName: 'ValidationError, from the call', hiObj: lt >= L[1] && lt < L[2] });
      var over = x.over + pill(X.model.x + 10, X.model.y + 100, 'max_tokens=40', 'sand', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y + 10, '{"category": "fraud", "summ', 'danger', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y + 10, 'raised before you see stop_reason', 'danger', inA(lt, f(1, .55)));
      over += pill(COL(2).x, COL(2).y + 10, 'catch it', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(X.obj.x + 20, X.obj.y - 70, 'a bigger budget: thinking shares it', 'mint', inA(lt, f(2, .5)));
      over += four(lt, 1, 0);
      return { links: x.links, ents: x.ents, packets: ride(x.b.pts, lt, .5, 1.3, 'heavy'), over: over };
    },

    casing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var fix = lt >= f(1, .35);
      var a = D.Connect(CS.model, CS.fun, {}), b = D.Connect(CS.fun, CS.gate, { variant: fix ? 'solid' : 'dashed' });
      var ents = D.Model({ x: CS.model.x, y: CS.model.y, glow: true }) + fade(D.Funnel({ x: CS.fun.x, y: CS.fun.y, in: 3, out: 1, highlight: fix }), fix ? 1 : .35) +
        D.Gate({ x: CS.gate.x, y: CS.gate.y, state: fix ? 'open' : 'closed', highlight: lt >= L[1] && !fix });
      var over = name(CS.model, 'Claude') + fade(name(CS.fun, 'a validator: lowercase'), fix ? 1 : .35) + name(CS.gate, 'Literal["fraud", ...]');
      over += pill(CS.model.x + 10, CS.model.y - 66, '"Fraud"', 'danger', inA(lt, L[0] + .3));
      over += pill(CS.gate.x + 110, CS.gate.y - 40, fix ? '"fraud": passes' : 'rejected', fix ? 'mint' : 'danger', inA(lt, L[1] + .2), fix ? 'check' : null);
      over += four(lt, 2, 0);
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'msg', false, 'rect') + (fix ? loop(b.pts, lt, f(1, .4), 99, 1.2, 'back') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    wrong: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var rule = lt >= L[2];
      var a = D.Connect(WR.obj, WR.gate, {}), b = D.Connect(WR.gate, WR.app, { variant: rule ? 'solid' : 'dashed' });
      var ents = D.Form({ x: WR.obj.x, y: WR.obj.y, title: 'Dispute', rows: [{ label: 'category', mark: 'ok' }, { label: 'urgent', mark: lt >= f(1, .5) ? 'bad' : 'ok' }, { label: 'amount', mark: 'ok' }], mat: 'purple', highlight: lt >= L[1] && !rule }) +
        fade(D.Gate({ x: WR.gate.x, y: WR.gate.y, state: 'closed', highlight: rule }), rule ? 1 : .35) + D.App({ x: WR.app.x, y: WR.app.y });
      var over = name(WR.obj, 'Passes the schema') + fade(name(WR.gate, 'A plain code rule', 'check', 'mint'), rule ? 1 : .35) + name(WR.app, 'The router');
      over += pill(COL(0).x - 20, COL(0).y, '"my card was stolen and used"', 'sand', inA(lt, L[0] + .3));
      over += pill(COL(1).x - 20, COL(1).y, 'urgent: false', 'danger', inA(lt, L[1] + .2));
      over += rail('The shape is perfect. The value is wrong.', 'ink', inA(lt, f(1, .5)) * (rule ? 0 : 1));
      over += pill(COL(2).x - 20, COL(2).y, 'stolen → urgent: true', 'mint', inA(lt, f(2, .4)), 'check');
      over += rail('No schema can catch it. The code rule wins.', 'mint', inA(lt, L[2] + .2));
      over += four(lt, 3, 0);
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'mine') + (rule ? loop(b.pts, lt, f(2, .4), 99, 1.2, 'req') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    forged: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var map = lt >= L[2];
      var a = D.Connect(NF.writer, NF.form, {}), b = D.Connect(NF.clerk, NF.form, {});
      var ents = D.Person({ x: NF.writer.x, y: NF.writer.y, role: 'person', face: 'right' }) + D.Form({ x: NF.form.x, y: NF.form.y, title: 'form', rows: [{ label: 'name', mark: 'ok' }, { label: 'amount', mark: 'ok' }, { label: 'date', mark: 'ok' }], mat: 'yellow', highlight: true }) +
        D.Person({ x: NF.clerk.x, y: NF.clerk.y, role: 'agent', face: 'left', highlight: lt >= L[1] && !map });
      var over = name(NF.writer, 'A confident writer') + name(NF.clerk, map ? 'The clerk = the schema' : 'The clerk') + P({ x: NF.form.x + 10, y: G.under(NF.form), text: map ? 'A neat form = a valid object' : 'Neat, every box filled', tone: map ? 'violet' : 'plain' });
      over += pill(NF.form.x, NF.form.y - 90, 'amount: a guess', 'sand', inA(lt, f(0, .5)));
      over += pill(COL(0).x, COL(0).y, 'the right kind of thing?', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(1).x, COL(1).y, 'true? the clerk cannot know', 'danger', inA(lt, f(1, .55)));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (lt < f(2, .7) ? 1 : 0));
      over += rail('The truth of each value: your job, in code', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .4, L[1], 1.3, 'write', false, 'rect') + loop(b.pts, lt, L[1] + .2, 99, 1.3, 'mine', true);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(RU.obj, RU.gate, {}), b = D.Connect(RU.gate, RU.tool, { variant: lt >= L[3] ? 'off' : 'dashed' }), c = D.Connect(RU.obj, RU.log, { heads: 'end', variant: 'dashed' });
      var ents = D.Form({ x: RU.obj.x, y: RU.obj.y, title: 'parsed', rows: [{ label: 'amount' }, { label: 'date' }, { label: 'account' }], mat: 'purple' }) +
        D.Gate({ x: RU.gate.x, y: RU.gate.y, state: 'closed', highlight: lt >= L[1] && lt < L[2] || lt >= L[3] }) + D.Tool({ x: RU.tool.x, y: RU.tool.y, highlight: lt >= L[3] }) +
        fade(D.Ledger({ x: RU.log.x, y: RU.log.y, rows: 5, highlight: lt >= L[2] && lt < L[3] }), lt >= L[2] ? 1 : .35);
      var over = name(RU.obj, 'Untrusted input') + name(RU.gate, 'Rules in your code', 'check', 'mint') + name(RU.tool, 'Move money') + fade(P({ x: RU.log.x, y: RU.log.y - 44, text: 'Raw text + parsed object', icon: 'file', tone: 'plain' }), lt >= L[2] ? 1 : .35);
      over += rail('Treat it like any other untrusted input', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(0).x, COL(0).y, 'amount above zero', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(1).x, COL(1).y, 'date not in the past', 'mint', inA(lt, f(1, .4)), 'check');
      over += pill(COL(2).x, COL(2).y, 'the account exists', 'mint', inA(lt, f(1, .7)), 'check');
      over += pill(COL(4).x, COL(4).y, 'log both, debug later', 'violet', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'money moves: a rule or a human', 'danger', inA(lt, L[3] + .2));
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'mine') + (lt >= L[2] ? loop(c.pts, lt, L[2] + .3, L[3], 1.2, 'write', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var a = D.Connect(WR.obj, WR.gate, {}), b = D.Connect(WR.gate, WR.app, {});
      var ents = D.Form({ x: WR.obj.x, y: WR.obj.y, title: 'Dispute', rows: [{ label: 'category', mark: 'ok' }, { label: 'urgent', mark: 'ok' }, { label: 'amount', mark: 'ok' }], mat: 'purple' }) +
        D.Gate({ x: WR.gate.x, y: WR.gate.y, state: 'open', highlight: true }) + D.App({ x: WR.app.x, y: WR.app.y });
      var over = name(WR.obj, 'The schema: the shape') + name(WR.gate, 'Your code: the values', 'check', 'mint') + name(WR.app, 'Then it acts');
      over += rail('A schema checks the shape. It never checks the truth.', 'ink', inA(lt, L[0] + .2));
      over += rail('Your code checks the values', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'mine') + loop(b.pts, lt, 1, 99, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
