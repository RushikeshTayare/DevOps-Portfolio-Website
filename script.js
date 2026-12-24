const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('open', !isOpen);
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinks.classList.remove('open');
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const siteCursor = document.querySelector('.site-cursor');
const finePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

if (siteCursor && finePointer.matches) {
  document.documentElement.classList.add('has-custom-cursor');

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const target = event.target instanceof Element ? event.target : null;
    const isTextEntry = Boolean(target?.closest('input, textarea, select, [contenteditable="true"]'));
    siteCursor.style.left = `${event.clientX}px`;
    siteCursor.style.top = `${event.clientY}px`;
    siteCursor.classList.add('is-visible');
    siteCursor.classList.toggle('is-hidden', isTextEntry);
    siteCursor.classList.toggle(
      'is-over-interactive',
      Boolean(target?.closest('a, button, [role="button"], input[type="submit"]'))
    );
  });

  document.documentElement.addEventListener('pointerleave', () => {
    siteCursor.classList.remove('is-visible', 'is-hidden', 'is-over-interactive');
  });

  window.addEventListener('pointerdown', () => siteCursor.classList.add('is-clicking'));
  window.addEventListener('pointerup', () => siteCursor.classList.remove('is-clicking'));
}

const progressBar = document.querySelector('.scroll-progress span');
const updateProgress = () => {
  if (!progressBar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
};

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const liveClock = document.querySelector('.live-clock time');
const updateClock = () => {
  if (!liveClock) return;
  liveClock.textContent = new Intl.DateTimeFormat([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(new Date());
};

updateClock();
window.clearInterval(window.__liveClockInterval);
window.__liveClockInterval = window.setInterval(updateClock, 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateClock();
});

const depthEffect = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

if (depthEffect.matches) {
  document.documentElement.classList.add('has-depth-effect');

  const pointerGlow = document.querySelector('.pointer-glow');
  let glowFrame = 0;

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    window.cancelAnimationFrame(glowFrame);
    glowFrame = window.requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
      pointerGlow?.classList.add('is-visible');
    });
  });

  document.documentElement.addEventListener('pointerleave', () => {
    pointerGlow?.classList.remove('is-visible');
  });

  document.querySelectorAll(
    '.repo-card, .skill-card, .resume-card, .credential-card, .tool-tile, .cloud-flow, .profile-visual'
  ).forEach((card) => {
    card.classList.add('depth-card');

    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateX = (0.5 - y) * (card.classList.contains('tool-tile') ? 10 : 7);
      const rotateY = (x - 0.5) * (card.classList.contains('tool-tile') ? 12 : 9);

      card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--shine-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--shine-y', `${(y * 100).toFixed(1)}%`);
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--shine-x', '50%');
      card.style.setProperty('--shine-y', '50%');
      card.classList.remove('is-tilting');
    });
  });
}

const sections = document.querySelectorAll('main section[id]');
const navLinksList = document.querySelectorAll('.nav-links a[href^="#"]');

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinksList.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-20% 0px -65%', threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });

  document.querySelectorAll(
    '.hero-profile, .hero h1, .hero-lede, .cloud-flow, .hero-actions, .hero-note, .terminal-wrap, .section-heading, .repo-card, .tool-tile, .resume-card, .credential-card, .about-content'
  ).forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}
