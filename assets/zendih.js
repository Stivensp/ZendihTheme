/* ============================================================
   ZENDIH — Premium Beauty Theme
   Main JavaScript v1.0
   ============================================================ */

(function () {
  'use strict';

  /* === HEADER SCROLL BEHAVIOR ================================== */
  const initHeader = () => {
    const header = document.querySelector('.site-header');
    const hero = document.querySelector('.hero');
    if (!header) return;

    const SCROLL_THRESHOLD = 80;

    const updateHeader = () => {
      const scrolled = window.scrollY > SCROLL_THRESHOLD;
      const overHero = hero && window.scrollY < hero.offsetHeight - 100;

      header.classList.toggle('is-scrolled', scrolled);
      header.classList.toggle('is-transparent', !scrolled && !!hero);
      header.classList.toggle('header--on-dark', !scrolled && !!hero);
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  };

  /* === MOBILE MENU ============================================= */
  const initMobileMenu = () => {
    const toggle = document.querySelector('.js-mobile-toggle');
    const html = document.documentElement;

    if (!toggle) return;

    toggle.addEventListener('click', () => {
      html.classList.toggle('mobile-menu-open');
      const isOpen = html.classList.contains('mobile-menu-open');
      toggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-nav__link').forEach(link => {
      link.addEventListener('click', () => {
        html.classList.remove('mobile-menu-open');
        document.body.style.overflow = '';
      });
    });
  };

  /* === SCROLL REVEAL =========================================== */
  const initScrollReveal = () => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(el => observer.observe(el));
  };

  /* === PRODUCT GALLERY ========================================= */
  const initProductGallery = () => {
    const gallery = document.querySelector('.product-gallery');
    if (!gallery) return;

    const mainImg = gallery.querySelector('.product-gallery__main img');
    const thumbs = gallery.querySelectorAll('.product-gallery__thumb');

    if (!mainImg || !thumbs.length) return;

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const src = thumb.dataset.src;
        const alt = thumb.dataset.alt || '';

        if (!src) return;

        mainImg.style.opacity = '0';
        setTimeout(() => {
          mainImg.src = src;
          mainImg.alt = alt;
          mainImg.style.opacity = '1';
        }, 200);

        thumbs.forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
      });
    });
  };

  /* === PRODUCT ACCORDION ======================================= */
  const initAccordion = () => {
    const triggers = document.querySelectorAll('.product-accordion__trigger');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.product-accordion__item');
        const isOpen = item.classList.contains('is-open');

        document.querySelectorAll('.product-accordion__item.is-open').forEach(el => {
          if (el !== item) el.classList.remove('is-open');
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen);
      });
    });
  };

  /* === CART DRAWER ============================================= */
  const initCartDrawer = () => {
    const drawer = document.querySelector('.cart-drawer');
    const overlay = document.querySelector('.cart-overlay');
    const openBtns = document.querySelectorAll('.js-open-cart');
    const closeBtn = document.querySelector('.cart-drawer__close');

    if (!drawer) return;

    const openCart = () => {
      drawer.classList.add('is-open');
      overlay?.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      drawer.querySelector('[data-autofocus]')?.focus();
    };

    const closeCart = () => {
      drawer.classList.remove('is-open');
      overlay?.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    openBtns.forEach(btn => btn.addEventListener('click', openCart));
    closeBtn?.addEventListener('click', closeCart);
    overlay?.addEventListener('click', closeCart);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeCart();
    });
  };

  /* === VARIANT SELECTION ======================================= */
  const initVariants = () => {
    const options = document.querySelectorAll('.product-variants__option');
    const priceEl = document.querySelector('.product-info__price .price-amount');

    options.forEach(option => {
      option.addEventListener('click', () => {
        const group = option.closest('.product-variants__options');
        group.querySelectorAll('.product-variants__option').forEach(o => {
          o.classList.remove('is-selected');
        });
        option.classList.add('is-selected');

        if (priceEl && option.dataset.price) {
          priceEl.textContent = option.dataset.price;
        }
      });
    });
  };

  /* === QUANTITY SELECTOR ======================================= */
  const initQuantity = () => {
    document.querySelectorAll('.product-quantity').forEach(widget => {
      const input = widget.querySelector('.product-quantity__input');
      const minus = widget.querySelector('.js-qty-minus');
      const plus = widget.querySelector('.js-qty-plus');

      if (!input) return;

      minus?.addEventListener('click', () => {
        const val = parseInt(input.value) || 1;
        if (val > 1) input.value = val - 1;
      });

      plus?.addEventListener('click', () => {
        const val = parseInt(input.value) || 1;
        input.value = val + 1;
      });

      input.addEventListener('change', () => {
        const val = parseInt(input.value);
        if (isNaN(val) || val < 1) input.value = 1;
      });
    });
  };

  /* === NEWSLETTER FORM ========================================= */
  const initNewsletter = () => {
    const forms = document.querySelectorAll('.newsletter__form');

    forms.forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = form.querySelector('.newsletter__input');
        const btn = form.querySelector('.newsletter__submit');
        const email = input?.value?.trim();

        if (!email || !email.includes('@')) return;

        btn.textContent = '...';
        btn.style.pointerEvents = 'none';

        await new Promise(res => setTimeout(res, 900));

        btn.textContent = 'Done';
        input.value = '';
        input.placeholder = 'Thank you — welcome to Zendih.';

        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.pointerEvents = '';
          input.placeholder = 'Your email address';
        }, 4000);
      });
    });
  };

  /* === SMOOTH IMAGE LOAD ======================================= */
  const initImageLoad = () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.style.transition = 'opacity 0.4s ease';
      if (img.complete) {
        img.style.opacity = '1';
      } else {
        img.style.opacity = '0';
        img.addEventListener('load', () => {
          img.style.opacity = '1';
        });
      }
    });
  };

  /* === ATC (Add To Cart) FEEDBACK ============================= */
  const initATC = () => {
    const atcBtns = document.querySelectorAll('.product-atc');

    atcBtns.forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const formData = new FormData(btn.closest('form') || new FormData());
        const variantId = btn.closest('[data-variant-id]')?.dataset?.variantId
          || document.querySelector('[name="id"]')?.value;

        if (!variantId) return;

        const originalText = btn.textContent;
        btn.textContent = 'Adding...';
        btn.style.pointerEvents = 'none';

        try {
          const res = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              id: variantId,
              quantity: parseInt(document.querySelector('.product-quantity__input')?.value) || 1
            })
          });

          if (res.ok) {
            btn.textContent = 'Added';
            await updateCartCount();
            document.querySelector('.cart-drawer')?.classList.add('is-open');
            document.querySelector('.cart-overlay')?.classList.add('is-open');
            document.body.style.overflow = 'hidden';
          }
        } catch (err) {
          btn.textContent = 'Error';
        } finally {
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.pointerEvents = '';
          }, 2000);
        }
      });
    });
  };

  const updateCartCount = async () => {
    try {
      const res = await fetch('/cart.js');
      const cart = await res.json();
      document.querySelectorAll('.js-cart-count').forEach(el => {
        el.textContent = cart.item_count || '';
        el.style.display = cart.item_count > 0 ? '' : 'none';
      });
    } catch (_) {}
  };

  /* === PARALLAX LIGHT ========================================== */
  const initParallax = () => {
    const elements = document.querySelectorAll('[data-parallax]');
    if (!elements.length) return;

    const update = () => {
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const offset = (window.innerHeight / 2 - rect.top - rect.height / 2) * speed;
        const img = el.querySelector('img, video');
        if (img) img.style.transform = `translateY(${offset}px) scale(1.12)`;
      });
    };

    window.addEventListener('scroll', update, { passive: true });
  };

  /* === ANNOUNCEMENT BAR DISMISS ================================ */
  const initAnnouncementBar = () => {
    const bar = document.querySelector('.announcement-bar');
    const dismiss = bar?.querySelector('.js-dismiss-announcement');

    dismiss?.addEventListener('click', () => {
      bar.style.height = bar.offsetHeight + 'px';
      bar.style.overflow = 'hidden';
      bar.style.transition = 'height 0.4s ease, opacity 0.3s ease';
      requestAnimationFrame(() => {
        bar.style.height = '0';
        bar.style.opacity = '0';
        bar.style.paddingBlock = '0';
      });
      setTimeout(() => bar.remove(), 400);
    });
  };

  /* === INIT ALL ================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initScrollReveal();
    initProductGallery();
    initAccordion();
    initCartDrawer();
    initVariants();
    initQuantity();
    initNewsletter();
    initImageLoad();
    initATC();
    initParallax();
    initAnnouncementBar();
  });

})();
