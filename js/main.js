/* =========================================
   VECTORES - JavaScript
   Partículas, botones magnéticos, efecto 3D,
   galería dinámica, tema y descargas
   ========================================= */

(() => {
  'use strict';

  // -------------------------------------------------
  // Configuración y datos de wallpapers
  // -------------------------------------------------
  const IMAGES_DIR = 'assets/wallpapers';

  const wallpapers = [
    { file: 'catedral.jpg', title: 'Catedral Santa Ana', category: 'arquitectura', size: '232 KB' },
    { file: 'izalco.jpg', title: 'Volcán Izalco', category: 'naturaleza', size: '667 KB' },
    { file: 'loscobanos1.jpg', title: 'Los Cobanos', category: 'ciudad', size: '695 KB' },
    { file: 'el-tazumal.jpg', title: 'El Tazumal', category: 'arqueología', size: '659 KB' },
    { file: 'ilopango2.jpg', title: 'Lago Ilopango', category: 'naturaleza', size: '788 KB' },
    { file: 'cuatespeque1.jpg', title: 'Cuatepeque', category: 'naturaleza', size: '232 KB' },
    { file: 'bosque de montecristo.jpg', title: 'Montecristo', category: 'naturaleza', size: '643 KB' },
    { file: 'eltunco.jpg', title: 'El Tunco', category: 'playa', size: '212 KB' },
    { file: 'la biblioteca.jpg', title: 'La Biblioteca', category: 'arquitectura', size: '876 KB' },
    { file: 'catedral de santa ana.jpg', title: 'Catedral Santa Ana Vista', category: 'arquitectura', size: '882 KB' },
    { file: 'catedral santa ana de noche.jpg', title: 'Catedral Noche', category: 'nocturno', size: '694 KB' },
    { file: 'bosque de montecristo.jpg', title: 'Sendero Montecristo', category: 'naturaleza', size: '643 KB' },
    { file: 'el salvador del mundo.jpg', title: 'El Salvador del Mundo', category: 'ciudad', size: '340 KB' },
    { file: 'el tazumal.jpg', title: 'Ruinas Tazumal', category: 'arqueología', size: '659 KB' },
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
  // Elementos del DOM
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
    if (saved === 'light') {
      $html.setAttribute('data-theme', 'light');
    } else {
      $html.removeAttribute('data-theme');
    }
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

    // Cerrar menú al hacer clic en un enlace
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
      card.className = 'gallery-card';
      card.style.animationDelay = `${index * 0.06}s`;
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

    // Re-inicializar botones magnéticos de descarga dentro de la galería
    initMagneticButtons($grid.querySelectorAll('.magnetic-btn'));
  }

  // Filtros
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
      // Remover listeners previos si los hubiera (usamos una propiedad marca)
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
  // Efecto 3D tilt sobre tarjetas
  // -------------------------------------------------
  function initTiltCards() {
    const cards = document.querySelectorAll('.tilt-card, .gallery-card');
    cards.forEach(card => {
      const inner = card.querySelector('.tilt-inner') || card;
      const img = card.querySelector('.tilt-img, .gallery-card__img');

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6; // grados
        const rotateY = ((x - centerX) / centerX) * 6;

        if (inner) {
          inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
        if (img) {
          img.style.transform = `translateZ(-10px) scale(1.03)`;
        }
      };

      const onLeave = () => {
        if (inner) inner.style.transform = '';
        if (img) img.style.transform = '';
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

      // Crear enlace de descarga temporal
      const a = document.createElement('a');
      a.href = url;
      a.download = file;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Mostrar toast
      showToast('Wallpaper descargado ✓');

      // Efecto visual en el botón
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
  // Partículas de fondo (canvas)
  // -------------------------------------------------
  function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 60;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        // Colores: verde, azul, púrpura, rosa
        const colors = ['#00ff88', '#1e3a8a', '#b388ff', '#ff4d94', '#ff9f43'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.5 + 0.1;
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

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Dibujar líneas entre partículas cercanas
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();

        // Atracción suave al ratón
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p1.x += dx * 0.005;
          p1.y += dy * 0.005;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ddx = p1.x - p2.x;
          const ddy = p1.y - p2.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${1 - d / 120})`;
            ctx.lineWidth = 0.8;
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
    initParticles();

    // Inicializar botones magnéticos globales (hero, footer, etc.)
    // Se llaman de nuevo tras render para los nuevos botones de galería
  }

  // Espera a que el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
