import {
  filterProjects,
  validateContactField,
  validateContactForm,
  computeTiltTransform,
  selectEcosystemTool,
  getEngagementStep
} from './portfolio-logic.mjs';

document.documentElement.classList.add('js-ready');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── SCROLL PROGRESS BAR & HEADER ELEVATION ── */
const siteHeader = document.getElementById('mainNav');
const scrollProgressBar = document.getElementById('scrollProgressBar');
let scrollTicking = false;

function updateScrollUI() {
  scrollTicking = false;
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }
  if (scrollProgressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
}

function requestScrollUI() {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }
}

window.addEventListener('scroll', requestScrollUI, { passive: true });
window.addEventListener('resize', requestScrollUI, { passive: true });
updateScrollUI();

/* ── MOBILE NAVIGATION DRAWER ── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileBackdrop = document.getElementById('mobileNavBackdrop');

function setMobileNav(isOpen) {
  if (!hamburger || !mobileNav) return;
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileNav.classList.toggle('open', isOpen);
  if (mobileBackdrop) {
    mobileBackdrop.classList.toggle('open', isOpen);
  }
  document.body.classList.toggle('nav-open', isOpen);
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    setMobileNav(!mobileNav.classList.contains('open'));
  });
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => setMobileNav(false));
  }
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileNav(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      setMobileNav(false);
      hamburger.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 820 && mobileNav.classList.contains('open')) {
      setMobileNav(false);
    }
  });
}

/* ── SMOOTH PAGE TRANSITIONS ON INTERNAL LINKS ── */
if (!prefersReducedMotion) {
  document.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = anchor.getAttribute('href') || '';
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        anchor.target === '_blank'
      ) {
        return;
      }
      e.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => {
        window.location.href = href;
      }, 160);
    });
  });

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
  });
}

/* ── SCROLL-TRIGGERED REVEALS ── */
const revealEls = document.querySelectorAll('.reveal');
if (!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('in');
    } else {
      observer.observe(el);
    }
  });
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ── INTERACTIVE 3D HERO STAGE & BROWSER SHOWCASE SWITCHER ── */
const heroStage = document.getElementById('heroStage');
if (heroStage) {
  if (!prefersReducedMotion) {
    let rafId = null;
    heroStage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroStage.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const { rotateX, rotateY } = computeTiltTransform(normX, normY, 3.8, false);
        heroStage.style.setProperty('--rx', `${rotateX}deg`);
        heroStage.style.setProperty('--ry', `${rotateY}deg`);
        heroStage.style.setProperty('--px', `${(-normX * 12).toFixed(1)}px`);
        heroStage.style.setProperty('--py', `${(-normY * 12).toFixed(1)}px`);
      });
    });

    heroStage.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--rx', '0deg');
      heroStage.style.setProperty('--ry', '0deg');
      heroStage.style.setProperty('--px', '0px');
      heroStage.style.setProperty('--py', '0px');
    });
  }

  const tokenButtons = heroStage.querySelectorAll('.studio-token[data-token-detail]');
  const tokenCaptionEl = document.getElementById('studioTokenCaption');
  const tokenLinkEl = document.getElementById('studioTokenLink');
  const heroUrlEl = document.getElementById('heroBrowserUrl');
  const heroImgEl = document.getElementById('heroPreviewImg');

  tokenButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tokenButtons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (tokenCaptionEl) {
        tokenCaptionEl.textContent = btn.getAttribute('data-token-detail') || '';
      }
      if (tokenLinkEl) {
        const href = btn.getAttribute('data-token-href');
        if (href) tokenLinkEl.setAttribute('href', href);
      }
      if (heroUrlEl) {
        const url = btn.getAttribute('data-token-url');
        if (url) heroUrlEl.textContent = url;
      }
      if (heroImgEl) {
        const src = btn.getAttribute('data-token-img');
        const alt = btn.getAttribute('data-token-alt');
        if (src && heroImgEl.getAttribute('src') !== src) {
          heroImgEl.setAttribute('src', src);
        }
        if (alt) {
          heroImgEl.setAttribute('alt', alt);
        }
      }
    });
  });
}

/* ── AI-ASSISTED DEVELOPMENT & INTELLIGENT AUTOMATION ECOSYSTEM ── */
const aiSection = document.getElementById('ai-automation');
if (aiSection) {
  const ecoCanvas = aiSection.querySelector('.ecosystem-canvas');
  const ecoNodes = Array.from(aiSection.querySelectorAll('.eco-node[data-tool-id]'));
  const inspectorLogo = document.getElementById('inspectorLogo');
  const inspectorName = document.getElementById('inspectorToolName');
  const inspectorMeta = document.getElementById('inspectorToolMeta');
  const inspectorUsedFor = document.getElementById('inspectorUsedFor');
  const inspectorWorkflow = document.getElementById('inspectorWorkflow');
  const inspectorProblem = document.getElementById('inspectorProblem');

  const toolModels = ecoNodes.map((node) => ({
    el: node,
    id: node.getAttribute('data-tool-id') || '',
    name: node.getAttribute('data-tool-name') || '',
    vendor: node.getAttribute('data-tool-vendor') || '',
    groupLabel: node.getAttribute('data-tool-group') || '',
    usedFor: node.getAttribute('data-tool-used') || '',
    workflowFit: node.getAttribute('data-tool-workflow') || '',
    problemSolved: node.getAttribute('data-tool-problem') || ''
  }));

  function activateTool(toolId) {
    const selected = selectEcosystemTool(toolModels, toolId);
    if (!selected) return;

    toolModels.forEach((model) => {
      const isActive = model.id === selected.id;
      model.el.classList.toggle('active', isActive);
      model.el.setAttribute('aria-pressed', String(isActive));
    });

    if (inspectorLogo) {
      const svg = selected.el.querySelector('.eco-node-icon svg');
      if (svg) {
        inspectorLogo.replaceChildren(svg.cloneNode(true));
      }
    }
    if (inspectorName) inspectorName.textContent = selected.name;
    if (inspectorMeta) {
      inspectorMeta.textContent = `${selected.vendor} · ${selected.groupLabel}`;
    }
    if (inspectorUsedFor) inspectorUsedFor.textContent = selected.usedFor;
    if (inspectorWorkflow) inspectorWorkflow.textContent = selected.workflowFit;
    if (inspectorProblem) inspectorProblem.textContent = selected.problemSolved;
  }

  ecoNodes.forEach((node) => {
    const id = node.getAttribute('data-tool-id') || '';
    node.addEventListener('click', () => activateTool(id));
    node.addEventListener('focus', () => activateTool(id));
    node.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') activateTool(id);
    });
  });

  if (ecoCanvas && !prefersReducedMotion) {
    let ecoRaf = null;
    ecoCanvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = ecoCanvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (ecoRaf) window.cancelAnimationFrame(ecoRaf);
      ecoRaf = window.requestAnimationFrame(() => {
        ecoCanvas.style.setProperty('--ex-px', `${(-nx * 10).toFixed(1)}px`);
        ecoCanvas.style.setProperty('--ex-py', `${(-ny * 10).toFixed(1)}px`);
      });
    });
    ecoCanvas.addEventListener('pointerleave', () => {
      ecoCanvas.style.setProperty('--ex-px', '0px');
      ecoCanvas.style.setProperty('--ex-py', '0px');
    });
  }
}

/* ── HOW TO REACH & WORK WITH ME — ANIMATED 5-STEP SEQUENCE ── */
const workWithMeSection = document.getElementById('work-with-me');
if (workWithMeSection) {
  const stepBtns = Array.from(workWithMeSection.querySelectorAll('.journey-step-btn[data-step-index]'));
  const railBars = Array.from(workWithMeSection.querySelectorAll('.journey-rail-bar'));
  const stageBody = document.getElementById('journeyStageBody');
  const stageUrl = document.getElementById('journeyStageUrl');
  const stageKicker = document.getElementById('journeyStageKicker');
  const stageHeading = document.getElementById('journeyStageHeading');
  const stageList = document.getElementById('journeyStageList');
  const stageCta = document.getElementById('journeyStageCta');
  const prevStepBtn = document.getElementById('journeyPrevBtn');
  const nextStepBtn = document.getElementById('journeyNextBtn');

  const stepModels = stepBtns.map((btn) => ({
    el: btn,
    index: btn.getAttribute('data-step-num') || '',
    heading: btn.getAttribute('data-preview-heading') || '',
    url: btn.getAttribute('data-preview-url') || '',
    items: (btn.getAttribute('data-preview-items') || '').split('||').filter(Boolean),
    ctaLabel: btn.getAttribute('data-cta-label') || 'Continue',
    ctaHref: btn.getAttribute('data-cta-href') || '/contact.html'
  }));

  let currentStepIndex = 0;
  let autoAdvanceTimer = null;

  function renderJourneyStep(targetIndex) {
    const resolved = getEngagementStep(stepModels, targetIndex);
    if (!resolved) return;
    currentStepIndex = resolved.index;
    const step = resolved.step;

    stepModels.forEach((m, idx) => {
      const active = idx === currentStepIndex;
      m.el.classList.toggle('active', active);
      m.el.setAttribute('aria-pressed', String(active));
    });

    railBars.forEach((bar, idx) => {
      bar.classList.toggle('done', idx <= currentStepIndex);
    });

    if (stageUrl) stageUrl.textContent = step.url;
    if (stageKicker) stageKicker.textContent = `Step ${step.index} of 0${resolved.total}`;
    if (stageHeading) stageHeading.textContent = step.heading;
    if (stageList) {
      stageList.replaceChildren(
        ...step.items.map((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          return li;
        })
      );
    }
    if (stageCta) {
      stageCta.setAttribute('href', step.ctaHref);
      const textNode = stageCta.querySelector('[data-cta-text]');
      if (textNode) textNode.textContent = step.ctaLabel;
    }

    if (stageBody && !prefersReducedMotion) {
      stageBody.style.animation = 'none';
      void stageBody.offsetWidth;
      stageBody.style.animation = '';
    }
  }

  function stopAutoAdvance() {
    if (autoAdvanceTimer) {
      window.clearInterval(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  }

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      stopAutoAdvance();
      renderJourneyStep(idx);
    });
  });

  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      stopAutoAdvance();
      const prev = (currentStepIndex - 1 + stepModels.length) % stepModels.length;
      renderJourneyStep(prev);
    });
  }

  if (nextStepBtn) {
    nextStepBtn.addEventListener('click', () => {
      stopAutoAdvance();
      const next = (currentStepIndex + 1) % stepModels.length;
      renderJourneyStep(next);
    });
  }

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const seqObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoAdvanceTimer) {
            autoAdvanceTimer = window.setInterval(() => {
              renderJourneyStep((currentStepIndex + 1) % stepModels.length);
            }, 4600);
          } else if (!entry.isIntersecting && autoAdvanceTimer) {
            stopAutoAdvance();
          }
        });
      },
      { threshold: 0.25 }
    );
    seqObserver.observe(workWithMeSection);
  }
}

/* ── INTERACTIVE CAPABILITIES MATRIX (ABOUT PAGE) ── */
const capTabBtns = document.querySelectorAll('.cap-tab-btn[data-cap-tab]');
const capPanels = document.querySelectorAll('.cap-panel[data-cap-panel]');
if (capTabBtns.length > 0 && capPanels.length > 0) {
  capTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-cap-tab');
      capTabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      capPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.getAttribute('data-cap-panel') === target);
      });
    });
  });
}

/* ── INTERACTIVE PROCESS STAGE SWITCHER (ABOUT PAGE) ── */
const processBtns = document.querySelectorAll('.process-step-btn[data-step-deliverable]');
const processDeliverableEl = document.getElementById('processDeliverable');
if (processBtns.length > 0) {
  processBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      processBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (processDeliverableEl) {
        processDeliverableEl.textContent = btn.getAttribute('data-step-deliverable') || '';
      }
    });
  });
}

/* ── FAQ ACCORDION (ABOUT PAGE) ── */
const faqAccordion = document.getElementById('faqAccordion');
if (faqAccordion) {
  const faqItems = faqAccordion.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach((other) => {
        const isTarget = other === item && willOpen;
        other.classList.toggle('open', isTarget);
        const t = other.querySelector('.faq-trigger');
        const p = other.querySelector('.faq-panel');
        if (t) t.setAttribute('aria-expanded', String(isTarget));
        if (p) p.setAttribute('aria-hidden', String(!isTarget));
      });
    });
  });
}

/* ── PROJECTS ARCHIVE FILTERING (PROJECTS PAGE) ── */
const archiveCards = Array.from(document.querySelectorAll('.archive-card[data-category]'));
if (archiveCards.length > 0) {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const stackBtns = document.querySelectorAll('[data-stack-filter]');
  const searchInput = document.getElementById('projectSearch');
  const clearSearchBtn = document.getElementById('clearProjectSearch');
  const resultsText = document.getElementById('filterResultsText');
  const resetBtn = document.getElementById('resetProjectFilters');
  const emptyBox = document.getElementById('projectsEmpty');
  const emptyResetBtn = document.getElementById('emptyResetFilters');
  const countBadges = document.querySelectorAll('[data-filter-count]');

  const projectModels = archiveCards.map((card) => ({
    el: card,
    slug: card.getAttribute('data-slug') || '',
    category: card.getAttribute('data-category') || '',
    stackKeys: (card.getAttribute('data-stack') || '').split(/\s+/).filter(Boolean),
    title: card.querySelector('.project-card-title')?.textContent || '',
    summary: card.querySelector('.project-card-desc')?.textContent || '',
    typeLabel: card.getAttribute('data-type') || '',
    statusLabel: card.getAttribute('data-status') || '',
    role: card.getAttribute('data-role') || '',
    technologies: (card.getAttribute('data-tech') || '').split('|').filter(Boolean),
    keywords: (card.getAttribute('data-keywords') || '').split(/\s+/).filter(Boolean)
  }));

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  let activeStack = params.get('stack') || 'all';
  let searchQuery = params.get('q') || '';

  if (searchInput && searchQuery) {
    searchInput.value = searchQuery;
  }

  function syncFilters() {
    const result = filterProjects(projectModels, {
      category: activeCategory,
      stack: activeStack,
      query: searchQuery
    });

    const visibleSet = new Set(result.visible.map((m) => m.el));
    projectModels.forEach((model) => {
      const show = visibleSet.has(model.el);
      model.el.classList.toggle('is-hidden', !show);
      if (show) model.el.classList.add('in');
    });

    filterBtns.forEach((btn) => {
      const active = btn.getAttribute('data-filter') === activeCategory;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    stackBtns.forEach((btn) => {
      const active = btn.getAttribute('data-stack-filter') === activeStack;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    countBadges.forEach((badge) => {
      const key = badge.getAttribute('data-filter-count');
      if (key && Object.prototype.hasOwnProperty.call(result.counts, key)) {
        badge.textContent = String(result.counts[key]);
      }
    });

    if (resultsText) {
      resultsText.textContent =
        result.visible.length === 1
          ? `Showing 1 of ${result.total} projects`
          : `Showing ${result.visible.length} of ${result.total} projects`;
    }

    if (resetBtn) resetBtn.hidden = !result.isFiltered;
    if (clearSearchBtn) clearSearchBtn.hidden = searchQuery.trim() === '';
    if (emptyBox) emptyBox.hidden = result.visible.length > 0;
    requestScrollUI();
  }

  function resetFilters() {
    activeCategory = 'all';
    activeStack = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    syncFilters();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      syncFilters();
    });
  });

  stackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStack = btn.getAttribute('data-stack-filter') || 'all';
      syncFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      syncFilters();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      syncFilters();
      searchInput.focus();
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);

  syncFilters();
}

/* ── CONTACT FORM VALIDATION & FORMSPREE SUBMISSION ── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const fnameInput = document.getElementById('fname');
  const lnameInput = document.getElementById('lname');
  const femailInput = document.getElementById('femail');
  const fphoneInput = document.getElementById('fphone');
  const fserviceSelect = document.getElementById('fservice');
  const ftimelineSelect = document.getElementById('ftimeline');
  const fmsgInput = document.getElementById('fmsg');
  const fmsgCount = document.getElementById('fmsgCount');
  const honeypot = document.getElementById('fwebsite');
  const feedbackEl = document.getElementById('formFeedback');
  const fallbackActions = document.getElementById('formFallbackActions');
  const fallbackWa = document.getElementById('fallbackWhatsApp');
  const fallbackEmail = document.getElementById('fallbackEmail');
  const formContent = document.getElementById('formContent');
  const formSuccess = document.getElementById('formSuccess');
  const formSummary = document.getElementById('formSummary');
  const submitBtn = document.getElementById('submitBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const touched = new Set();
  const inputs = [fnameInput, lnameInput, femailInput, fphoneInput, fserviceSelect, fmsgInput].filter(Boolean);
  const initialBtnHTML = submitBtn ? submitBtn.innerHTML : 'Send Inquiry';

  function updateCounter() {
    if (!fmsgInput || !fmsgCount) return;
    const len = fmsgInput.value.trim().length;
    const raw = fmsgInput.value.length;
    if (len === 0) {
      fmsgCount.textContent = `${raw} / 1500 · Min 20`;
    } else if (len < 20) {
      fmsgCount.textContent = `${raw} / 1500 · ${20 - len} more needed`;
    } else {
      fmsgCount.textContent = `${raw} / 1500 · Ready`;
    }
  }

  function applyFieldError(el, msg) {
    const group = el.closest('.form-group');
    const errEl = document.getElementById(`${el.id}-error`);
    const hasErr = Boolean(msg);
    if (group) group.classList.toggle('has-error', hasErr);
    el.setAttribute('aria-invalid', hasErr ? 'true' : 'false');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.toggle('visible', hasErr);
    }
    return !hasErr;
  }

  inputs.forEach((el) => {
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener('blur', () => {
      touched.add(el.id);
      applyFieldError(el, validateContactField(el.id, el.value));
    });
    el.addEventListener(evt, () => {
      if (el === fmsgInput) updateCounter();
      if (touched.has(el.id) || el.tagName === 'SELECT') {
        touched.add(el.id);
        applyFieldError(el, validateContactField(el.id, el.value));
      }
      if (feedbackEl) {
        feedbackEl.textContent = '';
        feedbackEl.className = 'form-feedback';
      }
      if (fallbackActions) fallbackActions.hidden = true;
    });
  });

  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  if (serviceParam && fserviceSelect) {
    const match = Array.from(fserviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === serviceParam.toLowerCase()
    );
    if (match) fserviceSelect.value = match.value;
  }

  updateCounter();

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (honeypot && honeypot.value.trim() !== '') {
      if (formContent) formContent.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('visible');
      return;
    }

    const statePayload = {
      fname: fnameInput?.value || '',
      lname: lnameInput?.value || '',
      femail: femailInput?.value || '',
      fphone: fphoneInput?.value || '',
      fservice: fserviceSelect?.value || '',
      fmsg: fmsgInput?.value || ''
    };

    const validation = validateContactForm(statePayload);
    let firstBad = null;
    inputs.forEach((el) => {
      touched.add(el.id);
      const ok = applyFieldError(el, validation.errors[el.id] || '');
      if (!ok && !firstBad) firstBad = el;
    });

    if (!validation.valid) {
      if (feedbackEl) {
        feedbackEl.textContent =
          validation.errorCount === 1
            ? 'Please review the highlighted field above before sending your inquiry.'
            : `Please fix the ${validation.errorCount} highlighted fields above before sending your inquiry.`;
        feedbackEl.className = 'form-feedback error';
      }
      if (firstBad) firstBad.focus();
      return;
    }

    const fullName = statePayload.lname.trim()
      ? `${statePayload.fname.trim()} ${statePayload.lname.trim()}`
      : statePayload.fname.trim();
    const timelineVal = ftimelineSelect?.value || 'Flexible / Exploring';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Inquiry...';
    }

    try {
      const res = await fetch('https://formspree.io/f/xjgdalzk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email: statePayload.femail.trim(),
          phone: statePayload.fphone.trim() || 'Not provided',
          service: statePayload.fservice,
          timeline: timelineVal,
          message: statePayload.fmsg.trim(),
          _subject: `Portfolio Inquiry: ${statePayload.fservice} — ${fullName}`
        })
      });

      if (!res.ok) throw new Error('Request failed');

      if (formSummary) {
        formSummary.textContent = '';
        [
          ['Name', fullName],
          ['Email', statePayload.femail.trim()],
          ['Service', statePayload.fservice],
          ['Timeline', timelineVal]
        ].forEach(([k, v]) => {
          const row = document.createElement('div');
          row.className = 'form-summary-row';
          const kEl = document.createElement('span');
          kEl.textContent = k;
          const vEl = document.createElement('strong');
          vEl.textContent = v;
          row.append(kEl, vEl);
          formSummary.appendChild(row);
        });
      }

      if (formContent) formContent.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('visible');
    } catch {
      const bodyText = [
        `Hello Temperate, I'd like to discuss a project.`,
        `Name: ${fullName}`,
        `Email: ${statePayload.femail.trim()}`,
        statePayload.fphone.trim() ? `Phone/WhatsApp: ${statePayload.fphone.trim()}` : '',
        `Service: ${statePayload.fservice}`,
        `Project Details: ${statePayload.fmsg.trim()}`
      ]
        .filter(Boolean)
        .join('\n');

      if (fallbackWa) {
        fallbackWa.href = `https://wa.me/2348035498494?text=${encodeURIComponent(bodyText)}`;
      }
      if (fallbackEmail) {
        fallbackEmail.href = `mailto:otemperate@gmail.com?subject=${encodeURIComponent(`Project Inquiry: ${statePayload.fservice}`)}&body=${encodeURIComponent(bodyText)}`;
      }
      if (fallbackActions) fallbackActions.hidden = false;
      if (feedbackEl) {
        feedbackEl.textContent =
          'Unable to reach the form server right now. Use WhatsApp or your email app below to send your message directly.';
        feedbackEl.className = 'form-feedback error';
      }
      if (submitBtn) {
        submitBtn.innerHTML = initialBtnHTML;
        submitBtn.disabled = false;
      }
    }
  });

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      contactForm.reset();
      touched.clear();
      inputs.forEach((el) => applyFieldError(el, ''));
      updateCounter();
      if (formSuccess) formSuccess.classList.remove('visible');
      if (formContent) formContent.style.display = 'block';
      if (submitBtn) {
        submitBtn.innerHTML = initialBtnHTML;
        submitBtn.disabled = false;
      }
    });
  }
}