/* Hallmark · Laser Sky v3 — script
 * Inline calculator (3 steps) + subtle reveal + nav/UI
 */

(() => {
  'use strict';

  /* ============ Inline calculator ============ */
  const calc = document.getElementById('calc');
  if (calc) {
    const steps = calc.querySelectorAll('.calc__step');
    const panes = calc.querySelectorAll('.calc__pane');
    const chips = calc.querySelectorAll('.chip');
    const result = calc.querySelector('#calc-result');
    const matSel = calc.querySelector('#calc-material');
    const qtyInp = calc.querySelector('#calc-qty');
    const sizeSel = calc.querySelector('#calc-size');
    const rushSel = calc.querySelector('#calc-rush');
    const nextBtn = calc.querySelector('[data-next]');
    const backBtn = calc.querySelector('[data-back]');
    const submitBtn = calc.querySelector('[data-submit]');

    let state = { step: 1, task: null, base: 0, unit: '' };

    const showStep = (n) => {
      state.step = n;
      steps.forEach((s) => {
        const sn = +s.dataset.step;
        s.classList.toggle('is-active', sn === n);
        s.classList.toggle('is-done', sn < n);
      });
      panes.forEach((p) => {
        p.hidden = +p.dataset.pane !== n;
      });
    };

    const formatPrice = (n) => {
      const rounded = Math.round(n / 100) * 100;
      return rounded.toLocaleString('ru-RU').replace(/,/g, ' ');
    };

    const recalc = () => {
      if (!state.base) {
        result.textContent = 'Расчёт по макету';
        return;
      }
      const mat = parseFloat(matSel.value) || 1;
      const qty = Math.max(1, parseInt(qtyInp.value, 10) || 1);
      const size = parseFloat(sizeSel.value) || 1;
      const rush = parseFloat(rushSel.value) || 1;
      const total = state.base * mat * size * rush * qty;
      result.textContent = `от ${formatPrice(total)} ₽`;
    };

    const selectChip = (chip) => {
      chips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      state.task = chip.dataset.task;
      state.base = parseFloat(chip.dataset.base) || 0;
      state.unit = chip.dataset.unit || '';
      recalc();
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        selectChip(chip);
        showStep(2);
      });
    });

    [matSel, qtyInp, sizeSel, rushSel].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', recalc);
      el.addEventListener('change', recalc);
    });

    nextBtn?.addEventListener('click', () => showStep(3));
    backBtn?.addEventListener('click', () => showStep(1));

    submitBtn?.addEventListener('click', () => {
      const phone = calc.querySelector('#calc-phone')?.value?.trim();
      if (!phone) {
        submitBtn.textContent = 'Введите телефон';
        submitBtn.style.background = 'oklch(60% 0.2 30)';
        setTimeout(() => {
          submitBtn.innerHTML = 'Получить расчёт <span class="arrow">→</span>';
          submitBtn.style.background = '';
        }, 1600);
        return;
      }
      submitBtn.textContent = 'Отправлено · ждите звонка (прототип)';
      submitBtn.disabled = true;
      submitBtn.style.background = 'oklch(72% 0.16 145)';
    });

    // Pre-selection via URL: ?type=<slug>
    const params = new URLSearchParams(location.search);
    const preType = params.get('type');
    if (preType) {
      const target = calc.querySelector(`.chip[data-task="${preType}"]`);
      if (target) {
        selectChip(target);
        showStep(2);
      }
    }
  }

  /* ============ Reveal on scroll ============ */
  const revealTargets = document.querySelectorAll(
    '.section, .hero__grid, .hero__stats, .trust, .cta-strip'
  );
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ============ Count-up for manifesto & production stat numbers ============ */
  const countUpTargets = document.querySelectorAll('.manifesto__num-val, .production__stat-val');
  if ('IntersectionObserver' in window && countUpTargets.length) {
    const countUp = (el) => {
      const target = parseInt(el.textContent, 10);
      if (isNaN(target)) return;
      const suffix = el.textContent.replace(/[0-9]/g, '');
      const duration = 900;
      const step = 16;
      const steps = Math.round(duration / step);
      let current = 0;
      const inc = target / steps;
      const timer = setInterval(() => {
        current += inc;
        if (current >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.round(current) + suffix;
        }
      }, step);
    };
    const coIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          countUp(e.target);
          coIo.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    countUpTargets.forEach((el) => coIo.observe(el));
  }

  /* ============ Smooth scroll for in-page anchors ============ */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ============ Nav dropdowns (touch support) ============ */
  const isTouch = () => window.matchMedia('(hover: none)').matches;

  document.querySelectorAll('.nav-item').forEach((item) => {
    const trigger = item.querySelector('.nav-item__trigger');
    const dropdown = item.querySelector('.nav-dropdown');
    if (!trigger || !dropdown) return;

    const open = () => {
      trigger.setAttribute('aria-expanded', 'true');
      dropdown.classList.add('is-open');
    };
    const close = () => {
      trigger.setAttribute('aria-expanded', 'false');
      dropdown.classList.remove('is-open');
    };

    // Touch: toggle on click
    trigger.addEventListener('click', (e) => {
      if (!isTouch()) return;
      e.stopPropagation();
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      // Close all other dropdowns
      document.querySelectorAll('.nav-item__trigger[aria-expanded="true"]').forEach((t) => {
        if (t !== trigger) {
          t.setAttribute('aria-expanded', 'false');
          t.closest('.nav-item').querySelector('.nav-dropdown')?.classList.remove('is-open');
        }
      });
      isExpanded ? close() : open();
    });

    // Keyboard: open on Enter/Space, close on Escape
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        isExpanded ? close() : open();
      }
      if (e.key === 'Escape') close();
    });

    // Close when focus leaves the item
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) close();
    });
  });

  // Close dropdowns on outside click (touch)
  document.addEventListener('click', (e) => {
    if (e.target.closest('.nav-item')) return;
    document.querySelectorAll('.nav-item__trigger[aria-expanded="true"]').forEach((t) => {
      t.setAttribute('aria-expanded', 'false');
      t.closest('.nav-item').querySelector('.nav-dropdown')?.classList.remove('is-open');
    });
  });

  /* ============ Burger / mobile menu ============ */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    const openMenu = () => {
      burger.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeMenu = () => {
      burger.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu() : openMenu();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) closeMenu();
    });

    // Close when clicking a non-accordion link
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach((a) => {
      a.addEventListener('click', closeMenu);
    });
    mobileMenu.querySelectorAll('.mobile-menu__cta a').forEach((a) => {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ============ Mobile accordion ============ */
  document.querySelectorAll('.mobile-accordion__trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close siblings
      btn.closest('.mobile-menu')?.querySelectorAll('.mobile-accordion__trigger').forEach((b) => {
        if (b !== btn) {
          b.setAttribute('aria-expanded', 'false');
          b.nextElementSibling?.classList.remove('is-open');
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('is-open', !isOpen);
    });
  });

  /* ============ Calculator modal ============ */
  const calcModal = document.getElementById('calc-modal');
  if (calcModal) {
    const openBtns = document.querySelectorAll('[data-open-calc]');
    const closeEls = calcModal.querySelectorAll('[data-close-calc]');

    const openModal = () => {
      calcModal.hidden = false;
      calcModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-modal-open');
      const firstChip = calcModal.querySelector('.chip');
      if (firstChip) firstChip.focus();
    };
    const closeModal = () => {
      calcModal.hidden = true;
      calcModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-modal-open');
    };

    openBtns.forEach(b => b.addEventListener('click', openModal));
    closeEls.forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !calcModal.hidden) closeModal();
    });
  }

  /* ============ Trust slider: infinite drag carousel ============ */
  const trustSlider = document.getElementById('trustSlider');
  if (trustSlider) {
    const originals = [...trustSlider.querySelectorAll('.trust-v2__case')];
    const setSize = originals.length;

    // Clone set before and after for infinite feel: [clone] [orig] [clone]
    originals.slice().reverse().forEach(c => trustSlider.prepend(c.cloneNode(true)));
    originals.forEach(c => trustSlider.appendChild(c.cloneNode(true)));

    const getCardW = () => {
      const c = trustSlider.querySelector('.trust-v2__case');
      if (!c) return 0;
      return c.offsetWidth + (parseFloat(getComputedStyle(trustSlider).gap) || 24);
    };

    // Init: start at middle (original) set
    const init = () => {
      const cw = getCardW();
      if (!cw) { requestAnimationFrame(init); return; }
      trustSlider.scrollLeft = cw * setSize;
    };
    requestAnimationFrame(init);

    // Infinite loop: teleport when reaching clone zones
    let jumping = false;
    trustSlider.addEventListener('scroll', () => {
      if (jumping) return;
      const setW = getCardW() * setSize;
      if (!setW) return;
      if (trustSlider.scrollLeft < setW * 0.3) {
        jumping = true;
        trustSlider.scrollLeft += setW;
        requestAnimationFrame(() => { jumping = false; });
      } else if (trustSlider.scrollLeft > setW * 1.7) {
        jumping = true;
        trustSlider.scrollLeft -= setW;
        requestAnimationFrame(() => { jumping = false; });
      }
    }, { passive: true });

    // Drag to scroll (desktop)
    let isDragging = false, dragStartX, dragStartScroll;
    trustSlider.addEventListener('mousedown', e => {
      isDragging = true;
      trustSlider.classList.add('is-grabbing');
      dragStartX = e.clientX;
      dragStartScroll = trustSlider.scrollLeft;
      e.preventDefault();
    });
    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      trustSlider.classList.remove('is-grabbing');
    });
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      trustSlider.scrollLeft = dragStartScroll - (e.clientX - dragStartX);
    });
  }

  /* ============ Portfolio filter tabs ============ */
  const pfFilters = document.querySelector('.pf-filters');
  if (pfFilters) {
    const tabs = pfFilters.querySelectorAll('.pf-tab');
    const pfFeatured = document.querySelector('.pf-featured');
    const featuredCards = pfFeatured
      ? pfFeatured.querySelectorAll('.pf-card--featured[data-category]')
      : [];
    const gridCards = document.querySelectorAll('.pf-card--grid[data-category]');

    const apply = (filter) => {
      let featuredVisible = 0;
      featuredCards.forEach(c => {
        const match = filter === 'all' || c.dataset.category === filter;
        c.style.display = match ? '' : 'none';
        if (match) featuredVisible++;
      });
      if (pfFeatured) {
        pfFeatured.style.display = featuredVisible ? '' : 'none';
      }
      gridCards.forEach(c => {
        c.style.display = (filter === 'all' || c.dataset.category === filter) ? '' : 'none';
      });
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        apply(tab.dataset.filter);
      });
    });
  }

  /* ============ Blog filter tabs ============ */
  const blogFilters = document.querySelector('.blog-filters');
  if (blogFilters) {
    const tabs = blogFilters.querySelectorAll('.blog-tab');
    const featuredWrap = document.querySelector('.blog-featured');
    const featuredCard = document.querySelector('.blog-featured__card');
    const gridCards = document.querySelectorAll('.blog-card-v2[data-category]');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        const filter = tab.dataset.filter;

        if (filter === 'all') {
          if (featuredWrap) featuredWrap.style.display = '';
          gridCards.forEach(c => { c.style.display = ''; });
        } else {
          if (featuredWrap && featuredCard) {
            featuredWrap.style.display = (featuredCard.dataset.category === filter) ? '' : 'none';
          }
          gridCards.forEach(c => {
            c.style.display = (c.dataset.category === filter) ? '' : 'none';
          });
        }
      });
    });
  }
})();
