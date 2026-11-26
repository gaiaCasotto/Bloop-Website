// "The app": the landing copy slides out and four slides (one per fruit) take its place in the hero.
// Slides advance on their own every few seconds; clicking a fruit or a dot jumps to that slide.
// Below "And more…" the app view also shows the pregnancy and privacy sections, reached by scrolling.
// No tracking, no network requests.
(function () {
  const body = document.body;
  const art = document.querySelector('.hero-art');
  const bowl = document.querySelector('.hero-bowl');
  const slides = document.getElementById('app-slides');
  const more = document.getElementById('app-more');
  if (!art || !bowl || !slides) return;

  const viewport = slides.querySelector('.slides-viewport');
  const track = slides.querySelector('.slides-track');
  const items = Array.from(slides.querySelectorAll('.slide'));
  const fruits = Array.from(bowl.querySelectorAll('.fruit'));
  const dots = Array.from(slides.querySelectorAll('.slide-dots button'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL = 6000;

  // Addresses that open the app view. A number picks a slide; "section" scrolls to that section.
  const ROUTES = { '#app': 0, '#app-friends': 1, '#app-insights': 3, '#pregnancy': 'section', '#privacy-info': 'section', '#partner-side': 'section', '#events': 'section' };

  let current = 0;
  let timer = null;
  let paused = false;

  function go(i) {
    current = (i + items.length) % items.length;
    track.style.transform = 'translateX(' + (-100 * current) + '%)';
    bowl.dataset.active = String(current);
    items.forEach((el, n) => {
      const on = n === current;
      el.toggleAttribute('inert', !on);
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    fruits.forEach((f, n) => f.setAttribute('aria-pressed', n === current ? 'true' : 'false'));
    dots.forEach((d, n) => (n === current ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    fitHeight();
  }

  // On phones (slides stacked under the copy) the viewport is as tall as the current slide, so short slides
  // don't leave a gap. On wider screens the slides fill the hero's left column and CSS sets the height.
  const stacked = window.matchMedia('(max-width: 960px)');
  function fitHeight() {
    viewport.style.height = stacked.matches ? items[current].offsetHeight + 'px' : '';
  }
  window.addEventListener('resize', () => { if (!slides.hidden) fitHeight(); });
  window.addEventListener('load', () => { if (!slides.hidden) fitHeight(); });

  function stop() { clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (reduceMotion || paused || !body.classList.contains('is-app')) return;
    timer = setInterval(() => go(current + 1), INTERVAL);
  }

  function open(push, slide, scrollTop) {
    if (!body.classList.contains('is-app')) {
      body.classList.add('is-app');
      art.removeAttribute('aria-hidden');
      fruits.forEach(f => f.tabIndex = 0);
      slides.hidden = false;
      if (more) more.hidden = false;
      requestAnimationFrame(() => slides.classList.add('is-in'));
      if (push) history.pushState(null, '', '#app');
    }
    go(slide || 0);
    start();
    if (scrollTop) window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function close() {
    if (!body.classList.contains('is-app')) return;
    stop();
    body.classList.remove('is-app');
    art.setAttribute('aria-hidden', 'true');
    fruits.forEach(f => f.tabIndex = -1);
    slides.classList.remove('is-in');
    slides.hidden = true;
    if (more) more.hidden = true;
    delete bowl.dataset.active;
  }

  document.querySelectorAll('a[data-app-link]').forEach(a => {
    a.setAttribute('href', '#app');
    a.addEventListener('click', e => { e.preventDefault(); open(true, 0, true); });
  });

  // "bloop" (logo) while the app view is open: shrink back to the landing view instead of reloading.
  document.querySelectorAll('a.logo').forEach(a => a.addEventListener('click', e => {
    if (!body.classList.contains('is-app')) return;
    e.preventDefault();
    close();
    history.pushState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }));

  [...fruits, ...dots].forEach(b => b.addEventListener('click', () => {
    go(Number(b.dataset.slide));
    start(); // restart the countdown after a manual pick
  }));

  // Pause while someone is reading or using the slides or the bowl.
  [slides, art].forEach(el => {
    el.addEventListener('mouseenter', () => { paused = true; stop(); });
    el.addEventListener('mouseleave', () => { paused = false; start(); });
    el.addEventListener('focusin', () => { paused = true; stop(); });
    el.addEventListener('focusout', () => { paused = false; start(); });
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  function syncWithUrl() {
    const route = ROUTES[location.hash];
    if (route === undefined) { close(); return; }
    if (route === 'section') {
      const wasOpen = body.classList.contains('is-app');
      if (!wasOpen) open(false, 0, false);
      else start();
      // The section only becomes visible with the app view, so scroll once it has been laid out.
      const target = document.querySelector(location.hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: reduceMotion || !wasOpen ? 'auto' : 'smooth' }));
      return;
    }
    open(false, route, true);
  }
  window.addEventListener('popstate', syncWithUrl);
  window.addEventListener('hashchange', syncWithUrl);
  syncWithUrl();
})();
