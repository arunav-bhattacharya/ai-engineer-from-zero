/* House 3D frames for "Pydantic at the boundary, and reading its errors" (pyd3-pydantic).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The receiving desk runs along U: the delivery (JSON, or a language model) -(10 cells)-> the desk (a Gate) -(10)->
   the Payment order form (a Form) -(10)-> your code. A refused delivery goes down the desk's -V line (10 cells) to the
   list of faults (a Receipt). The JVM scene puts Jackson (a Tool) and Bean Validation (a Gate) on the same U line. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', desk: 'Map it', rules: 'Name it', errors: 'Make a guess', fence: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function rail(text, tone, a, row) { return pill(0, row ? -150 : -184, text, tone, a); }
  function code(x, y, lvl, text, tone, a) {  // a left-aligned code pill, pushed right 24 px for each level of indent
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18;
    return pill(x + lvl * 24 + w / 2, y, text, tone, a);
  }

  // layouts (top-face centres on grid nodes)
  var A = { llm: G.model(-280, -70), gate: G.gate(-140, 0), form: G.form(0, 70), back: G.receipt(-280, 70) };               // model -U(10)-> desk -U(10)-> form; desk -(-V, 10)-> faults
  var J = { json: G.docs(-280, -70), mid: G.tool(-140, 0), end: G.gate(0, 70), far: G.tool(140, 140) };                    // JSON -U(10)-> Jackson -U(10)-> Bean Validation -U(10)-> later code
  var Dk = { file: G.docs(-280, -112), gate: G.gate(-140, -42), form: G.form(0, 28), back: G.receipt(-280, 28), app: G.app(140, 98) };  // file -U-> desk -U-> form -U-> code; desk -(-V)-> faults
  var ROWS = ['payment_id', 'biller', 'amount', 'status'];
  function rows(marks) { return ROWS.map(function (l, i) { return { label: l, mark: marks ? marks[i] : undefined }; }); }

  // the desk: o.src 'file' | 'llm', o.state 'open' | 'closed', o.marks, o.back (text on the faults slip), o.app, names
  function desk(lt, o) {
    var Lay = o.src === 'llm' ? A : Dk, src = o.src === 'llm' ? A.llm : Dk.file;
    var Ls = { s: D.Connect(src, Lay.gate, {}), f: D.Connect(Lay.gate, Lay.form, { variant: o.state === 'closed' ? 'off' : 'solid' }) };
    if (o.back) Ls.b = D.Connect(Lay.gate, Lay.back, {});
    if (o.app) Ls.a = D.Connect(Dk.form, Dk.app, {});
    var hi = o.hi || {};
    var ents = (o.src === 'llm' ? D.Model({ x: A.llm.x, y: A.llm.y, highlight: hi.src }) : D.Docs({ x: Dk.file.x, y: Dk.file.y, highlight: hi.src })) +
      D.Gate({ x: Lay.gate.x, y: Lay.gate.y, state: o.state || 'open', highlight: hi.gate }) +
      D.Form({ x: Lay.form.x, y: Lay.form.y, title: 'Payment', rows: rows(o.marks), highlight: hi.form }) +
      (o.back ? D.Receipt({ x: Lay.back.x, y: Lay.back.y, lines: 3, total: o.back, highlight: hi.back }) : '') +
      (o.app ? D.App({ x: Dk.app.x, y: Dk.app.y, highlight: hi.app }) : '');
    var over = name(src, o.srcName || (o.src === 'llm' ? 'a language model' : 'a delivery: JSON')) +
      P({ x: Lay.gate.x - 70, y: Lay.gate.y + 42, text: o.gateName || 'the desk', tone: hi.gate ? 'mint' : 'plain' }) +
      name(Lay.form, o.formName || 'the order form', hi.form ? 'mint' : 'plain') +
      (o.back ? name(Lay.back, o.backName || 'the list of faults', o.backTone || 'danger') : '') +
      (o.app ? name(Dk.app, o.appName || 'Your code', hi.app ? 'mint' : 'plain') : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { s: Ls.s.pts, f: Ls.f.pts, b: Ls.b && Ls.b.pts, a: Ls.a && Ls.a.pts } };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = desk(lt, { src: 'llm', state: 'closed', hi: { src: !on(2), gate: on(2) }, gateName: on(2) ? 'a check: trust nothing' : 'the door' });
      if (!on(2)) r.ents = r.ents.replace('class="ido-ent ido-gate', 'opacity=".35" class="ido-ent ido-gate');
      r.packets += loop(r.pts.s, lt, L[0] + .3, 99, 1.3, 'msg');
      r.over += code(-390, 140, 0, '```json {"payment_id": "P-1004", …} ```', 'sand', inA(lt, L[1]));
      r.over += code(-390, 170, 0, '"status": "Pending"', 'sand', inA(lt, L[1] + 2));
      r.over += rail('Exactly what went wrong, field by field?', 'ink', inA(lt, L[3]), 0);
      return r;
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var py = on(1);
      var a = D.Connect(J.json, J.mid, {}), b = D.Connect(J.mid, J.end, { variant: py ? 'solid' : 'solid' }), c = D.Connect(J.end, J.far, {});
      var ents = D.Docs({ x: J.json.x, y: J.json.y }) +
        (py ? D.App({ x: J.mid.x, y: J.mid.y }) : D.Tool({ x: J.mid.x, y: J.mid.y, highlight: true })) +
        (py ? D.Table({ x: J.end.x, y: J.end.y, rows: 4, cols: 3, highlight: on(1) && !on(2) }) : D.Gate({ x: J.end.x, y: J.end.y, state: 'closed', highlight: true })) +
        (on(2) ? D.Tool({ x: J.far.x, y: J.far.y, highlight: true }) : '');
      var over = name(J.json, 'JSON text') + name(J.mid, py ? 'json.loads' : 'Jackson: parses') +
        (py ? name(J.end, 'dicts: no check', 'danger') : P({ x: J.end.x - 70, y: J.end.y + 42, text: 'Bean Validation: checks', tone: 'mint' })) +
        (on(2) ? name(J.far, 'three functions later: it fails', 'danger') : '');
      var pk = loop(a.pts, lt, .3, 99, 1, py ? 'poison' : 'write') + loop(b.pts, lt, 1.3, 99, 1, py ? 'poison' : 'write') + (on(2) ? loop(c.pts, lt, L[2], 99, 1, 'poison') : '');
      return { links: a.svg + b.svg + (on(2) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },
    desk: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var bad = during(2, 3);
      var r = desk(lt, { src: 'file', state: bad ? 'closed' : 'open', marks: during(1, 2) ? ['ok', 'ok', 'ok', 'ok'] : null, back: on(2) ? 'faults' : null,
        hi: { gate: during(1, 3), form: on(3), back: bad }, gateName: on(3) ? 'the desk = a Pydantic model' : 'the receiving desk',
        formName: on(3) ? 'the order form = fields and rules' : 'the order form', backName: on(3) ? 'the faults = one ValidationError' : 'a list of every fault', backTone: on(3) ? 'violet' : 'danger' });
      r.over += rail('The receiving desk of a warehouse', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += rail('Map it, part by part', 'ink', inA(lt, L[3]), 0);
      r.over += pill(250, -120, '"84.20" → Decimal(\'84.20\')', 'mint', inA(lt, L[4]));
      if (during(1, 2)) r.packets += loop(r.pts.s, lt, L[1], L[2], 1.1, 'write') + loop(r.pts.f, lt, L[1] + 1.1, L[2], 1.1, 'write');
      if (bad) r.packets += loop(r.pts.s, lt, L[2], L[3], 1.1, 'poison') + loop(r.pts.b, lt, L[2] + 1.1, L[3], 1.1, 'poison');
      if (on(3)) r.packets += loop(r.pts.s, lt, L[3], 99, 1.1, 'write') + loop(r.pts.f, lt, L[3] + 1.1, 99, 1.1, 'write');
      return r;
    },
    rules: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = desk(lt, { src: 'file', state: 'open', marks: on(1) ? [on(1) ? 'ok' : null, on(1) ? 'ok' : null, on(1) ? 'ok' : null, on(2) ? 'ok' : null] : null, hi: { form: true },
        formName: 'Payment(BaseModel)' });
      r.packets += loop(r.pts.s, lt, .3, 99, 1.1, 'write') + loop(r.pts.f, lt, 1.4, 99, 1.1, 'write');
      r.over += rail('The order form has names for its parts', 'ink', inA(lt, L[0]), 0);
      var x0 = 20;
      r.over += code(x0, -140, 0, 'payment_id: str = Field(pattern=r"^P-\\d{4}$")', during(1, 2) ? 'mint' : 'plain', inA(lt, L[1]));
      r.over += code(x0, -110, 0, 'biller: str = Field(min_length=1)', during(1, 2) ? 'mint' : 'plain', inA(lt, L[1] + 1.2));
      r.over += code(x0, -80, 0, 'amount: Decimal = Field(gt=0, decimal_places=2)', during(1, 2) ? 'mint' : 'plain', inA(lt, L[1] + 2.4));
      r.over += code(x0, -50, 0, 'status: Literal["settled", "pending", "failed"]', during(2, 3) ? 'mint' : 'plain', inA(lt, L[2]));
      r.over += code(-390, 140, 0, 'Payment.model_validate_json(text)', 'violet', inA(lt, L[3]));
      r.over += code(-390, 170, 0, 'p.model_dump_json()', 'violet', inA(lt, L[3] + 2));
      return r;
    },
    errors: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = desk(lt, { src: 'file', state: 'closed', marks: on(2) ? ['bad', 'bad', 'bad', 'bad'] : null, back: on(2) ? '4 errors' : null,
        hi: { gate: !on(2), back: on(2) }, backName: '1 ValidationError: 4 errors' });
      r.packets += loop(r.pts.s, lt, .3, 99, 1.1, 'poison') + (on(2) ? loop(r.pts.b, lt, L[2], 99, 1.1, 'poison') : '');
      r.over += code(-390, 180, 0, '{"payment_id": "1001", "biller": "", "amount": -5, "status": "done"}', 'sand', inA(lt, L[0] + .4));
      r.over += rail('One error, or four?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      var x0 = 40, E = ["('payment_id',) string_pattern_mismatch", "('biller',) string_too_short", "('amount',) greater_than", "('status',) literal_error"];
      E.forEach(function (e, i) { r.over += code(x0, -140 + i * 30, 0, e, 'danger', inA(lt, L[3] + i * .4)); });
      r.over += rail('loc · type · msg, for each fault', 'violet', inA(lt, L[3]), 0);
      return r;
    },
    fence: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var pass = on(4) && lt >= L[4] + 2.6;
      var r = desk(lt, { src: 'llm', state: pass ? 'open' : 'closed', marks: pass ? ['ok', 'ok', 'ok', 'ok'] : on(3) ? [null, null, null, 'bad'] : null,
        back: on(1) && !pass ? (on(3) ? 'literal_error' : 'json_invalid') : null, hi: { gate: during(0, 1), back: during(1, 4), form: pass },
        backName: on(3) ? '"Pending": not allowed' : 'invalid JSON at character 1' });
      r.packets += during(0, 2) ? loop(r.pts.s, lt, L[0] + .3, L[2], 1.2, 'msg') : '';
      if (during(1, 2)) r.packets += loop(r.pts.b, lt, L[1] + .3, L[2], 1.1, 'poison');
      if (during(3, 4)) r.packets += loop(r.pts.s, lt, L[3], L[4], 1.2, 'msg') + loop(r.pts.b, lt, L[3] + 1.2, L[4], 1.1, 'poison');
      if (on(4)) r.packets += ride(r.pts.s, lt, L[4] + .2, 1.1, 'back', true) + ride(r.pts.s, lt, L[4] + 1.5, 1.1, 'msg') + (pass ? loop(r.pts.f, lt, L[4] + 2.6, 99, 1.1, 'write') : '');
      r.over += code(-390, -172, 0, '```json {"payment_id": "P-1004", …, "status": "Pending"} ```', 'sand', inA(lt, L[0] + .3));
      r.over += code(40, -140, 0, 'reply.strip().removeprefix("```json").removesuffix("```")', 'mint', inA(lt, L[2]));
      r.over += code(40, -110, 0, "status: literal_error ('settled', 'pending' or 'failed')", 'danger', inA(lt, L[3] + .6));
      r.over += code(40, -80, 0, 'send that line back → "pending" → it passes', 'mint', inA(lt, L[4]));
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = desk(lt, { src: 'file', state: 'open', marks: ['ok', 'ok', 'ok', 'ok'], app: true, hi: { gate: during(1, 2), app: during(2, 3) },
        appName: on(2) ? 'Your code: business rules' : 'Your code' });
      r.packets += loop(r.pts.s, lt, .3, 99, 1.1, 'write') + loop(r.pts.f, lt, 1.4, 99, 1.1, 'write') + loop(r.pts.a, lt, 2.5, 99, 1.1, 'write');
      r.over += rail('Where does the desk stop?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -120, 'checks types and rules', 'mint', inA(lt, L[1]));
      r.over += pill(250, -88, 'never: did the payment really happen?', 'danger', inA(lt, L[1] + 1.6));
      r.over += pill(-230, 170, 'a limit for one customer: your code', 'violet', inA(lt, L[2]));
      r.over += rail('Check once, at the edge', 'mint', inA(lt, L[3]), 0);
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = desk(lt, { src: 'file', state: 'open', marks: ['ok', 'ok', 'ok', 'ok'], app: true, back: '4 errors', backTone: 'violet', hi: { gate: true } });
      r.packets += loop(r.pts.s, lt, .3, 99, 1.1, 'write') + loop(r.pts.f, lt, 1.4, 99, 1.1, 'write') + loop(r.pts.a, lt, 2.5, 99, 1.1, 'write');
      r.over += rail('Exactly what went wrong?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('One ValidationError lists every fault', 'violet', inA(lt, L[1]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -120, 'broken JSON: the same door', 'violet', inA(lt, L[2]));
      r.over += rail('Check outside data once, at the boundary', 'mint', inA(lt, L[3]), 0);
      r.over += pill(-230, 175, 'next: Projects and tooling', 'sand', inA(lt, L[4]));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
