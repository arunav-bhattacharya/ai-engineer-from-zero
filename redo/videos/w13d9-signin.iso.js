/* House 3D frames for "Verify the token, map the user, check each action" (w13d9-signin).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The path (ask, trap, obvious, rules, fresh, moral): the lesson stage diamond about the centre. Alice (-224, -56) and
     Bob (-224, 56) come in on the token gate (-112, 0); the rules form (112, 0) is the gate's mirror; the identities
     table (0, -56) and the audit table (0, 56) sit on the centre line; the state file (224, 56) is Alice turned about
     the centre.
   - A chain of four (desk): x = -210, -70, 70, 210, at y = 35 and -35 in turn (V, U, V).
   - A chain of three (verify, map, proof): (-140, 14), (0, -56), (140, 14), and one lone object on the centre line
     at (0, 84) when the scene needs it.
   - A hub with a mirror pair (state): the state file on the centre line at (0, -56), the two instances at (-140, 14)
     and (140, 14), the audit table alone at (0, 84).
   Notes go in two columns at x = -250 and 250, or in one centred column. Rails are centred at the top.
   Facts (w13d9 and its lab): one passcode, every request acts as u-100; the starter holds 3 of 10 cases, the reference
   10 of 10; 7 bad tokens give 7 refusals; exp has 30 s of leeway; an approval needs a sign-in from the last 5 minutes,
   and Alice signed in 20 minutes ago; Alice proposes $235.07 to City Power; a second approval is refused; the attack
   suite holds 8 of 8, the rollback drill passes 7 of 7 with a recovery of 41 s. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'One passcode, one user', desk: 'The front desk of a building', obvious: 'The obvious fix',
    verify: 'Verify the token', map: 'Map the user', rules: 'A rule for each action', fresh: 'A fresh sign-in',
    state: 'Keep the state', proof: 'Prove it, list the gaps', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function chain(segs, lt, t0, dur, kind) { return segs.map(function (s, k) { return ride(s && s.pts, lt, t0 + k * dur, dur, kind); }).join(''); }
  function loop(segs, lt, t0, t1, dur, kind, gap) {
    if (lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, per = dur * segs.length + g, k = (lt - t0) % per;
    return k > per - g ? '' : chain(segs, k, 0, dur, kind);
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var ROWY = [150, 184];
  function note(text, tone, a, side, row) { return fade(P({ x: side * 250, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, row) { return fade(P({ x: 0, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function links(L, al) { return Object.keys(L).map(function (k) { return !L[k] ? '' : (al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg); }).join(''); }

  // ---- the path: the lesson stage diamond -------------------------------------------------------------------------
  var O = { alice: G.person(-224, -56), bob: G.person(-224, 56), gate: G.gate(-112, 0), ids: G.docs(0, -56), audit: G.ledger(0, 56),
    rules: G.form(112, 0), state: G.ledger(224, 56) };
  // st: open (one passcode, no checks), hi {id: true}, names {id: text}, tones {id: tone}, rows (state rows), arows (audit rows),
  // form {title, rows}
  function path(st) {
    var hi = st.hi || {}, open = !!st.open;
    var Lk = {
      ag: D.Connect(O.alice, O.gate, {}), bg: D.Connect(O.bob, O.gate, {}),
      gi: D.Connect(O.gate, O.ids, {}), ir: D.Connect(O.ids, O.rules, {}),
      ga: D.Connect(O.gate, O.audit, { variant: open ? 'off' : 'solid' }), ra: D.Connect(O.rules, O.audit, { variant: open ? 'off' : 'solid' }),
      rs: D.Connect(O.rules, O.state, {})
    };
    var form = st.form || (open ? { title: 'Demo key', rows: [{ label: 'passcode', mark: 'ok' }] } :
      { title: 'RULES', rows: [{ label: 'owner' }, { label: 'fresh sign-in' }] });
    var ents = D.Person({ x: O.alice.x, y: O.alice.y, role: 'customer', face: 'right', highlight: hi.alice }) +
      D.Docs({ x: O.ids.x, y: O.ids.y, highlight: hi.ids, dim: open }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', mat: open ? 'orange' : 'blue', highlight: hi.gate }) +
      D.Form({ x: O.rules.x, y: O.rules.y, title: form.title, rows: form.rows, highlight: hi.rules }) +
      D.Person({ x: O.bob.x, y: O.bob.y, role: 'person', face: 'right', highlight: hi.bob }) +
      D.Ledger({ x: O.audit.x, y: O.audit.y, rows: st.arows == null ? (open ? 0 : 2) : st.arows, highlight: hi.audit, dim: open }) +
      D.Ledger({ x: O.state.x, y: O.state.y, rows: st.rows == null ? 1 : st.rows, highlight: hi.state });
    var N = Object.assign({ alice: 'Alice', bob: 'Bob', gate: open ? 'Passcode only' : 'Verify the token', ids: open ? 'No identity check' : 'Identities',
      audit: 'Audit: refusals', rules: open ? 'One demo user' : 'Rule per action', state: 'Requests, payments' }, st.names || {});
    var T = Object.assign({ gate: open ? 'danger' : 'plain', ids: open ? 'sand' : 'plain' }, st.tones || {});
    var over = ['alice', 'bob', 'gate', 'ids', 'audit', 'rules', 'state'].map(function (k) {
      return k === 'ids' ? above(O.ids, N.ids, T.ids, 30) : name(O[k], N[k], T[k]);
    }).join('');
    return { Lk: Lk, links: links(Lk), ents: ents, over: over };
  }
  var FROM_A = function (Lk) { return [Lk.ag, Lk.gi, Lk.ir, Lk.rs]; }, FROM_B = function (Lk) { return [Lk.bg, Lk.gi, Lk.ir, Lk.rs]; };
  var REFUSE_B = function (Lk) { return [Lk.bg, Lk.gi, Lk.ir, Lk.ra]; };

  // ---- other layouts ----------------------------------------------------------------------------------------------
  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];          // a chain of four: V, U, V
  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];  // a hub, its mirror pair, one lone object

  var S = {
    ask: function (lt, L) {
      var bobA = lt >= L[3] + .6;
      var p = path({ open: true, rows: lt >= L[2] + 3 ? (bobA && lt >= L[3] + 3.4 ? 2 : 1) : 0,
        hi: { gate: lt < L[1], alice: lt >= L[2] && lt < L[3], bob: lt >= L[3], state: lt >= L[3] + 3.4 },
        names: { state: lt >= L[3] + 3.4 ? 'Payment: out' : 'Requests, payments' }, tones: { state: lt >= L[3] + 3.4 ? 'danger' : 'plain' } });
      var over = p.over;
      over += rail('One shared passcode on Cloud Run', 'ink', span(lt, .3, L[2]));
      over += rail('Alice proposes $235.07 to City Power', 'sand', span(lt, L[2] + .3, L[3]));
      over += rail('Bob approves the request of Alice', 'danger', inA(lt, L[3] + .3));
      over += rail('What happens?', 'violet', inA(lt, L[3] + 2.6), 1);
      over += note('Alice: passcode', 'plain', inA(lt, L[1] + .6), -1) + note('Bob: the same passcode', 'plain', inA(lt, L[1] + 1.4), 1);
      var pk = chain(FROM_A(p.Lk), lt, L[2] + .3, .7, 'msg') + chain(FROM_B(p.Lk), lt, L[3] + .6, .7, 'poison');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var p = path({ open: true, rows: 2, hi: { state: lt < L[1], rules: lt >= L[1] && lt < L[3], gate: lt >= L[3] },
        names: { state: 'Payment: out', rules: 'Everyone: u-100' }, tones: { state: 'danger', rules: 'sand' } });
      var over = p.over;
      over += rail('The payment goes out', 'danger', span(lt, .3, L[1]));
      over += rail('A shared passcode is not a login', 'ink', inA(lt, L[1] + .3));
      over += note('Owner check: passes', 'danger', inA(lt, L[2] + .4), -1) + note('Alice = Bob = u-100', 'sand', inA(lt, L[2] + 1.6), 1);
      over += mid('Keeps strangers out. Cannot tell people apart.', 'violet', inA(lt, L[3] + .6), 1);
      var pk = loop(FROM_B(p.Lk), lt, .3, L[1], .6, 'poison', .6) + loop([p.Lk.ag, p.Lk.gi, p.Lk.ir], lt, L[1] + .3, 99, .6, 'msg', .4) +
        loop([p.Lk.bg, p.Lk.gi, p.Lk.ir], lt, L[1] + .9, 99, .6, 'msg', .4);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    desk: function (lt, L) {
      var VS = G.person(C4[0][0], C4[0][1]), DK = G.gate(C4[1][0], C4[1][1]), LS = G.docs(C4[2][0], C4[2][1]), VT = G.vault(C4[3][0], C4[3][1]);
      var Lk = { vd: D.Connect(VS, DK, {}), dl: D.Connect(DK, LS, {}), lv: D.Connect(LS, VT, {}) };
      var badge = lt >= L[1] + 2.2, vault = L[3] + 2.6, m = function (k) { return lt >= L[4] + k; };
      var ents = D.Person({ x: VS.x, y: VS.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Gate({ x: DK.x, y: DK.y, state: badge ? 'closed' : 'open', mat: badge ? 'blue' : 'orange', highlight: lt >= L[1] && lt < L[3] }) +
        fade(D.Docs({ x: LS.x, y: LS.y, highlight: lt >= L[3] && lt < vault }), inA(lt, L[3])) +
        fade(D.Vault({ x: VT.x, y: VT.y, highlight: lt >= vault && lt < L[4] }), inA(lt, vault));
      var over = name(VS, m(.5) ? 'Badge = token' : 'A visitor', m(.5) ? 'violet' : 'plain') +
        name(DK, m(1.6) ? 'Badge office = issuer' : badge ? 'Desk: three checks' : 'Door code: anyone', m(1.6) ? 'violet' : badge ? 'mint' : 'sand') +
        fade(name(LS, m(2.8) ? 'Badge number = subject' : 'Badge number, not the name', m(2.8) ? 'violet' : 'plain'), inA(lt, L[3] + .3)) +
        fade(above(VT, m(4) ? 'Each door = a rule' : 'The vault: badge in again', m(4) ? 'violet' : 'plain', 40), inA(lt, vault + .3));
      over += rail('The front desk of an office building', 'ink', span(lt, .3, L[2]));
      over += rail('Its office · this building · a valid date', 'mint', span(lt, L[2] + .3, L[4]));
      over += rail('Map it part by part', 'violet', span(lt, L[4] + .3, L[5]));
      over += rail('Where it breaks: a copied token works', 'danger', span(lt, L[5] + .3, L[5] + 3));
      over += rail('So a token must expire soon', 'sand', inA(lt, L[5] + 3.2));
      var pk = ride(Lk.vd.pts, lt, L[1] + 2.4, .9, 'msg') + ride(Lk.dl.pts, lt, L[3] + .3, .9, 'msg') + ride(Lk.lv.pts, lt, vault + .3, .9, 'msg');
      return { links: links(Lk, { dl: inA(lt, L[3]), lv: inA(lt, vault) }), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L) {
      var p = path({ open: true, rows: lt >= L[2] + 2 ? 2 : 1, hi: { gate: lt < L[2], rules: lt >= L[2] && lt < L[3], state: lt >= L[2] + 2 && lt < L[3] },
        names: { gate: 'Decode and trust', ids: 'Claims: not checked', rules: 'The starter' },
        tones: { gate: lt >= L[1] ? 'danger' : 'sand', rules: 'plain' }, form: { title: 'Starter', rows: [{ label: 'read claims', mark: 'ok' }, { label: 'verify', mark: 'bad' }] } });
      var over = p.over;
      over += rail('Add a real sign-in: a token with each request', 'sand', span(lt, .3, L[2]));
      over += rail('The attack check: 3 of 10 cases hold', 'danger', inA(lt, L[2] + .3));
      over += note('7 FAIL lines', 'danger', inA(lt, L[2] + 1.6), -1) + note('A payment goes out, or a wrong bill shows', 'danger', inA(lt, L[2] + 2.4), 1);
      over += rail('header . claims . signature: anybody writes the claims', 'violet', inA(lt, L[3] + .6), 1);
      var pk = loop(FROM_B(p.Lk), lt, L[1] + .4, 99, .6, 'poison', .8);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    verify: function (lt, L) {
      var TK = G.key(PAIR[0][0], PAIR[0][1]), CK = G.form(HUB[0], HUB[1]), PY = G.ledger(PAIR[1][0], PAIR[1][1]);
      var Lk = { tc: D.Connect(TK, CK, {}), cp: D.Connect(CK, PY, { variant: lt >= L[4] ? 'cut' : 'solid' }) };
      var mk = function (t) { return lt >= t ? 'ok' : null; };
      var bad = lt >= L[4];
      var rows = bad ? [{ label: 'alg, signature', mark: 'bad' }, { label: 'iss', mark: 'bad' }, { label: 'aud', mark: 'bad' }, { label: 'exp', mark: 'bad' }] :
        [{ label: 'alg, signature', mark: mk(L[1] + 2.6) }, { label: 'iss', mark: mk(L[2] + 1) }, { label: 'aud', mark: mk(L[2] + 3) }, { label: 'exp', mark: mk(L[3] + 1.4) }];
      var ents = D.Key({ x: TK.x, y: TK.y, highlight: lt < L[1] || bad }) +
        D.Form({ x: CK.x, y: CK.y, title: 'verify()', rows: rows, highlight: lt >= L[0] + 1 && lt < L[4] }) +
        D.Ledger({ x: PY.x, y: PY.y, rows: 1, highlight: bad });
      var over = name(TK, bad ? '7 bad tokens' : 'ID token', bad ? 'danger' : 'plain') + above(CK, 'Fixed order, fail closed', 'mint', 30) +
        name(PY, bad ? 'No payment row' : 'Payments', bad ? 'mint' : 'plain');
      over += rail('Verify before you read a claim', 'ink', span(lt, .3, L[1]));
      over += rail('alg: the one the app expects, never none', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('iss: one provider · aud: this app', 'mint', span(lt, L[2] + .3, L[3]));
      over += rail('exp: still valid, with 30 s of leeway', 'mint', span(lt, L[3] + .3, L[4]));
      over += rail('7 bad tokens: 7 refusals', 'mint', inA(lt, L[4] + .3));
      over += note('expired · wrong issuer · wrong audience', 'sand', inA(lt, L[4] + 1.2), -1) + note('forged · unknown · malformed · empty', 'sand', inA(lt, L[4] + 1.8), 1);
      var pk = ride(Lk.tc.pts, lt, L[0] + .5, 1, 'msg') + (bad ? loop([Lk.tc], lt, L[4] + .3, 99, .8, 'poison', .4) : ride(Lk.cp.pts, lt, L[3] + 2.2, 1, 'msg'));
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    map: function (lt, L) {
      var TK = G.key(PAIR[0][0], PAIR[0][1]), ID = G.docs(HUB[0], HUB[1]), US = G.person(PAIR[1][0], PAIR[1][1]), BD = G.form(LONE[0], LONE[1]);
      var Lk = { ti: D.Connect(TK, ID, {}), iu: D.Connect(ID, US, {}) };
      var body = lt >= L[3] + 1.2;
      var ents = D.Key({ x: TK.x, y: TK.y, highlight: lt < L[1] }) +
        D.Docs({ x: ID.x, y: ID.y, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Person({ x: US.x, y: US.y, role: 'customer', face: 'left', highlight: lt >= L[1] + 2 && lt < L[2] }), inA(lt, L[1] + 1.6)) +
        fade(D.Form({ x: BD.x, y: BD.y, title: 'Body', rows: [{ label: 'user_id', mark: body ? 'bad' : null }], highlight: lt >= L[2] }), inA(lt, L[2] + .2));
      var over = name(TK, 'Verified token: a person', 'plain') + above(ID, 'Identities: (iss, sub)', 'mint', 30) +
        fade(name(US, 'User u-100', 'mint'), inA(lt, L[1] + 1.8)) +
        fade(name(BD, body ? 'Starter: Bob sends u-100, it pays' : 'Body user_id: never read', body ? 'danger' : 'mint'), inA(lt, L[2] + .4));
      over += rail('A person, not yet a user of your app', 'sand', span(lt, .3, L[1]));
      over += rail('Map (iss, sub) to your own user id', 'mint', span(lt, L[1] + .3, L[2]));
      over += note('Email: can change', 'danger', inA(lt, L[1] + 3.6), -1) + note('(iss, sub): never changes', 'mint', inA(lt, L[1] + 4.4), 1);
      over += rail('The user id comes from the map, never the request', 'ink', inA(lt, L[2] + .3));
      var pk = ride(Lk.ti.pts, lt, L[1] + .3, 1, 'msg') + ride(Lk.iu.pts, lt, L[1] + 1.4, 1, 'back');
      return { links: links(Lk, { iu: inA(lt, L[1] + 1.4) }), ents: ents, packets: pk, over: over };
    },
    rules: function (lt, L) {
      var refused = lt >= L[3];
      var p = path({ rows: 1, arows: refused ? 3 : 2, hi: { bob: lt < L[1], rules: lt >= L[2] && lt < L[3] + 3, audit: refused },
        names: { bob: 'Bob: verified', rules: 'One line per action', audit: refused ? 'Not your request' : 'Audit: refusals' },
        tones: { audit: refused ? 'danger' : 'plain', rules: lt >= L[2] ? 'mint' : 'plain' },
        form: { title: 'RULES', rows: [{ label: 'propose: bill', mark: lt >= L[2] + 2 ? 'ok' : null }, { label: 'approve: request', mark: refused ? 'bad' : null }] } });
      var over = p.over;
      over += rail('Who you are is not what you can do', 'ink', span(lt, .3, L[1] + 3));
      over += rail('Broken object level authorization', 'danger', span(lt, L[1] + 3.2, L[3]));
      over += rail('No line for an action: refused', 'violet', inA(lt, L[3] + .3));
      over += note('Missing request: not your request', 'plain', inA(lt, L[3] + 2.6), -1) + note('Request of Alice: not your request', 'plain', inA(lt, L[3] + 3.4), 1);
      var pk = refused ? chain(REFUSE_B(p.Lk), lt, L[3] - 1.6, .6, 'msg') : loop([p.Lk.bg, p.Lk.gi, p.Lk.ir], lt, .5, L[3] - 1.8, .6, 'msg', .6);
      pk += refused ? loop([p.Lk.ra], lt, L[3] + .8, 99, .8, 'back', .8) : '';
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    fresh: function (lt, L) {
      var stale = lt >= L[1];
      var p = path({ rows: 1, arows: stale ? 3 : 2, hi: { rules: lt < L[1], alice: stale && lt < L[2], audit: stale && lt < L[2] },
        names: { alice: stale ? 'Alice: signed in 20 min ago' : 'Alice', audit: stale ? 'Sign in again' : 'Audit: refusals' },
        tones: { alice: stale ? 'sand' : 'plain', audit: stale ? 'danger' : 'plain' },
        form: { title: 'RULES', rows: [{ label: 'owner', mark: 'ok' }, { label: 'fresh sign-in', mark: stale ? 'bad' : null }] } });
      var over = p.over;
      over += rail('An approval moves money: a fresh sign-in', 'sand', span(lt, .3, L[1]));
      over += rail('Fresh: a sign-in in the last 5 minutes', 'mint', inA(lt, L[1] + .3));
      over += note('Token: the time of the sign-in', 'violet', inA(lt, L[0] + 3), -1);
      over += note('Open an hour: reads bills, cannot pay', 'plain', inA(lt, L[2] + .6), 1);
      var pk = stale ? chain([p.Lk.ag, p.Lk.gi, p.Lk.ir, p.Lk.ra], lt, L[1] + .2, .6, 'msg') : loop([p.Lk.ag, p.Lk.gi, p.Lk.ir], lt, .5, L[1], .6, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    state: function (lt, L) {
      var ST = G.ledger(HUB[0], HUB[1]), A = G.container(PAIR[0][0], PAIR[0][1]), B = G.container(PAIR[1][0], PAIR[1][1]), AU = G.ledger(LONE[0], LONE[1]);
      var file = lt >= L[1], again = lt >= L[2] + 3.4, gone = lt >= L[0] + 3;
      var Lk = { as: D.Connect(A, ST, {}), bs: D.Connect(ST, B, {}) };
      var ents = fade(D.Ledger({ x: ST.x, y: ST.y, rows: 2, highlight: file && lt < L[3] }), inA(lt, L[1])) +
        D.Container({ x: A.x, y: A.y, mat: 'blue', label: 'before', dim: gone && !file, highlight: lt < L[0] + 3 }) +
        fade(D.Container({ x: B.x, y: B.y, mat: 'blue', label: 'after', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[0] + 3)) +
        fade(D.Ledger({ x: AU.x, y: AU.y, rows: 3, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(A, file ? 'Instance before the restart' : 'Files in memory', file ? 'plain' : 'sand') +
        fade(name(B, file ? 'After the restart' : 'Next deploy: request gone', file ? 'plain' : 'danger'), inA(lt, L[0] + 3.3)) +
        fade(above(ST, again ? 'One request pays once' : 'State file: kept', 'mint', 36), inA(lt, L[1] + .3)) +
        fade(name(AU, 'Audit: user, reason, no token', 'violet'), inA(lt, L[3] + .3));
      over += rail('The state lived inside the container', 'sand', span(lt, .3, L[1]));
      over += rail('A file that survives a restart', 'mint', inA(lt, L[1] + .3));
      over += note('Alice approves: scheduled', 'mint', inA(lt, L[2] + 1.2), -1) + note('Approves again: refused', 'danger', inA(lt, L[2] + 3.6), 1);
      var pk = ride(Lk.as.pts, lt, L[1] + .6, 1, 'write') + ride(Lk.bs.pts, lt, L[2] + .3, 1, 'back') + ride(Lk.bs.pts, lt, L[2] + 3.2, 1, 'back');
      return { links: links(Lk, { as: inA(lt, L[1]), bs: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    proof: function (lt, L) {
      var AT = G.form(PAIR[0][0], PAIR[0][1]), HP = G.container(HUB[0], HUB[1]), DR = G.stopwatch(PAIR[1][0], PAIR[1][1]), HN = G.docs(LONE[0], LONE[1]);
      var Lk = { ha: D.Connect(HP, AT, {}), hd: D.Connect(HP, DR, {}) };
      var drill = L[1] + 2.8;
      var ents = D.Container({ x: HP.x, y: HP.y, mat: 'blue', label: '10 / 10', highlight: lt < L[1] }) +
        fade(D.Form({ x: AT.x, y: AT.y, title: 'Attacks', rows: [{ label: '8 of 8 held', mark: lt >= L[1] + 2 ? 'ok' : null }], highlight: lt >= L[1] && lt < drill }), inA(lt, L[1])) +
        fade(D.Stopwatch({ x: DR.x, y: DR.y, value: .68, highlight: lt >= drill && lt < L[2] }), inA(lt, drill)) +
        fade(D.Docs({ x: HN.x, y: HN.y, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = above(HP, 'Protected path: 10 of 10 cases', 'mint', 34) +
        fade(name(AT, 'Attack suite: 8 of 8', 'mint'), inA(lt, L[1] + .3)) +
        fade(name(DR, 'Rollback drill: 7 of 7, 41 s', 'mint'), inA(lt, drill + .3)) +
        fade(name(HN, 'Hosting notes: each gap, its test', 'violet'), inA(lt, L[3] + .3));
      over += rail('From 3 of 10 to 10 of 10', 'mint', span(lt, .3, L[2]));
      over += rail('What only a hosted test can prove', 'sand', inA(lt, L[2] + .3));
      over += note('Real keys rotate', 'sand', inA(lt, L[2] + 2.4), -1, 1) + note('State file: storage on the host', 'sand', inA(lt, L[2] + 3.2), 1, 1);
      var pk = ride(Lk.ha.pts, lt, L[1] + .4, 1, 'msg') + ride(Lk.hd.pts, lt, drill + .2, 1, 'msg');
      return { links: links(Lk, { ha: inA(lt, L[1]), hd: inA(lt, drill) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var refused = lt >= L[1] + 2.4;
      var p = path({ rows: 1, arows: refused ? 3 : 2, hi: { bob: lt < L[1], audit: refused && lt < L[2] },
        names: { audit: refused ? 'Not your request' : 'Audit: refusals' }, tones: { audit: refused ? 'danger' : 'plain' },
        form: { title: 'RULES', rows: [{ label: 'owner', mark: refused ? 'bad' : null }, { label: 'fresh sign-in' }] } });
      var over = p.over;
      over += rail('Bob approves the request of Alice. Now?', 'violet', span(lt, .3, L[2]));
      over += rail('Verify · map · rule · then act', 'mint', span(lt, L[2] + .3, L[3]));
      over += note('Who you are: a verified token', 'mint', inA(lt, L[3] + .4), -1) + note('What you can do: a rule per action', 'mint', inA(lt, L[3] + 2.2), 1);
      var pk = chain(REFUSE_B(p.Lk), lt, L[1], .6, 'msg') + (refused ? loop([p.Lk.ra], lt, L[1] + 2.6, L[2], .8, 'back', .8) : '') +
        loop([p.Lk.ag, p.Lk.gi, p.Lk.ir, p.Lk.rs], lt, L[2] + .3, 99, .6, 'msg', .5);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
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
