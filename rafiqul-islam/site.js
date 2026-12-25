(function () {
  var root = document.documentElement;
  function lang() { return root.lang === 'en' ? 'en' : 'bn'; }

  // Language toggle; option texts can't hold <span class="bn/en">, so swap them here
  function applyLang() {
    var l = lang();
    document.querySelectorAll('option[data-bn]').forEach(function (o) { o.textContent = o.getAttribute('data-' + l); });
  }
  document.querySelector('[data-lang-toggle]').addEventListener('click', function () {
    root.lang = lang() === 'en' ? 'bn' : 'en';
    try { localStorage.setItem('ri-lang', root.lang); } catch (e) {}
    applyLang();
  });
  applyLang();

  // Mobile menu
  var burger = document.querySelector('[data-burger]');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Active menu item follows the section in view
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function markActive() {
    var y = window.scrollY + 120, current = 0;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top + window.scrollY <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  // Slider
  var slider = document.querySelector('[data-slider]');
  var slides = slider.querySelectorAll('.slide');
  var dotsBox = slider.querySelector('[data-sl-dots]');
  var cur = 0, timer;
  slides.forEach(function (_, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    d.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  var dots = dotsBox.querySelectorAll('button');
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, j) { s.classList.toggle('is-on', j === cur); });
    dots.forEach(function (d, j) { d.setAttribute('aria-current', j === cur ? 'true' : 'false'); });
  }
  function restart() {
    clearInterval(timer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { go(cur + 1); }, 6000);
  }
  slider.querySelector('[data-sl-prev]').addEventListener('click', function () { go(cur - 1); restart(); });
  slider.querySelector('[data-sl-next]').addEventListener('click', function () { go(cur + 1); restart(); });
  slider.addEventListener('mouseenter', function () { clearInterval(timer); });
  slider.addEventListener('mouseleave', restart);
  var sx = null;
  slider.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
    sx = null;
  });
  go(0);
  restart();

  // Sidebar tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tabs] [role="tab"]'));
  function selectTab(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { var nt = tabs[(i + n + tabs.length) % tabs.length]; selectTab(nt); nt.focus(); }
    });
  });

  // Gallery lightbox
  var lb = document.querySelector('[data-lightbox]');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lbImg = lb.querySelector('[data-lb-img]');
  var lbCap = lb.querySelector('[data-lb-cap]');
  var idx = 0;
  function show(i) {
    idx = (i + tiles.length) % tiles.length;
    var t = tiles[idx], cap = t.querySelector('.g-cap .' + lang());
    lbImg.src = t.getAttribute('data-full');
    lbImg.alt = t.querySelector('img').alt;
    lbCap.textContent = cap ? cap.textContent : '';
  }
  tiles.forEach(function (t, i) {
    t.addEventListener('click', function () {
      show(i);
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    });
  });
  function closeLb() { if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open'); }
  lb.querySelector('[data-lb-close]').addEventListener('click', closeLb);
  lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Invitation form -> email; links with data-pick preselect the type
  var form = document.querySelector('[data-invite]');
  var err = form.querySelector('[data-err]');
  document.querySelectorAll('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { form.elements.type.selectedIndex = +a.getAttribute('data-pick'); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), contact = f.contact.value.trim();
    if (!name || !contact) { err.hidden = false; (name ? f.contact : f.name).focus(); return; }
    err.hidden = true;
    var type = f.type.options[f.type.selectedIndex].getAttribute('data-en');
    var body = [
      'Name: ' + name,
      'Organisation: ' + (f.org.value.trim() || '-'),
      'Contact: ' + contact,
      'Type: ' + type,
      'Date: ' + (f.date.value || '-'),
      '',
      f.msg.value.trim()
    ].join('\n');
    window.location.href = 'mailto:raf55555@gmail.com?subject=' + encodeURIComponent('Invitation: ' + type + ' (' + name + ')') + '&body=' + encodeURIComponent(body);
  });

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
