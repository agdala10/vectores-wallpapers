/* =========================================
   VECTORES — JavaScript
   Rutas corregidas, animaciones de entrada,
   botones magnéticos, efecto 3D tilt,
   partículas mejoradas, parallax, descargas
   ========================================= */

(() => {
  'use strict';

  // -------------------------------------------------
  // Configuración
  // -------------------------------------------------
  const IMAGES_DIR = 'assets/wallpapers';

  const wallpapers = [
    { file: 'catedral.jpg', title: 'Catedral Santa Ana', category: 'arquitectura', size: '232 KB' },
    { file: 'izalco.jpg', title: 'Volcán Izalco', category: 'naturaleza', size: '667 KB' },
    { file: 'loscobanos1.jpg', title: 'Los Cobanos', category: 'ciudad', size: '695 KB' },
    { file: 'el tazumal.jpg', title: 'El Tazumal', category: 'arqueología', size: '659 KB' },
    { file: 'ilopango2.jpg', title: 'Lago Ilopango', category: 'naturaleza', size: '788 KB' },
    { file: 'Cuatepeque1.jpg', title: 'Cuatepeque', category: 'naturaleza', size: '232 KB' },
    { file: 'bosque de montecristo.jpg', title: 'Montecristo', category: 'naturaleza', size: '643 KB' },
    { file: 'eltunco.jpg', title: 'El Tunco', category: 'playa', size: '212 KB' },
    { file: 'la biblioteca.jpg', title: 'La Biblioteca', category: 'arquitectura', size: '876 KB' },
    { file: 'catedral de santa ana.jpg', title: 'Catedral Santa Ana Vista', category: 'arquitectura', size: '882 KB' },
    { file: 'catedral santa ana de noche.jpg', title: 'Catedral Noche', category: 'nocturno', size: '694 KB' },
    { file: 'el salvador del mundo.jpg', title: 'El Salvador del Mundo', category: 'ciudad', size: '340 KB' },
    { file: 'ilopango3.jpg', title: 'Ilopango Atardecer', category: 'nocturno', size: '599 KB' },
    { file: 'ilopango4.jpg', title: 'Ilopango Vista', category: 'naturaleza', size: '643 KB' },
    { file: 'izalco2.jpg', title: 'Izalco Vista', category: 'naturaleza', size: '574 KB' },
    { file: 'izalco3.jpg', title: 'Izalco Cerca', category: 'naturaleza', size: '560 KB' },
    { file: 'loscobanos2.jpg', title: 'Los Cobanos Costa', category: 'playa', size: '687 KB' },
    { file: 'tazumal2.jpg', title: 'Tazumal Detalle', category: 'arqueología', size: '845 KB' }
  ];

  const CATEGORY_LABELS = {
    all: 'Todos',
    naturaleza: 'Naturaleza',
    arquitectura: 'Arquitectura',
    nocturno: 'Nocturno',
    ciudad: 'Ciudad',
    playa: 'Playa',
    arqueología: 'Arqueología'
  };

  // -------------------------------------------------
  // Elementos DOM
  // -------------------------------------------------
  const $grid = document.getElementById('gallery-grid');
  const $filters = document.getElementById('gallery-filters');
  const $themeToggle = document.getElementById('theme-toggle');
  const $mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const $navLinks = document.querySelector('.nav-links');
  const $toast = document.getElementById('toast');
  const $toastMsg = document.getElementById('toast-msg');
  const $html = document.documentElement;

  // -------------------------------------------------
  // Tema claro / oscuro
  // -------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem('vectores-theme');
    if (saved === 'light') $html.setAttribute('data-theme', 'light');
    else $html.removeAttribute('data-theme');
    updateThemeIcons();
  }

  function toggleTheme() {
    const isDark = !$html.hasAttribute('data-theme');
    if (isDark) {
      $html.setAttribute('data-theme', 'light');
      localStorage.setItem('vectores-theme', 'light');
    } else {
      $html.removeAttribute('data-theme');
      localStorage.setItem('vectores-theme', 'dark');
    }
    updateThemeIcons();
  }

  function updateThemeIcons() {
    const isLight = $html.hasAttribute('data-theme');
    const sun = $themeToggle.querySelector('.icon-sun');
    const moon = $themeToggle.querySelector('.icon-moon');
    if (sun) sun.style.display = isLight ? 'none' : 'block';
    if (moon) moon.style.display = isLight ? 'block' : 'none';
  }

  $themeToggle.addEventListener('click', toggleTheme);

  // -------------------------------------------------
  // Menú móvil
  // -------------------------------------------------
  if ($mobileMenuBtn && $navLinks) {
    $mobileMenuBtn.addEventListener('click', () => {
      const open = $navLinks.classList.toggle('open');
      $mobileMenuBtn.setAttribute('aria-expanded', open);
    });
    $navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        $navLinks.classList.remove('open');
        $mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // -------------------------------------------------
  // Renderizado de la galería
  // -------------------------------------------------
  function renderGallery(filter = 'all') {
    $grid.innerHTML = '';
    const filtered = filter === 'all'
      ? wallpapers
      : wallpapers.filter(w => w.category === filter);

    filtered.forEach((wp, index) => {
      const card = document.createElement('article');
      card.className = 'gallery-card reveal';
      card.style.animationDelay = `${index * 0.05}s`;
      card.innerHTML = `
        <img src="${IMAGES_DIR}/${encodeURIComponent(wp.file)}" alt="${wp.title}" class="gallery-card__img" loading="lazy">
        <div class="gallery-card__overlay">
          <span class="gallery-card__tag">${CATEGORY_LABELS[wp.category] || wp.category}</span>
          <h3 class="gallery-card__title">${wp.title}</h3>
          <span class="gallery-card__size">${wp.size} · JPG</span>
        </div>
        <div class="gallery-card__download">
          <button class="btn-icon magnetic-btn" data-download="${encodeURIComponent(wp.file)}" title="Descargar ${wp.title}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
      `;
      $grid.appendChild(card);
    });

    initMagneticButtons($grid.querySelectorAll('.magnetic-btn'));
  }

  // -------------------------------------------------
  // Filtros
  // -------------------------------------------------
  function initFilters() {
    $filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const filter = btn.dataset.filter;
      $filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(filter);
    });
  }

  // -------------------------------------------------
  // Botones magnéticos (siguen al cursor)
  // -------------------------------------------------
  function initMagneticButtons(buttons = document.querySelectorAll('.magnetic-btn')) {
    buttons.forEach(btn => {
      if (btn._magneticInit) return;
      btn._magneticInit = true;

      const handleMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      };

      const handleLeave = () => {
        btn.style.transform = '';
      };

      btn.addEventListener('mousemove', handleMove);
      btn.addEventListener('mouseleave', handleLeave);
    });
  }

  // -------------------------------------------------
  // Efecto 3D tilt
  // -------------------------------------------------
  function initTiltCards() {
    const cards = document.querySelectorAll('.tilt-card, .gallery-card');
    cards.forEach(card => {
      const inner = card.querySelector('.tilt-inner') || card;
      const img = card.querySelector('.tilt-img, .gallery-card__img');
      const glare = card.querySelector('.tilt-glare');

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        if (inner) inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        if (img) img.style.transform = `translateZ(-10px) scale(1.04)`;
        if (glare) glare.style.opacity = 1;
      };

      const onLeave = () => {
        if (inner) inner.style.transform = '';
        if (img) img.style.transform = '';
        if (glare) glare.style.opacity = 0;
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });
  }

  // -------------------------------------------------
  // Descargas con toast
  // -------------------------------------------------
  function initDownloads() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-download]');
      if (!btn) return;

      e.preventDefault();
      const file = btn.getAttribute('data-download');
      const url = `${IMAGES_DIR}/${file}`;

      const a = document.createElement('a');
      a.href = url;
      a.download = file;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      showToast('Wallpaper descargado ✓');

      const original = btn.innerHTML;
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 5"/></svg>';
      btn.style.color = '#000';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.color = '';
      }, 900);
    });
  }

  function showToast(msg) {
    $toastMsg.textContent = msg;
    $toast.classList.add('show');
    setTimeout(() => $toast.classList.remove('show'), 2500);
  }

  // -------------------------------------------------
  // Animaciones de entrada al hacer scroll
  // -------------------------------------------------
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // -------------------------------------------------
  // Parallax suave en hero
  // -------------------------------------------------
  function initParallax() {
    const hero = document.querySelector('.hero');
    const cardWrap = document.querySelector('.hero-card-wrap');
    const tilt = document.getElementById('hero-card');

    if (!hero || !cardWrap || !tilt) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        const rate = scrolled * -0.35;
        cardWrap.style.transform = `translateY(${rate}px)`;
      }
    });

    window.addEventListener('mousemove', (e) => {
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;
      tilt.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
  }

  // -------------------------------------------------
  // Partículas mejoradas (canvas)
  // -------------------------------------------------
  function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 70;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const colors = [
      '#00ff88', '#38bdf8', '#a855f7', '#f472b6', '#fb923c',
      '#22d3ee', '#818cf8', '#f43f5e'
    ];

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2.5 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.6 + 0.15;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const mouse = { x: -1000, y: -1000 };
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mousedown', () => {
      particles.forEach(p => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 200) {
          p.vx -= (dx / d) * 2;
          p.vy -= (dy / d) * 2;
        }
      });
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();

        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          p1.x += dx * 0.006;
          p1.y += dy * 0.006;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ddx = p1.x - p2.x;
          const ddy = p1.y - p2.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${1 - d / 150})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        p1.draw();
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // -------------------------------------------------
  // Inicialización
  // -------------------------------------------------
  function init() {
    initTheme();
    renderGallery('all');
    initFilters();
    initMagneticButtons();
    initTiltCards();
    initDownloads();
    initReveal();
    initParallax();
    initParticles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
