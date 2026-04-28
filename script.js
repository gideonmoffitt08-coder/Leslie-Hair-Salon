(function () {
  // Mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      })
    );
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Booking form (client-side only — no backend)
  const form = document.getElementById('bookForm');
  const status = document.getElementById('formStatus');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const required = ['name', 'phone', 'email', 'service'];
      const missing = required.filter((k) => !String(data.get(k) || '').trim());
      if (missing.length) {
        status.style.color = '#ffb4a8';
        status.textContent = 'Please fill in your name, phone, email, and service.';
        return;
      }
      status.style.color = '';
      status.textContent = `Thanks, ${data.get('name')}! We'll reach out shortly to confirm your appointment.`;
      form.reset();
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(
    '.section-head, .about-copy, .about-image, .service-card, .gallery-item, .testimonial, .visit-info, .visit-map, .book-copy, .book-form'
  );
  reveals.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
