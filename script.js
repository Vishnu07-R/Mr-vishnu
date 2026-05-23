// EmailJS configuration
    // IMPORTANT: Do NOT commit real credentials. Move these values to a server-side
    // endpoint, environment variables, or inject them at build time. If these keys
    // were previously exposed in source control, rotate them immediately.
    const EMAILJS_USER = 'YOUR_EMAILJS_USER_ID';
    const EMAILJS_SERVICE = 'YOUR_SERVICE_ID';
    const EMAILJS_TEMPLATE = 'YOUR_TEMPLATE_ID';

    function handleForm(e) {
      e.preventDefault();
      
      // Validate all fields
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();
      
      if (!isNameValid || !isEmailValid || !isMessageValid) {
        return;
      }

      const btn = e.target.querySelector('button[type="submit"]');
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      const canUseEmailJS = (EMAILJS_USER !== 'YOUR_EMAILJS_USER_ID' && EMAILJS_SERVICE !== 'YOUR_SERVICE_ID' && EMAILJS_TEMPLATE !== 'YOUR_TEMPLATE_ID' && typeof emailjs !== 'undefined');

      if (canUseEmailJS) {
        btn.textContent = 'Sending...';
        try {
          emailjs.init(EMAILJS_USER);
          emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, '#contactForm')
            .then(() => {
              btn.textContent = 'Message sent!';
              btn.style.color = 'var(--green)';
              setTimeout(() => { btn.textContent = 'Send Message'; btn.style.color = ''; }, 2500);
              e.target.reset();
            }, (err) => {
              console.error('EmailJS error:', err);
              btn.textContent = 'Send Message';
              alert('Failed to send message via EmailJS.');
            });
        } catch (err) {
          console.error(err);
          btn.textContent = 'Send Message';
          alert('EmailJS initialization failed.');
        }
        return;
      }

      // Fallback: open the user's mail client via mailto
      const mailtoLink = `mailto:vishnuravindran0711@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + email)}`;
      window.location.href = mailtoLink;
      btn.textContent = 'Opening mail client...';
      setTimeout(() => { btn.textContent = 'Send Message'; }, 3000);
    }

    // Real-time form validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameInput = document.getElementById('user_name');
    const emailInput = document.getElementById('user_email');
    const messageInput = document.getElementById('message');

    function validateName() {
      const nameGroup = nameInput.closest('.form-group');
      const errorEl = nameGroup.querySelector('.form-error');
      const value = nameInput.value.trim();
      
      if (!value) {
        nameGroup.classList.add('error');
        nameGroup.classList.remove('valid');
        errorEl.textContent = 'Name is required';
        return false;
      } else if (value.length < 2) {
        nameGroup.classList.add('error');
        nameGroup.classList.remove('valid');
        errorEl.textContent = 'Name must be at least 2 characters';
        return false;
      } else {
        nameGroup.classList.remove('error');
        nameGroup.classList.add('valid');
        errorEl.textContent = '';
        return true;
      }
    }

    function validateEmail() {
      const emailGroup = emailInput.closest('.form-group');
      const errorEl = emailGroup.querySelector('.form-error');
      const value = emailInput.value.trim();
      
      if (!value) {
        emailGroup.classList.add('error');
        emailGroup.classList.remove('valid');
        errorEl.textContent = 'Email is required';
        return false;
      } else if (!emailRegex.test(value)) {
        emailGroup.classList.add('error');
        emailGroup.classList.remove('valid');
        errorEl.textContent = 'Invalid email format';
        return false;
      } else {
        emailGroup.classList.remove('error');
        emailGroup.classList.add('valid');
        errorEl.textContent = '';
        return true;
      }
    }

    function validateMessage() {
      const messageGroup = messageInput.closest('.form-group');
      const errorEl = messageGroup.querySelector('.form-error');
      const value = messageInput.value.trim();
      
      if (!value) {
        messageGroup.classList.add('error');
        messageGroup.classList.remove('valid');
        errorEl.textContent = 'Message is required';
        return false;
      } else if (value.length < 10) {
        messageGroup.classList.add('error');
        messageGroup.classList.remove('valid');
        errorEl.textContent = 'Message must be at least 10 characters';
        return false;
      } else {
        messageGroup.classList.remove('error');
        messageGroup.classList.add('valid');
        errorEl.textContent = '';
        return true;
      }
    }

    // Attach real-time validation listeners
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', validateMessage);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.skill-category, .project-card, .cert-card, .info-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });

    // Active nav highlight
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
      });
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--cyan)' : '';
      });
    });

    // Mobile menu
    function toggleMenu() {
      const menu = document.getElementById('navMobile');
      const btn = document.getElementById('hamburger');
      menu.classList.toggle('open');
      btn.classList.toggle('open');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !isExpanded);
      menu.setAttribute('aria-hidden', isExpanded);
    }
    function closeMenu() {
      const menu = document.getElementById('navMobile');
      const btn = document.getElementById('hamburger');
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    }
    // Close on outside click
    document.addEventListener('click', (e) => {
      const menu = document.getElementById('navMobile');
      const btn = document.getElementById('hamburger');
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
      }
    });

  // ── Enhanced Scroll Reveal ──────────────────────────────────────
  // Assign reveal direction classes
  document.querySelectorAll('.about-avatar-wrap').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.about-text').forEach(el => el.classList.add('reveal-right'));
  document.querySelectorAll('.section-title, .section-label').forEach(el => el.classList.add('reveal-up'));
  document.querySelectorAll('.project-card').forEach(el => el.classList.add('reveal-scale'));
  document.querySelectorAll('.cert-card').forEach(el => el.classList.add('reveal-scale'));
  document.querySelectorAll('.skill-category').forEach(el => el.classList.add('reveal-up'));
  document.querySelectorAll('.contact-info, .contact-form').forEach(el => el.classList.add('reveal-up'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target); // animate once
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-scale, .reveal-up'
  ).forEach(el => revealObserver.observe(el));

  // ── Normalize skill percentages to descriptive levels for recruiters
  (function normalizeSkillLabels() {
    const levelFor = (pct) => {
      if (pct >= 85) return 'Expert';
      if (pct >= 70) return 'Advanced';
      if (pct >= 50) return 'Intermediate';
      return 'Beginner';
    };

    document.querySelectorAll('.skill-item').forEach(item => {
      const pctEl = item.querySelector('.skill-pct');
      if (!pctEl) return;
      let pct = parseInt(pctEl.textContent.replace('%', '').trim());
      if (isNaN(pct)) {
        const fill = item.querySelector('.skill-fill');
        if (fill) {
          const s = fill.getAttribute('style') || '';
          const m = s.match(/(\d+)%/);
          if (m) pct = parseInt(m[1]);
        }
      }
      if (!isNaN(pct)) {
        const level = levelFor(pct);
        pctEl.setAttribute('data-pct', pct + '%');
        pctEl.textContent = level;
        pctEl.setAttribute('aria-label', `${level} (${pct}%)`);
      }
    });
  })();

  // ── Typewriter effect on hero subtitle ─────────────────────────
  const typeTarget = document.querySelector('.hero-desc');
  if (typeTarget) {
    const original = typeTarget.innerHTML;
    typeTarget.innerHTML = '';
    typeTarget.style.minHeight = '3em';

    let index = 0;
    let output = '';

    const typeHTML = () => {
      if (index >= original.length) return;

      if (original[index] === '<') {
        const tagEnd = original.indexOf('>', index);
        if (tagEnd !== -1) {
          output += original.slice(index, tagEnd + 1);
          index = tagEnd + 1;
        } else {
          output += original[index];
          index += 1;
        }
      } else {
        output += original[index];
        index += 1;
      }

      typeTarget.innerHTML = output;
      setTimeout(typeHTML, 22);
    };

    setTimeout(typeHTML, 1200); // delay so hero loads first
  }

  const avatarImg = document.querySelector('.about-avatar.has-photo.loading img');
  if (avatarImg) {
    const avatarBox = document.getElementById('avatarBox');
    const finishAvatar = () => {
      if (avatarBox) {
        avatarBox.classList.remove('loading');
        avatarBox.classList.add('loaded');
      }
    };
    avatarImg.addEventListener('load', finishAvatar);
    avatarImg.addEventListener('error', finishAvatar);
    if (avatarImg.complete) finishAvatar();
  }

  // ── Animated counter for hero stats ────────────────────────────
  const animateCounter = (el, target, suffix = '') => {
    let count = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(interval); }
      el.textContent = count + suffix;
    }, 40);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const statNums = e.target.querySelectorAll('.stat-num');
        statNums.forEach(el => {
          const val = el.textContent.trim();
          const num = parseInt(val);
          if (!isNaN(num)) animateCounter(el, num, val.replace(num, ''));
        });
        statsObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ── Cursor trail effect ─────────────────────────────────────────
  if (!('ontouchstart' in window)) {
    const trail = [];
    const TRAIL_COUNT = 8;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position:fixed; width:${6 - i * 0.5}px; height:${6 - i * 0.5}px;
        border-radius:50%; pointer-events:none; z-index:99999;
        background:rgba(0,245,255,${0.6 - i * 0.07});
        transition: transform 0.05s; will-change: transform;
      `;
      document.body.appendChild(dot);
      trail.push({ el: dot, x: 0, y: 0 });
    }
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
    (function animateTrail() {
      let x = mouseX, y = mouseY;
      trail.forEach((dot, i) => {
        dot.el.style.left = dot.x - dot.el.offsetWidth / 2 + 'px';
        dot.el.style.top  = dot.y - dot.el.offsetHeight / 2 + 'px';
        dot.x += (x - dot.x) * 0.35;
        dot.y += (y - dot.y) * 0.35;
        x = dot.x; y = dot.y;
      });
      requestAnimationFrame(animateTrail);
    })();
  }

  // ── Update footer year ─────────────────────────────────────────
  const yearSpans = document.querySelectorAll('footer span');
  if (yearSpans.length > 0) {
    yearSpans[yearSpans.length - 1].textContent = new Date().getFullYear();
  }