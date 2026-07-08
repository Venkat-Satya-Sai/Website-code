/* ==========================================================================
   NESTIGO — MAIN JAVASCRIPT
   Vanilla JS only. No frameworks, no dependencies.
   Sections: Loader, Navbar, Mobile Menu, Smooth Scroll, Active Nav,
             Scroll Reveal, Animated Counters, FAQ Accordion,
             Scroll-to-Top, Listings Filter (UI-only), Contact Form (UI-only).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. PAGE LOADER
     Hides the full-screen loader once the page has finished painting,
     with a small minimum delay so it doesn't just flash on fast loads.
  ------------------------------------------------------------------ */
  const loader = document.querySelector('.loader');
  if (loader) {
    const hideLoader = () => loader.classList.add('is-hidden');
    window.addEventListener('load', () => setTimeout(hideLoader, 350));
    // Fallback in case 'load' already fired before listener attached
    setTimeout(hideLoader, 1800);
  }

  /* ------------------------------------------------------------------
     2. STICKY NAVBAR
     Adds a "scrolled" state (stronger background + shadow + shrink)
     after the user scrolls past a small threshold.
  ------------------------------------------------------------------ */
  const navbar = document.querySelector('.navbar');
  const SCROLL_THRESHOLD = 24;

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /* ------------------------------------------------------------------
     3. MOBILE MENU TOGGLE
     Opens/closes the slide-in nav panel and its dark overlay; closes
     automatically whenever a link inside it is tapped.
  ------------------------------------------------------------------ */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksPanel = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  const closeMobileMenu = () => {
    navToggle?.classList.remove('is-open');
    navLinksPanel?.classList.remove('is-open');
    navOverlay?.classList.remove('is-visible');
    document.body.style.overflow = '';
  };

  const openMobileMenu = () => {
    navToggle?.classList.add('is-open');
    navLinksPanel?.classList.add('is-open');
    navOverlay?.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.classList.contains('is-open');
    isOpen ? closeMobileMenu() : openMobileMenu();
  });
  navOverlay?.addEventListener('click', closeMobileMenu);
  navLinksPanel?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  // Close menu if window is resized back to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMobileMenu();
  });

  /* ------------------------------------------------------------------
     4. SMOOTH SCROLL FOR ON-PAGE ANCHORS
     Applies to any link whose href starts with "#" (e.g. FAQ, hero
     "Learn more" links). Accounts for the fixed navbar height.
  ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------
     5. ACTIVE NAVIGATION HIGHLIGHT
     Marks the nav link matching the current page as .active, based on
     the filename in the URL (defaults to index.html for "/").
  ------------------------------------------------------------------ */
  const currentPage = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ------------------------------------------------------------------
     6. SCROLL REVEAL
     Uses IntersectionObserver to fade/slide elements with the .reveal
     class into view as the user scrolls down the page.
  ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything immediately if IO isn't supported
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ------------------------------------------------------------------
     7. ANIMATED COUNTERS
     Counts up numeric stats (e.g. "5000+") from 0 once they scroll
     into view. Reads the target value from data-count on each element.
  ------------------------------------------------------------------ */
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out-quad for a natural deceleration
      const eased = 1 - (1 - progress) * (1 - progress);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + suffix;
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     8. FAQ ACCORDION
     Only one answer is open at a time; clicking an open question
     closes it again. Height is animated via max-height transition.
  ------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all other FAQ items first (accordion behaviour)
      item.parentElement.querySelectorAll('.faq-item.is-open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          const openAnswer = openItem.querySelector('.faq-answer');
          if (openAnswer) openAnswer.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('is-open');
        if (answer) answer.style.maxHeight = null;
      } else {
        item.classList.add('is-open');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------
     9. SCROLL-TO-TOP BUTTON
     Fades in after the user scrolls down, scrolls smoothly to top
     when clicked.
  ------------------------------------------------------------------ */
  const scrollTopBtn = document.querySelector('.scroll-top-btn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 480) scrollTopBtn.classList.add('is-visible');
      else scrollTopBtn.classList.remove('is-visible');
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     10. PG LISTINGS FILTER (UI ONLY — no backend/data source)
     Purely cosmetic front-end interaction: lets the user change filter
     values and re-"apply" them, giving instant visual feedback via a
     brief highlight, without actually querying any data.
  ------------------------------------------------------------------ */
  const filterForm = document.querySelector('.filter-bar');
  const resultsCount = document.querySelector('.results-count');
  if (filterForm && resultsCount) {
    const applyBtn = filterForm.querySelector('.filter-apply');
    applyBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      // Simple demo feedback: briefly pulse the results count
      resultsCount.style.transition = 'opacity .2s ease';
      resultsCount.style.opacity = '0.3';
      setTimeout(() => { resultsCount.style.opacity = '1'; }, 250);
    });
  }

  /* ------------------------------------------------------------------
     11. CONTACT FORM (UI ONLY — no backend)
     Prevents actual submission (there is no server), runs light
     client-side validation, and shows a friendly success message.
  ------------------------------------------------------------------ */
  const contactForm = document.querySelector('#contactForm');
  const formSuccess = document.querySelector('.form-success');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    formSuccess?.classList.add('is-visible');
    contactForm.reset();
    formSuccess?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

});
