/* House 3D frames for "None, truthiness, and a Kotlin function translated" (pyd1-none).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The or is a signpost: your code -(U, 12 cells)-> the signpost, which sends a value on its V line to the kept fee (a
   receipt) or on its U line to the default (coins). The analogy puts two paper forms on the two lines into one stack of
   coins: a blank fee line (None) and a written zero. The truth table is a Table with a green or red cell per value. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'With Kotlin eyes', falsy: 'Make a guess', form: 'Map it', fix: 'Name it', translate: 'Translate it', limits: 'Where it breaks', moral: 'The moral' };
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
  function dim(svg, on) { return on ? svg : '<g opacity=".4">' + svg + '</g>'; }

  // layouts (top-face centres on grid nodes)
  var R = { app: G.app(-168, -84), or: G.signpost(0, 0), keep: G.receipt(140, -70), dflt: G.coins(140, 70, 1) };  // code -U(12)-> or; or -V(10)-> keep; or -U(10)-> default
  var F = { blank: G.form(-168, -42), zero: G.form(168, -42), dflt: G.coins(0, 42, 1) };                           // blank -U(12)-> coins <-(-V, 12)- zero
  var T = { app: G.app(-168, -84), tab: G.table(0, 0, 6, 2), bal: G.receipt(196, 14) };                             // code -U(12)-> truth table
  var X = { kt: G.docs(-280, -42), py: G.app(-168, 14) };                                                            // Kotlin -U(8)-> Python

  function orScene(lt, o) {  // the signpost hub: o.route 'keep' | 'dflt' | null, o.hi, o.inKind, o.t0
    var keep = o.route === 'keep', dflt = o.route === 'dflt';
    var a = D.Connect(R.app, R.or, { busy: o.busy }), k = D.Connect(R.or, R.keep, { variant: keep ? 'solid' : 'off' }), d = D.Connect(R.or, R.dflt, { variant: dflt ? 'solid' : 'off' });
    var ents = D.App({ x: R.app.x, y: R.app.y, highlight: o.hi === 'app' }) +
      D.Signpost({ x: R.or.x, y: R.or.y, arms: [{ dir: 'V', label: 'fee', on: keep }, { dir: 'U', label: '25', on: dflt }], highlight: o.hi === 'or' }) +
      dim(D.Receipt({ x: R.keep.x, y: R.keep.y, lines: 2, total: '$0.00', highlight: o.hi === 'keep' }), keep || o.showAll) +
      dim(D.Coins({ x: R.dflt.x, y: R.dflt.y, stacks: [5], highlight: o.hi === 'dflt' }), dflt || o.showAll);
    var over = name(R.app, 'Your code') + name(R.or, o.orName || 'fee or 25', o.hi === 'or' ? 'mint' : 'plain') +
      name(R.keep, 'the fee: 0', keep ? 'mint' : 'plain') + name(R.dflt, 'the default: 25', dflt ? (o.dfltTone || 'danger') : 'plain');
    var pk = o.t0 == null ? '' : ride(a.pts, lt, o.t0, 1, o.inKind || 'req') + (keep ? ride(k.pts, lt, o.t0 + 1, 1, 'back') : dflt ? ride(d.pts, lt, o.t0 + 1, 1, 'req') : '');
    return { links: a.svg + k.svg + d.svg, ents: ents, packets: pk, over: over, pts: { a: a.pts, k: k.pts, d: d.pts } };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = orScene(lt, { route: on(2) ? 'dflt' : null, hi: on(2) ? 'dflt' : on(1) ? 'or' : 'app', t0: on(2) ? L[2] : on(1) ? L[1] + .3 : null });
      if (!on(1)) { r.ents = D.App({ x: R.app.x, y: R.app.y, highlight: true }); r.links = ''; r.over = name(R.app, 'Your code'); }
      r.over += pill(-250, 60, 'a bill with no late fee: fee = 0', 'sand', inA(lt, L[0] + .4));
      r.over += pill(-250, 92, 'fee or 25', 'violet', inA(lt, L[1]));
      r.over += pill(250, 150, 'the customer pays 25', 'danger', inA(lt, L[2] + .8));
      r.over += rail('Where did the 25 come from?', 'ink', inA(lt, L[3]), 0);
      if (on(2)) r.packets += loop(r.pts.d, lt, L[2] + 2.2, 99, 1, 'req');
      return r;
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = orScene(lt, { route: on(2) ? 'dflt' : 'keep', hi: on(2) ? 'dflt' : 'keep', showAll: !on(2), t0: on(2) ? L[2] : L[1] });
      r.over += pill(-250, 60, 'Kotlin: fee ?: 25', 'plain', inA(lt, L[0]));
      r.over += pill(-250, 92, 'the default only when fee is null', 'mint', inA(lt, L[0] + 2));
      r.over += pill(-250, 124, 'Python: fee or 25 · read the same way', 'violet', inA(lt, L[1]));
      r.over += pill(250, 150, 'a real zero fee → 25', 'danger', inA(lt, L[2] + .6));
      return r;
    },
    falsy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(T.app, T.tab, { busy: during(0, 2) });
      var st = on(2) ? ['bad', 'bad', 'bad', 'bad', 'ok', 'ok'] : ['', '', '', on(1) ? '' : '', '', ''];
      var ents = D.App({ x: T.app.x, y: T.app.y }) + D.Table({ x: T.tab.x, y: T.tab.y, rows: 6, cols: 2, status: st, hl: during(1, 2) ? 3 : [], highlight: on(2) });
      var over = name(T.app, 'Your code') + name(T.tab, 'true or false?');
      over += pill(-250, 60, 'if value:  every value counts', 'violet', inA(lt, L[0] + .3));
      var vals = [['None', 'bad'], ['0 and 0.0', 'bad'], ['"" (empty text)', 'bad'], ['[] {} set() (empty)', 'bad'], ['42 · "0"', 'ok'], ['[0]', 'ok']];
      vals.forEach(function (v, i) {
        var shown = i === 3 ? inA(lt, L[1]) : inA(lt, L[2] + i * .35);
        var tone = on(2) ? (v[1] === 'bad' ? 'danger' : 'mint') : 'plain';
        over += pill(250, -110 + i * 30, v[0] + (on(2) ? (v[1] === 'bad' ? ' → False' : ' → True') : ''), tone, shown);
      });
      over += pill(-250, -150, 'An empty list: true or false?', 'ink', inA(lt, L[1] + .4) * (on(2) ? 0 : 1));
      over += pill(-230, 120, 'a or b → a if a counts as true, else b', 'violet', inA(lt, L[3]));
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, L[0] + .3, L[2], 1.2, 'req'), over: over };
    },
    form: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var asks = on(3);
      var a = D.Connect(F.blank, F.dflt, { variant: asks ? 'solid' : 'off', busy: during(3, 4) }), b = D.Connect(F.zero, F.dflt, { variant: asks ? 'solid' : 'off', busy: during(3, 4) });
      var ents = D.Form({ x: F.blank.x, y: F.blank.y, title: 'Bill', rows: [{ label: 'fee' }, {}, { short: true }], highlight: during(1, 3) }) +
        D.Form({ x: F.zero.x, y: F.zero.y, title: 'Bill', rows: [{ label: 'fee 0', mark: 'ok' }, {}, { short: true }], highlight: during(1, 3) }) +
        dim(D.Coins({ x: F.dflt.x, y: F.dflt.y, stacks: [5], highlight: on(4) }), asks);
      var over = name(F.blank, on(2) ? 'a blank line = None' : 'a blank fee line', during(2, 3) ? 'mint' : 'plain') +
        name(F.zero, on(2) ? 'a written 0 = a real zero' : 'a written zero', during(2, 3) ? 'mint' : 'plain') +
        (asks ? name(F.dflt, 'the default: 25', on(4) ? 'danger' : 'plain') : '');
      over += rail('A paper form with a line for the fee', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(-250, -120, 'nobody filled it in', 'sand', inA(lt, L[1]));
      over += pill(250, -120, 'no fee, on purpose', 'sand', inA(lt, L[1] + 2.2));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (asks ? 0 : 1), 0);
      over += rail('fee or 25: does the line hold something?', 'violet', inA(lt, L[3]), 0);
      over += pill(0, 160, 'a blank and a zero both say no → 25', 'danger', inA(lt, L[4]));
      var pk = asks ? loop(a.pts, lt, L[3] + .4, 99, 1.2, 'req') + loop(b.pts, lt, L[3] + .4, 99, 1.2, 'req') : '';
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    fix: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var blankGo = during(3) && ((lt - L[3]) % 5) < 2.4;
      var r = orScene(lt, { route: on(3) ? (blankGo ? 'dflt' : 'keep') : null, hi: on(3) ? (blankGo ? 'dflt' : 'keep') : 'or', orName: on(1) ? 'fee is None?' : 'fee or 25', dfltTone: 'mint', showAll: !on(3) });
      if (on(3)) { var k = (lt - L[3]) % 5, base = k < 2.4 ? 0 : 2.4; r.packets = ride(r.pts.a, k, base, 1, blankGo ? 'empty' : 'req') + (blankGo ? ride(r.pts.d, k, base + 1, 1, 'back') : ride(r.pts.k, k, base + 1, 1, 'back')); }
      r.over += rail('Is the line blank?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1), 0);
      r.over += pill(-250, 60, 'fee is None', 'violet', inA(lt, L[1]));
      r.over += code(-390, 92, 0, '25 if fee is None else fee', 'mint', inA(lt, L[2]));
      r.over += pill(250, 150, 'a blank → 25 · a written 0 stays 0', 'mint', inA(lt, L[3] + .6));
      r.over += pill(-250, 150, 'is: the same object · only one None', 'violet', inA(lt, L[4]));
      return r;
    },
    translate: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(X.kt, X.py, { busy: on(2) });
      var ents = D.Docs({ x: X.kt.x, y: X.kt.y, highlight: during(0, 2) }) + dim(D.App({ x: X.py.x, y: X.py.y, highlight: on(2) }), on(2));
      var over = name(X.kt, 'Kotlin') + name(X.py, 'Python');
      var x0 = -110;
      over += code(x0, -170, 0, 'fun statusLine(id: String, amount: Double?, paid: Boolean = false)', 'plain', inA(lt, L[0] + .3));
      over += code(x0, -140, 1, 'amount?.let { ... } ?: "unknown"', during(1, 3) ? 'sand' : 'plain', inA(lt, L[1]));
      over += code(x0, -110, 1, 'when { paid -> ... amount == null -> ... }', during(1, 3) ? 'sand' : 'plain', inA(lt, L[1] + 1.6));
      over += code(x0, -50, 0, 'def status_line(bill_id, amount, paid=False):', 'mint', inA(lt, L[2]));
      over += code(x0, -20, 1, 'shown = f"{amount:.2f}" if amount is not None else "unknown"', 'mint', inA(lt, L[3]));
      over += code(x0, 10, 1, 'if paid:', 'mint', inA(lt, L[4]));
      over += code(x0, 40, 2, 'return f"{bill_id}: paid"', 'mint', inA(lt, L[4] + .5));
      over += code(x0, 70, 1, 'if amount is None:', 'mint', inA(lt, L[4] + 1));
      over += code(x0, 100, 2, 'return f"{bill_id}: amount {shown}"', 'mint', inA(lt, L[4] + 1.5));
      over += pill(230, 160, 'types go · the default stays · snake_case', 'violet', inA(lt, L[2] + 1.8));
      return { links: l.svg, ents: ents, packets: on(2) ? loop(l.pts, lt, L[2], 99, 1.2, 'write') : '', over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var l = D.Connect(T.app, T.tab, { busy: during(1, 2) });
      var ents = D.App({ x: T.app.x, y: T.app.y, highlight: on(3) }) + D.Table({ x: T.tab.x, y: T.tab.y, rows: 6, cols: 2, highlight: during(1, 2) }) +
        dim(D.Receipt({ x: T.bal.x, y: T.bal.y, lines: 2, total: '$0.00', highlight: during(2, 3) }), on(2));
      var over = name(T.app, 'Your code') + name(T.tab, 'bills: a list') + (on(2) ? name(T.bal, 'balance = 0.0', 'danger') : '');
      over += rail('Where does truthiness help, and where does it hurt?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      over += pill(-250, 60, 'if bills: → does the list hold anything?', 'mint', inA(lt, L[1]));
      over += pill(-250, 92, 'if balance: → a zero balance, skipped', 'danger', inA(lt, L[2]));
      over += pill(-250, 124, 'a caller can pass None', 'danger', inA(lt, L[3]));
      over += rail('Test the None case first', 'violet', inA(lt, L[3] + 1.6), 0);
      var pk = loop(l.pts, lt, L[1] + .3, L[3], 1.2, 'req') + (on(3) ? loop(l.pts, lt, L[3] + .3, 99, 1.2, 'poison') : '');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = orScene(lt, { route: on(2) ? 'keep' : 'dflt', hi: on(2) ? 'keep' : 'dflt', orName: on(2) ? 'fee is None?' : 'fee or 25', t0: on(2) ? L[2] + .3 : L[1] });
      r.over += rail('Where did the 25 come from?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      r.over += pill(-250, 60, 'zero counts as false', 'danger', inA(lt, L[1]));
      r.over += pill(-250, 92, 'so or picked the right side', 'danger', inA(lt, L[1] + 1.6));
      r.over += rail('When zero is a real value, check is None', 'violet', inA(lt, L[2]), 0);
      r.over += pill(-230, 150, 'next: loops over many bills, and the REPL', 'sand', inA(lt, L[3]));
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
