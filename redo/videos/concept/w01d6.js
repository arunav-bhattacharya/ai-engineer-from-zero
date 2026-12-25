/* The concept video of w01d6 (Evals in one picture): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w01d6.js), as six places:
     A  the customer, or you (back, right of centre)        B  the test set, or the essays (back left)
     C  the FAQ bot, or the student (the hub)               E  the grader gate, or the rubric (front right)
     F  the LLM judge, the payments DB, the dice, or Grace the teacher (right)
     H  the human reviewer, or the lens of error analysis (front left)
   A link joins two places when both hold an object: A-C, B-C, C-E, E-F, E-H.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: names, gate, count, dice, rows, bubble2; a step key {by: [...]} has one value for each beat) and returns a scene for IsoDiagram.Stage. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var AT = { A: [56, -84], B: [-224, -84], C: [-84, -14], E: [56, 56], F: [196, -14], H: [-56, 112] };
  var KIND = {
    cust: ['A', 'person'], you: ['A', 'person'], cases: ['B', 'docs'], student: ['C', 'person'], app: ['C', 'app'],
    gate: ['E', 'gate'], form: ['E', 'form'], judge: ['F', 'model'], db: ['F', 'db'], dice: ['F', 'dice'], teacher: ['F', 'person'],
    human: ['H', 'person'], lens: ['H', 'lens']
  };
  var NAME = { cust: 'Customer', you: 'You', cases: 'Test set: cases.jsonl', student: 'Student', app: 'FAQ bot', gate: 'Grader',
    form: 'Rubric', judge: 'LLM judge', db: 'Payments DB', dice: 'Trials', teacher: 'Grace, the teacher', human: 'Human review', lens: 'Error analysis' };
  var LINKS = { ac: ['A', 'C'], bc: ['B', 'C'], ce: ['C', 'E'], ef: ['E', 'F'], eh: ['E', 'H'] };
  // notes: two columns 280 px either side of the stage centre (x -30), low on the stage and at the top
  var SLOT = { l1: [-310, 40], l2: [-310, 70], l3: [-310, 100], l4: [-310, 130], l5: [-310, 160],
    r1: [250, 70], r2: [250, 100], r3: [250, 130], r4: [250, 160],
    t1: [-310, -150], t2: [-310, -120], t3: [-310, -90], u1: [250, -150], u2: [250, -120], u3: [250, -90] };
  var SAY_AT = { cust: [188, -162], bot: [238, -114], bot2: [238, -62] };
  window.CONCEPT_VIEWBOX = [-470, -196, 880, 392];
  function geo(k) {
    var p = AT[KIND[k][0]], t = KIND[k][1];
    if (t === 'person') return G.person(p[0], p[1]);
    if (t === 'docs') return G.docs(p[0], p[1]);
    if (t === 'app') return G.app(p[0], p[1]);
    if (t === 'gate') return G.gate(p[0], p[1]);
    if (t === 'form') return G.form(p[0], p[1]);
    if (t === 'model') return G.model(p[0], p[1]);
    if (t === 'dice') return G.dice(p[0], p[1]);
    if (t === 'lens') return G.lens(p[0], p[1]);
    return { x: p[0], y: p[1], a: 34, t: 30 };
  }
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var on = {}, hi = {}, was = {}, hot = {}, slot = {};
    st.show.forEach(function (k) { on[k] = true; slot[KIND[k][0]] = k; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!prev && !was[k]; };
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = slot[LINKS[id][0]], b = slot[LINKS[id][1]]; if (!a || !b) return;
      var o = { id: id, variant: hot[id] ? 'solid' : 'dashed' };
      if (id === 'ac' || id === 'ef' || id === 'eh') o.heads = 'both';
      L[id] = D.Connect(geo(a), geo(b), o); links += L[id].svg;
    });
    var ents = '', g;
    // back to front, so that a front object covers a back one
    ['cases', 'cust', 'you', 'judge', 'db', 'dice', 'teacher', 'app', 'student', 'gate', 'form', 'human', 'lens'].forEach(function (k) {
      if (!on[k]) return; g = geo(k); var o = { x: g.x, y: g.y, highlight: hi[k], enter: enter(k) };
      if (k === 'cust') ents += D.Person(Object.assign(o, { role: 'customer', face: 'left' }));
      if (k === 'you') ents += D.Person(Object.assign(o, { role: 'engineer', face: 'left' }));
      if (k === 'student') ents += D.Person(Object.assign(o, { role: 'student', face: 'right' }));
      if (k === 'teacher') ents += D.Person(Object.assign(o, { role: 'teacher', face: 'left' }));
      if (k === 'human') ents += D.Person(Object.assign(o, { role: 'engineer', face: 'right' }));
      if (k === 'cases') ents += D.Docs(Object.assign(o, { count: v('count') || 20 }));
      if (k === 'app') ents += D.App(o);
      if (k === 'gate') ents += D.Gate(Object.assign(o, { state: v('gate') || 'closed' }));
      if (k === 'form') ents += D.Form(Object.assign(o, { rows: v('rows') || [{ label: 'fee', mark: 'ok' }, { label: 'date', mark: 'ok' }, { label: 'claim', mark: 'bad' }, {}] }));
      if (k === 'judge') ents += D.Model(Object.assign(o, { mat: 'purple', glow: hi.judge }));
      if (k === 'db') ents += D.Cylinder({ x: g.x, y: g.y, rx: 34, h: 30, highlight: hi.db });
      if (k === 'dice') ents += D.Dice(Object.assign(o, { value: v('dice') || 5 }));
      if (k === 'lens') ents += D.Lens(o);
    });
    var names = Object.assign({}, NAME, v('names') || {}), over = '';
    st.show.forEach(function (k) {
      g = geo(k); over += P({ x: g.x + (k === 'cases' ? -44 : 0), y: G.under(g), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]], from = bb[0] === 'cust' ? 'person' : bb[3] === 'note' ? 'none' : 'bot';
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: from,
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 260, enter: st.bubbleNew });
    }
    if (v('bubble2')) {
      var b2 = v('bubble2'), at3 = SAY_AT.bot2;
      over += D.Say({ x: at3[0], y: at3[1], who: b2[1], text: b2[2], from: 'bot',
        verdict: b2[3] === 'bad' ? 'wrong' : b2[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 260, enter: false });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An eval on an isometric floor: a test set feeds the FAQ bot, and a grader gate checks each output. In the story steps, a teacher grades the essays of a student with a rubric.' };
  };
})();
