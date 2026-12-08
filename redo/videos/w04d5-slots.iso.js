/* House 3D frames for "Template files, slots, and where prompts live" (w04d5-slots).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a form letter with blanks: one clerk fills each blank once; a second clerk fills the customer's words too. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Braces in a template', syntax: 'Four slot styles', clash: 'JSON looks like a slot', letter: 'A form letter', once: 'Fill in one pass',
    left: 'No slot left behind', where: 'Where prompts live', registry: 'A prompt registry', rules: 'Three rules', moral: 'The moral' };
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the template file -(U)-> the template engine -(V)-> the filled prompt
  var T = { tpl: G.form(-252, -14), eng: G.app(-112, 56), out: G.form(28, -14) };
  function fill(lt, o) {
    var a = D.Connect(T.tpl, T.eng, {}), b = D.Connect(T.eng, T.out, {});
    var ents = D.Form({ x: T.tpl.x, y: T.tpl.y, title: 'Template', rows: o.tpl, mat: 'yellow', highlight: o.hiTpl }) + D.App({ x: T.eng.x, y: T.eng.y, highlight: o.hiEng }) +
      D.Form({ x: T.out.x, y: T.out.y, title: 'Prompt', rows: o.out, mat: 'purple', highlight: o.hiOut });
    var over = name(T.tpl, 'Template file', 'file') + name(T.eng, 'Template engine') + name(T.out, 'The filled prompt', 'file');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.bad ? 'poison' : 'mine');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over, packets: pk };
  }
  var TPL = [{ label: 'rules' }, { label: 'JSON example' }, { label: '{ticket}' }];
  // the template and the ticket of a customer both reach the engine; the engine -(V)-> the prompt
  var O = { tpl: G.form(-252, -14), cust: G.docs(-252, 126), eng: G.app(-112, 56), out: G.form(28, -14) };
  // a form letter -(U)-> the clerk -(V)-> the sent letter
  var Fl = { letter: G.form(-252, -14), clerk: G.person(-112, 56), sent: G.form(28, -14) };
  // the repo -(U)-> your app; a registry -(V)-> your app; a person outside engineering -(U)-> the registry
  var W = { repo: G.docs(-252, -14), app: G.app(-112, 56), reg: { x: 28, y: -14, a: 34, t: 30 }, ops: G.person(-112, -84) };
  // the registry -(U)-> your app, which keeps a cached copy -(V)-> traces
  var Rg = { reg: { x: -252, y: -14, a: 34, t: 30 }, app: G.app(-112, 56), traces: G.ledger(28, -14) };
  // your app -(U)-> the log
  var Ru = { app: G.app(-252, -14), log: G.ledger(-112, 56), vault: G.vault(56, -28) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[1];
      var c = fill(lt, { tpl: TPL.map(function (r) { return q && r.label === 'JSON example' ? { label: r.label, mark: 'bad' } : r; }), out: [{ label: 'rules' }, { label: '?' }, { label: 'the ticket' }], hiEng: lt < L[1], hiTpl: q });
      var over = c.over + pill(COL(0).x, COL(0).y, 'named slots, such as {ticket}', 'sand', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'filled for each call', 'plain', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, '{"amount": "$25.00"}', 'sand', inA(lt, L[1] + .3));
      over += rail('Slots, or JSON? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)));
      return { links: c.links, ents: c.ents, packets: c.packets, over: over };
    },

    syntax: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? -1 : lt < f(1, .55) ? 0 : lt < L[2] ? 1 : lt < f(2, .6) ? 2 : 3;
      var slot = ['{ticket}', '{{ticket}}', '{ticket}', '{ticket}', '{{ticket}}'][k + 1], eng = ['Template engine', 'LangChain4j', 'Qute', 'StringTemplate', 'Langfuse'][k + 1];
      var c = fill(lt, { tpl: [{ label: 'rules' }, { label: slot, mark: k >= 0 ? 'ok' : undefined }], out: [{ label: 'rules' }, { label: 'the ticket' }], hiEng: k >= 0, hiTpl: k >= 0 });
      var over = name(T.tpl, 'Template file', 'file') + name(T.eng, eng) + name(T.out, 'The filled prompt', 'file');
      over += pill(COL(0).x, COL(0).y, 'the same rules as a builder', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(2).x, COL(2).y, 'LangChain4j: {{ticket}}', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'Quarkus + Qute: {ticket}', 'plain', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y, 'Spring AI: {ticket}', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(5).x, COL(5).y, 'Langfuse: {{ticket}}', 'plain', inA(lt, f(2, .65)));
      return { links: c.links, ents: c.ents, packets: c.packets, over: over };
    },

    clash: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var c = fill(lt, { tpl: fix ? [{ label: 'rules' }, { label: 'JSON example' }, { label: '<ticket>' }] : [{ label: 'rules' }, { label: 'JSON example', mark: 'bad' }, { label: '{ticket}' }],
        out: fix ? [{ label: 'rules' }, { label: 'JSON, intact', mark: 'ok' }, { label: 'the ticket' }] : [{ label: 'fill failed', mark: 'bad' }], hiEng: !fix, hiOut: fix, bad: !fix });
      var over = c.over + pill(COL(0).x, COL(0).y, 'single braces: JSON = a slot', 'danger', inA(lt, f(0, .35)));
      over += pill(COL(1).x, COL(1).y, 'the fill can fail', 'danger', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y, 'Spring AI: < and > delimiters', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'Qute: check the docs', 'plain', inA(lt, f(1, .7)), 'file');
      over += pill(COL(6).x, COL(6).y, 'or let the framework add it', 'mint', inA(lt, L[2] + .3), 'check');
      return { links: c.links, ents: c.ents, packets: c.packets, over: over };
    },

    letter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= f(1, .3);
      var a = D.Connect(Fl.letter, Fl.clerk, {}), b = D.Connect(Fl.clerk, Fl.sent, {});
      var ents = D.Form({ x: Fl.letter.x, y: Fl.letter.y, title: 'Letter', rows: [{ label: 'Dear ___' }, { label: 'their words' }, { label: '___' }], mat: 'yellow', highlight: lt < L[1] }) +
        D.Person({ x: Fl.clerk.x, y: Fl.clerk.y, role: two ? 'agent' : 'staff', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Form({ x: Fl.sent.x, y: Fl.sent.y, title: 'Letter', rows: [{ label: 'Dear Ana', mark: 'ok' }, { label: 'their words', mark: two ? 'bad' : undefined }, { label: 'filled', mark: 'ok' }], mat: 'purple', highlight: two && lt < L[2] });
      var over = name(Fl.letter, 'A form letter', 'file') + name(Fl.clerk, two ? 'A second clerk' : 'The clerk', 'user') + name(Fl.sent, two ? 'Their words, changed' : 'Each blank, once', 'file', two ? 'danger' : 'plain');
      over += pill(COL(0).x, COL(0).y, 'a second trap: the fill', 'plain', inA(lt, .4));
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += pill(COL(2).x, COL(2).y, 'the letter = the template', 'violet', inA(lt, f(2, .15)));
      over += pill(COL(3).x, COL(3).y, 'the blanks = the slots', 'violet', inA(lt, f(2, .35)));
      over += pill(COL(4).x, COL(4).y, 'their words = user data', 'violet', inA(lt, f(2, .6)));
      over += pill(COL(5).x, COL(5).y, 'second clerk = second pass', 'violet', inA(lt, f(2, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, two ? 'poison' : 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    once: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, second = lt >= f(1, .45) && lt < L[2], fixed = lt >= L[2];
      var a = D.Connect(O.tpl, O.eng, {}), c = D.Connect(O.cust, O.eng, {}), b = D.Connect(O.eng, O.out, {});
      var rows = [{ label: 'rules' }, { label: second ? 'acct A-1234' : '{account_id}', mark: second ? 'bad' : (lt >= f(1, .2) ? 'ok' : undefined) }];
      var ents = D.Form({ x: O.tpl.x, y: O.tpl.y, title: 'Template', rows: [{ label: 'rules' }, { label: '{ticket}' }], mat: 'yellow' }) + D.Docs({ x: O.cust.x, y: O.cust.y, count: 1, highlight: lt < L[1] }) +
        D.App({ x: O.eng.x, y: O.eng.y, highlight: fixed }) + D.Form({ x: O.out.x, y: O.out.y, title: 'Prompt', rows: rows, mat: 'purple', highlight: lt >= L[1] && lt < L[2] });
      var over = name(O.tpl, 'Template', 'file') + name(O.cust, 'Ticket: "{account_id}"', 'file') + name(O.eng, fixed ? 'One pass' : (second ? 'A second pass' : 'The engine')) + name(O.out, 'The prompt', 'file');
      over += pill(COL(0).x, COL(0).y, 'a customer types a slot name', 'sand', inA(lt, f(0, .4)));
      over += pill(COL(2).x, COL(2).y, 'one pass: exactly as typed', 'mint', inA(lt, f(1, .2)), 'check');
      over += pill(COL(3).x, COL(3).y, 'pass two: their words change', 'danger', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, 'fill every slot in one pass', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(6).x, COL(6).y, 'user data: never filled again', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, .5, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, second ? 'poison' : 'mine');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    left: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, empty = lt >= L[1];
      var c = fill(lt, { tpl: [{ label: 'rules' }, { label: '{ticket}' }, { label: '{name}' }], out: [{ label: 'rules' }, { label: 'the ticket', mark: 'ok' }, { label: empty ? '{name}' : 'Ana', mark: empty ? 'bad' : 'ok' }], hiEng: !empty, hiOut: empty, bad: empty });
      var over = c.over + pill(COL(0).x, COL(0).y, 'check after the fill', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'no slot left behind', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'empty slot: a strange prompt', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'and no error at all', 'danger', inA(lt, f(1, .65)));
      return { links: c.links, ents: c.ents, packets: c.packets, over: over };
    },

    where: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, reg = inA(lt, L[1]), lab = lt >= f(2, .55);
      var a = D.Connect(W.repo, W.app, {}), b = D.Connect(W.reg, W.app, {}), c = D.Connect(W.ops, W.reg, {});
      var ents = D.Docs({ x: W.repo.x, y: W.repo.y, count: 3, highlight: lt < L[1] }) + D.App({ x: W.app.x, y: W.app.y }) +
        fade(D.Cylinder({ x: W.reg.x, y: W.reg.y, rx: 34, h: 30, icon: 'database', highlight: lt >= L[2] }) + D.Person({ x: W.ops.x, y: W.ops.y, role: 'staff', face: 'right', highlight: lt >= L[1] && lt < L[2] }), reg);
      var over = name(W.repo, 'Your repo', 'file', 'plain', -14) + name(W.app, 'Your app') + fade(name(W.reg, lab ? 'Label: production' : 'A registry') + name(W.ops, 'Editors', 'user'), reg);
      over += pill(COL(0).x, COL(0).y, 'code or files in your repo', 'mint', inA(lt, f(0, .45)), 'check');
      over += pill(COL(1).x, COL(1).y, 'simple, versioned for free', 'plain', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y, 'edits without a deploy?', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'same name: a new version', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'a label picks what is served', 'plain', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (reg >= 1 ? loop(c.pts, lt, L[1] + .3, 99, 1.3, 'req') + loop(b.pts, lt, L[1] + .8, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + fade(b.svg + c.svg, reg), ents: ents, packets: pk, over: over };
    },

    registry: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, down = lt >= f(0, .5) && lt < L[1], tr = inA(lt, L[1]);
      var a = D.Connect(Rg.reg, Rg.app, { variant: down ? 'cut' : 'solid' }), b = D.Connect(Rg.app, Rg.traces, {});
      var ents = D.Cylinder({ x: Rg.reg.x, y: Rg.reg.y, rx: 34, h: 30, icon: 'database', highlight: lt >= L[2] }) + D.App({ x: Rg.app.x, y: Rg.app.y, highlight: down }) +
        fade(D.Ledger({ x: Rg.traces.x, y: Rg.traces.y, rows: 6, highlight: lt >= L[1] && lt < L[2] }), tr);
      var over = name(Rg.reg, down ? 'Langfuse: down' : 'Langfuse', undefined, down ? 'danger' : 'plain') + name(Rg.app, 'Your app: cached prompt') + fade(name(Rg.traces, 'Traces, per version', 'file'), tr);
      over += pill(COL(0).x, COL(0).y, 'the SDK caches the prompt', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'registry down: app keeps going', 'mint', inA(lt, f(0, .65)), 'check');
      over += pill(COL(3).x, COL(3).y, 'versions linked to traces', 'violet', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'compare on real traffic', 'violet', inA(lt, f(1, .7)));
      over += pill(COL(6).x, COL(6).y, 'access control, its own tests', 'sand', inA(lt, L[2] + .3));
      var pk = (down ? '' : loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect')) + (tr >= 1 ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, tr), ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, v = inA(lt, L[1]);
      var a = D.Connect(Ru.app, Ru.log, {});
      var ents = D.App({ x: Ru.app.x, y: Ru.app.y }) + D.Ledger({ x: Ru.log.x, y: Ru.log.y, rows: 5, highlight: lt < L[1] }) +
        fade(D.Vault({ x: Ru.vault.x, y: Ru.vault.y, highlight: lt >= L[1] && lt < L[2] }), v);
      var over = name(Ru.app, 'The running app') + name(Ru.log, 'Log: the version', 'file') + fade(name(Ru.vault, 'Secrets: not in prompts'), v);
      over += pill(COL(0).x, COL(0).y, '1. log the version', 'violet', inA(lt, f(0, .55)));
      over += pill(COL(1).x, COL(1).y, '2. no secrets or customer data', 'violet', inA(lt, L[1] + .3));
      over += pill(COL(2).x, COL(2).y, 'prompt text gets copied', 'plain', inA(lt, f(1, .65)));
      over += pill(COL(4).x, COL(4).y, '3. a vendor store can go away', 'violet', inA(lt, L[2] + .3));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = fill(lt, { tpl: [{ label: 'rules' }, { label: 'JSON example' }, { label: '<ticket>' }], out: [{ label: 'rules' }, { label: 'JSON, intact', mark: 'ok' }, { label: 'the ticket', mark: 'ok' }], hiOut: lt >= L[1] });
      var over = c.over + rail('Single braces read JSON as slots', 'ink', inA(lt, f(0, .5)) * (lt < L[1] ? 1 : 0));
      over += pill(COL(2).x, COL(2).y, 'fill once', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(3).x, COL(3).y, 'check for leftover slots', 'violet', inA(lt, f(1, .4)), 'check');
      over += pill(COL(4).x, COL(4).y, 'log the version', 'violet', inA(lt, f(1, .75)));
      over += rail('Next: a version number, and a test', 'violet', inA(lt, L[2] + .2), 1);
      return { links: c.links, ents: c.ents, packets: c.packets, over: over };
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
