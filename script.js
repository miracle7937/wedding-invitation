(function () {
  'use strict';

  // Hero: trigger entrance animation (called after seal is opened)
  function initHero() {
    var hero = document.getElementById('hero');
    if (!hero) return;
    requestAnimationFrame(function () {
      setTimeout(function () {
        hero.classList.add('loaded');
      }, 120);
    });
  }

  // Seal overlay: click to open, then reveal invitation and trigger hero animation
  function initSeal() {
    var overlay = document.getElementById('seal-overlay');
    var hero = document.getElementById('hero');
    if (!overlay) return;

    function openInvitation() {
      overlay.classList.add('opening');
      overlay.setAttribute('aria-hidden', 'true');
      var letterSheet = document.querySelector('.letter-sheet');
      if (letterSheet) letterSheet.classList.add('revealed');
      // Rising sun runs slowly (~3.4s); then fade overlay out and reveal invitation
      setTimeout(function () {
        overlay.classList.add('sun-done');
      }, 3600);
      setTimeout(function () {
        overlay.style.display = 'none';
        if (hero) initHero();
      }, 4400);
    }

    overlay.addEventListener('click', openInvitation);
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInvitation();
      }
    });
  }

  // Scroll: reveal sections when they enter the viewport
  function initScrollReveal() {
    var els = document.querySelectorAll('.animate-on-scroll');
    if (!els.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Smooth scroll for anchor links (if any)
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id === '#') return;
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // Run on DOM ready (hero animates only after seal is opened)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initSeal();
      initScrollReveal();
      initSmoothScroll();
    });
  } else {
    initSeal();
    initScrollReveal();
    initSmoothScroll();
  }
})();
