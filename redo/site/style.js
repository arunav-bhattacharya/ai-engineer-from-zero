/* The site's style API on top of the Origin Style menu (origin-style.js, from the origin-design-system skill).
   origin-style.js owns every choice: theme, accent, paper, the fonts, sizes and weights of text, diagrams and code. It keeps
   them in this browser (origin-style-2) and sets them on <html> before the first paint.
   This file keeps the small API that the lesson pages and the landing page use:
     afzStyle.init()   starts the Style card (the button #styleBtn, the "On this page" button #tocBtn) and sets
                       IsoDiagram.measure, so the stage measures its labels in the chosen diagram font and weight.
                       A lesson page has #styleAV (its Audio and video block): init() moves it into the card, before Reset.
     afzStyle.on(fn)   calls fn(what) after each change: 'font' (a font, a diagram size or weight: labels must be measured
                       again), 'theme', 'palette' (accent or paper), 'size', 'bold', 'code', 'toc' or 'reset'.
     afzStyle.measure(text)  the width of a stage label at 10.5 px.
   The old stage (bundle.js, library.js) writes its own font weights; ds.css moves them by --diagram-bold, which follows
   the Origin diagram weight (400 is no change). */
(function () {
  if (window.afzStyle) return;
  var html = document.documentElement, fns = [], started = false, D = null;
  var O = window.OriginStyle;
  function emit(what) { fns.forEach(function (f) { try { f(what); } catch (e) { if (window.console) console.error(e); } }); }
  var cur = function () { return O ? O.get() : { diagram: 'Atkinson Hyperlegible Next', dweight: 400 }; };
  var stack = function (name) { return O ? O.stack(name) : '"' + name + '", system-ui, sans-serif'; };

  // The weight of a stage pill: 500 (ds.css), moved by the diagram weight. --diagram-bold carries the same move to the SVG text.
  function vars() {
    var c = cur();
    html.style.setProperty('--diagram-bold', String(c.dweight - 400));
    html.setAttribute('data-dfont', c.diagram); html.setAttribute('data-tfont', c.text || '');
  }
  var mctx = document.createElement('canvas').getContext('2d');
  function measure(t) {
    var c = cur(); mctx.font = Math.max(100, Math.min(900, 500 + (c.dweight - 400))) + ' 10.5px ' + stack(c.diagram);
    return mctx.measureText(t).width;
  }
  // The plain slab of the stage objects: Origin's stone (ground, neutral), lightest first
  var SLAB = ['#F1EDE3', '#E7E2D6', '#DDD7C9', '#C9C2B1'];
  var MAP = { theme: 'theme', accent: 'palette', tone: 'palette', paper: 'palette', size: 'size', weight: 'bold', codetheme: 'code', toc: 'toc', font: 'font', reset: 'reset' };

  function init() {
    if (started) return API;
    started = true; D = window.IsoDiagram || null;
    if (D) { D.measure = measure; if (D.materialStops) D.materialStops.slab = SLAB.slice(); }
    vars();
    if (O) {
      var av = document.getElementById('styleAV'), sections = [];
      if (av) { av.hidden = false; sections.push({ title: 'Audio and video', node: av }); }
      O.init({ button: document.getElementById('styleBtn'), tocButton: document.getElementById('tocBtn'), bar: false, sections: sections });
      O.on(function (what) { vars(); emit(MAP[what] || what); });
      O.ready.then(function () { emit('font'); });
    }
    return API;
  }

  var API = window.afzStyle = { init: init, on: function (fn) { fns.push(fn); }, measure: measure, stack: stack, setPop: function () {} };
})();
