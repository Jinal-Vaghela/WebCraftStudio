/**
 * Webcraft Studio — Vanilla JavaScript Interactive Engine
 * Handles Navigation, Active Scroll Highlights, Mobile Menu,
 * Smooth Scroll, Form Validation, Back to Top, and Scroll Observers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');
  const sections = document.querySelectorAll('section[id]');

  /* -------------------------------------------------------------------------
     1. Sticky Navbar & Back to Top Toggle on Scroll
     ------------------------------------------------------------------------- */
  const handleScroll = () => {
    const scrollY = window.scrollY;

    // Sticky navbar with blur/shadow
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    // Active Navigation Highlighting
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial invocation

  /* -------------------------------------------------------------------------
     2. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------------------- */
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* -------------------------------------------------------------------------
     3. Smooth Scrolling for Internal Links
     ------------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* -------------------------------------------------------------------------
     4. Back To Top Button Click
     ------------------------------------------------------------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  /* -------------------------------------------------------------------------
     5. Scroll Reveal Animation using IntersectionObserver
     ------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.fade-in-section');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------------------
     6. Contact Form Validation & Submission State
     ------------------------------------------------------------------------- */
  if (contactForm) {
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const projectTypeSelect = document.getElementById('projectType');
    const budgetSelect = document.getElementById('budget');
    const messageInput = document.getElementById('message');

    // Validation helper
    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    };

    const setError = (inputElement, errorElementId, message) => {
      inputElement.classList.add('input-error');
      const errEl = document.getElementById(errorElementId);
      if (errEl) errEl.textContent = message;
    };

    const clearError = (inputElement, errorElementId) => {
      inputElement.classList.remove('input-error');
      const errEl = document.getElementById(errorElementId);
      if (errEl) errEl.textContent = '';
    };

    // Real-time input clearing
    [fullNameInput, emailInput, phoneInput, projectTypeSelect, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.classList.remove('input-error');
        const errEl = document.getElementById(`${input.id}Error`);
        if (errEl) errEl.textContent = '';
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Full Name
      if (!fullNameInput.value.trim()) {
        setError(fullNameInput, 'fullNameError', 'Please enter your full name.');
        isValid = false;
      } else {
        clearError(fullNameInput, 'fullNameError');
      }

      // Email
      if (!emailInput.value.trim()) {
        setError(emailInput, 'emailError', 'Email address is required.');
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        setError(emailInput, 'emailError', 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput, 'emailError');
      }

      // Phone (optional or simple check)
      if (phoneInput && phoneInput.value.trim() && phoneInput.value.trim().length < 7) {
        setError(phoneInput, 'phoneError', 'Please enter a valid phone number.');
        isValid = false;
      } else if (phoneInput) {
        clearError(phoneInput, 'phoneError');
      }

      // Project Type
      if (!projectTypeSelect.value) {
        setError(projectTypeSelect, 'projectTypeError', 'Please select a project type.');
        isValid = false;
      } else {
        clearError(projectTypeSelect, 'projectTypeError');
      }

      // Message
      if (!messageInput.value.trim()) {
        setError(messageInput, 'messageError', 'Please provide a brief description of your project.');
        isValid = false;
      } else if (messageInput.value.trim().length < 15) {
        setError(messageInput, 'messageError', 'Project description must be at least 15 characters.');
        isValid = false;
      } else {
        clearError(messageInput, 'messageError');
      }

      if (!isValid) {
        if (formAlert) {
          formAlert.className = 'form-alert error';
          formAlert.textContent = 'Please fill out all required fields marked above.';
        }
        return;
      }

      // Simulation of async API call
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
        </svg>
        Sending Inquiry...
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        contactForm.reset();

        const successBox = document.getElementById('formSuccessBox');
        if (successBox) {
          contactForm.style.display = 'none';
          successBox.style.display = 'block';
        } else if (formAlert) {
          formAlert.className = 'form-alert success';
          formAlert.textContent = 'Message received. Thanks for reaching out. We\'ll get back to you shortly to discuss your project.';
        }
      }, 900);
    });
  }

  /* -------------------------------------------------------------------------
     8. Scroll-to-Orbit Interactive Services Section
     ------------------------------------------------------------------------- */
  const orbitSection = document.getElementById('services');
  const orbitStage = document.getElementById('orbitStage');
  const orbitReticle = document.getElementById('orbitReticle');
  const orbitSlides = document.querySelectorAll('.orbit-slide');
  const orbitNodes = document.querySelectorAll('.orbit-node');
  const orbitDots = document.querySelectorAll('.orbit-dot');
  const orbitCounter = document.getElementById('orbitCounter');
  const orbitCtas = document.querySelectorAll('.orbit-cta-link');

  if (orbitSection && orbitStage && orbitNodes.length > 0) {
    const bgPalettes = [
      '#FDD3B4', // 01: Website Development (Warm Peach)
      '#CFE0FC', // 02: Mobile App Development (Soft Blue)
      '#C9EED9', // 03: Web Application Development (Soft Mint)
      '#E0D3FA', // 04: UI/UX Design (Soft Lavender)
      '#FCE49D', // 05: Custom Software Development (Warm Amber)
      '#FAD0E0'  // 06: Application Maintenance (Soft Blush)
    ];

    const totalServices = orbitNodes.length;
    let currentActiveIndex = 0;

    const setActiveServiceUI = (index) => {
      if (index === currentActiveIndex && orbitSection.dataset.initialized === 'true') return;
      currentActiveIndex = index;
      orbitSection.dataset.initialized = 'true';

      orbitSection.style.backgroundColor = bgPalettes[index] || bgPalettes[0];

      orbitSlides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === index);
      });

      orbitDots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
      });

      orbitNodes.forEach((node, i) => {
        node.classList.toggle('is-active', i === index);
      });

      if (orbitCounter) {
        orbitCounter.textContent = `0${index + 1} / 0${totalServices}`;
      }
    };

    const positionOrbitNodes = (continuousIndex) => {
      if (window.innerWidth <= 900) {
        orbitNodes.forEach((node) => {
          node.style.transform = '';
          node.style.opacity = '';
          node.style.zIndex = '';
        });
        return;
      }

      const stageRect = orbitStage.getBoundingClientRect();
      const isTablet = window.innerWidth <= 1100;

      const stageWidth = stageRect.width || 600;
      const stageHeight = stageRect.height || 640;

      const ringSize = isTablet ? 600 : 680;
      const ringRightOffset = isTablet ? -300 : -250;
      const radius = ringSize / 2;

      const centerX = stageWidth - ringRightOffset - radius;
      const centerY = stageHeight / 2;
      const stepAngle = (44 * Math.PI) / 180;
      const baseAngle = Math.PI;

      orbitNodes.forEach((node, i) => {
        const diff = i - continuousIndex;
        const angle = baseAngle - diff * stepAngle;

        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);

        const offsetX = x - stageWidth / 2;
        const offsetY = y - stageHeight / 2;

        const absDiff = Math.abs(diff);
        const scale = Math.max(0.55, 1.12 - absDiff * 0.24);
        const opacity = Math.max(0.12, 1 - Math.max(0, absDiff - 0.55) * 0.42);
        const zIndex = Math.round(20 - absDiff * 5);

        node.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = zIndex;
      });

      // Position orange target reticle on the arc near the active focal point
      if (orbitReticle) {
        const reticleAngle = baseAngle + (22 * Math.PI) / 180;
        const rx = centerX + radius * Math.cos(reticleAngle) - 11;
        const ry = centerY + radius * Math.sin(reticleAngle) - 11;
        orbitReticle.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      }
    };

    const updateOrbitOnScroll = () => {
      if (window.innerWidth <= 900) {
        return;
      }

      const rect = orbitSection.getBoundingClientRect();
      const scrollableDistance = orbitSection.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolled / scrollableDistance;
      const continuousIndex = progress * (totalServices - 1);
      const activeIndex = Math.min(totalServices - 1, Math.max(0, Math.round(continuousIndex)));

      setActiveServiceUI(activeIndex);
      positionOrbitNodes(continuousIndex);
    };

    const scrollToServiceIndex = (targetIndex) => {
      if (window.innerWidth <= 900) {
        setActiveServiceUI(targetIndex);
        return;
      }

      const sectionTop = orbitSection.getBoundingClientRect().top + window.pageYOffset;
      const scrollableDistance = orbitSection.offsetHeight - window.innerHeight;
      const targetScroll = sectionTop + (targetIndex / (totalServices - 1)) * scrollableDistance;

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    };

    // Click handlers for orbital nodes and indicator dots
    orbitNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const idx = parseInt(node.dataset.index, 10);
        scrollToServiceIndex(idx);
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = parseInt(node.dataset.index, 10);
          scrollToServiceIndex(idx);
        }
      });
    });

    orbitDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.index, 10);
        scrollToServiceIndex(idx);
      });
    });

    // Pre-select matching Project Type in Contact Form when clicking "Learn more & enquire"
    orbitCtas.forEach((cta) => {
      cta.addEventListener('click', () => {
        const serviceName = cta.dataset.serviceTarget;
        const projectTypeSelect = document.getElementById('projectType');
        if (projectTypeSelect && serviceName) {
          projectTypeSelect.value = serviceName;
        }
      });
    });

    // Automatic slide change in mobile view
    let mobileAutoTimer = null;
    const startMobileAutoChange = () => {
      if (mobileAutoTimer || window.innerWidth > 900) return;
      mobileAutoTimer = setInterval(() => {
        if (window.innerWidth <= 900) {
          const nextIdx = (currentActiveIndex + 1) % totalServices;
          setActiveServiceUI(nextIdx);
        }
      }, 3500);
    };

    const stopMobileAutoChange = () => {
      if (mobileAutoTimer) {
        clearInterval(mobileAutoTimer);
        mobileAutoTimer = null;
      }
    };

    // Pause on user touch, resume after touch ends
    if (orbitSection) {
      let touchStartX = 0;
      let touchEndX = 0;

      orbitSection.addEventListener('touchstart', (e) => {
        stopMobileAutoChange();
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      orbitSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeDiff = touchEndX - touchStartX;
        if (Math.abs(swipeDiff) > 40) {
          if (swipeDiff < 0) {
            // Swiped left -> next
            const nextIdx = (currentActiveIndex + 1) % totalServices;
            setActiveServiceUI(nextIdx);
          } else {
            // Swiped right -> prev
            const prevIdx = (currentActiveIndex - 1 + totalServices) % totalServices;
            setActiveServiceUI(prevIdx);
          }
        }
        startMobileAutoChange();
      }, { passive: true });

      // Only run auto-change when section is in viewport
      const orbitObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && window.innerWidth <= 900) {
            startMobileAutoChange();
          } else {
            stopMobileAutoChange();
          }
        });
      }, { threshold: 0.15 });
      orbitObserver.observe(orbitSection);
    }

    let rafPending = false;
    const onScrollOrResize = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        updateOrbitOnScroll();
        if (window.innerWidth <= 900) {
          startMobileAutoChange();
        } else {
          stopMobileAutoChange();
        }
        rafPending = false;
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    // Initial render
    setActiveServiceUI(0);
    positionOrbitNodes(0);
  }

  /* -------------------------------------------------------------------------
     9. Scroll-Driven "How We Work" Process Timeline
     ------------------------------------------------------------------------- */
  const processSection = document.getElementById('process');
  const processTimeline = document.getElementById('processTimeline');
  const processProgressLine = document.getElementById('processProgressLine');
  const processUrlBar = document.getElementById('processUrlBar');
  const processWatermark = document.getElementById('processWatermark');
  const processStepRows = document.querySelectorAll('.process-step-row');
  const processStages = document.querySelectorAll('.browser-stage');
  const processBadges = document.querySelectorAll('.process-step-badge');

  if (processSection && processTimeline && processStepRows.length > 0) {
    let currentProcessStep = 0;
    let targetScaleY = 0;
    let currentScaleY = 0;
    let springRaf = null;

    const setActiveProcessStep = (activeIdx) => {
      if (activeIdx === currentProcessStep && processSection.dataset.initialized === 'true') return;
      currentProcessStep = activeIdx;
      processSection.dataset.initialized = 'true';

      const stepNumStr = `0${activeIdx + 1}`;
      if (processUrlBar) processUrlBar.textContent = `step-${stepNumStr}.webcraft.studio`;
      if (processWatermark) processWatermark.textContent = stepNumStr;

      processStages.forEach((stage, i) => {
        stage.classList.toggle('is-active', i === activeIdx);
      });

      processStepRows.forEach((row, i) => {
        row.classList.toggle('is-active', i === activeIdx);
      });

      processBadges.forEach((badge, i) => {
        badge.classList.toggle('is-completed', i <= activeIdx);
      });
    };

    const animateProgressSpring = () => {
      const diff = targetScaleY - currentScaleY;
      currentScaleY += diff * 0.16;

      if (processProgressLine) {
        processProgressLine.style.transform = `scaleY(${currentScaleY.toFixed(4)})`;
      }

      if (Math.abs(diff) > 0.0008) {
        springRaf = requestAnimationFrame(animateProgressSpring);
      } else {
        currentScaleY = targetScaleY;
        if (processProgressLine) {
          processProgressLine.style.transform = `scaleY(${currentScaleY.toFixed(4)})`;
        }
        springRaf = null;
      }
    };

    const updateProcessOnScroll = () => {
      const isMobile = window.innerWidth <= 640;
      const timelineRect = processTimeline.getBoundingClientRect();
      const viewportTrigger = isMobile ? window.innerHeight * 0.42 : window.innerHeight * 0.42;

      // Determine active step based on which step has reached the trigger line
      let activeIdx = 0;
      processStepRows.forEach((row, idx) => {
        const rect = row.getBoundingClientRect();
        if (rect.top <= viewportTrigger + 20) {
          activeIdx = idx;
        }
      });

      setActiveProcessStep(activeIdx);

      // Compute continuous scroll progress for the vertical gradient line
      const totalScrollable = Math.max(1, timelineRect.height - window.innerHeight * 0.45);
      const rawProgress = (viewportTrigger - timelineRect.top) / totalScrollable;
      targetScaleY = Math.min(1, Math.max(0, rawProgress));

      // Continuous dynamic movement on scroll for Stage 01 Sticky Notes
      const stageDiscover = document.querySelector('.stage-discover');
      if (stageDiscover && isMobile) {
        const row0 = processStepRows[0];
        if (row0) {
          const r0 = row0.getBoundingClientRect();
          const progress0 = Math.min(1, Math.max(0, (window.innerHeight - r0.top) / (window.innerHeight + r0.height)));
          const notes = stageDiscover.querySelectorAll('.sticky-note');
          if (notes[0]) notes[0].style.transform = `rotate(${-7 + progress0 * 10}deg) translateX(${progress0 * 6}px)`;
          if (notes[1]) notes[1].style.transform = `rotate(${4 - progress0 * 8}deg) translateX(${-progress0 * 6}px)`;
          if (notes[2]) notes[2].style.transform = `rotate(${-2 + progress0 * 6}deg) translateY(${progress0 * 4}px)`;
          if (notes[3]) notes[3].style.transform = `rotate(${8 - progress0 * 10}deg) translateY(${-progress0 * 4}px)`;
        }
      }

      if (!springRaf) {
        springRaf = requestAnimationFrame(animateProgressSpring);
      }
    };

    // Allow clicking any step badge/row to jump cleanly
    processStepRows.forEach((row, idx) => {
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => {
        const rowTop = row.getBoundingClientRect().top + window.pageYOffset - window.innerHeight * 0.3;
        window.scrollTo({ top: rowTop, behavior: 'smooth' });
        setActiveProcessStep(idx);
      });
    });

    window.addEventListener('scroll', updateProcessOnScroll, { passive: true });
    window.addEventListener('resize', updateProcessOnScroll, { passive: true });

    // Initial state
    setActiveProcessStep(0);
    updateProcessOnScroll();
  }

  /* -------------------------------------------------------------------------
     10. Technology Category Filter Tabs & FAQ Accordion
     ------------------------------------------------------------------------- */
  const techFilterBtns = document.querySelectorAll('.tech-filter-btn');
  const techCards = document.querySelectorAll('#techGrid .tech-card');

  if (techFilterBtns.length > 0 && techCards.length > 0) {
    techFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        techFilterBtns.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        techCards.forEach((card) => {
          const cat = card.dataset.category;
          const matches = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !matches);
        });
      });
    });
  }

  const faqItems = document.querySelectorAll('#faqList .faq-item');
  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        faqItems.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  const formSuccessBox = document.getElementById('formSuccessBox');
  const resetInquiryBtn = document.getElementById('resetInquiryBtn');
  if (resetInquiryBtn && contactForm && formSuccessBox) {
    resetInquiryBtn.addEventListener('click', () => {
      formSuccessBox.style.display = 'none';
      contactForm.style.display = 'block';
    });
  }

  /* -------------------------------------------------------------------------
     11. Live Website Preview Modal
     ------------------------------------------------------------------------- */
  const previewModal = document.getElementById('previewModal');
  const previewModalBackdrop = document.getElementById('previewModalBackdrop');
  const previewCloseBtn = document.getElementById('previewCloseBtn');
  const previewIframe = document.getElementById('previewIframe');
  const previewFallbackImg = document.getElementById('previewFallbackImg');
  const previewModalTitle = document.getElementById('previewModalTitle');
  const previewModalUrl = document.getElementById('previewModalUrl');
  const previewOpenExt = document.getElementById('previewOpenExt');
  const previewModalBody = previewModal ? previewModal.querySelector('.preview-modal-body') : null;
  const previewVpBtns = document.querySelectorAll('.preview-vp-btn');

  if (previewModal && previewIframe) {
    const getLiveProxyUrl = (targetUrl) => `/proxy?url=${encodeURIComponent(targetUrl)}`;

    document.querySelectorAll('.live-card-iframe[data-live-url]').forEach((frame) => {
      frame.src = getLiveProxyUrl(frame.dataset.liveUrl);
    });

    const closePreview = () => {
      previewModal.classList.remove('is-open');
      previewModal.setAttribute('aria-hidden', 'true');
      previewIframe.src = 'about:blank';
      if (previewFallbackImg) {
        previewFallbackImg.style.display = 'none';
        previewFallbackImg.src = '';
      }
    };

    document.querySelectorAll('.btn-live-preview').forEach((btn) => {
      btn.addEventListener('click', () => {
        const url = btn.dataset.url;
        const img = btn.dataset.img;
        const title = btn.dataset.title || 'Website Preview';
        if (previewModalTitle) previewModalTitle.textContent = title;
        if (previewModalUrl) previewModalUrl.textContent = url;
        if (previewOpenExt) previewOpenExt.href = url;

        if (previewFallbackImg) previewFallbackImg.style.display = 'none';
        previewIframe.style.display = 'block';
        previewIframe.src = getLiveProxyUrl(url);

        previewModal.classList.add('is-open');
        previewModal.setAttribute('aria-hidden', 'false');
      });
    });

    if (previewCloseBtn) previewCloseBtn.addEventListener('click', closePreview);
    if (previewModalBackdrop) previewModalBackdrop.addEventListener('click', closePreview);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && previewModal.classList.contains('is-open')) closePreview();
    });

    previewVpBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        previewVpBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (previewModalBody) {
          previewModalBody.classList.toggle('is-mobile', btn.dataset.vp === 'mobile');
        }
      });
    });
  }

  /* -------------------------------------------------------------------------
     12. Scroll-Linked Word-by-Word Color Transition for About Statement Heading
     ------------------------------------------------------------------------- */
  const aboutTitle = document.querySelector('.about-content .section-title');
  if (aboutTitle) {
    const rawText = aboutTitle.textContent.trim();
    aboutTitle.innerHTML = rawText
      .split(/\s+/)
      .map((word) => `<span class="about-word">${word}</span>`)
      .join(' ');

    const aboutWords = Array.from(aboutTitle.querySelectorAll('.about-word'));
    const updateAboutTitleReveal = () => {
      const rect = aboutTitle.getBoundingClientRect();
      const start = window.innerHeight * 0.95;
      const end = window.innerHeight * 0.45;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const revealedCount = Math.round(progress * aboutWords.length);
      aboutWords.forEach((wordEl, idx) => {
        wordEl.classList.toggle('is-revealed', idx < revealedCount);
      });
    };
    window.addEventListener('scroll', updateAboutTitleReveal, { passive: true });
    updateAboutTitleReveal();
  }

  /* -------------------------------------------------------------------------
     7. Dynamic Date for Footer Copyright
     ------------------------------------------------------------------------- */
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = '2026';
  }
});
