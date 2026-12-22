const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Reveal content only when it approaches the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item, index) => {
    if (index % 4) item.dataset.delay = String(index % 4);
    observer.observe(item);
  });
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Reading progress indicator
const progress = document.querySelector('.scroll-progress');

function updateScrollProgress() {
  if (!progress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const scrollPercent = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progress.style.width = `${scrollPercent}%`;
}

window.addEventListener('scroll', updateScrollProgress, {
  passive: true
});

window.addEventListener('resize', updateScrollProgress);
window.addEventListener('pageshow', updateScrollProgress);

updateScrollProgress();

// Soft cursor ambience on devices with a precise pointer.
if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const glow = document.querySelector('.cursor-glow');
  if (glow) {
    glow.style.opacity = '1';
    window.addEventListener('pointermove', event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
} else {
  document.querySelector('.cursor-glow')?.remove();
}

// Gentle pointer tilt on the code panel; disabled for touch/reduced-motion users.
if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const panel = document.querySelector('.code-window');
  const visual = document.querySelector('.hero-visual');
  visual?.addEventListener('pointermove', event => {
    if (!panel) return;
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    panel.style.animation = 'none';
    panel.style.transform = `rotateY(${-9 + x * 10}deg) rotateX(${5 - y * 8}deg) translateY(-3px)`;
  });
  visual?.addEventListener('pointerleave', () => {
    if (!panel) return;
    panel.style.animation = '';
    panel.style.transform = '';
  });
}

// Magnetic micro-interaction for primary links.
if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.magnetic').forEach(element => {
    element.addEventListener('pointermove', event => {
      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      element.style.transform = `translate(${dx * 0.08}px, ${dy * 0.08}px)`;
    });
    element.addEventListener('pointerleave', () => { element.style.transform = ''; });
  });
}
