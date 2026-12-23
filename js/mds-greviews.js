/* Google reviews carousel on the homepage (.mds-greviews).
   - Prev/next arrows scroll the track by one card; they disable at either end.
   - Long reviews are clamped to 5 lines; a "Read more" button appears only when text is cut. */
(function () {
  var root = document.querySelector('.mds-greviews');
  if (!root) return;

  var track = root.querySelector('.mds-gr-track');
  var prev = root.querySelector('.mds-gr-prev');
  var next = root.querySelector('.mds-gr-next');

  function step() {
    var card = track.querySelector('.mds-gr-card');
    if (!card) return track.clientWidth;
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  function updateNav() {
    var max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }

  prev.addEventListener('click', function () { track.scrollBy({ left: -step() }); });
  next.addEventListener('click', function () { track.scrollBy({ left: step() }); });

  var ticking = false;
  track.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; updateNav(); });
  }, { passive: true });

  function checkClamp() {
    root.querySelectorAll('.mds-gr-text').forEach(function (p) {
      var btn = p.nextElementSibling;
      if (!btn || btn.tagName !== 'BUTTON' || p.classList.contains('is-open')) return;
      btn.hidden = p.scrollHeight <= p.clientHeight + 1;
    });
  }

  root.addEventListener('click', function (e) {
    var btn = e.target.closest('button.mds-gr-more');
    if (!btn) return;
    var open = btn.previousElementSibling.classList.toggle('is-open');
    btn.textContent = open ? 'Show less' : 'Read more';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  function refresh() { updateNav(); checkClamp(); }
  window.addEventListener('resize', refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  refresh();
})();
