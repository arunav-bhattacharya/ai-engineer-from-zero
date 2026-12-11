/* House 3D frames for "From JSON to dicts to dataclasses, and back" (pyd2-json).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   One line along U: bills.json -(10 cells)-> your code -(10)-> what the code makes: the report (a Receipt), the list of
   dicts (a Table), or the Bill dataclass (a Form). A teammate stands on the file's -V line. The analogy puts loose notes
   (Docs) and a printed form (a Form) on the U and V lines into one reader. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', load: 'Make a guess', form: 'Map it', name: 'Name it', back: 'Make a guess', limits: 'Where it breaks', moral: 'The moral' };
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
  var J = { mate: G.person(-336, -14), file: G.docs(-224, -70), app: G.app(-84, 0), rep: G.receipt(56, 70), tab: G.table(56, 70, 6, 3), form: G.form(56, 70) };  // mate -V(8)-> file -U(10)-> code -U(10)-> end
  var A = { notes: G.docs(-196, -56), form: G.form(140, -56), app: G.app(-28, 28) };  // notes -U(12)-> reader <-(-V, 12)- form

  // the line: o.end 'rep' | 'tab' | 'form' | 'kform' (Kotlin: the file straight into a data class), o.mate, o.rows, o.total
  function line(lt, o) {
    var Ls = {}, kotlin = o.end === 'kform';
    if (o.mate) Ls.m = D.Connect(J.mate, J.file, {});
    if (kotlin) Ls.a = D.Connect(J.file, J.form, { busy: o.busy });
    else { Ls.a = D.Connect(J.file, J.app, { busy: o.busy }); if (o.end) Ls.b = D.Connect(J.app, J[o.end], { busy: o.busy }); }
    var hi = o.hi || {};
    var ents = (o.mate ? D.Person({ x: J.mate.x, y: J.mate.y, role: 'person', face: 'right', highlight: hi.mate }) : '') +
      D.Docs({ x: J.file.x, y: J.file.y, highlight: hi.file }) +
      (kotlin ? '' : D.App({ x: J.app.x, y: J.app.y, highlight: hi.app })) +
      (o.end === 'rep' ? D.Receipt({ x: J.rep.x, y: J.rep.y, lines: 4, total: o.total || '$1,545.28', highlight: hi.end }) : '') +
      (o.end === 'tab' ? D.Table({ x: J.tab.x, y: J.tab.y, rows: 6, cols: 3, hl: o.hl || [], highlight: hi.end }) : '') +
      (o.end === 'form' || kotlin ? D.Form({ x: J.form.x, y: J.form.y, title: 'Bill', rows: o.rows || [{ label: 'id' }, { label: 'biller' }, { label: 'amount' }, { label: 'status' }], highlight: hi.end }) : '');
    var over = (o.mate ? name(J.mate, 'a teammate') : '') + name(J.file, 'bills.json') + (kotlin ? '' : name(J.app, 'Your code')) +
      (o.end ? name(J[kotlin ? 'form' : o.end], o.endName || '', o.endTone || (hi.end ? 'mint' : 'plain')) : '');
    var links = Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join('');
    return { links: links, ents: ents, packets: '', over: over, pts: { m: Ls.m && Ls.m.pts, a: Ls.a.pts, b: Ls.b && Ls.b.pts } };
  }
  var ROWS = function (marks, amount) {
    var lab = ['id', 'biller', amount || 'amount', 'status'];
    return lab.map(function (l, i) { return { label: l, mark: marks ? marks[i] : undefined }; });
  };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var broke = on(3);
      var r = line(lt, { mate: true, end: 'rep', total: broke ? '$0.00' : '$1,545.28', endName: broke ? 'the report: $0.00' : 'the report',
        endTone: broke ? 'danger' : 'plain', hi: { end: !on(1) || broke, mate: on(1) && !on(2), app: on(2) && !on(3) } });
      r.packets += ride(r.pts.a, lt, L[0] + .3, 1.1, 'write') + ride(r.pts.b, lt, L[0] + 1.5, 1.1, 'write');
      if (on(1)) r.packets += ride(r.pts.m, lt, L[1] + .3, 1.2, 'write');
      r.over += code(-390, 100, 0, '"amount": 84.2  →  "total": 84.2', 'sand', inA(lt, L[1] + .4));
      r.over += code(-390, 135, 0, 'b.get("amount", 0)', 'violet', inA(lt, L[2]));
      if (broke) { r.packets += loop(r.pts.a, lt, L[3], 99, 1, 'empty') ; r.over += pill(250, -120, 'no error anywhere', 'danger', inA(lt, L[3] + .8)); }
      r.over += rail('How does the shape of a bill fail loudly?', 'ink', inA(lt, L[4]), 0);
      return r;
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var kt = !on(1);
      var r = kt ? line(lt, { end: 'kform', rows: ROWS(['ok', 'ok', 'bad', 'ok'], 'total?'), endName: 'Kotlin: a data class', hi: { end: true }, busy: true })
        : line(lt, { end: 'tab', endName: 'Python: a list of dicts', hi: { end: true }, busy: true });
      if (kt) r.packets += loop(r.pts.a, lt, .3, 99, 1.2, 'poison');
      else r.packets += loop(r.pts.a, lt, L[1], 99, 1, 'write') + loop(r.pts.b, lt, L[1] + 1, 99, 1, 'write');
      r.over += pill(250, -120, 'Kotlin: a renamed field fails at the parse', 'mint', inA(lt, L[0] + .4));
      r.over += pill(250, -88, 'Python: json.loads → plain dicts', 'violet', inA(lt, L[1]));
      r.over += pill(250, -56, 'no class · no list of fields', 'violet', inA(lt, L[1] + 2));
      r.over += pill(-230, 150, 'a dict takes any key', 'danger', inA(lt, L[2]));
      return r;
    },
    load: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var r = line(lt, { end: 'tab', endName: 'bills: a list of 6 dicts', hl: during(2, 99) ? [0] : [], hi: { file: !on(1), end: on(1) }, busy: true });
      r.packets += loop(r.pts.a, lt, .3, 99, 1, 'write') + loop(r.pts.b, lt, 1.3, 99, 1, 'write');
      r.over += code(-390, 100, 0, 'bills = json.loads(path.read_text())', 'mint', inA(lt, L[0] + .3));
      r.over += pill(250, -120, 'objects → dicts · arrays → lists', 'violet', inA(lt, L[1]));
      r.over += pill(250, -88, 'null → None', 'violet', inA(lt, L[1] + 1.8));
      r.over += rail('"due": "2026-11-05" → what type?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += code(-390, 135, 0, 'type(bills[0]["due"]) → <class \'str\'>', 'mint', inA(lt, L[3]));
      r.over += pill(250, -56, 'JSON has no date type', 'sand', inA(lt, L[3] + 1));
      return r;
    },
    form: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var refuse = on(3);
      var a = D.Connect(A.notes, A.app, { busy: during(1, 3) }), b = D.Connect(A.app, A.form, { busy: on(1) });
      var ents = D.Docs({ x: A.notes.x, y: A.notes.y, highlight: during(1, 2) }) + D.App({ x: A.app.x, y: A.app.y }) +
        D.Form({ x: A.form.x, y: A.form.y, title: 'Bill', rows: refuse ? [{ label: 'id', mark: 'ok' }, { label: 'amount', mark: 'ok' }, { label: 'total?', mark: 'bad' }] : [{ label: 'id' }, { label: 'biller' }, { label: 'amount' }], highlight: on(1) && !on(2) || refuse });
      var over = name(A.notes, on(2) ? 'the sticky notes = dicts' : 'sticky notes: any words', on(2) ? 'violet' : 'plain') +
        name(A.app, 'Your code') + name(A.form, on(2) ? 'the printed form = a dataclass' : 'a printed form: one box per field', refuse ? 'danger' : on(2) ? 'violet' : 'plain');
      over += rail('Sticky notes, next to a printed form', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (refuse ? 0 : 1), 0);
      over += pill(250, 150, 'each box = a field', 'violet', inA(lt, L[2] + 2));
      over += rail('A box it does not have: refused at once', 'danger', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'write') + (refuse ? loop(b.pts, lt, L[3] + .3, 99, 1.2, 'poison') : loop(b.pts, lt, L[1] + .6, 99, 1.2, 'write'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bad = on(3);
      var r = line(lt, { end: 'form', rows: bad ? ROWS(['ok', 'ok', 'bad', 'ok'], 'total?') : ROWS(on(2) ? ['ok', 'ok', 'ok', 'ok'] : null),
        endName: bad ? 'Bill(**row) → TypeError' : 'Bill: a dataclass', endTone: bad ? 'danger' : null, hi: { end: true }, busy: true });
      r.packets += loop(r.pts.a, lt, .3, 99, 1, 'write') + loop(r.pts.b, lt, 1.3, 99, 1, bad ? 'poison' : 'write');
      var x0 = -390;
      r.over += code(x0, 90, 0, '@dataclass(frozen=True)', on(2) ? 'mint' : 'violet', inA(lt, L[1]));
      r.over += code(x0, 118, 0, 'class Bill:', 'plain', inA(lt, L[0] + .4));
      r.over += code(x0, 146, 1, 'id: str', 'plain', inA(lt, L[0] + .8));
      r.over += code(x0, 174, 1, 'amount: float', 'plain', inA(lt, L[0] + 1.2));
      r.over += pill(250, -120, 'writes __init__, __repr__, __eq__', 'violet', inA(lt, L[1] + 1.5));
      r.over += pill(250, -88, 'frozen: read only, like val', 'mint', inA(lt, L[2]));
      r.over += pill(250, -56, 'unexpected keyword argument \'total\'', 'danger', inA(lt, L[3] + 2));
      return r;
    },
    back: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = line(lt, { end: 'form', rows: ROWS(on(3) ? ['ok', 'ok', 'ok', 'bad'] : ['ok', 'ok', 'ok', 'ok']), endName: on(1) ? 'a copy, status = "paid"' : 'Bill', hi: { end: !on(3), file: !on(1) }, busy: true });
      if (!on(2)) r.packets += loop(r.pts.b, lt, .3, L[2], 1, 'back', true) + loop(r.pts.a, lt, 1.3, L[2], 1, 'back', true);
      if (on(3)) r.packets += loop(r.pts.b, lt, L[3], 99, 1.2, 'poison');
      r.over += code(-390, 100, 0, 'json.dumps(asdict(bill))', 'mint', inA(lt, L[0] + .3));
      r.over += code(-390, 135, 0, 'replace(bill, status="paid")  · like copy()', 'mint', inA(lt, L[1]));
      r.over += rail('bill.status = "paid" → ?', 'ink', inA(lt, L[2]) * (on(3) ? 0 : 1), 0);
      r.over += pill(250, -120, 'FrozenInstanceError', 'danger', inA(lt, L[3]));
      r.over += pill(250, -88, 'the bill stays as it was', 'mint', inA(lt, L[3] + 1.4));
      return r;
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = line(lt, { end: 'form', rows: ROWS(['ok', 'ok', on(2) ? 'ok' : undefined, 'ok'], on(2) ? 'amount: "oops"' : 'amount'),
        endName: on(2) ? 'Bill(amount="oops") · no error' : 'Bill', endTone: on(2) ? 'danger' : null, hi: { end: on(1) }, busy: true });
      r.packets += loop(r.pts.a, lt, .3, 99, 1, 'write') + loop(r.pts.b, lt, 1.3, 99, 1, on(2) ? 'poison' : 'write');
      r.over += rail('Where does the form break?', 'ink', inA(lt, L[0]), 0);
      r.over += pill(250, -120, 'checks the names of the boxes', 'mint', inA(lt, L[1]));
      r.over += pill(250, -88, 'never the values inside', 'danger', inA(lt, L[1] + 2));
      r.over += pill(-230, 150, 'trusted data: a dataclass · the edges: checks', 'violet', inA(lt, L[3]));
      return r;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = line(lt, { end: 'form', rows: ROWS(on(2) ? ['ok', 'ok', 'bad', 'ok'] : ['ok', 'ok', 'ok', 'ok'], on(2) ? 'total?' : 'amount'),
        endName: on(2) ? 'a renamed key: TypeError, at once' : 'Bill: a frozen dataclass', endTone: on(2) ? 'mint' : null, hi: { end: true }, busy: true });
      r.packets += loop(r.pts.a, lt, .3, 99, 1, 'write') + loop(r.pts.b, lt, 1.3, 99, 1, on(2) ? 'poison' : 'write');
      r.over += rail('How does the shape of a bill fail loudly?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += rail('JSON → dicts → Bill(**row), frozen', 'violet', inA(lt, L[1]), 0);
      r.over += pill(250, -120, 'its name in the error', 'mint', inA(lt, L[2] + 1));
      r.over += pill(-230, 150, 'next: Types and validation', 'sand', inA(lt, L[3]));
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
