/* House 3D frames for "One Pydantic class, and validate-and-retry" (w03d4-pydantic).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the paper form and the clerk of "From JSON please to constrained decoding", called back:
   a clerk returns a form with a sticky note on the empty box. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'One shape, three providers', class: 'One Pydantic class', helpers: 'A parse helper on each provider', trap: 'A trap in old tutorials',
    fallback: 'The portable fallback', form: 'The form comes back', guard: 'A few tries, then stop', moral: 'The moral' };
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
  var ROWS = function (marks) { marks = marks || []; return [{ label: 'intent', mark: marks[0] }, { label: 'amount', mark: marks[1] }, { label: 'due', mark: marks[2] }]; };

  // the hub: the class (or the text) -(U, 12)-> your code; your code -(V)-> Claude, -(U)-> OpenAI, -(U back)-> Ollama
  var H = { src: G.form(-168, -70), app: G.app(0, 14), cl: G.model(168, -70), oa: G.model(168, 98), ol: G.model(-168, 98) };
  function hub(o) {
    var c = D.Connect(H.src, H.app, {}), L = {};
    ['cl', 'oa', 'ol'].forEach(function (k) { L[k] = D.Connect(H.app, H[k], { heads: 'both', variant: o.off && o.off[k] ? 'dashed' : 'solid' }); });
    var src = o.text ? D.Docs({ x: H.src.x, y: H.src.y }) : D.Form({ x: H.src.x, y: H.src.y, title: 'class', rows: ROWS(), mat: 'purple', highlight: o.hiSrc });
    var ents = src + D.App({ x: H.app.x, y: H.app.y, highlight: o.hiApp }) + D.Model({ x: H.cl.x, y: H.cl.y, glow: true, highlight: o.hi === 'cl' }) +
      D.Model({ x: H.oa.x, y: H.oa.y, glow: true, highlight: o.hi === 'oa' }) + D.Model({ x: H.ol.x, y: H.ol.y, mat: 'green', glow: true, highlight: o.hi === 'ol' });
    var over = name(H.src, o.text ? 'Free text' : 'PaymentRequest', 'file') + name(H.app, 'Your code') + name(H.cl, 'Claude') + name(H.oa, 'OpenAI') + name(H.ol, 'Ollama');
    return { c: c, L: L, links: c.svg + L.cl.svg + L.oa.svg + L.ol.svg, ents: ents, over: over };
  }
  // one call: your code -(V, 22)-> one model
  var B = { app: G.app(-168, 56), model: G.model(140, -98) };
  // the form: the model, as a person -(U, 12)-> the form -(V, 12)-> the clerk
  var FM = { writer: G.person(-252, -14), form: G.form(-84, 70), clerk: G.person(84, -14), coins: G.coins(224, 98, 2) };
  // the guard: your code -(V, 12)-> the local model; the retry log on its own spot
  var GD = { app: G.app(-196, 70), model: G.model(-28, -14), log: G.table(154, 77, 4, 3) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = hub({ text: true, hiApp: lt < L[1] });
      var over = b.over + pill(0, -62, 'intent · amount · due date', 'violet', inA(lt, f(0, .5)));
      if (lt >= L[1]) {
        over += pill(H.cl.x + 30, H.cl.y - 66, 'shape 1?', 'sand', inA(lt, L[1] + .2));
        over += pill(H.oa.x, H.oa.y + 88, 'shape 2?', 'sand', inA(lt, L[1] + .4));
        over += pill(H.ol.x, H.ol.y + 88, 'shape 3?', 'sand', inA(lt, L[1] + .6));
      }
      over += rail('Three times? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)), 1);
      var pk = loop(b.c.pts, lt, .4, 99, 1.2, 'msg', false, 'rect');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    class: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var fm = G.form(-224, 14), ok = lt >= f(3, .6);
      var ents = D.Form({ x: fm.x, y: fm.y, title: 'class', rows: ROWS(ok ? ['ok', 'ok', 'ok'] : []), mat: 'purple', highlight: true });
      var over = name(fm, 'class PaymentRequest(BaseModel)', 'file');
      over += rail('Once: a Python class becomes a JSON schema', 'ink', inA(lt, L[0] + .3));
      over += pill(0, 196, 'a cousin of a Kotlin data class + Jackson + Bean Validation', 'sand', inA(lt, f(0, .6)));
      over += pill(COL(0).x - 20, COL(0).y, 'intent: Literal["pay_bill", ...]', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(1).x - 20, COL(1).y, 'amount: float | None', 'violet', inA(lt, f(1, .55)));
      over += pill(COL(2).x - 20, COL(2).y + 10, 'unknown? ask for null', 'mint', inA(lt, L[2] + .2));
      over += pill(COL(3).x - 20, COL(3).y + 10, 'Field(description=...)', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(4).x - 20, COL(4).y + 20, 'model_json_schema()', 'plain', inA(lt, L[3] + .2));
      over += pill(COL(5).x - 20, COL(5).y + 20, 'model_validate_json(text)', 'plain', inA(lt, f(3, .3)));
      over += pill(COL(6).x - 20, COL(6).y + 20, 'a real object, or ValidationError', 'mint', inA(lt, f(3, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    helpers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[3] ? 'ol' : lt >= L[2] ? 'oa' : lt >= L[1] ? 'cl' : null;
      var b = hub({ hi: k, hiSrc: !k });
      var over = b.over + rail('Write the class once. Each provider has a helper.', 'ink', inA(lt, L[0] + .2));
      over += pill(40, -120, 'messages.parse(output_format=...)', 'violet', inA(lt, L[1] + .2));
      over += pill(40, -88, 'resp.parsed_output', 'mint', inA(lt, f(1, .55)));
      over += pill(H.oa.x, H.oa.y + 88, 'responses.parse(text_format=...)', 'violet', inA(lt, L[2] + .2));
      over += pill(H.oa.x, H.oa.y + 120, 'resp.output_parsed', 'mint', inA(lt, f(2, .55)));
      over += pill(H.ol.x, H.ol.y + 88, 'format= / response_format=', 'violet', inA(lt, L[3] + .2));
      var pk = loop(b.c.pts, lt, .4, 99, 1.2, 'mine') + (k ? loop(b.L[k].pts, lt, (k === 'cl' ? L[1] : k === 'oa' ? L[2] : L[3]) + .3, 99, 1.3, 'mine') : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var fix = lt >= L[1];
      var l = D.Connect(B.app, B.model, { heads: 'both', variant: fix ? 'solid' : 'cut' });
      var ents = D.App({ x: B.app.x, y: B.app.y }) + D.Model({ x: B.model.x, y: B.model.y, mat: fix ? 'blue' : 'orange', highlight: !fix });
      var over = name(B.app, 'A copied raw call') + name(B.model, 'Claude');
      over += pill(COL(2).x, COL(2).y, 'raw top-level output_format', 'danger', inA(lt, L[0] + .3));
      over += pill(COL(3).x, COL(3).y, 'deprecated; needs a beta header', 'danger', inA(lt, f(0, .55)));
      over += pill(COL(5).x, COL(5).y, 'raw call: output_config', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(6).x, COL(6).y, 'parse(output_format=...): fine', 'mint', inA(lt, f(1, .55)), 'check');
      var pk = fix ? loop(l.pts, lt, L[1] + .3, 99, 1.3, 'req') : ride(l.pts, lt, .5, 1.6, 'poison', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    fallback: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bad = lt >= L[3];
      var l = D.Connect(B.app, B.model, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt >= L[1] }) + D.Model({ x: B.model.x, y: B.model.y, mat: 'green', glow: true, highlight: lt < L[1] }) +
        D.Form({ x: -42, y: 77, title: 'schema', rows: ROWS(bad ? ['ok', 'bad', 'ok'] : []), mat: 'purple', highlight: bad });
      var over = name(B.app, 'llm.py: chat()') + P({ x: B.model.x, y: B.model.y - 44, text: 'A small local model', tone: 'plain' });   // above the chip: under it, the card sat on the link
      over += pill(B.model.x - 160, B.model.y, 'odd output, now and then', 'sand', inA(lt, f(0, .5)));
      over += rail('A fallback for any provider: it needs only chat()', 'ink', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y + 40, '1. schema in the system prompt', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(3).x, COL(3).y + 40, '2. "reply with JSON only"', 'violet', inA(lt, f(2, .3)));
      over += pill(COL(4).x, COL(4).y + 40, '3. strip fences, then validate', 'violet', inA(lt, f(2, .65)));
      over += pill(COL(5).x, COL(5).y + 40, '4. error? send it back, ask for a fix', 'sand', inA(lt, L[3] + .2));
      var pk = loop(l.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') + loop(l.pts, lt, L[1] + 1, 99, 1.3, bad ? 'poison' : 'back', true, bad ? 'rect' : null);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    form: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var back = lt >= L[1], map = lt >= L[2], brk = lt >= L[3], fixed = lt >= f(2, .6);
      var a = D.Connect(FM.writer, FM.form, { heads: 'both' }), b = D.Connect(FM.form, FM.clerk, { heads: 'both' });
      var ents = D.Person({ x: FM.writer.x, y: FM.writer.y, role: 'person', face: 'right', highlight: map && !brk }) + D.Form({ x: FM.form.x, y: FM.form.y, title: 'form', rows: ROWS(fixed ? ['ok', 'ok', 'ok'] : ['ok', back ? 'bad' : null, 'ok']), mat: 'yellow', highlight: back && !fixed }) +
        D.Person({ x: FM.clerk.x, y: FM.clerk.y, role: 'agent', face: 'left', highlight: lt < L[2] });
      var over = name(FM.writer, map ? 'The person = the model' : 'The person') + name(FM.clerk, map ? 'The clerk = the validator' : 'The clerk');
      over += rail('The paper form and the clerk, again', 'ink', inA(lt, L[0] + .2) * (back ? 0 : 1));
      over += pill(FM.form.x + 10, FM.form.y - 70, map ? 'sticky note = the error text' : 'sticky note: "amount is missing"', map ? 'violet' : 'sand', inA(lt, f(1, .4)) * (fixed ? 0 : 1));
      if (fixed) over += pill(FM.form.x + 10, FM.form.y - 70, 'fixed, once it sees the complaint', 'mint', inA(lt, f(2, .6)), 'check');
      if (brk) {
        ents += fade(D.Coins({ x: FM.coins.x, y: FM.coins.y, stacks: [3, 6] }), inA(lt, L[3] + .2));
        over += rail('The picture breaks on cost', 'sand', inA(lt, L[3]));
        over += fade(P({ x: FM.coins.x, y: FM.coins.y + 58, text: 'each retry: a full call', tone: 'danger' }), inA(lt, f(3, .4)));
      }
      var pk = loop(a.pts, lt, .4, L[1], 1.3, 'write', false, 'rect') + (back ? loop(b.pts, lt, L[1] + .2, 99, 1.3, 'msg', true, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var tries = Math.min(3, 1 + Math.floor(lt / 1.4)), big = lt >= L[3];
      var l = D.Connect(GD.app, GD.model, { heads: 'both' });
      var ents = D.App({ x: GD.app.x, y: GD.app.y, highlight: lt < L[1] }) + D.Model({ x: GD.model.x, y: GD.model.y, mat: 'green', glow: true, highlight: big }) +
        D.Table({ x: GD.log.x, y: GD.log.y, rows: 4, cols: 3, status: ['bad', tries > 1 ? 'bad' : '', tries > 2 ? 'bad' : ''], highlight: lt >= L[1] && lt < L[2] });
      var over = name(GD.app, 'MAX_TRIES = 3') + name(GD.model, big ? 'qwen3.5:9b: 6.6 to 7.6 GB' : 'qwen3.5:4b') + name(GD.log, 'Log every retry', 'file');
      over += pill(GD.app.x + 10, GD.app.y - 66, tries >= 3 && lt < L[1] ? 'try 3 failed: raise' : 'try ' + tries, tries >= 3 ? 'danger' : 'plain', lt < L[1] ? 1 : 0);
      over += rail('A few tries, then raise. Never loop forever.', 'ink', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'retries often? fix the prompt', 'sand', inA(lt, f(1, .55)));
      over += rail('Ollama docs: schema in the prompt, temperature 0', 'mint', inA(lt, L[2] + .2));
      if (big) over += pill(GD.model.x + 10, GD.model.y - 66, 'not measured in this lesson', 'sand', inA(lt, f(3, .5)));
      var pk = lt < L[1] ? loop(l.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') : loop(l.pts, lt, L[1], 99, 1.3, 'req');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var b = hub({ hiSrc: true });
      var over = b.over + rail('One class. One parse helper per provider.', 'ink', inA(lt, L[0] + .2));
      over += rail('Local models: validate, and retry with the error', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(b.c.pts, lt, .4, 99, 1.2, 'mine') + ['cl', 'oa', 'ol'].map(function (k, i) { return loop(b.L[k].pts, lt, .8 + .3 * i, 99, 1.3, 'mine'); }).join('');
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
