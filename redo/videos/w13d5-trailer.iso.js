/* House 3D frames for "A demo is a trailer: shot list and talk track" (w13d5-trailer).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trailer: 'A trailer', shots: 'A shot list', predict: 'Make a guess',
    break: 'Record it by hand?', tape: 'A tape', guard: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // the reviewer 12 cells up the -U line from the demo; the VHS camera and the tape along the V line behind it;
  // the shot list and the privacy lens 6 cells down the -V line in front
  var Sy = { user: G.person(-280, -56), demo: G.photo(-112, 28), cam: G.camera(-28, -14), tape: G.docs(56, -56),
    watch: G.stopwatch(-196, -112), list: G.form(-196, 70), lens: G.lens(-196, 70), gate: G.gate(0, 84), dice: G.dice(98, 35) };
  // the analogy: the whole film (a shelf of reels) and the three trailer scenes on one U line
  var An = { film: G.shelf(-280, -84), s1: G.photo(-168, -28), s2: G.photo(-84, 14), s3: G.photo(0, 56) };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -92, LOW = { x: 40, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };

  // the floor; o: hi {...}, cam (the camera shows), tape (the tape drives it), watch (0 to 1), list, lens, stale
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {};
    var ud = D.Connect(Sy.user, Sy.demo, { heads: 'end', variant: hi.ud ? 'solid' : 'dashed' }),
      tc = D.Connect(Sy.tape, Sy.cam, { heads: 'end', variant: o.tape ? (hi.tape ? 'solid' : 'dashed') : 'off' }),
      cd = D.Connect(Sy.cam, Sy.demo, { heads: 'end', variant: o.cam ? (hi.cam ? 'solid' : 'dashed') : 'off' });
    var links = ud.svg + (o.tape ? tc.svg : '') + (o.cam ? cd.svg : '');
    var ents = '';
    if (o.tape) ents += D.Docs({ x: Sy.tape.x, y: Sy.tape.y, highlight: hi.tape });
    if (o.cam) ents += D.Camera({ x: Sy.cam.x, y: Sy.cam.y, label: o.tape ? 'VHS' : 'REC', rec: true, highlight: hi.cam });
    if (o.watch != null) ents += D.Stopwatch({ x: Sy.watch.x, y: Sy.watch.y, value: o.watch, highlight: hi.watch });
    ents += D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user }) +
      D.Photo({ x: Sy.demo.x, y: Sy.demo.y, highlight: hi.demo });
    if (o.list) ents += D.Form({ x: Sy.list.x, y: Sy.list.y, highlight: hi.list, rows: o.list });
    if (o.lens) ents += D.Lens({ x: Sy.lens.x, y: Sy.lens.y, highlight: hi.lens });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: Sy.user.x - 66, y: Sy.user.y + 20, text: 'a reviewer', tone: tone('user') }) +
      P({ x: Sy.demo.x + 6, y: G.under(Sy.demo) + 4, text: o.tape ? 'demo.gif' : 'the demo', tone: o.stale ? 'danger' : tone('demo') });
    if (o.tape) over += P({ x: Sy.tape.x + 72, y: Sy.tape.y - 6, text: 'demo.tape', tone: tone('tape') });
    if (o.cam) over += P({ x: Sy.cam.x + 76, y: Sy.cam.y + 26, text: o.tape ? 'VHS' : 'a hand recording', tone: tone('cam') });
    if (o.watch != null) over += P({ x: Sy.watch.x + 98, y: Sy.watch.y + 16, text: 'about two minutes', tone: 'sand' });
    if (o.list) over += P({ x: Sy.list.x - 8, y: G.under(Sy.list) + 2, text: 'shot list', tone: tone('list') });
    if (o.lens) over += P({ x: Sy.lens.x - 6, y: Sy.lens.y + 68, text: 'preflight.py', tone: tone('lens') });
    return { links: links, ents: ents, over: over, ud: ud, tc: tc, cd: cd };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { watch: cl(lt / (L[2] + 3)), hi: { user: lt < L[1], ud: lt < L[1], demo: lt >= L[1], watch: lt >= L[2] } });
      var over = pill(R(0), 'a link under the README', 'violet', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'one job: make them believe it', 'mint', inA(lt, L[1] + 1.6));
      over += pill(LOW, 'what goes into two minutes?', 'ink', inA(lt, L[2] + .8));
      var pk = ride(F.ud.pts, lt, L[0] + 1.4, 1.0, 'req');
      return out(F, pk, over);
    },
    trailer: function (lt, L) {
      var fs = D.Connect(An.film, An.s1, { heads: 'end', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var hi2 = lt >= L[2];
      var ents = D.Shelf({ x: An.film.x, y: An.film.y, highlight: lt < L[1] }) +
        fade(D.Photo({ x: An.s1.x, y: An.s1.y, highlight: lt >= L[1] + 4 && lt < L[2] }), inA(lt, L[1] + 3.2)) +
        fade(D.Photo({ x: An.s2.x, y: An.s2.y, highlight: hi2 }), inA(lt, L[1] + 4.4)) +
        fade(D.Photo({ x: An.s3.x, y: An.s3.y }), inA(lt, L[1] + 5.4));
      var over = P({ x: An.film.x - 72, y: An.film.y + 10, text: 'the film', tone: 'plain' }) +
        pill({ x: An.s1.x + 6, y: G.under(An.s1) + 4 }, 'happy path', 'mint', inA(lt, L[1] + 3.2)) +
        pill({ x: An.s2.x + 6, y: G.under(An.s2) + 4 }, 'handled failure', hi2 ? 'sand' : 'mint', inA(lt, L[1] + 4.4)) +
        pill({ x: An.s3.x + 6, y: G.under(An.s3) + 4 }, 'the numbers', 'mint', inA(lt, L[1] + 5.4));
      over += pill(TOP, 'a movie trailer', 'sand', inA(lt, L[0] + .4));
      over += pill(R(0), 'the film = the whole helper', 'violet', inA(lt, L[1] + 1.0));
      over += pill(R(1), 'the trailer = three scenes', 'violet', inA(lt, L[1] + 3.0));
      over += pill(R(2), 'breaks: a trailer hides the flaws', 'danger', inA(lt, L[2] + 1.0));
      over += pill(R(3), 'a demo shows a failure on purpose', 'mint', inA(lt, L[2] + 3.4));
      var pk = ride(fs.pts, lt, L[1] + 1.2, 1.0, 'msg');
      return { links: fs.svg, ents: ents, packets: pk, over: over };
    },
    shots: function (lt, L) {
      var k = lt < L[1] ? 1 : (lt < L[1] + 6 ? 1 + Math.floor((lt - L[1]) / 1.4) : 5);
      var labels = ['answer', 'approve', 'block', 'trace', 'score'];
      var rows = labels.map(function (l, i) { return { label: l, mark: i < k ? 'ok' : '' }; });
      var F = floor(lt, { list: rows, hi: { list: lt < L[2], demo: lt >= L[2] } });
      var over = pill(R(0), 'one line per screen, with a time', 'violet', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'seven shots: 0:00 to 1:55', 'mint', inA(lt, L[1] + .4));
      over += pill(R(2), 'talk track: 1 or 2 sentences a shot', 'mint', inA(lt, L[2] + .4));
      over += pill(R(3), 'why it matters, not how it works', 'sand', inA(lt, L[2] + 3.0));
      return out(F, '', over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[1], later = lt >= L[2];
      var F = floor(lt, { hi: { demo: !reveal } });
      var ents = D.Gate({ x: Sy.gate.x, y: Sy.gate.y, state: 'closed', highlight: reveal && !later, dim: later }) +
        D.Dice({ x: Sy.dice.x, y: Sy.dice.y, value: 3, highlight: later });
      var over = P({ x: Sy.gate.x + 4, y: G.under(Sy.gate) + 6, text: 'the blocked injection', tone: reveal && !later ? 'mint' : 'plain' }) +
        P({ x: Sy.dice.x + 6, y: G.under(Sy.dice) + 8, text: 'the late fee refusal', tone: later ? 'danger' : 'plain' });
      over += pill(LOW, 'which one makes the better scene?', 'ink', span(lt, L[0] + 5.2, L[1]));
      over += pill(R(0), 'the injection: 3 runs, 3 blocks', 'mint', inA(lt, L[1] + 1.2));
      over += pill(R(1), 'the late fee: 1 time in 3', 'danger', inA(lt, L[2] + .4));
      over += pill(R(2), 'ten takes for one scene', 'danger', inA(lt, L[2] + 2.6));
      return { links: F.links, ents: F.ents + ents, packets: '', over: F.over + over };
    },
    break: function (lt, L) {
      var changed = lt >= L[1] + 2.2;
      var F = floor(lt, { cam: true, stale: changed, hi: { cam: lt < L[1], demo: lt >= L[1] } });
      var over = pill(TOP, 'record it all by hand, in one take?', 'sand', inA(lt, L[0] + .4));
      over += pill(R(0), 'the next code change', 'violet', inA(lt, L[1] + .4));
      over += pill(R(1), 'one reply changes', 'violet', inA(lt, L[1] + 2.2));
      over += pill(R(2), 'the recording shows the old one', 'danger', inA(lt, L[1] + 4.0));
      over += pill(LOW, 'a hand recording goes stale', 'danger', inA(lt, L[2] + .4));
      var pk = ride(F.cd.pts, lt, L[0] + 1.6, 1.0, 'msg');
      return out(F, pk, over);
    },
    tape: function (lt, L) {
      var F = floor(lt, { cam: true, tape: true, hi: { tape: lt < L[1] + 3, cam: lt < L[1] || lt >= L[2], demo: lt >= L[2] } });
      var over = pill(R(0), 'a .tape: one action per line', 'violet', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'Type · Enter · Sleep', 'mint', inA(lt, L[0] + 4.4));
      over += pill(R(2), 'Hide the reset · keys from the shell', 'sand', inA(lt, L[1] + .4));
      over += pill(R(3), 'a code change: run the tape again', 'mint', inA(lt, L[2] + .4));
      var pk = ride(F.tc.pts, lt, L[0] + 2.0, .9, 'msg') + ride(F.cd.pts, lt, L[0] + 3.0, .9, 'msg') +
        ride(F.tc.pts, lt, L[2] + .6, .9, 'msg') + ride(F.cd.pts, lt, L[2] + 1.6, .9, 'msg');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { cam: true, tape: true, lens: lt >= L[1] + 2, hi: { demo: lt < L[1], lens: lt >= L[1] + 2 } });
      var over = pill(R(0), 'GIF on GitHub: up to 10 MB', 'sand', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'a short GIF · link the full video', 'mint', inA(lt, L[0] + 4.6));
      over += pill(R(2), 'a recording keeps the whole screen', 'danger', inA(lt, L[1] + .4));
      over += pill(R(3), 'preflight: keys in the tape', 'mint', inA(lt, L[1] + 2.4));
      over += pill(R(4), 'no pixels: watch it once yourself', 'violet', inA(lt, L[1] + 6.0));
      return out(F, '', over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { cam: true, tape: true, hi: { demo: lt < L[1], ud: lt < L[1], tape: lt >= L[1] && lt < L[2] } });
      var over = pill(TOP, 'what goes into two minutes?', 'ink', inA(lt, L[0] + .4));
      over += pill(R(0), 'a happy path', 'mint', inA(lt, L[0] + 2.6));
      over += pill(R(1), 'a failure that fails the same way', 'mint', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'the numbers', 'mint', inA(lt, L[0] + 5.4));
      over += pill(R(3), 'a shot list keeps it short', 'violet', inA(lt, L[1] + .4));
      over += pill(R(4), 'a tape keeps the GIF current', 'violet', inA(lt, L[1] + 2.0));
      over += pill(LOW, 'Next: record it, check it, plan the live demo', 'sand', inA(lt, L[2]));
      var pk = ride(F.ud.pts, lt, L[0] + 2.6, 1.0, 'req') + ride(F.tc.pts, lt, L[1] + 2.0, .9, 'msg');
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
