/* ==========================================================================
   ZELORA — Editorial Motion & Interactive Controller
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileViewport = () => window.matchMedia('(max-width: 960px)').matches;

  let lenisInstance = null;

  /* ------------------------------------------------------------------------
     1. Icons & Preloader Helpers
     ------------------------------------------------------------------------ */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function dismissPreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('is-done');
  }

  function runIntroSequence() {
    const preloader = document.getElementById('preloader');
    const preloaderFill = document.getElementById('preloader-fill');
    const preloaderCounter = document.getElementById('preloader-counter');

    if (prefersReducedMotion || typeof window.gsap === 'undefined') {
      dismissPreloader();
      return;
    }

    const gsap = window.gsap;
    const heroLines = document.querySelectorAll('.hero__title .line-inner');
    const heroEyebrow = document.querySelector('.hero__eyebrow');
    const heroSubtitle = document.querySelector('.hero__subtitle');
    const heroActions = document.querySelector('.hero__actions');
    const heroBottom = document.querySelector('.hero__bottom');
    const heroImg = document.querySelector('.hero__img');
    const header = document.getElementById('site-header');

    gsap.set(heroLines, { yPercent: 105 });
    gsap.set([heroEyebrow, heroSubtitle, heroActions, heroBottom], { opacity: 0, y: 18 });
    gsap.set(heroImg, { scale: 1.09 });
    gsap.set(header, { opacity: 0, y: -10 });

    const counter = { val: 0 };
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(preloaderFill, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' })
      .to(
        counter,
        {
          val: 100,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (preloaderCounter) {
              preloaderCounter.textContent = String(Math.round(counter.val)).padStart(2, '0');
            }
          },
        },
        '<'
      )
      .to(preloader, {
        yPercent: -100,
        duration: 0.85,
        ease: 'power4.inOut',
        onComplete: dismissPreloader,
      })
      .to(heroImg, { scale: 1, duration: 1.65, ease: 'power2.out' }, '-=0.55')
      .to(header, { opacity: 1, y: 0, duration: 0.7 }, '-=1.2')
      .to(heroEyebrow, { opacity: 1, y: 0, duration: 0.65 }, '-=1.05')
      .to(heroLines, { yPercent: 0, duration: 0.95, stagger: 0.12, ease: 'power4.out' }, '-=0.85')
      .to(heroSubtitle, { opacity: 1, y: 0, duration: 0.75 }, '-=0.55')
      .to(heroActions, { opacity: 1, y: 0, duration: 0.75 }, '-=0.55')
      .to(heroBottom, { opacity: 1, y: 0, duration: 0.7 }, '-=0.45');
  }

  /* ------------------------------------------------------------------------
     2. Lenis Smooth Scrolling & Navigation
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (!prefersReducedMotion && typeof window.Lenis !== 'undefined') {
      lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      if (window.gsap && window.ScrollTrigger) {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        if (anchor.hasAttribute('data-open-modal')) return;
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        closeMobileMenu();

        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -64 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. GSAP ScrollTrigger Animations
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Top Scroll Progress
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true },
      });
    }

    // Standard reveals
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 84%', once: true },
      });
    });

    // Sequential Problem Cards
    const problemCards = document.querySelectorAll('[data-problem-card]');
    if (problemCards.length) {
      gsap.from(problemCards, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.problem__grid', start: 'top 82%', once: true },
      });
    }

    // Clip-path & Zoom Image Reveals
    document.querySelectorAll('[data-clip-reveal]').forEach((frame) => {
      const img = frame.querySelector('img');
      gsap.from(frame, {
        clipPath: 'inset(10% 0% 10% 0%)',
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: { trigger: frame, start: 'top 84%', once: true },
      });
      if (img) {
        gsap.from(img, {
          scale: 1.08,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: frame, start: 'top 84%', once: true },
        });
      }
    });

    // Subtle Parallax on Desktop
    if (!isMobileViewport()) {
      document.querySelectorAll('.parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }

    // Section 03 — Phone Mockup, Sequential Clothing Thumbnails & Floating Cards
    const phoneDevice = document.querySelector('[data-phone-reveal]');
    if (phoneDevice) {
      gsap.from(phoneDevice, {
        scale: 0.92,
        opacity: 0,
        y: 35,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.phone-stage', start: 'top 78%', once: true },
      });
    }

    const phoneThumbs = document.querySelectorAll('[data-phone-thumb]');
    if (phoneThumbs.length) {
      gsap.from(phoneThumbs, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.phone-stage', start: 'top 74%', once: true },
      });
    }

    const floatCards = document.querySelectorAll('.float-card');
    if (floatCards.length) {
      gsap.from(floatCards, {
        opacity: 0,
        y: 26,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.phone-stage', start: 'top 76%', once: true },
      });

      if (!isMobileViewport()) {
        floatCards.forEach((card) => {
          const offset = Number(card.dataset.parallax || -40);
          gsap.to(card, {
            y: offset,
            ease: 'none',
            scrollTrigger: { trigger: '.phone-stage', start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
      }
    }

    // Section 05 — Staggered Outfit Look Cards
    const lookCards = document.querySelectorAll('[data-look-card]');
    if (lookCards.length) {
      gsap.from(lookCards, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.looks-grid', start: 'top 82%', once: true },
      });
    }

    // Section 06 — Subtle Pose Landmark Breathing Motion
    gsap.to('.pose-nodes circle', {
      scale: 1.25,
      transformOrigin: 'center center',
      duration: 1.5,
      stagger: 0.12,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Section 07 — Chat Messages Entrance
    const chatMsgs = document.querySelectorAll('[data-chat-msg]');
    if (chatMsgs.length) {
      gsap.from(chatMsgs, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#chat-thread', start: 'top 80%', once: true },
      });
    }

    // Section 08 — Timeline Progression
    const timelineFill = document.getElementById('timeline-fill');
    const tSteps = document.querySelectorAll('[data-t-step]');
    if (timelineFill) {
      const prop = isMobileViewport() ? 'scaleY' : 'scaleX';
      gsap.to(timelineFill, {
        [prop]: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#workflow-timeline', start: 'top 78%', once: true },
      });
    }
    if (tSteps.length) {
      gsap.from(tSteps, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#workflow-timeline', start: 'top 80%', once: true },
      });
    }

    // Section 10 & 11 — Audience & Collage Stagger
    const audienceCards = document.querySelectorAll('[data-audience-card]');
    if (audienceCards.length) {
      gsap.from(audienceCards, {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.audience-grid', start: 'top 82%', once: true },
      });
    }

    const collageTiles = document.querySelectorAll('[data-collage-tile]');
    if (collageTiles.length) {
      gsap.from(collageTiles, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.future-collage__tiles', start: 'top 84%', once: true },
      });
    }

    // Header Dark/Light Theme & Active Nav State
    const header = document.getElementById('site-header');
    const navLinks = document.querySelectorAll('.site-nav__link');
    const themedSections = document.querySelectorAll('section[data-theme]');

    const updateNavState = () => {
      const probeY = 82;
      let isDark = false;
      let activeId = 'home';

      themedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = sec.dataset.theme === 'dark';
        }
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 140) {
          if (sec.id && document.querySelector(`.site-nav__link[data-nav-target="${sec.id}"]`)) {
            activeId = sec.id;
          }
        }
      });

      if (header) header.classList.toggle('is-dark', isDark);
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navTarget === activeId);
      });
    };

    window.addEventListener('scroll', updateNavState, { passive: true });
    updateNavState();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Modules
     ------------------------------------------------------------------------ */
  function initPhoneTabs() {
    const tabs = document.querySelectorAll('[data-zapp-tab]');
    const views = document.querySelectorAll('[data-zapp-view]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.zappTab;
        tabs.forEach((t) => {
          const match = t === tab;
          t.classList.toggle('is-active', match);
          t.setAttribute('aria-selected', String(match));
        });
        views.forEach((v) => v.classList.toggle('is-active', v.dataset.zappView === target));
      });
    });
  }

  function initEcosystemExplorers() {
    const wardrobeData = {
      'T-shirts': { items: '8 ITEMS · IVORY, BLACK, STONE', pairs: '14 OUTFIT MATCHES' },
      Shirts: { items: '6 ITEMS · OXFORD, POPLIN, LINEN', pairs: '11 OUTFIT MATCHES' },
      Jeans: { items: '4 ITEMS · RAW INDIGO, WASHED BLACK', pairs: '16 OUTFIT MATCHES' },
      Trousers: { items: '5 ITEMS · CHARCOAL WOOL, SAND CHINO', pairs: '12 OUTFIT MATCHES' },
      Jackets: { items: '4 ITEMS · DENIM, CAMEL COAT, BOMBER', pairs: '15 OUTFIT MATCHES' },
      Shoes: { items: '5 PAIRS · WHITE SNEAKERS, LOAFERS', pairs: '19 OUTFIT MATCHES' },
      Accessories: { items: '10 ITEMS · WATCH, BELTS, SUNGLASSES', pairs: 'ALL LOOKS READY' },
    };

    const catPills = document.querySelectorAll('[data-wcat]');
    const catName = document.getElementById('wcat-name');
    const catItems = document.getElementById('wcat-items');
    const catPairs = document.getElementById('wcat-pairs');

    catPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const key = pill.dataset.wcat;
        const info = wardrobeData[key];
        if (!info) return;
        catPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        if (catName) catName.textContent = key.toUpperCase();
        if (catItems) catItems.textContent = info.items;
        if (catPairs) catPairs.textContent = info.pairs;
      });
    });

    const shopData = {
      jacket: {
        title: 'BRONZE STRUCTURED BOMBER',
        synergy: 'PAIRS WITH YOUR BLACK JEANS & WHITE TEE',
        budget: 'MATCHES STYLE PROFILE · +6 NEW OUTFITS',
      },
      shoes: {
        title: 'MINIMALIST IVORY LEATHER SNEAKERS',
        synergy: 'PAIRS WITH YOUR TROUSERS, JEANS & SHIRTS',
        budget: 'MATCHES STYLE PROFILE · +9 NEW OUTFITS',
      },
      shirts: {
        title: 'RELAXED STONE POPLIN SHIRT',
        synergy: 'PAIRS WITH YOUR DENIM JACKET & CHARCOAL TROUSERS',
        budget: 'MATCHES STYLE PROFILE · +7 NEW OUTFITS',
      },
    };

    const shopChips = document.querySelectorAll('[data-shop-item]');
    const shopTitle = document.getElementById('shop-title');
    const shopSynergy = document.getElementById('shop-synergy');
    const shopBudget = document.getElementById('shop-budget');

    shopChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const item = shopData[chip.dataset.shopItem];
        if (!item) return;
        shopChips.forEach((c) => c.classList.toggle('is-active', c === chip));
        if (shopTitle) shopTitle.textContent = item.title;
        if (shopSynergy) shopSynergy.textContent = item.synergy;
        if (shopBudget) shopBudget.textContent = item.budget;
      });
    });
  }

  function initOutfitIntelligence() {
    const occasion = document.getElementById('pref-occasion');
    const weather = document.getElementById('pref-weather');
    const style = document.getElementById('pref-style');
    const suggestionEl = document.getElementById('pref-suggestion');
    const lookCards = document.querySelectorAll('[data-look-card]');

    const suggestions = {
      casual: 'LOOK 01 — EVERYDAY CASUAL: White tee, relaxed jeans & clean sneakers.',
      formal: 'LOOK 02 — SMART FORMAL: Tailored shirt, pleated trousers & leather formal shoes.',
      evening: 'LOOK 03 — EVENING STYLE: Structured outerwear, dark jeans & tonal accessories.',
    };

    const updateSuggestion = () => {
      const occVal = occasion?.value || 'casual';
      const weatherText = weather?.options[weather.selectedIndex]?.text.split('—')[0].trim() || '22°C';
      const styleText = style?.options[style.selectedIndex]?.text || 'Minimal Relaxed';
      if (suggestionEl) {
        suggestionEl.textContent = `${suggestions[occVal]} (${weatherText} · ${styleText})`;
      }
      lookCards.forEach((card) => {
        card.classList.toggle('is-recommended', card.dataset.lookKey === occVal);
      });
    };

    [occasion, weather, style].forEach((sel) => sel?.addEventListener('change', updateSuggestion));
    updateSuggestion();

    // Save Outfit Toggles
    const saveButtons = document.querySelectorAll('[data-save-look]');
    const savedCountEl = document.getElementById('saved-count');
    const savedSet = new Set();

    saveButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saveLook;
        const label = btn.querySelector('span');
        const isSaved = savedSet.has(id);

        if (isSaved) {
          savedSet.delete(id);
          btn.classList.remove('is-saved');
          btn.setAttribute('aria-pressed', 'false');
          if (label) label.textContent = 'SAVE OUTFIT';
        } else {
          savedSet.add(id);
          btn.classList.add('is-saved');
          btn.setAttribute('aria-pressed', 'true');
          if (label) label.textContent = 'SAVED TO WARDROBE';
        }

        if (savedCountEl) {
          savedCountEl.textContent = String(savedSet.size).padStart(2, '0');
        }
      });
    });
  }

  function initVirtualTryOn() {
    const outfits = [
      {
        name: 'TAILORED CAMEL OVERCOAT',
        meta: 'Structured wool blend · Matches your dark trousers',
        path: 'M352 138 L400 124 L448 138 L478 212 L462 346 L338 346 L322 212 Z',
        fit: 'SHOULDER ALIGNMENT · LOCKED',
      },
      {
        name: 'CROPPED DENIM JACKET',
        meta: 'Relaxed everyday cut · Matches your white oversized tee',
        path: 'M350 140 L400 128 L450 140 L476 205 L452 284 L348 284 L324 205 Z',
        fit: 'TORSO FIT PREVIEW · BALANCED',
      },
      {
        name: 'STRUCTURED EVENING BLAZER',
        meta: 'Single-breasted lapel · Matches your dark jeans',
        path: 'M348 136 L400 122 L452 136 L474 218 L456 318 L344 318 L326 218 Z',
        fit: 'SILHOUETTE PROPORTION · CALIBRATED',
      },
    ];

    let index = 0;
    const itemName = document.getElementById('tryon-item-name');
    const itemMeta = document.getElementById('tryon-item-meta');
    const fitLabel = document.getElementById('tryon-fit-label');
    const garmentShape = document.getElementById('tryon-garment-shape');
    const prevBtn = document.getElementById('tryon-prev');
    const nextBtn = document.getElementById('tryon-next');
    const colourSwatches = document.querySelectorAll('[data-colour]');
    const colourNameEl = document.getElementById('tryon-colour-name');

    const renderOutfit = () => {
      const current = outfits[index];
      if (itemName) itemName.textContent = current.name;
      if (itemMeta) itemMeta.textContent = current.meta;
      if (fitLabel) fitLabel.textContent = current.fit;
      if (garmentShape) garmentShape.setAttribute('d', current.path);
    };

    prevBtn?.addEventListener('click', () => {
      index = (index - 1 + outfits.length) % outfits.length;
      renderOutfit();
    });

    nextBtn?.addEventListener('click', () => {
      index = (index + 1) % outfits.length;
      renderOutfit();
    });

    colourSwatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        const hex = swatch.dataset.colour;
        const name = swatch.dataset.colourName;
        colourSwatches.forEach((s) => s.classList.toggle('is-active', s === swatch));
        if (garmentShape && hex) garmentShape.setAttribute('fill', hex);
        if (colourNameEl && name) colourNameEl.textContent = name;
      });
    });
  }

  function initVoiceAndChat() {
    const voiceBtn = document.getElementById('voice-toggle');
    const voiceLabel = document.getElementById('voice-btn-label');
    const voiceVis = document.getElementById('voice-visualizer');
    const voiceStatus = document.getElementById('voice-status');
    const replayBtn = document.getElementById('chat-replay');

    let isListening = false;
    let listenTimer = null;

    const setListeningState = (active) => {
      isListening = active;
      voiceBtn?.classList.toggle('is-listening', active);
      voiceBtn?.setAttribute('aria-pressed', String(active));
      voiceVis?.classList.toggle('is-active', active);
      if (voiceLabel) {
        voiceLabel.textContent = active ? 'LISTENING TO STYLE PROMPT...' : 'TEST VOICE INTERACTION PREVIEW';
      }
      if (voiceStatus) {
        voiceStatus.textContent = active
          ? 'VOICE PREVIEW ACTIVE — “SHOW ME SOMETHING MORE STYLISH”'
          : 'TAP MICROPHONE TO PREVIEW VOICE LISTENING';
      }
    };

    voiceBtn?.addEventListener('click', () => {
      clearTimeout(listenTimer);
      if (!isListening) {
        setListeningState(true);
        listenTimer = setTimeout(() => setListeningState(false), 4000);
      } else {
        setListeningState(false);
      }
    });

    replayBtn?.addEventListener('click', () => {
      if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
      const msgs = document.querySelectorAll('[data-chat-msg]');
      window.gsap.fromTo(
        msgs,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.14, ease: 'power2.out' }
      );
    });
  }

  /* ------------------------------------------------------------------------
     5. Mobile Menu & Modal
     ------------------------------------------------------------------------ */
  const mobileMenu = document.getElementById('mobile-menu');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');

  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    if (lenisInstance) lenisInstance.stop();
  }

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (lenisInstance) lenisInstance.start();
  }

  function initMobileMenu() {
    menuToggle?.addEventListener('click', () => {
      if (mobileMenu?.classList.contains('is-open')) closeMobileMenu();
      else openMobileMenu();
    });
    menuClose?.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('[data-close-menu], .mobile-menu__link, .mobile-menu__cta').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  function initModal() {
    const modal = document.getElementById('zelora-modal');
    const contextEl = document.getElementById('modal-context');
    const form = document.getElementById('zelora-form');
    const successEl = document.getElementById('modal-success');
    const successCopy = document.getElementById('modal-success-copy');
    const closeBtn = document.getElementById('modal-close');

    if (!modal || !form) return;

    const openModal = (label) => {
      if (contextEl) contextEl.textContent = label || 'ZELORA PREVIEW';
      form.hidden = false;
      if (successEl) successEl.hidden = true;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (lenisInstance) lenisInstance.stop();
    };

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (lenisInstance) lenisInstance.start();
    };

    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openModal(trigger.dataset.openModal);
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (modal.classList.contains('is-open')) closeModal();
        if (mobileMenu?.classList.contains('is-open')) closeMobileMenu();
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('user-name');
      const emailInput = document.getElementById('user-email');
      const profileSelect = document.getElementById('user-profile');

      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      nameInput?.classList.toggle('is-invalid', !name);
      emailInput?.classList.toggle('is-invalid', !validEmail);

      if (!name || !validEmail) return;

      form.hidden = true;
      if (successEl) successEl.hidden = false;
      if (successCopy) {
        successCopy.textContent = `Style preview prepared for ${name} (${profileSelect?.value || 'Personal Style'}). No external data is transmitted or stored.`;
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Ambient Fabric Canvas (Section 12)
     ------------------------------------------------------------------------ */
  function initFabricCanvas() {
    const canvas = document.getElementById('fabric-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let visible = false;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    const render = () => {
      if (!visible) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      t += 0.008;

      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const baseY = height * (0.3 + i * 0.14);
        for (let x = 0; x <= width; x += 24) {
          const y = baseY + Math.sin(x * 0.004 + t + i) * 30 + Math.cos(x * 0.002 - t * 0.7) * 16;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(152, 123, 90, ${0.16 - i * 0.025})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      animId = requestAnimationFrame(render);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) {
            resize();
            if (!animId) animId = requestAnimationFrame(render);
          } else if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        });
      },
      { threshold: 0.05 }
    );

    obs.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initSmoothScroll();
    initPhoneTabs();
    initEcosystemExplorers();
    initOutfitIntelligence();
    initVirtualTryOn();
    initVoiceAndChat();
    initMobileMenu();
    initModal();
    initFabricCanvas();

    try {
      runIntroSequence();
      initScrollAnimations();
    } catch (err) {
      dismissPreloader();
    }
  });
})();
