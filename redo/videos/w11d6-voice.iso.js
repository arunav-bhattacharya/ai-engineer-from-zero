/* House 3D frames for "Speech to text, voice agents, and card data" (w11d6-voice).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How does a call get in?', stt: 'Speech to text', names: 'Copy an old tutorial?', options: 'The request options', local: 'Transcribe locally', analogy: 'Three people on the line', predict: 'Make a guess', name: 'Speech to speech', guard: 'Card data in sound and pictures', moral: 'The moral' };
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
  // P: the caller -U-> the mic -U-> the model
  var PL = { caller: G.person(-322, -77), mic: G.mic(-182, -7), model: G.model(-42, 63) };
  // T: mic -U-> spectrogram -V-> encoder -U-> text
  var TL2 = { mic: G.mic(-252, -28), spec: G.photo(-112, 42), enc: G.embedder(28, -28), text: G.docs(168, 42) };
  // N: the model names form
  var NL = { form: G.form(-140, 14) };
  // O: the request form
  var OL = { form: G.form(-140, 14) };
  // L: mic -U-> your Mac; a memory chart
  var LL = { mic: G.mic(-238, -35), mac: G.device(-98, 35), chart: G.odds(112, 0, 3, 4) };
  // A: the caller -U-> typist -V-> clerk -U-> reader
  var AL = { caller: G.person(-294, -49), typist: G.person(-154, 21), clerk: G.person(-14, -49), reader: G.person(126, 21) };
  // D: the delay chart
  var DL = { chart: G.odds(14, 35, 3, 4, 'U'), watch: G.stopwatch(-224, -42) };
  // G: a photo -U-> mask <-V- a mic; mask -V-> the log
  var GL = { photo: G.photo(-252, -42), mic: G.mic(-252, 98), card: G.card(-112, 28), log: G.ledger(28, -42) };

  var S = {
    pickup: function (lt, L) {
      var Lk = { cm: D.Connect(PL.caller, PL.mic, { variant: 'solid' }), mm: D.Connect(PL.mic, PL.model, { variant: 'dashed' }) };
      var ents = D.Person({ x: PL.caller.x, y: PL.caller.y, role: 'customer', face: 'right' }) + D.Mic({ x: PL.mic.x, y: PL.mic.y, waves: true, highlight: true }) + D.Model({ x: PL.model.x, y: PL.model.y });
      var over = name(PL.caller, 'a caller') + name(PL.model, 'reads only tokens');
      over += pill(180, -110, 'images: patches', 'plain', inA(lt, .4));
      over += pill(180, -76, 'a phone call: ?', 'violet', inA(lt, 2.4));
      over += pill(180, 120, 'a card number, read aloud', 'danger', inA(lt, 5.4));
      var pk = loop(Lk.cm.pts, lt, .6, 99, 1.4, 'msg');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    stt: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ms: on(1) ? D.Connect(TL2.mic, TL2.spec, { variant: 'solid' }) : null, se: on(2) ? D.Connect(TL2.spec, TL2.enc, { variant: 'solid' }) : null, et: on(2) ? D.Connect(TL2.enc, TL2.text, { variant: 'solid' }) : null };
      var ents = D.Mic({ x: TL2.mic.x, y: TL2.mic.y, waves: true }) + D.Docs({ x: TL2.text.x, y: TL2.text.y, count: 4, highlight: lt < L[1] }) +
        fade(D.Photo({ x: TL2.spec.x, y: TL2.spec.y, mat: 'violet', highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Embedder({ x: TL2.enc.x, y: TL2.enc.y, highlight: on(2) }), inA(lt, L[2]));
      var over = name(TL2.mic, 'the recording') + name(TL2.text, 'text: your normal pipeline', null, 'mint');
      over += rail('Speech to text writes down the recording', 'ink', inA(lt, .3));
      over += fade(name(TL2.spec, '30 s of sound: a spectrogram', null, 'violet'), inA(lt, L[1] + .3));
      over += fade(pill(TL2.enc.x, TL2.enc.y - 64, 'encoder: vectors; decoder: text', 'plain', 1), inA(lt, L[2] + .3));
      var pk = (Lk.ms ? loop(Lk.ms.pts, lt, L[1] + .4, 99, 1.4, 'msg') : '') + (Lk.se ? loop(Lk.se.pts, lt, L[2] + .4, 99, 1.4, 'req') + loop(Lk.et.pts, lt, L[2] + 1.2, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    names: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Form({ x: NL.form.x, y: NL.form.y, title: 'models', rows: [{ label: 'whisper-1', mark: on(1) ? 'bad' : null }, { label: 'gpt-4o-transcribe', mark: on(1) ? 'bad' : null }, { label: 'gpt-transcribe', mark: lt > L[1] + 6 ? 'ok' : null }], highlight: true });
      var over = name(NL.form, 'an old tutorial');
      over += rail('The obvious move: copy the old code', 'ink', span(lt, .3, L[1]));
      over += rail('OpenAI gave its speech models new names', 'danger', inA(lt, L[1]));
      over += pill(200, -60, 'deprecated: shutdown February 2027', 'danger', inA(lt, L[1] + 1.4));
      over += pill(200, -26, 'recommended now: gpt-transcribe', 'mint', inA(lt, L[1] + 6.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    options: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Form({ x: OL.form.x, y: OL.form.y, title: 'request', rows: [{ label: 'file', mark: 'ok' }, { label: 'prompt', mark: lt > 2.4 ? 'ok' : null }, { label: 'keywords', mark: lt > 4 ? 'ok' : null }, { label: 'languages', mark: on(1) ? 'ok' : null }], highlight: true });
      var over = name(OL.form, 'a transcription request');
      over += col([['files up to 25 MB', 'plain'], ['prompt: context', 'plain'], ['keywords: terms you expect to hear', 'plain']], 200, -120, lt, .4, 2);
      over += pill(200, 30, 'languages, never with language', 'sand', inA(lt, L[1] + .3));
      over += pill(200, 64, 'speaker labels: a deprecated model only', 'danger', inA(lt, L[1] + 3.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    local: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mm: D.Connect(LL.mic, LL.mac, { variant: 'solid' }) };
      var bars = [{ label: 'tiny', p: .1, t: '1 GB' }, { label: 'turbo', p: on(1) ? .6 : .02, t: on(1) ? '6 GB' : '' }, { label: 'large', p: lt > 4 ? 1 : .02, t: lt > 4 ? '10 GB' : '' }];
      var ents = D.Mic({ x: LL.mic.x, y: LL.mic.y, waves: true }) + D.Device({ x: LL.mac.x, y: LL.mac.y, highlight: on(1) }) +
        fade(D.Odds({ x: LL.chart.x, y: LL.chart.y, gap: 4, max: 110, bars: bars, pick: on(1) ? 1 : null, highlight: true }), inA(lt, 2.6));
      var over = name(LL.mic, 'the recording') + name(LL.mac, 'your Mac', null, on(1) ? 'mint' : 'plain');
      over += rail('Whisper: open weights, MIT license', 'ink', inA(lt, .3));
      over += fade(P({ x: LL.chart.x + 20, y: G.under(LL.chart) + 10, text: 'memory, by size', tone: 'plain' }), inA(lt, 2.8));
      over += pill(-200, -120, 'turbo: about 8 × faster than large', 'sand', inA(lt, L[1] + 2));
      over += pill(-200, 150, 'MLX Whisper: the Apple GPU; the audio stays home', 'mint', inA(lt, L[1] + 5));
      var pk = loop(Lk.mm.pts, lt, .6, 99, 1.4, 'msg');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ct: lt > 2.6 ? D.Connect(AL.caller, AL.typist, { variant: 'solid' }) : null, tc: lt > 4 ? D.Connect(AL.typist, AL.clerk, { variant: 'solid' }) : null, cr: lt > 5.4 ? D.Connect(AL.clerk, AL.reader, { variant: 'solid' }) : null };
      var ents = D.Person({ x: AL.caller.x, y: AL.caller.y, role: 'customer', face: 'right' }) + fade(D.Person({ x: AL.typist.x, y: AL.typist.y, role: 'person', face: 'right' }), inA(lt, 2.6)) +
        fade(D.Person({ x: AL.clerk.x, y: AL.clerk.y, role: 'agent', face: 'right' }), inA(lt, 4)) + fade(D.Person({ x: AL.reader.x, y: AL.reader.y, role: 'person', face: 'right' }), inA(lt, 5.4));
      var over = name(AL.caller, 'the caller') + fade(name(AL.typist, 'a typist'), inA(lt, 2.8)) + fade(name(AL.clerk, 'a clerk'), inA(lt, 4.2)) + fade(name(AL.reader, 'a reader'), inA(lt, 5.6));
      over += col([['the typist = speech to text', 'mint'], ['the clerk = the language model', 'mint'], ['the reader = text to speech', 'mint']], -150, 120, lt, L[1] + .4, 1.6);
      over += rail('Together: a voice agent', 'violet', inA(lt, L[1] + 6), 1);
      var pk = (Lk.ct ? loop(Lk.ct.pts, lt, 2.8, 99, 1.4, 'msg') : '') + (Lk.tc ? loop(Lk.tc.pts, lt, 4.2, 99, 1.4, 'req') : '') + (Lk.cr ? loop(Lk.cr.pts, lt, 5.6, 99, 1.4, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'one after another', p: on(1) ? .75 : .02, t: on(1) ? '2 to 4 s' : '?' }, { label: 'streamed', p: lt > L[1] + 3 ? .2 : .02, t: lt > L[1] + 3 ? 'under 1 s' : '' }];
      var ents = D.Stopwatch({ x: DL.watch.x, y: DL.watch.y, value: on(1) ? .7 : .3, highlight: true }) + D.Odds({ x: DL.chart.x, y: DL.chart.y, axis: 'U', gap: 5, max: 110, mat: 'orange', bars: bars, highlight: true });
      var over = name(DL.watch, 'each waits for the one before');
      over += rail('Pause and guess: how much delay?', 'violet', span(lt, 3.6, L[1]), 1);
      over += pill(220, -110, 'LiveKit, a vendor: a stream under 1 second', 'sand', inA(lt, L[1] + 3.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'one after another', p: .75, t: '2 to 4 s' }, { label: 'streamed', p: .2, t: 'under 1 s' }, { label: 'speech to speech', p: lt > 1.4 ? .1 : .02, t: lt > 1.4 ? 'under 0.5 s' : '' }];
      var ents = D.Stopwatch({ x: DL.watch.x, y: DL.watch.y, value: .2 }) + D.Odds({ x: DL.chart.x, y: DL.chart.y, axis: 'U', gap: 5, max: 110, mat: 'orange', bars: bars, pick: 2, highlight: true });
      var over = name(DL.watch, 'no text step between');
      over += rail('Speech to speech: audio in, audio out', 'ink', inA(lt, .3));
      over += pill(220, -110, 'OpenAI Realtime, Gemini Live', 'plain', inA(lt, 4.6));
      over += pill(220, -76, 'less control over each step', 'sand', inA(lt, L[1] + 2.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pc: D.Connect(GL.photo, GL.card, { variant: 'solid' }), mc: D.Connect(GL.mic, GL.card, { variant: 'solid' }), cl: on(1) ? D.Connect(GL.card, GL.log, { variant: 'solid' }) : null };
      var ents = D.Photo({ x: GL.photo.x, y: GL.photo.y }) + D.Mic({ x: GL.mic.x, y: GL.mic.y, waves: true }) + D.Card({ x: GL.card.x, y: GL.card.y, highlight: true }) +
        fade(D.Ledger({ x: GL.log.x, y: GL.log.y, highlight: on(1) }), inA(lt, L[1]));
      var over = pill(GL.photo.x, GL.photo.y - 60, 'a photo of a statement', 'plain', 1) + name(GL.mic, 'a caller reads the number');
      over += pill(GL.card.x + 150, GL.card.y + 44, on(1) ? 'mask first: only the last 4 digits' : 'card data', on(1) ? 'mint' : 'danger', 1);
      over += fade(pill(GL.log.x + 40, GL.log.y - 70, 'then the log', 'plain', 1), inA(lt, L[1] + .3));
      over += pill(220, 150, 'must stay inside: a local model', 'violet', inA(lt, L[2] + .2));
      var pk = loop(Lk.pc.pts, lt, .6, 99, 1.4, 'poison') + loop(Lk.mc.pts, lt, 1, 99, 1.4, 'poison') + (Lk.cl ? loop(Lk.cl.pts, lt, L[1] + .4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ct: D.Connect(AL.caller, AL.typist, { variant: 'solid' }), tc: D.Connect(AL.typist, AL.clerk, { variant: 'solid' }), cr: D.Connect(AL.clerk, AL.reader, { variant: 'solid' }) };
      var ents = D.Person({ x: AL.caller.x, y: AL.caller.y, role: 'customer', face: 'right' }) + D.Person({ x: AL.typist.x, y: AL.typist.y, role: 'person', face: 'right' }) +
        D.Person({ x: AL.clerk.x, y: AL.clerk.y, role: 'agent', face: 'right' }) + D.Person({ x: AL.reader.x, y: AL.reader.y, role: 'person', face: 'right' });
      var over = name(AL.caller, 'the caller') + name(AL.typist, '1. audio becomes text', null, 'mint') + pill(AL.clerk.x, AL.clerk.y - 66, '2. each step adds delay', 'sand', 1) + name(AL.reader, 'the reply');
      over += pill(-150, 150, '3. mask card numbers before any log', 'mint', inA(lt, 4.4));
      over += rail('Next: Inference optimization', 'violet', inA(lt, L[1] + .3), 1);
      var pk = loop(Lk.ct.pts, lt, .4, 99, 1.4, 'msg') + loop(Lk.tc.pts, lt, 1.2, 99, 1.4, 'req') + loop(Lk.cr.pts, lt, 2, 99, 1.4, 'back');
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
