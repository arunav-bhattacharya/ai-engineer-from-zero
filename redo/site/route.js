/* The route mode of a lesson page: the short course, retrieval or agents.
   A lesson of a route has more than one course list in its page: the full course, and one for each route that it is in.
   With ?course=ID in the address, this code puts the route in: its blocks and lessons in the course list, the previous and
   the next lesson in its order, and the place of the lesson ("lesson 7 of 29"). Each link of a route keeps ?course=ID, so
   the reader stays in the route from lesson to lesson.
   build_page.py writes window.AFZ_ROUTES ({ID: the data of that route}) and puts this file directly after it, before track.js
   and app.js. So the progress code of app.js counts the lessons of the route. A lesson with no route has no AFZ_ROUTES, and
   an id that is not in AFZ_ROUTES shows the full course. */
(function () {
  var d = document, id = (/[?&]course=([a-z0-9-]+)(&|$)/.exec(location.search) || [])[1], all = window.AFZ_ROUTES || {};
  if (!id || !Object.prototype.hasOwnProperty.call(all, id)) return;
  var S = all[id];
  d.documentElement.setAttribute('data-course', id);

  // the course list
  var nav = d.getElementById('nav'), body = d.getElementById('navBody');
  if (nav && body) {
    [].slice.call(body.querySelectorAll('details')).forEach(function (x) { x.remove(); });
    body.insertAdjacentHTML('beforeend', S.nav);
    var t = body.querySelector('.rail__title b'); if (t) t.textContent = S.label;
    nav.setAttribute('aria-label', S.label + ' contents');
    var tab = nav.querySelector('.rail__tab'), w = S.label.split(' ');   // the folded list shows the first word, a wide one the label
    if (tab) {
      tab.setAttribute('aria-label', 'Show ' + S.the + ' list');
      tab.querySelector('span').innerHTML = w[0] + '<i class="rail__more"> ' + w.slice(1).join(' ') + '</i>';
    }
  }

  // the previous and the next lesson: the two arrows in the lesson head, the two cards after the lesson, and the head links
  var a = d.querySelector('.lnav'); if (a) a.outerHTML = S.lnav;
  var p = d.querySelector('.pager'); if (p) p.outerHTML = S.pager;
  ['prev', 'next'].forEach(function (r) {
    var l = d.querySelector('link[rel="' + r + '"]');
    if (!S[r]) { if (l) l.remove(); return; }
    if (!l) { l = d.createElement('link'); l.rel = r; d.head.appendChild(l); }
    l.setAttribute('href', S[r]);
  });

  // the place in the route: the top bar, the line above the title, and the progress chip
  var m = d.querySelector('.o-top__meta'); if (m) m.textContent = S.of;
  if (window.LESSON_META) window.LESSON_META.crumb = S.crumb;
  var c = d.getElementById('cprog'); if (c) c.setAttribute('href', S.path);

  // a link in the text to a lesson of the route stays in the route
  [].forEach.call(d.querySelectorAll('main a[href^="../"]'), function (x) {
    var k = /^\.\.\/([a-z0-9]+)\/(#.*)?$/.exec(x.getAttribute('href'));
    if (k && S.lids.indexOf(k[1]) >= 0) x.setAttribute('href', '../' + k[1] + '/?course=' + id + (k[2] || ''));
  });
})();
