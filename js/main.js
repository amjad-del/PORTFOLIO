/**
 * Main Portfolio Interactions (Vanilla JS)
 * - Mobile navigation drawer
 * - Active section scrollspy
 * - Scroll-triggered section reveal
 * - Resume button handler
 * - Contact form validation & Supabase submission
 */
(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. Mobile Navigation Drawer
  --------------------------------------------------------- */
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuIcon = document.getElementById('mobile-menu-icon');

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !isOpen;
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (menuIcon) {
      menuIcon.textContent = isOpen ? 'close' : 'menu';
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMobileMenuOpen(mobileMenu.hidden);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     2. Active Section Scrollspy
  --------------------------------------------------------- */
  var desktopNavLinks = document.querySelectorAll('.nav-link[data-nav-link]');
  var mobileNavLinks = document.querySelectorAll('.mobile-nav-link[data-mobile-link]');
  var sections = document.querySelectorAll('main > section[id]');

  function setActiveNav(sectionId) {
    desktopNavLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-nav-link') === sectionId);
    });
    mobileNavLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-mobile-link') === sectionId);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute('id'));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     3. Scroll-Triggered Section Reveal
  --------------------------------------------------------- */
  var revealSections = document.querySelectorAll('.reveal-section');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealSections.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealSections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.9) {
        section.classList.add('is-pending');
        revealObserver.observe(section);
      }
    });
  }

  /* ---------------------------------------------------------
     4. Resume Button Action
  --------------------------------------------------------- */
  var resumeBtns = [
    document.getElementById('resume-btn'),
    document.getElementById('mobile-resume-btn')
  ];

  resumeBtns.forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      var cfg = window.PORTFOLIO_CONFIG || {};
      if (cfg.RESUME_URL) {
        window.open(cfg.RESUME_URL, '_blank', 'noopener,noreferrer');
        setMobileMenuOpen(false);
        return;
      }
      var contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      setMobileMenuOpen(false);
    });
  });

  /* ---------------------------------------------------------
     5. Contact Form Submission (Supabase)
  --------------------------------------------------------- */
  var contactForm = document.getElementById('contact-form');
  var feedbackEl = document.getElementById('form-feedback');
  var submitBtn = document.getElementById('contact-submit-btn');
  var submitText = document.getElementById('contact-submit-text');
  var statusLabel = document.getElementById('supabase-status-label');

  if (statusLabel && window.PortfolioSupabase && !window.PortfolioSupabase.isConfigured()) {
    statusLabel.textContent = 'Ready for Supabase (configure js/config.js)';
  }

  function showFeedback(message, variant) {
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.className = 'form-feedback form-feedback--' + variant;
    feedbackEl.hidden = false;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
      event.preventDefault();

      var formData = new FormData(contactForm);
      var payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        subject: String(formData.get('subject') || '').trim(),
        message: String(formData.get('message') || '').trim()
      };

      if (!payload.name || !payload.email || !payload.subject || !payload.message) {
        showFeedback('Please fill in all fields before sending your message.', 'error');
        return;
      }

      if (!isValidEmail(payload.email)) {
        showFeedback('Please enter a valid email address.', 'error');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = 'Sending...';

      try {
        var result = await window.PortfolioSupabase.submitContactMessage(payload);

        if (result.ok) {
          showFeedback('Thank you! Your message has been sent successfully.', 'success');
          contactForm.reset();
        } else if (!result.configured) {
          showFeedback(
            'Message validated! Add your Supabase URL and anon key in js/config.js to save submissions.',
            'info'
          );
          contactForm.reset();
        } else {
          showFeedback(result.error || 'Could not send message. Please try again.', 'error');
        }
      } catch (_) {
        showFeedback('Network error while sending message. Please try again.', 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = 'Send Message';
      }
    });
  }
})();
