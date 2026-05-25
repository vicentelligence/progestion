// <script>
  // Sticky nav shadow + sticky CTA
  const navbar = document.getElementById('navbar');
  const navStickyCta = document.getElementById('nav-sticky-cta');
  let stickyCtaVisible = false;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);

    // Mostrar CTA sticky en nav tras scroll > 300px
    if (navStickyCta) {
      if (y > 300 && !stickyCtaVisible) {
        navStickyCta.classList.add('visible');
        stickyCtaVisible = true;
      } else if (y <= 300 && stickyCtaVisible) {
        navStickyCta.classList.remove('visible');
        stickyCtaVisible = false;
      }
    }
  }, { passive: true });

  // Intersection observer con stagger
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger basado en posición entre hermanos del mismo padre
        const siblings = Array.from(entry.target.parentElement?.children || []);
        const idx = siblings.filter(el => el.classList.contains('fade-up')).indexOf(entry.target);
        entry.target.style.transitionDelay = idx > 0 ? `${idx * 70}ms` : '0ms';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── HERO DASHBOARD ANIMATIONS ──
  function animateHeroDashboard() {
    function countUp(el) {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isInt = target % 1 === 0;
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * ease).toFixed(isInt ? 0 : 2) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    setTimeout(() => {
      document.querySelectorAll('[data-count]').forEach(el => countUp(el));
      document.querySelectorAll('.hv-bd-bar, .hv-fc-bar').forEach(el => {
        el.style.width = el.dataset.w + '%';
      });
    }, 900);
  }

  animateHeroDashboard();

  // Form submit
  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('form-content').style.display = 'none';
    const success = document.getElementById('form-success');
    success.style.display = 'block';
    success.style.animation = 'fadeIn .5s ease';
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

// <script>
(function() {
  var size = 256;
  var canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  var ctx = canvas.getContext('2d');
  var img = ctx.createImageData(size, size);
  for (var i = 0; i < img.data.length; i += 4) {
    var v = Math.floor(128 + (Math.random() - 0.5) * 160);
    img.data[i]     = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  var grain = document.getElementById('grain-overlay');
  if (grain) grain.style.backgroundImage = 'url(' + canvas.toDataURL() + ')';
})();

