/* =============================================
   HIRETALENTS CLONE — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────────
     1. SCROLL REVEAL
     Watches .reveal elements and adds .visible
     when they enter the viewport
  ───────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings slightly for a cascade effect
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          const index = Array.from(siblings).indexOf(entry.target);
          const delay = Math.min(index * 80, 400); // cap at 400ms

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ─────────────────────────────────────────────
     2. CATEGORY PILL TOGGLE
     Active pill highlight on click
  ───────────────────────────────────────────── */
  const pills = document.querySelectorAll('.cat-pill');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      // Ripple animation
      pill.style.transform = 'scale(0.95)';
      setTimeout(() => (pill.style.transform = ''), 150);
    });
  });


  /* ─────────────────────────────────────────────
     3. HAMBURGER MENU (mobile)
     Toggles .mobile-open on nav-links
  ───────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');
  const navActions = document.querySelector('.nav-actions');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('mobile-open');
      });
    });
  }


  /* ─────────────────────────────────────────────
     4. STICKY NAV — shadow on scroll
  ───────────────────────────────────────────── */
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 4px 40px rgba(0,0,0,0.4)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });


  /* ─────────────────────────────────────────────
     5. SEARCH BAR — keyboard shortcut
     Press "/" to focus the search input
  ───────────────────────────────────────────── */
  const searchInput = document.querySelector('.search-bar input');

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput && searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchInput && searchInput.blur();
    }
  });


  /* ─────────────────────────────────────────────
     6. HERO STATS COUNTER ANIMATION
     Animates numbers from 0 to their target value
  ───────────────────────────────────────────── */
  const statsConfig = [
    { selector: '.stat:nth-child(1) .stat-num', target: 50,  suffix: 'K+', duration: 1600 },
    { selector: '.stat:nth-child(2) .stat-num', target: 120, suffix: 'K+', duration: 1800 },
    { selector: '.stat:nth-child(3) .stat-num', target: 180, suffix: '+',  duration: 1400 },
    { selector: '.stat:nth-child(4) .stat-num', target: 4.8, suffix: '★',  duration: 1200, decimals: 1 },
  ];

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCounter = ({ selector, target, suffix, duration, decimals = 0 }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = target * easeOut(progress);
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  // Trigger counters when the hero stats come into view
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          statsConfig.forEach(animateCounter);
          statsObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    statsObserver.observe(statsSection);
  }


  /* ─────────────────────────────────────────────
     7. TALENT CARD — quick-view tooltip on hover
  ───────────────────────────────────────────── */
  document.querySelectorAll('.talent-card').forEach(card => {
    card.setAttribute('title', 'Click to view full profile');

    card.addEventListener('click', () => {
      const name = card.querySelector('.talent-name')?.textContent || 'this talent';
      showToast(`Opening profile for ${name}…`);
    });
  });


  /* ─────────────────────────────────────────────
     8. TEMPLATE BUTTONS
  ───────────────────────────────────────────── */
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const title = btn.closest('.template-card')?.querySelector('.template-title')?.textContent;
      showToast(`Template "${title}" added to cart ✅`);
    });
  });


  /* ─────────────────────────────────────────────
     9. INFLUENCER CARDS
  ───────────────────────────────────────────── */
  document.querySelectorAll('.influencer-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.inf-name')?.textContent || 'this influencer';
      showToast(`Viewing profile of ${name}…`);
    });
  });


  /* ─────────────────────────────────────────────
     10. TOAST NOTIFICATION HELPER
  ───────────────────────────────────────────── */
  function showToast(message, duration = 2800) {
    // Remove existing toast
    const old = document.querySelector('.ht-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.className = 'ht-toast';
    toast.textContent = message;

    Object.assign(toast.style, {
      position:     'fixed',
      bottom:       '2rem',
      right:        '2rem',
      background:   '#1e2136',
      border:       '1px solid rgba(108,99,255,0.35)',
      color:        '#e8eaf0',
      padding:      '0.75rem 1.25rem',
      borderRadius: '10px',
      fontSize:     '0.88rem',
      fontFamily:   "'DM Sans', sans-serif",
      boxShadow:    '0 8px 32px rgba(0,0,0,0.4)',
      zIndex:       '9998',
      opacity:      '0',
      transform:    'translateY(12px)',
      transition:   'opacity 0.25s ease, transform 0.25s ease',
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });

    // Animate out and remove
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }


  /* ─────────────────────────────────────────────
     11. SMOOTH ANCHOR SCROLL (fallback)
     For browsers that don't support scroll-behavior
  ───────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ─────────────────────────────────────────────
     12. PARALLAX on hero glows
  ───────────────────────────────────────────── */
  const glows = document.querySelectorAll('.hero-glow');

  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx; // -1 to 1
    const dy = (e.clientY - cy) / cy;

    glows.forEach((glow, i) => {
      const factor = (i + 1) * 14;
      glow.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
  }, { passive: true });

}); // end DOMContentLoaded
