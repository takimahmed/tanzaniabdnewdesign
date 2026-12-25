(function () {
  var root = document.documentElement;
  function lang() { return root.lang === 'en' ? 'en' : 'bn'; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  // Language toggle; option texts can't hold <span class="bn/en">, so swap them here
  function applyLang() {
    var l = lang();
    $$('option[data-bn]').forEach(function (o) { o.textContent = o.getAttribute('data-' + l); });
  }
  $('[data-lang-toggle]').addEventListener('click', function () {
    root.lang = lang() === 'en' ? 'bn' : 'en';
    try { localStorage.setItem('ri-lang', root.lang); } catch (e) {}
    applyLang();
  });
  applyLang();

  // Mobile menu
  var burger = $('[data-burger]');
  var menu = $('#menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Header: transparent over the hero, solid once the page scrolls
  var head = $('[data-head]');
  function solid() { head.classList.toggle('is-solid', window.scrollY > 40 || menu.classList.contains('open')); }
  window.addEventListener('scroll', solid, { passive: true });
  burger.addEventListener('click', solid);
  solid();

  // Active menu item follows the section in view
  var links = $$('a', menu);
  var targets = links.map(function (a) { return $(a.getAttribute('href')); });
  function markActive() {
    var y = window.scrollY + 120, current = 0;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top + window.scrollY <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  // Tab sets (sidebar tabs and gallery albums share this)
  function tabset(tabs) {
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (n) { e.preventDefault(); var nt = tabs[(i + n + tabs.length) % tabs.length]; select(nt); nt.focus(); }
      });
    });
  }
  tabset($$('[data-tabs] [role="tab"]'));
  tabset($$('[data-albums] [role="tab"]'));

  // "Show all photos"
  $$('[data-more]').forEach(function (b) {
    b.addEventListener('click', function () { b.closest('.album').classList.add('show-all'); });
  });

  // Lightbox: browses the photos of the album the tile belongs to
  var lb = $('[data-lightbox]');
  var lbImg = $('[data-lb-img]', lb);
  var lbCap = $('[data-lb-cap]', lb);
  var set = [], idx = 0;
  function show(i) {
    idx = (i + set.length) % set.length;
    var t = set[idx], cap = $('.g-cap .' + lang(), t);
    lbImg.src = t.getAttribute('data-full');
    lbImg.alt = $('img', t).alt;
    lbCap.textContent = (cap ? cap.textContent + ' — ' : '') + (idx + 1) + ' / ' + set.length;
  }
  $$('.g-item').forEach(function (t) {
    t.addEventListener('click', function () {
      set = $$('.g-item', t.closest('.album'));
      show(set.indexOf(t));
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    });
  });
  function closeLb() { if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open'); }
  $('[data-lb-close]', lb).addEventListener('click', closeLb);
  $('[data-lb-prev]', lb).addEventListener('click', function () { show(idx - 1); });
  $('[data-lb-next]', lb).addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Video modal (YouTube, privacy-enhanced embed)
  var vm = $('[data-vmodal]');
  var vmFrame = $('[data-vm-frame]', vm);
  $$('[data-video]').forEach(function (b) {
    b.addEventListener('click', function () {
      var tpl = document.getElementById(b.getAttribute('data-video'));
      var title = $('h3 .' + lang(), b.closest('.video'));
      $('[data-vm-title]', vm).textContent = title ? title.textContent : '';
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + tpl.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.title = title ? title.textContent : 'Video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      vmFrame.innerHTML = '';
      vmFrame.appendChild(f);
      $('[data-vm-text]', vm).innerHTML = tpl.innerHTML;
      if (typeof vm.showModal === 'function') vm.showModal(); else vm.setAttribute('open', '');
    });
  });
  function closeVm() { vmFrame.innerHTML = ''; if (typeof vm.close === 'function' && vm.open) vm.close(); else vm.removeAttribute('open'); }
  $('[data-vm-close]', vm).addEventListener('click', closeVm);
  vm.addEventListener('click', function (e) { if (e.target === vm) closeVm(); });
  vm.addEventListener('close', function () { vmFrame.innerHTML = ''; });

  // Invitation form -> email; links with data-pick preselect the type
  var form = $('[data-invite]');
  var err = $('[data-err]', form);
  $$('[data-pick]').forEach(function (a) {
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

  var y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
