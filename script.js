/**
 * Aishwarya Anand Shinde — Personal Portfolio Interactions
 * Lightweight vanilla JS (zero dependencies)
 */

(function () {
  'use strict';

  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const toastEl = document.getElementById('toast');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    // Trigger CSS transition on next frame
    requestAnimationFrame(() => {
      toastEl.classList.add('show');
    });

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => {
        if (!toastEl.classList.contains('show')) {
          toastEl.hidden = true;
        }
      }, 280);
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Light / Dark Mode Toggle
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  /* --------------------------------------------------------------------------
     Sticky Navbar Scroll State
     -------------------------------------------------------------------------- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* --------------------------------------------------------------------------
     Mobile Drawer Menu
     -------------------------------------------------------------------------- */
  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isExpanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) {
        setDrawerOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Active Section Highlighting
     -------------------------------------------------------------------------- */
  const trackedSections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', matches);
    });
  }

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const targetId = visible[0].target.id;
          // Map opportunities section smoothly back to skills nav highlight
          if (targetId === 'opportunities') {
            setActiveNav('skills');
          } else {
            setActiveNav(targetId);
          }
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* --------------------------------------------------------------------------
     Scroll-Reveal Animations
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     Placeholder Project Links Feedback
     -------------------------------------------------------------------------- */
  document.querySelectorAll('a[data-placeholder="true"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = link.getAttribute('data-label') || 'Project link';
      showToast(`${label} is coming soon — swap its href in index.html when ready.`);
    });
  });

  /* --------------------------------------------------------------------------
     Copy Email Address
     -------------------------------------------------------------------------- */
  if (copyEmailBtn) {
    const defaultMarkup = copyEmailBtn.innerHTML;

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (err) {
        copied = false;
      }

      if (!copied) {
        // Fallback for file:// or older browsers
        const tempInput = document.createElement('textarea');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch (err) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied) {
        copyEmailBtn.querySelector('span').textContent = 'Copied!';
        showToast(`Copied ${email} to clipboard.`);
        setTimeout(() => {
          copyEmailBtn.innerHTML = defaultMarkup;
        }, 2000);
      } else {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Contact Form Validation & Mailto Launch
     -------------------------------------------------------------------------- */
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      formFeedback.className = 'form-feedback';

      if (!name || !email || !message) {
        formFeedback.textContent = 'Please fill in your name, email, and message.';
        formFeedback.classList.add('error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('error');
        contactForm.elements.email.focus();
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Aishwarya,\n\n${message}\n\n— ${name}\n(${email})`);
      const mailtoUrl = `mailto:Aishwarya260404@gmail.com?subject=${subject}&body=${body}`;

      formFeedback.textContent = 'Opening your email app with a pre-filled draft...';
      formFeedback.classList.add('success');
      showToast('Email draft ready!');

      window.location.href = mailtoUrl;
      contactForm.reset();
    });
  }
})();
