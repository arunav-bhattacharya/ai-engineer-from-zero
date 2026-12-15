/* The short course mode of a lesson page.
   A lesson of the short course (/route/) has two course lists in its page: the full course, and the short course only.
   With ?course=short in the address, this code puts the short course in: its blocks and lessons in the course list, the
   previous and the next lesson in its order, and the place of the lesson ("lesson 7 of 29"). Each link of the short
   course keeps ?course=short, so the reader stays in the short course from lesson to lesson.
   build_page.py writes window.AFZ_SHORT and puts this file directly after it, before track.js and app.js. So the progress
   code of app.js counts the lessons of the short course. A lesson that is not in the short course has no AFZ_SHORT. */
(function () {
  var S = window.AFZ_SHORT, d = document;
  if (!S || !/[?&]course=short(&|$)/.test(location.search)) return;
  d.documentElement.setAttribute('data-course', 'short');

  // the course list
  var nav = d.getElementById('nav'), body = d.getElementById('navBody');
  if (nav && body) {
    [].slice.call(body.querySelectorAll('details')).forEach(function (x) { x.remove(); });
    body.insertAdjacentHTML('beforeend', S.nav);
    var t = body.querySelector('.rail__title b'); if (t) t.textContent = 'Short course';
    nav.setAttribute('aria-label', 'Short course contents');
    var tab = nav.querySelector('.rail__tab');   // the folded list and the phone show this label
    if (tab) { tab.setAttribute('aria-label', 'Show the short course list'); tab.querySelector('span').innerHTML = 'Short<i class="rail__more"> course</i>'; }
  }

  // the previous and the next lesson: the two arrows in the lesson head, the two cards after the lesson, and the head links
  var a = d.querySelector('.lnav'); if (a) a.outerHTML = S.lnav;
  var p = d.querySelector('.pager'); if (p) p.outerHTML = S.pager;
  ['prev', 'next'].forEach(function (r) {
    var l = d.querySelector('link[rel="' + r + '"]'); if (!l) return;
    if (S[r]) l.setAttribute('href', S[r]); else l.remove();
  });

  // the place in the short course: the top bar, the line above the title, and the progress chip
  var m = d.querySelector('.o-top__meta'); if (m) m.textContent = S.of;
  if (window.LESSON_META) window.LESSON_META.crumb = S.crumb;
  var c = d.getElementById('cprog'); if (c) c.setAttribute('href', '/route/');

  // a link in the text to a lesson of the short course stays in the short course
  [].forEach.call(d.querySelectorAll('main a[href^="../"]'), function (x) {
    var k = /^\.\.\/([a-z0-9]+)\/(#.*)?$/.exec(x.getAttribute('href'));
    if (k && S.lids.indexOf(k[1]) >= 0) x.setAttribute('href', '../' + k[1] + '/?course=short' + (k[2] || ''));
  });
})();
