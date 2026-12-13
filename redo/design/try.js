/* The "try options" bar of the sample page: switch the title face and the accent colour, live.
   It only sets CSS variables. The choice is kept in this browser. */
(function (root) {
  'use strict';
  var FACES = [
    // name, weight, tracking factor, extra line height, size factor
    ['Mali', 700, 0, 0.16, 0.94],
    ['Playpen Sans', 700, 0, 0.14, 0.9],
    ['Shantell Sans', 700, 0, 0.1, 0.95],
    ['Grandstander', 700, 0.3, 0.1, 0.96],
    ['Baloo 2', 700, 0.3, 0.1, 1.04],
    ['Fredoka', 600, 0.3, 0.08, 1],
    ['Nunito', 800, 0.6, 0.06, 1],
    ['Bricolage Grotesque', 700, 1, 0, 1],
    ['Fraunces', 600, 0.6, 0.04, 1]
  ];
  var ACCENTS = [
    // name, accent, accent as text, wash, dark accent, dark wash
    ['Marigold', '#F5B400', '#7A5400', '#FFF0BF', '#FFC533', '#4A3A0C'],
    ['Coral', '#FF7A59', '#A2371A', '#FFE4DB', '#FF8E70', '#4A2016'],
    ['Teal', '#2CC5A0', '#0C6B56', '#D8F5EC', '#45D6B2', '#0F3A30'],
    ['Cobalt', '#5B95FF', '#1F4FB5', '#DFEAFF', '#78A8FF', '#1A2F5C'],
    ['Violet', '#9C82F5', '#4C35B5', '#EAE4FF', '#AD97FA', '#2E2560'],
    ['Pink', '#FF7FB0', '#A3245A', '#FFE2EE', '#FF94BD', '#4A1830']
  ];
  var KEY = 'origin-sample-try';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage is optional */ } }

  function css(face, acc) {
    return 'html:root{--font-display:"' + face[0] + '","Atkinson Hyperlegible Next",system-ui,sans-serif;--dw:' + face[1] + ';--dt:' + face[2] + ';--dlh:' + face[3] + ';--ds:' + face[4] +
      ';--accent:' + acc[1] + ';--accent-ink:' + acc[2] + ';--accent-wash:' + acc[3] + '}' +
      'html[data-theme="dark"]{--accent:' + acc[4] + ';--accent-ink:' + acc[4] + ';--accent-wash:' + acc[5] + '}';
  }

  function mount() {
    var st = load(), fi = Math.max(0, FACES.findIndex(function (f) { return f[0] === st.face; })), ai = Math.max(0, ACCENTS.findIndex(function (a) { return a[0] === st.accent; }));
    var style = document.createElement('style'); document.head.appendChild(style);
    var bar = document.createElement('div'); bar.className = 'o-try'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Try design options');
    var lab = document.createElement('label'); lab.textContent = 'Title font ';
    var sel = document.createElement('select');
    FACES.forEach(function (f, i) { var o = document.createElement('option'); o.value = i; o.textContent = f[0] + (i === 0 ? ' (default)' : ''); sel.appendChild(o); });
    lab.appendChild(sel);
    var sw = document.createElement('div'); sw.className = 'o-try__sw';
    var cap = document.createElement('span'); cap.textContent = 'Accent';
    var btns = ACCENTS.map(function (a, i) {
      var b = document.createElement('button'); b.type = 'button'; b.title = a[0]; b.setAttribute('aria-label', 'Accent: ' + a[0]); b.style.background = a[1];
      b.addEventListener('click', function () { ai = i; apply(); });
      sw.appendChild(b); return b;
    });
    function apply() {
      style.textContent = css(FACES[fi], ACCENTS[ai]);
      sel.value = fi; btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === ai)); });
      save({ face: FACES[fi][0], accent: ACCENTS[ai][0] });
    }
    sel.addEventListener('change', function () { fi = +sel.value; apply(); });
    bar.appendChild(lab); bar.appendChild(cap); bar.appendChild(sw);
    document.body.appendChild(bar);
    apply();
  }
  root.OriginTry = { FACES: FACES, ACCENTS: ACCENTS, css: css, mount: mount };
})(window);
