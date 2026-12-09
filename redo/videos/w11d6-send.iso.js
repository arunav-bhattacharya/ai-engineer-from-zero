/* House 3D frames for "Sending an image, and checking what comes back" (w11d6-send).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How does it reach the model?', shape: 'The request shape', rules: 'Practical rules', break: 'Many turns, one bill', others: 'Other providers', analogy: 'A guess, not a copy', predict: 'Make a guess', guard: 'Check what comes back', cost: 'Cost follows the patches', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // P: a cropped bill -U-> the model -V-> the JSON that comes back
  var PL = { photo: G.photo(-224, -14), model: G.model(-84, 56), out: G.form(56, -14) };
  // S: the photo -U-> the message -V-> the model
  var SL = { photo: G.photo(-280, -56), msg: G.form(-140, 14), model: G.model(0, -56) };
  // R: two labelled images
  var RL = { a: G.photo(-140, -28), b: G.photo(0, 42) };
  // B: the chat history -V-> the Files API
  var BL = { chat: G.table(-126, 21, 3, 3), files: G.server(84, -84) };
  // O: the input_image part; a local model
  var OL = { part: G.form(-140, 14), local: G.model(112, -28) };
  // A: the photo -U-> the scanner -V-> the JSON
  var AL = { photo: G.photo(-280, -42), scan: G.embedder(-140, 28), out: G.form(0, -42) };
  // Q: three images that go wrong
  var QL = [G.photo(-224, -28), G.photo(-84, 42), G.photo(56, -28)];
  // G: the model -U-> the JSON -V-> a person checks -U-> the money gate
  var GL = { model: G.model(-224, -14), out: G.form(-84, 56), person: G.person(56, -14), gate: G.gate(196, 56) };
  // C: one image -U-> its cost; PDF pages
  var CL = { photo: G.photo(-224, -14), coins: G.coins(-84, 56, 2), pdf: G.docs(112, -28) };

  function bill(o, marks) {
    return D.Form({ x: o.x, y: o.y, title: 'JSON', rows: [{ label: 'biller', mark: marks[0] }, { label: 'amount', mark: marks[1] }, { label: 'due', mark: marks[2] }], highlight: marks.hl });
  }

  var S = {
    pickup: function (lt, L) {
      var Lk = { pm: D.Connect(PL.photo, PL.model, { variant: 'solid' }), mo: D.Connect(PL.model, PL.out, { variant: 'solid' }) };
      var ents = D.Photo({ x: PL.photo.x, y: PL.photo.y, highlight: lt < 2 }) + D.Model({ x: PL.model.x, y: PL.model.y }) + bill(PL.out, [null, null, null]);
      var over = name(PL.photo, 'a cropped bill') + name(PL.model, 'the model') + pill(PL.out.x + 30, PL.out.y - 70, 'what comes back', 'sand', 1);
      over += rail('How does the image reach the model? What do you check?', 'ink', inA(lt, 3.6));
      var pk = loop(Lk.pm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.mo.pts, lt, 1.2, 99, 1.4, 'back');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    shape: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pm: D.Connect(SL.photo, SL.msg, { variant: 'solid' }), mm: D.Connect(SL.msg, SL.model, { variant: 'solid' }) };
      var ents = D.Photo({ x: SL.photo.x, y: SL.photo.y, highlight: on(1) && lt < L[1] + 5 }) + D.Form({ x: SL.msg.x, y: SL.msg.y, title: 'message', rows: [{ label: 'image', mark: 'ok' }, { label: 'text', mark: lt > 4 ? 'ok' : null }], highlight: lt < L[1] }) + D.Model({ x: SL.model.x, y: SL.model.y });
      var over = name(SL.photo, 'the bill') + name(SL.msg, 'the user message') + name(SL.model, 'Claude');
      over += pill(200, 60, 'an image block, then a text block', 'plain', inA(lt, 1.4));
      over += pill(200, 94, 'base64: the bytes as plain text, for JSON', 'sand', inA(lt, L[1] + .3));
      over += pill(200, 128, 'image first, then the question', 'mint', inA(lt, L[1] + 7));
      var pk = loop(Lk.pm.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.mm.pts, lt, 1.4, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    rules: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Photo({ x: RL.a.x, y: RL.a.y, highlight: !on(1) }) + fade(D.Photo({ x: RL.b.x, y: RL.b.y, highlight: on(1) }), inA(lt, L[1] + .6));
      var over = fade(name(RL.a, 'Image 1:', null, on(1) ? 'violet' : 'plain'), inA(lt, L[1] + .3)) + fade(name(RL.b, 'Image 2:', null, 'violet'), inA(lt, L[1] + .8));
      over += col([['JPEG, PNG, GIF or WebP', 'plain'], ['a GIF: the first frame only', 'sand'], ['under 10 MB as base64', 'plain']], 220, -120, lt, 1.6, 2.6);
      over += pill(200, 130, 'label each image in the text', 'mint', inA(lt, L[1] + 2.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = on(1) ? (lt > L[1] + 2 ? 10 : 6) : 3;
      var Lk = { cf: lt > L[1] + 6 ? D.Connect(BL.chat, BL.files, { variant: 'solid' }) : null };
      var ents = D.Table({ x: BL.chat.x, y: BL.chat.y, rows: n, cols: 3, highlight: on(1) && lt < L[1] + 6 }) + fade(D.Server({ x: BL.files.x, y: BL.files.y, units: 2, highlight: true }), inA(lt, L[1] + 6));
      var over = pill(-150, 128, 'the chat history: base64 in every turn', 'plain', 1);
      over += rail('The obvious way: keep the base64 in the history', 'ink', span(lt, .3, L[1]));
      over += pill(-220, -120, 'ten turns: ten copies of the same bytes', 'danger', inA(lt, L[1] + 2.4));
      over += pill(240, -40, 'the Files API: upload once, refer by file ID', 'mint', inA(lt, L[1] + 6.2));
      var pk = Lk.cf ? loop(Lk.cf.pts, lt, L[1] + 6.4, 99, 1.4, 'write') : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    others: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Form({ x: OL.part.x, y: OL.part.y, title: 'input_image', rows: [{ label: 'URL', mark: 'ok' }, { label: 'data URL', mark: 'ok' }, { label: 'file ID', mark: 'ok' }], highlight: lt < L[2] }) +
        fade(D.Model({ x: OL.local.x, y: OL.local.y, mat: 'green', highlight: on(2) }), inA(lt, L[2]));
      var over = name(OL.part, 'OpenAI Responses API');
      over += pill(-160, -120, 'detail: from low to original', 'plain', inA(lt, L[1] + .2));
      over += pill(-160, -86, 'low: not always fewer tokens than high', 'sand', inA(lt, L[1] + 2.6));
      over += fade(name(OL.local, 'Qwen3.5 4B in Ollama: text and images', null, 'mint'), inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ps: D.Connect(AL.photo, AL.scan, { variant: 'solid' }), so: D.Connect(AL.scan, AL.out, { variant: 'solid' }) };
      var ents = D.Photo({ x: AL.photo.x, y: AL.photo.y }) + D.Embedder({ x: AL.scan.x, y: AL.scan.y, highlight: lt < L[1] }) + bill(AL.out, ['ok', lt > L[1] + 2 ? 'bad' : 'ok', 'ok']);
      var over = name(AL.photo, 'the page') + name(AL.scan, 'the scanner that bills per tile');
      over += pill(AL.out.x + 30, AL.out.y - 70, 'the model makes a guess', 'danger', inA(lt, 3.6));
      over += col([['the guess = the JSON that comes back', 'mint'], ['a wrong digit looks just as sure', 'danger']], 200, 60, lt, L[1] + .3, 2.4);
      var pk = loop(Lk.ps.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.so.pts, lt, 1.4, 99, 1.4, 'back');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = QL.map(function (q, i) { return fade(D.Photo({ x: q.x, y: q.y, mat: on(1) ? 'orange' : null, highlight: on(1) && lt > L[1] + .4 + i * 1.4 }), on(1) ? 1 : .35); }).join('');
      var over = rail('Pause and guess: which images go wrong?', 'violet', span(lt, 2.4, L[1]), 1);
      var nm = ['low quality', 'rotated', 'under 200 pixels'];
      QL.forEach(function (q, i) { over += fade(name(q, nm[i], null, 'danger'), inA(lt, L[1] + .4 + i * 1.4)); });
      over += col([['counts and positions: approximate', 'sand'], ['no identifying people', 'plain'], ['cannot tell if AI-generated', 'plain']], 220, 80, lt, L[1] + 5, 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mo: D.Connect(GL.model, GL.out, { variant: 'solid' }), op: on(1) ? D.Connect(GL.out, GL.person, { variant: 'solid' }) : null, pg: lt > L[1] + 5 ? D.Connect(GL.person, GL.gate, { variant: 'dashed' }) : null };
      var ents = D.Model({ x: GL.model.x, y: GL.model.y }) + bill(GL.out, ['ok', on(1) ? 'bad' : null, on(1) ? 'bad' : null]) +
        fade(D.Person({ x: GL.person.x, y: GL.person.y, role: 'person', face: 'right' }), inA(lt, L[1])) + fade(D.Gate({ x: GL.gate.x, y: GL.gate.y, state: 'closed', highlight: true }), inA(lt, L[1] + 5));
      var over = pill(GL.model.x, GL.model.y - 62, 'the model', 'plain', 1) + name(GL.out, 'parse the JSON');
      over += rail('Extracted values: input that you do not trust', 'ink', inA(lt, .3));
      over += fade(pill(GL.person.x, GL.person.y - 70, 'flags: an empty field, an amount that is no number', 'sand', 1), inA(lt, L[1] + .3));
      over += fade(name(GL.person, 'a person checks')+ name(GL.gate, 'money moves only on a match', null, 'violet'), inA(lt, L[1] + 5.2));
      var pk = loop(Lk.mo.pts, lt, .6, 99, 1.4, 'back') + (Lk.op ? loop(Lk.op.pts, lt, L[1] + .4, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    cost: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pc: D.Connect(CL.photo, CL.coins, { variant: 'solid' }) };
      var ents = D.Photo({ x: CL.photo.x, y: CL.photo.y }) + D.Coins({ x: CL.coins.x, y: CL.coins.y, stacks: [3, 5], highlight: lt < L[1] }) +
        fade(D.Docs({ x: CL.pdf.x, y: CL.pdf.y, count: 8, highlight: on(1) }), inA(lt, L[1]));
      var over = pill(CL.photo.x - 30, G.under(CL.photo), '1000 × 1000: 1,296 tokens', 'plain', 1) + name(CL.coins, '1,000 images: about $5.18', null, 'sand');
      over += pill(-200, -130, 'Opus 5.5: $4 per million input tokens', 'plain', inA(lt, 2.6));
      over += fade(name(CL.pdf, 'a PDF page: an image + 1,500 to 3,000 text tokens', null, 'violet'), inA(lt, L[1] + .3));
      var pk = loop(Lk.pc.pts, lt, .6, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pm: D.Connect(PL.photo, PL.model, { variant: 'solid' }), mo: D.Connect(PL.model, PL.out, { variant: 'solid' }) };
      var ents = D.Photo({ x: PL.photo.x, y: PL.photo.y }) + D.Model({ x: PL.model.x, y: PL.model.y }) + bill(PL.out, ['ok', 'ok', 'ok']);
      var over = name(PL.photo, '1. crop before you send', null, 'mint') + name(PL.model, '2. image first, question second', null, 'mint') + pill(PL.out.x + 30, PL.out.y - 70, '3. check every field', 'mint', 1);
      over += rail('Next: sound', 'violet', inA(lt, L[1] + .3), 1);
      var pk = loop(Lk.pm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.mo.pts, lt, 1.2, 99, 1.4, 'back');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
