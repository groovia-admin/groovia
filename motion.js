/* GrooVia — motion enhancements.
 *
 * Every behaviour here is additive. The page is complete and readable with
 * this file absent, blocked or failing: the .js class that arms the reveal
 * styles is set by a separate inline snippet in <head>, and this file's
 * only job is to switch things on. If it never runs, the inline fallback
 * at the bottom of each page reveals everything.
 */
(function () {
  'use strict';

  // Tells the <head> watchdog this file ran, so it leaves the .js class on.
  window.__gvMotion = true;

  var reduced = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Reveal on scroll ------------------------------------------------ */
  var targets = document.querySelectorAll('.reveal, .reveal-group');

  function showAll() {
    for (var i = 0; i < targets.length; i++) targets[i].classList.add('is-in');
  }

  // No IntersectionObserver (older WebViews) or the visitor asked for less
  // movement: show everything at once rather than leave it at opacity 0.
  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-in');
          io.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    for (var j = 0; j < targets.length; j++) io.observe(targets[j]);

    // Anything already on screen at load should not wait for a scroll that
    // may never come on a short page.
    requestAnimationFrame(function () {
      for (var k = 0; k < targets.length; k++) {
        var r = targets[k].getBoundingClientRect();
        if (r.top < window.innerHeight) targets[k].classList.add('is-in');
      }
    });
  }

  /* ---- Progress bar, header lift, back to top -------------------------- */
  var bar = document.querySelector('.progress-bar');
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;

    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      // A page shorter than the window has nothing to report.
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }
    if (header) header.classList.toggle('is-stuck', y > 8);
    if (toTop) toTop.classList.toggle('is-shown', y > window.innerHeight);

    ticking = false;
  }

  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }
})();
