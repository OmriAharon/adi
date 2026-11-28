(function () {
  // Header shadow once the page is scrolled.
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Photo slider (microscope section): native scroll-snap, plus arrows and dots.
  var slider = document.querySelector('.slider');
  if (slider) {
    var track = slider.querySelector('.slider-track');
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelectorAll('.slider-dots button');
    var prev = slider.querySelector('.slider-prev');
    var next = slider.querySelector('.slider-next');
    var idx = 0;
    var mark = function (i) {
      idx = i;
      dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    };
    var go = function (i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      slides[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    };
    prev.addEventListener('click', function () { go(idx - 1); });
    next.addEventListener('click', function () { go(idx + 1); });
    dots.forEach(function (d, n) { d.addEventListener('click', function () { go(n); }); });
    if ('IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) mark(Array.prototype.indexOf.call(slides, e.target));
        });
      }, { root: track, threshold: 0.6 });
      slides.forEach(function (s) { sio.observe(s); });
    }
    mark(0);
  }

  // Gentle reveal of sections as they enter the viewport.
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 5, 4) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Patient recommendations: click a note to read it larger (links open the image without JS).
  var dlg = document.querySelector('.lightbox');
  var notes = Array.prototype.slice.call(document.querySelectorAll('.rec-item'));
  if (dlg && notes.length && typeof dlg.showModal === 'function') {
    var lbImg = dlg.querySelector('.lb-img');
    var rtl = document.documentElement.dir === 'rtl';
    var current = 0;
    var show = function (i) {
      current = (i + notes.length) % notes.length;
      lbImg.src = notes[current].href;
      lbImg.alt = notes[current].querySelector('img').alt;
      new Image().src = notes[(current + 1) % notes.length].href;
    };
    notes.forEach(function (a, i) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        show(i);
        dlg.showModal();
        document.documentElement.classList.add('has-lightbox');
      });
    });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    dlg.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('has-lightbox');
      lbImg.removeAttribute('src');
    });
    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') show(current + (rtl ? -1 : 1));
      if (ev.key === 'ArrowLeft') show(current + (rtl ? 1 : -1));
    });
  }

  // Analytics: Google Analytics 4 loads only after the visitor accepts (choice kept in localStorage).
  var banner = document.querySelector('.consent');
  if (banner) {
    var gaId = banner.getAttribute('data-ga-id');
    var isPreview = banner.hasAttribute('data-preview');
    var readChoice = function () { try { return localStorage.getItem('ga-consent'); } catch (e) { return null; } };
    var saveChoice = function (v) { try { if (v) localStorage.setItem('ga-consent', v); else localStorage.removeItem('ga-consent'); } catch (e) {} };
    var loadGA = function () {
      if (isPreview || window.gtag) return;
      window['ga-disable-' + gaId] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
      document.head.appendChild(s);
    };
    var choice = readChoice();
    if (choice === 'granted') loadGA(); else if (!choice) banner.hidden = false;
    banner.querySelector('[data-consent="granted"]').addEventListener('click', function () {
      saveChoice('granted'); banner.hidden = true; loadGA();
    });
    banner.querySelector('[data-consent="denied"]').addEventListener('click', function () {
      saveChoice('denied'); banner.hidden = true; window['ga-disable-' + gaId] = true;
    });
    var manage = document.querySelector('[data-consent-open]');
    if (manage) manage.addEventListener('click', function () { saveChoice(null); banner.hidden = false; });
  }

  // Contact form → existing SendEmail endpoint (same JSON payload as before).
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.querySelector('.btn-label');
  var idleLabel = label.textContent;
  var d = form.dataset;

  function setStatus(text, kind) {
    status.textContent = text || '';
    status.className = 'form-status' + (kind ? ' is-' + kind : '');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phoneNumber: form.phoneNumber.value.trim(),
      message: form.message.value.trim()
    };
    if (!data.email && !data.phoneNumber) {
      setStatus(d.msgRequired, 'error');
      form.phoneNumber.focus();
      return;
    }
    if (data.email && !form.email.checkValidity()) {
      setStatus(d.msgInvalidEmail, 'error');
      form.email.focus();
      return;
    }
    // Spam trap: real visitors never fill the hidden field.
    if (form.company.value) { form.reset(); setStatus(d.msgSent, 'success'); return; }

    button.disabled = true;
    label.textContent = d.msgSending;
    setStatus('');

    fetch(d.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      setStatus(d.msgSent, 'success');
    }).catch(function () {
      setStatus(d.msgError, 'error');
    }).then(function () {
      button.disabled = false;
      label.textContent = idleLabel;
    });
  });
})();
