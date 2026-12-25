(function () {
  var root = document.documentElement;
  function lang() { return root.lang === 'en' ? 'en' : 'bn'; }

  // Language: swap texts that can't hold <span class="bn/en"> (select options)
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

  // Header: solid after the top of the hero
  var top = document.querySelector('[data-top]');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var burger = document.querySelector('[data-burger]');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('open', open);
    top.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Gallery lightbox
  var lb = document.querySelector('[data-lightbox]');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lbImg = lb.querySelector('[data-lb-img]');
  var lbCap = lb.querySelector('[data-lb-cap]');
  var idx = 0;
  function show(i) {
    idx = (i + tiles.length) % tiles.length;
    var t = tiles[idx];
    var img = t.querySelector('img');
    var cap = t.querySelector('.g-cap .' + lang());
    lbImg.src = t.getAttribute('data-full');
    lbImg.alt = img.alt;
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

  // Invitation form -> email
  var form = document.querySelector('[data-invite]');
  var err = form.querySelector('[data-err]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), contact = f.contact.value.trim();
    if (!name || !contact) { err.hidden = false; (name ? f.contact : f.name).focus(); return; }
    err.hidden = true;
    var type = f.type.options[f.type.selectedIndex].getAttribute('data-en');
    var lines = [
      'Name: ' + name,
      'Organisation: ' + (f.org.value.trim() || '-'),
      'Contact: ' + contact,
      'Type: ' + type,
      'Date: ' + (f.date.value || '-'),
      '',
      f.msg.value.trim()
    ];
    var subject = 'Invitation: ' + type + ' (' + name + ')';
    window.location.href = 'mailto:raf55555@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  });

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
