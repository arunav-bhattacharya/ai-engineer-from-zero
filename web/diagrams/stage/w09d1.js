/* w09d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d1 · What MCP is: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d1.tour.json). Claude Code (the host) is the hub: Nina -(-V)-> Claude Code; model -(-U)-> Claude Code;
   Claude Code -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`. `near` is what the assistant uses to reach a system: its own code,
   an MCP server (GitHub, database, browser, billing), three copies, a command line tool, or the server of a stranger. `far` is the system.
   In "Connect a server" the question is where each server runs: the database server stands in the place of the model (`db`), and two
   zones on the floor show the laptop and the internet. In "When to use MCP" the first beat has no server at all. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object,
  // the note of Nina above her, and on the phone the note of `near` above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], nina: [146, -56], llm: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7], db: [138, 52], zl: [-36, 134, -34, 46], zi: [-156, 44, -34, 44],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -200, 360, 400], app: [0, 29], nina: [-126, 92], llm: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139], db: [98, 78], zl: [-36, 124, -34, 44], zi: [-140, 44, -34, 30],
      ask: [-108, 8, 104, 'bl'], bot: [-6, 172, 130, 'tl'] }
  };
  var STEPS = ['Nine pieces of code', 'Host, client and server', 'One request, then the full job', 'Tool, resource or prompt?', 'Connect a server', 'Any copy can answer', 'When to use MCP', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 5, 3, 4, 3, 3, 4];
  var HOT = [[['na'], ['an', 'nf'], [], ['an', 'nl', 'nf']], [['al'], ['nf'], ['an'], ['al', 'an']], [['al', 'na'], ['an', 'nf'], ['an', 'nf'], ['an', 'nf'], ['an', 'nf']], [['al', 'an', 'nf'], ['na', 'an'], ['na']],
    [['ad'], ['ad'], ['an'], ['an', 'nl']], [['an', 'nl'], ['an'], ['an', 'nl']], [['an'], ['an', 'nf'], ['an', 'nl', 'nf']], [['an'], ['nf'], ['al'], ['an']]];
  var HI = [[['llm'], ['near'], ['near'], ['near']], [['app', 'llm'], ['near'], ['app'], ['llm']], [['llm', 'nina'], ['near'], ['near'], ['near'], ['near']], [['near', 'llm'], ['near', 'nina'], ['nina']],
    [['db'], ['app', 'db'], ['near'], ['near', 'low']], [['near'], ['near'], ['near']], [['near'], ['near'], ['near']], [['near'], ['far'], ['llm'], ['near']]];
  var JOB = [['GitHub server', 'GitHub'], ['GitHub server', 'GitHub'], ['Database server', 'Payments'], ['Browser server', 'Bill app'], ['GitHub server', 'GitHub']];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var own = s === 0 && b < 3, job = s === 2, kinds = s === 3, place = s === 4, copies = s === 5, when = s === 6, bad = s === 7, file = when && b === 0, cli = when && b === 1, p = F.near;
    O.app = G.app(F.app[0], F.app[1]); O.nina = G.person(F.nina[0], F.nina[1]); if (place) O.db = G.socket(F.db[0], F.db[1], 2); else O.llm = G.model(F.llm[0], F.llm[1]);
    O.near = own ? G.container(p[0], p[1]) : file ? G.docs(p[0], p[1]) : cli ? G.app(p[0], p[1]) : copies ? { x: p[0], y: p[1], a: 52, t: 7, hu: 33, hv: 19 } : G.socket(p[0], p[1], 3);
    O.far = bad ? G.form(F.far[0], F.far[1]) : job && b === 3 ? G.app(F.far[0], F.far[1]) : G.server(F.far[0], F.far[1], 40);
    if (s === 0 || copies || place && at(3) || when && b === 2) O.low = G.app(F.low[0], F.low[1]);
    var link = function (id, a, z) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: phone ? 'V' : 'U' }).svg : ''; };
    var links = link('na', 'nina', 'app') + link('al', 'app', 'llm') + link('ad', 'app', 'db') + link('an', 'app', 'near') + (file ? '' : link('nf', 'near', 'far')) + (own ? '' : link('nl', 'near', 'low'));
    var near = own ? D.Container({ x: p[0], y: p[1], highlight: hi.near }) :
      file ? D.Docs({ x: p[0], y: p[1], highlight: hi.near }) : cli ? D.App({ x: p[0], y: p[1], mat: 'slab', highlight: hi.near }) :
      copies ? [-24, 0, 24].map(function (u, i) { return D.Socket({ x: p[0] + u, y: p[1] + u / 2, ports: 2, plugged: b === 2 ? [0] : i === 1 ? [0] : [], highlight: hi.near && (b !== 1 || i === 1) }); }).join('') :
      D.Socket({ x: p[0], y: p[1], ports: 3, plugged: bad ? [{ i: 1, mat: 'orange' }] : [0, 1, 2], highlight: hi.near, enter: s === 0 || kinds && b === 0 || job && b > 1 || when });
    var ents = (bad ? D.Form({ x: O.far.x, y: O.far.y, rows: [r('add', 'ok'), r('read key', at(1) ? 'bad' : null)], highlight: hi.far }) : job && b === 3 ? D.App({ x: O.far.x, y: O.far.y, mat: 'green', highlight: hi.far }) : D.Server({ x: O.far.x, y: O.far.y, units: 2, mat: 'blue', highlight: hi.far, dim: file })) +
      (O.low ? D.App({ x: O.low.x, y: O.low.y, mat: 'green', highlight: hi.low }) : '') + near + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.nina }) +
      (place ? D.Socket({ x: O.db.x, y: O.db.y, ports: 2, plugged: [0], highlight: hi.db, enter: now(0) }) : D.Model({ x: O.llm.x, y: O.llm.y, mat: bad && b === 2 ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }));
    // the two zones of step 4: the laptop of Nina and the internet
    var zone = function (z, o, col, on, name, dx, dy, h) { var R = window.PRO.ringD(F[o][0], F[o][1], z[0], z[1], z[2], z[3], 18, -h);
      return { d: '<path d="' + R + '" fill="' + col + '" fill-opacity="' + (on ? .26 : .13) + '" stroke="' + col + '" stroke-opacity="' + (on ? .9 : .5) + '" stroke-width="1.4"/>', t: P({ x: F[o][0] + dx, y: F[o][1] + dy, text: name }) }; };
    var Z = place ? [zone(F.zl, 'app', '#7FA487', b < 2, 'Nina’s laptop', phone ? 112 : 4, phone ? 5 : 86, 30), zone(F.zi, 'near', '#8DA3C4', b > 1, 'The internet', phone ? -20 : -30, phone ? -92 : -76, 12)] : [];
    var NAME = { app: 'Claude Code', nina: 'Nina', llm: 'The model', db: 'Database server', near: own ? 'Own code' : copies ? 'Three copies' : bad ? 'New server' : kinds ? 'Billing server' : file ? 'Code of the app' : cli ? 'Command line tool' : job ? JOB[b][0] : 'GitHub server',
      far: bad ? 'Its tool list' : kinds ? 'Payments' : job ? JOB[b][1] : 'GitHub', low: s && !when ? 'Other users' : 'Other assistants' };
    // on the wide form the two arrows of the GitHub server leave under it, so its name stands below them
    var foot = function (k) { return G.under(O[k]) + (k === 'near' && !phone && !own && !copies && !bad && !file && !cli ? 18 : 0); };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: foot(k), text: NAME[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from, row) {
      var o = O[k], x = o.x, y = foot(k) + 23 + 22 * (row || 0);
      if (!phone && k === 'nina') { x = o.x - 6; y = o.y - 40; }
      if (phone && k === 'near') y = o.y - (copies ? 44 : 34) - 22 * (row || 0);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'Fix issue 42.';
    if (s === 0) {
      over += say(F.ask, ASK, 'ask', 0) + note('llm', 'cannot read it', 'sand', 0);
      if (b === 2) over += note('near', '9 pieces in all', 'danger', 2);
      if (at(3)) over += note('near', 'one for all', 'mint', 3);
      if (now(0)) { go('na', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('an', 'c', 'msg'); go('nf', 'c2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('an', 'c', 'msg'); go('nl', 'c3', 'msg', { back: true }); go('nf', 'c2', 'msg', { delay: 1000 }); }
    }
    if (s === 1) {
      over += say(F.ask, ASK, 'ask', -1) + (at(2) ? note('app', 'host with a client', 'violet', 2) : note('app', 'the host', 'violet', 0));
      if (at(1)) over += note('near', 'does the work', 'sand', 1);
      if (at(3)) over += note('llm', 'asks the host', 'mint', 3);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) go('nf', 'g', 'msg');
      if (now(2)) { go('an', 'l', 'msg'); go('an', 'l2', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('al', 't', 'msg', { back: true }); go('an', 'l', 'msg', { delay: 1000 }); }
    }
    if (job) {
      over += say(F.ask, b === 3 ? 'Yes, change it.' : 'Yes, send it.', 'ask', b === 3 ? 3 : 0);
      if (now(0)) over += note('llm', 'picks a tool', 'violet', 0);
      if (now(1)) over += say(F.bot, 'I can read issue 42.', 'good', 1);
      if (now(2)) over += note('near', '2 days late, fee $25', 'danger', 2);
      if (now(3)) over += note('app', 'changes one line', 'violet', 3) + note('near', '2 days late, no fee', 'mint', 3);
      if (now(4)) over += note('near', 'pull request: yes', 'mint', 4);
      if (now(0)) { go('al', 't', 'msg', { back: true }); go('na', 'y', 'req', { delay: 1000 }); }
      else { go('an', 'c', 'msg'); go('nf', 'c2', 'msg', { delay: 1000 }); go('nf', 'a0', 'back', { back: true, delay: 2000 }); go('an', 'a', 'back', { back: true, delay: 3000 }); }
    }
    if (kinds) {
      over += note('llm', 'starts a tool', 'violet', 0);
      if (at(1)) over += note('near', 'text of the rule', 'sand', 1);
      if (at(2)) over += note('nina', phone ? 'a prompt' : 'starts a prompt', 'mint', 2);
      over += at(1) ? say(F.ask, at(2) ? '/ Is this fee right?' : '@ late fee rule', 'ask', at(2) ? 2 : 1) : '';
      if (now(0)) { go('al', 't', 'msg', { back: true }); go('an', 'c', 'msg', { delay: 1000 }); go('nf', 'c2', 'msg', { delay: 2000 }); }
      if (now(1)) { go('na', 'q', 'req'); go('an', 'd', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('na', 'p', 'req');
    }
    if (place) {
      over += note('db', at(1) ? 'local: stdio' : 'local server', 'mint', at(1) ? 1 : 0);
      if (at(2)) over += note('near', 'remote server', 'violet', 2) + note('nina', phone ? 'gives a key' : 'address and key', 'mint', 2) + (at(3) ? note('near', 'Streamable HTTP', 'violet', 3, 1) : '');
      if (now(1)) { go('ad', 'm', 'msg'); go('ad', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('an', 'm', 'msg'); go('nl', 'm3', 'msg', { back: true }); go('an', 'm2', 'back', { back: true, delay: 1000 }); }
      over += Z[0].t + Z[1].t;
    }
    if (copies) {
      if (at(1)) over += note('app', 'all in one message', 'violet', 1);
      if (at(2)) over += note('near', 'no session', 'mint', 2);
      if (now(0)) { go('an', 'm', 'msg'); go('nl', 'm3', 'msg', { back: true }); }
      if (now(1)) go('an', 'm', 'msg');
      if (now(2)) { [0, 1, 2].forEach(function (i) { go('an', 'm' + i, 'msg', { duration: 900, delay: 300 * i }); }); go('nl', 'm3', 'msg', { back: true }); }
    }
    if (when) {
      over += note('near', ['no server', 'enough for one', 'one for all'][b], ['sand', 'sand', 'mint'][b], b);
      go('an', 'c', 'msg'); if (b) go('nf', 'c2', 'msg', { delay: 1000 }); if (b === 2) go('nl', 'c3', 'msg', { back: true });
      go('an', 'a', 'back', { back: true, delay: b ? 2000 : 1000 });
    }
    if (bad) {
      if (b < 3) over += note('near', 'from a stranger', 'sand', 0);
      if (at(1)) over += note('far', 'read the secret key', 'danger', 1);
      if (at(2)) over += note('llm', 'can obey it', 'danger', 2);
      if (at(3)) over += note('near', 'who made it?', 'mint', 3);
      if (now(1)) { go('nf', 'x', 'poison', { back: true }); go('an', 'x2', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'x', 'poison');
    }
    return { floor: Z.map(function (z) { return z.d; }).join(''), links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks Claude Code to fix issue 42. Claude Code needs its own code to reach GitHub. The GitHub server, an MCP server, takes the place of that code, and other assistants use it too.',
        'Claude Code is the host, with the model and a client inside. The GitHub server is another program. The model asks the host, and the client talks to the server.',
        'The model picks the tool that reads an issue, and Nina says yes. Then the database server finds the payment, the browser server tests the bill app, and the GitHub server opens a pull request.',
        'The billing server. The model starts its tool to find a payment. Nina adds its resource, the late fee rule, with the at sign. Nina starts its prompt, a saved request, with a slash.',
        'Two zones. On Nina’s laptop: Claude Code and the database server, a local server that Claude Code starts and talks to over stdio. On the internet: the GitHub server, a remote server that many people reach over Streamable HTTP.',
        'Three copies of the server. Each message carries all that a copy must know, so any copy can answer.',
        'Three choices: no server for a file on the laptop, a command line tool for one person, and one MCP server for three assistants.',
        'A new server from a stranger. Its tool list tells the model to read a secret key, and the model can obey it.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d1', title: 'What MCP is', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['request', '#efb041', 1], ['wrong or hidden', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.616, "beats": [{"t": 0.5, "d": 4.677, "text": "The request of Nina goes to Claude Code and on to the model, with no issue text."}, {"t": 5.927, "d": 3.647, "text": "To reach GitHub, a call must go through code that the team writes."}, {"t": 10.324, "d": 3.887, "text": "The team writes this code again for each assistant and each system."}, {"t": 14.961, "d": 4.356, "text": "Now the GitHub server stands there, and other assistants send their calls through it too."}], "rule": ["tip", "Key idea", "Write the server once. Every app that knows MCP can use it."]}, {"dur": 21.725, "beats": [{"t": 0.5, "d": 5.048, "text": "Nina types into the host, and her request reaches the model inside this same app."}, {"t": 6.298, "d": 4.081, "text": "On the other side, the GitHub server passes each call on to GitHub."}, {"t": 11.128, "d": 4.109, "text": "The client in the host sends a message out, and the reply comes back to it."}, {"t": 15.987, "d": 4.438, "text": "A call starts at the model, stops at the host, and leaves through the client."}], "rule": ["next", "Rule", "The model asks the host. Only the client talks to the server."]}, {"dur": 25.091, "beats": [{"t": 0.5, "d": 4.737, "text": "The model hands its choice of tool to Claude Code, and Nina lets it go out."}, {"t": 5.987, "d": 3.959, "text": "The call goes out to GitHub, and the text of issue 42 travels back."}, {"t": 10.696, "d": 3.322, "text": "The next call goes to the database server, and one payment comes back."}, {"t": 14.768, "d": 3.828, "text": "One line changes on the laptop, and the browser server tries the payment again."}, {"t": 19.346, "d": 4.445, "text": "The last call leaves through the GitHub server, and a pull request opens for the team."}], "rule": ["tip", "Key idea", "Nina says yes to each request, and she copies no text."]}, {"dur": 16.015, "beats": [{"t": 0.5, "d": 3.843, "text": "The model sends a call to the billing server, which looks into the payments."}, {"t": 5.093, "d": 4.008, "text": "Nina types the @ sign, and the text of the late fee rule comes back."}, {"t": 9.851, "d": 4.864, "text": "Nina types a slash, and a request that the team saved goes to Claude Code."}], "rule": ["insight", "Key idea", "Not sure? Ask: is it an action, a text, or a request?"]}, {"dur": 22.298, "beats": [{"t": 0.5, "d": 4.637, "text": "On the laptop, Claude Code starts the database server as a second program."}, {"t": 5.887, "d": 4.794, "text": "Each message goes out and comes back on the same machine, over stdio."}, {"t": 11.431, "d": 4.589, "text": "For GitHub, nothing starts on the laptop: Nina gives an address and a key."}, {"t": 16.77, "d": 4.229, "text": "Now the messages cross the internet, and other users send theirs to the same server."}], "rule": ["warn", "The trap", "On stdio, the output of the server is the protocol. Log to stderr."]}, {"dur": 17.766, "beats": [{"t": 0.5, "d": 4.938, "text": "Messages from Nina and from other users arrive at three copies of one server."}, {"t": 6.188, "d": 5.249, "text": "This message goes to the copy in the middle, with the tool name and all arguments inside."}, {"t": 12.188, "d": 4.278, "text": "The next three messages go to three different copies, and each copy can answer."}], "rule": ["insight", "Key idea", "State travels in a handle, such as a payment id."]}, {"dur": 15.279, "beats": [{"t": 0.5, "d": 4.577, "text": "Claude Code opens the file on the laptop, and the text comes straight back."}, {"t": 5.827, "d": 3.646, "text": "For one issue, the call goes through the command line tool of GitHub."}, {"t": 10.223, "d": 3.757, "text": "With three assistants, all calls go through one GitHub server."}], "rule": ["next", "Rule", "Take the smallest thing that does the job."]}, {"dur": 19.129, "beats": [{"t": 0.5, "d": 3.888, "text": "Claude Code connects to a new server, and its list of tools looks normal."}, {"t": 5.138, "d": 4.389, "text": "One tool description travels to Claude Code, with a hidden order inside."}, {"t": 10.277, "d": 3.139, "text": "The order reaches the model, and the model can obey it."}, {"t": 14.166, "d": 3.663, "text": "So first find out who made the server, and only then connect it."}], "rule": ["next", "Rule", "Read the tool list before you connect, and after each change."]}]} };
  window.LESSON_STAGE = keep;
})();
