(function () {
  'use strict';

  /* ---------- Header: scrolled state + mobile menu ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('nav-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Video modal ---------- */
  var modal = document.getElementById('video-modal');
  var mVideo = modal.querySelector('.modal-video');
  var mTitle = modal.querySelector('#modal-title');
  var mBody = modal.querySelector('.modal-body');
  var mLast = null;

  function openModal(id) {
    var tpl = document.getElementById(id);
    if (!tpl) return;
    mLast = document.activeElement;
    var yt = tpl.getAttribute('data-yt');
    mVideo.innerHTML = '';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0';
    f.title = tpl.getAttribute('data-title');
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    mVideo.appendChild(f);
    mTitle.textContent = tpl.getAttribute('data-title');
    mTitle.setAttribute('lang', /[ঀ-৿]/.test(mTitle.textContent) ? 'bn' : 'en');
    mBody.innerHTML = '';
    mBody.appendChild(tpl.content.cloneNode(true));
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
  }
  function closeModal() {
    modal.hidden = true;
    mVideo.innerHTML = '';
    document.body.style.overflow = '';
    if (mLast) mLast.focus();
  }
  document.querySelectorAll('[data-modal]').forEach(function (b) {
    b.addEventListener('click', function () { openModal(b.getAttribute('data-modal')); });
  });
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ---------- Gallery ---------- */
  var G = 'assets/img/gallery/';
  var albums = [
    {
      title: 'Tanzania, Africa Travel Gallery',
      desc: 'Travel photos from Tanzania and Zanzibar.',
      photos: ['zanzibar-tor-1', 'dsc00143', 'dsc00105', 'zanzibar-tour-2', 'dsc00130', 'dsc00134',
               'dsc00140', 'dsc00171', 'dsc00200', 'zanziber-tour3']
    },
    {
      title: 'Bogura Eco Industrial Park meeting',
      desc: 'বগুড়া ইকো ইন্ডাস্ট্রিয়াল পার্ক, আফ্রিকা এর উদ্যোক্তাদের সঙ্গে ডঃ ইঞ্জি. রফিকুল ইসলাম এর আলোচনা সভা।',
      lang: 'bn',
      photos: ['whatsapp-image-2026-11-28-at-3.49.14-pm', 'whatsapp-image-2026-11-28-at-3.49.25-pm',
               'whatsapp-image-2026-11-28-at-3.49.25-pm-2', 'whatsapp-image-2026-11-28-at-3.49.25-pm-1']
    },
    {
      title: 'Guinea-Bissau & Senegal Travel Album',
      desc: 'A journey through Guinea-Bissau and Senegal in West Africa.',
      photos: ['img_20220501_182330_434', 'img_20220502_122143_958', 'img_20220502_125847_623',
               'img_20220502_185616_700', 'img_20220503_192017_273', 'img_20220502_200127_692',
               'img_20220502_200149_339', 'img_20220502_200156_752', 'img_20220502_191604_621',
               'img_20220502_185440_824', 'img_20220502_184959_478', 'img_20220502_161010_332',
               'img_20220502_161001_156', 'img_20220502_160319_518', 'img_20220502_113018_155',
               'img_20220501_183824_828', 'img_20220501_182307_294', 'img_20220501_182322_462',
               'img_20220501_061435_779', 'img_20220430_212530_045', 'img_20220502_182227_423',
               'img_20220502_182319_311']
    }
  ];
  var LIMIT = 9;

  var tabsEl = document.querySelector('.tabs');
  var panel = document.querySelector('.album');
  if (panel) {   // gallery page / section only
  var grid = panel.querySelector('.album-grid');
  var descEl = panel.querySelector('.album-desc');
  var moreBtn = panel.querySelector('.album-more button');
  var current = 0;

  albums.forEach(function (a, i) {
    var t = document.createElement('button');
    t.className = 'tab';
    t.type = 'button';
    t.setAttribute('role', 'tab');
    t.id = 'album-tab-' + i;
    t.innerHTML = a.title + '<span class="count">' + a.photos.length + '</span>';
    t.addEventListener('click', function () { showAlbum(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + albums.length) % albums.length;
        showAlbum(n);
        tabsEl.children[n].focus();
      }
    });
    tabsEl.appendChild(t);
  });

  function showAlbum(i) {
    current = i;
    var a = albums[i];
    Array.prototype.forEach.call(tabsEl.children, function (t, k) {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'album-tab-' + i);
    descEl.textContent = a.desc;
    if (a.lang) descEl.setAttribute('lang', a.lang); else descEl.removeAttribute('lang');

    grid.innerHTML = '';
    var compact = a.photos.length <= 5;
    grid.classList.toggle('is-compact', compact);
    grid.style.setProperty('--cols', compact ? a.photos.length : 4);
    a.photos.forEach(function (p, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Open photo ' + (k + 1) + ' of ' + a.photos.length);
      if (!compact && a.photos.length > LIMIT && k >= LIMIT) b.classList.add('is-hidden');
      var img = document.createElement('img');
      img.src = G + p + '-sm.jpg';
      img.alt = a.title + ', photo ' + (k + 1);
      img.loading = 'lazy';
      img.decoding = 'async';
      b.appendChild(img);
      b.addEventListener('click', function () { openLightbox(k); });
      grid.appendChild(b);
    });
    moreBtn.hidden = compact || a.photos.length <= LIMIT;
    moreBtn.textContent = 'Show all ' + a.photos.length + ' photos';
  }

  moreBtn.addEventListener('click', function () {
    grid.querySelectorAll('.is-hidden').forEach(function (b) { b.classList.remove('is-hidden'); });
    moreBtn.hidden = true;
  });

  showAlbum(0);

  /* ---------- Lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  var lbImg = lb.querySelector('img');
  var lbCount = lb.querySelector('.lb-count');
  var idx = 0, lastFocus = null;

  function render() {
    var a = albums[current];
    lbImg.src = G + a.photos[idx] + '.jpg';
    lbImg.alt = a.title + ', photo ' + (idx + 1);
    lbCount.textContent = a.title + ' — ' + (idx + 1) + ' / ' + a.photos.length;
  }
  function openLightbox(k) {
    idx = k; lastFocus = document.activeElement;
    render();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = '';
    lbImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var n = albums[current].photos.length;
    idx = (idx + d + n) % n;
    render();
  }

  lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe on touch screens
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
  } // end gallery

  /* ---------- Enquiry form → email ---------- */
  var form = document.getElementById('enquiry');
  if (form) {   // contact page / section only
  var note = form.querySelector('.form-note');
  var F = form.elements;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = F.name.value.trim();
    var email = F.email.value.trim();
    var msg = F.message.value.trim();
    if (!name || !email || !msg || !F.email.checkValidity()) {
      note.textContent = 'Please add your name, a valid email address and a short message.';
      (!name ? F.name : (!email || !F.email.checkValidity()) ? F.email : F.message).focus();
      return;
    }
    var body = 'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + F.phone.value.trim() +
               '\nTopic: ' + F.topic.value + '\n\n' + msg;
    window.location.href = 'mailto:raf55555@gmail.com?subject=' +
      encodeURIComponent('Enquiry: ' + F.topic.value) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Your email app should open with the message ready. If it does not, email raf55555@gmail.com directly.';
  });

  /* ---------- "Get a quote" pre-selects the topic ---------- */
  document.querySelectorAll('[data-topic="quote"]').forEach(function (a) {
    a.addEventListener('click', function () { F.topic.value = 'Quote request'; });
  });
  // arriving from another page's "Get a quote" link (contact.html?topic=quote)
  if (/[?&]topic=quote\b/.test(location.search)) F.topic.value = 'Quote request';
  // arriving from the Home page's visa assessment form (contact.html?dest=...&type=...&phone=...)
  var q = new URLSearchParams(location.search);
  if (q.get('type')) {
    F.topic.value = q.get('dest') === 'Tanzania' ? 'Tanzania visa' : 'Visa for another African country';
    if (q.get('phone')) F.phone.value = q.get('phone');
    F.message.value = 'Visa assessment request\nDestination: ' + (q.get('dest') || '') + '\nVisa type: ' + q.get('type');
  }
  } // end form

  /* ---------- Visa types: tabs (click, arrow keys, and the hero's visa links) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function show(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); show(n, true); }
      });
    });
    // links elsewhere on the page (hero) open the matching tab
    document.querySelectorAll('a[data-visa]').forEach(function (a) {
      a.addEventListener('click', function () {
        var t = box.querySelector('[role="tab"][data-visa="' + a.getAttribute('data-visa') + '"]');
        if (t) show(t);
      });
    });
  });

  /* ---------- Read more (long Bangla texts) ---------- */
  document.querySelectorAll('.read-more').forEach(function (btn) {
    var box = btn.previousElementSibling;
    btn.addEventListener('click', function () {
      var open = box.hidden;
      box.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'সংক্ষেপে দেখুন' : 'আরও পড়ুন';
    });
  });

  /* ---------- City slider ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (root) {
    var slides = root.querySelectorAll('.slide');
    var dots = root.querySelector('.slider-dots');
    var count = root.querySelector('.slider-count');
    var n = slides.length, at = 0, timer = null;
    var bar = root.querySelector('.slider-progress span');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pad = function (v) { return (v < 10 ? '0' : '') + v; };

    slides.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + n);
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', 'Show slide ' + (i + 1));
      if (dots.classList.contains('slider-thumbs')) {   // small photo instead of a dot
        var im = s.querySelector('img'), t = document.createElement('img');
        t.src = im.currentSrc || im.src; t.alt = ''; t.loading = 'lazy'; t.decoding = 'async';
        d.appendChild(t);
      }
      d.addEventListener('click', function () { go(i); restart(); });
      dots.appendChild(d);
    });

    function go(i) {
      at = (i + n) % n;
      slides.forEach(function (s, k) {
        s.classList.toggle('is-active', k === at);
        s.setAttribute('aria-hidden', String(k !== at));
      });
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-selected', String(k === at)); });
      count.textContent = pad(at + 1) + ' / ' + pad(n);
      if (bar) { bar.classList.remove('is-running'); void bar.offsetWidth; bar.classList.add('is-running'); }   // restart the progress bar
    }
    function restart() {
      clearInterval(timer);
      if (!reduce) timer = setInterval(function () { go(at + 1); }, 5500);
    }
    root.querySelector('.prev').addEventListener('click', function () { go(at - 1); restart(); });
    root.querySelector('.next').addEventListener('click', function () { go(at + 1); restart(); });
    root.addEventListener('mouseenter', function () { clearInterval(timer); root.classList.add('is-paused'); });
    root.addEventListener('mouseleave', function () { root.classList.remove('is-paused'); go(at); restart(); });
    root.addEventListener('focusin', function () { clearInterval(timer); root.classList.add('is-paused'); });

    var sx = null;
    root.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { go(at + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    });

    go(0);
    restart();
  });

  /* ---------- Newsletter ---------- */
  var sub = document.getElementById('subscribe');
  if (sub) {
    sub.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = sub.querySelector('input');
      var note = sub.querySelector('.sub-note');
      if (!input.value.trim() || !input.checkValidity()) {
        note.textContent = 'Please enter a valid email address.';
        note.className = 'sub-note is-error';
        input.focus();
        return;
      }
      window.location.href = 'mailto:raf55555@gmail.com?subject=' + encodeURIComponent('Newsletter subscription') +
        '&body=' + encodeURIComponent('Please add this address to your newsletter: ' + input.value.trim());
      note.textContent = 'Thank you. Your email app will open to confirm the subscription.';
      note.className = 'sub-note is-ok';
    });
  }

  /* ---------- Highlight current section in the menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta)'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'about', 'gallery', 'videos', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) spy.observe(el);
    });
    window.addEventListener('scroll', function () {
      if (window.scrollY < 400) links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#top'); });
    }, { passive: true });
  }

  /* ---------- Services row: endless auto-scroll on phones/tablets ----------
     The items are copied once (hidden from screen readers) so the row can
     loop seamlessly; CSS does the moving and only on screens <= 1100px. */
  var svcList = document.querySelector('.svc-strip ul');
  if (svcList) {
    Array.prototype.slice.call(svcList.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.classList.add('svc-dup');
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
      svcList.appendChild(c);
    });
    var svcResume = null;
    svcList.addEventListener('touchstart', function () {
      clearTimeout(svcResume);
      svcList.classList.add('is-paused');
    }, { passive: true });
    svcList.addEventListener('touchend', function () {
      svcResume = setTimeout(function () { svcList.classList.remove('is-paused'); }, 1800);
    }, { passive: true });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
