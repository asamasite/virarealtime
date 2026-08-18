(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  const setHeaderState = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  menuToggle?.addEventListener('click', () => {
    const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? 'Закрыть меню' : 'Открыть меню');
    nav?.classList.toggle('open', willOpen);
    document.body.classList.toggle('menu-open', willOpen);
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  document.querySelectorAll('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('button')?.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });

  const gallery = [
    { src: 'assets/images/surgut-office-01.webp', alt: 'Здание по адресу Рабочая улица, 41 в Сургуте', caption: 'Здание на Рабочей, 41' },
    { src: 'assets/images/surgut-office-02.webp', alt: 'Вход в здание подразделения в Сургуте', caption: 'Вход в здание' },
    { src: 'assets/images/surgut-office-03.webp', alt: 'Фасад здания на Рабочей улице', caption: 'Фасад' },
    { src: 'assets/images/surgut-office-04.webp', alt: 'Вход в здание зимой', caption: 'Ориентир у входа зимой' },
    { src: 'assets/images/surgut-office-05.webp', alt: 'Дверь и лестница входа', caption: 'Лестница и дверь' },
    { src: 'assets/images/surgut-office-07.webp', alt: 'Подход к входу в подразделение', caption: 'Подход к входу' },
    { src: 'assets/images/surgut-office-06.webp', alt: 'Вход со стороны пешеходной дорожки', caption: 'Вход со стороны дорожки' },
    { src: 'assets/images/surgut-office-08.webp', alt: 'Входная дверь подразделения', caption: 'Входная дверь' }
  ];

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('figure img');
  const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
  const lightboxCounter = lightbox?.querySelector('.lightbox-counter');
  const closeButton = lightbox?.querySelector('.lightbox-close');
  let activeIndex = 0;
  let lastGalleryTrigger = null;

  const renderLightbox = () => {
    const item = gallery[activeIndex];
    if (!item || !lightboxImage || !lightboxCaption || !lightboxCounter) return;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${activeIndex + 1} / ${gallery.length}`;
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    activeIndex = index;
    lastGalleryTrigger = trigger;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeButton?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lastGalleryTrigger?.focus();
  };

  const shiftGallery = (direction) => {
    activeIndex = (activeIndex + direction + gallery.length) % gallery.length;
    renderLightbox();
  };

  document.querySelectorAll('[data-gallery-index]').forEach((button) => {
    button.addEventListener('click', () => openLightbox(Number(button.dataset.galleryIndex), button));
  });
  closeButton?.addEventListener('click', closeLightbox);
  lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => shiftGallery(-1));
  lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => shiftGallery(1));
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox?.classList.contains('open')) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') shiftGallery(-1);
      if (event.key === 'ArrowRight') shiftGallery(1);
      if (event.key === 'Tab') {
        const controls = [...lightbox.querySelectorAll('button')];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (event.key === 'Escape') closeMenu();
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }
})();
