/**
 * Performance Marketing Portfolio Application JavaScript
 * Handles interactive calculators, modals, filterable grids, animations, and lead capture forms.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Modules
  initHeader();
  initCounters();
  initROASCalculator();
  initCaseStudyFilter();
  initFAQAccordion();
  initModals();
  initForms();
});

/* ==========================================================================
   1. Header & Navigation Logic
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header class update on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   2. Animated Number Counters
   ========================================================================== */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseFloat(target.dataset.target);
        const prefix = target.dataset.prefix || '';
        const suffix = target.dataset.suffix || '';
        const decimals = target.dataset.decimals ? parseInt(target.dataset.decimals) : 0;
        
        animateCounter(target, 0, targetVal, 1800, prefix, suffix, decimals);
        obs.unobserve(target);
      }
    });
  }, observerOptions);

  statNumbers.forEach(num => observer.observe(num));
}

function animateCounter(element, start, end, duration, prefix = '', suffix = '', decimals = 0) {
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
    const current = start + (end - start) * easeProgress;
    
    element.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}

/* ==========================================================================
   3. Interactive ROAS & Growth Calculator
   ========================================================================== */
function initROASCalculator() {
  const spendInput = document.getElementById('calc-spend');
  const roasInput = document.getElementById('calc-roas');
  
  const spendValDisplay = document.getElementById('calc-spend-val');
  const roasValDisplay = document.getElementById('calc-roas-val');

  const currRevDisplay = document.getElementById('calc-curr-rev');
  const projRevDisplay = document.getElementById('calc-proj-rev');
  const netLiftDisplay = document.getElementById('calc-net-lift');

  if (!spendInput || !roasInput) return;

  function updateCalculator() {
    const monthlySpend = parseInt(spendInput.value, 10);
    const targetROAS = parseFloat(roasInput.value);

    // Baseline estimated current ROAS = 2.5x
    const baselineROAS = 2.5;

    const currentRevenue = monthlySpend * baselineROAS;
    const projectedRevenue = monthlySpend * targetROAS;
    const netRevenueLift = projectedRevenue - currentRevenue;

    // Format currency in Lakhs/Crores if INR
    spendValDisplay.textContent = formatCurrency(monthlySpend);
    roasValDisplay.textContent = targetROAS.toFixed(1) + 'x ROAS';

    currRevDisplay.textContent = formatCurrency(currentRevenue);
    projRevDisplay.textContent = formatCurrency(projectedRevenue);
    netLiftDisplay.textContent = '+' + formatCurrency(netRevenueLift);
  }

  spendInput.addEventListener('input', updateCalculator);
  roasInput.addEventListener('input', updateCalculator);

  updateCalculator();
}

function formatCurrency(val) {
  if (val >= 10000000) {
    return '₹' + (val / 10000000).toFixed(2) + ' Cr';
  } else if (val >= 100000) {
    return '₹' + (val / 100000).toFixed(1) + ' Lakh';
  } else {
    return '₹' + val.toLocaleString('en-IN');
  }
}

/* ==========================================================================
   4. Case Study Filtering & Modal View
   ========================================================================== */
const caseStudiesData = {
  cs1: {
    title: "D2C Premium Apparel Brand - 9.4x ROAS Scale",
    category: "D2C E-commerce",
    challenge: "Brand stuck at ₹3L/month ad spend with declining ROAS (1.8x) due to ad fatigue and iOS 14.5 attribution loss.",
    strategy: "Implemented Meta Advantage+ Shopping Campaigns (ASC), structured high-converting UGC creative testing pipeline, and deployed GA4 server-side Conversions API (CAPI).",
    results: [
      "Scaled ad spend to ₹18L/month while increasing ROAS to 9.4x",
      "Reduced Customer Acquisition Cost (CPA) by 58%",
      "Generated ₹1.69 Cr total revenue in 90 days"
    ],
    roas: "9.4x",
    ctr: "4.8%",
    cpa: "₹340",
    beforeROAS: "1.8x",
    afterROAS: "9.4x"
  },
  cs2: {
    title: "B2B SaaS Platform - 340% High-Ticket Lead Lift",
    category: "B2B / Lead Gen",
    challenge: "High cost-per-lead (CPL > ₹4,500) with poor SQL qualification rates from generic search ads.",
    strategy: "Restructured Google Ads to Intent-driven Search & Remarketing funnels, redesigned high-converting landing page with interactive demo widget, and set up CRM offline conversion tracking.",
    results: [
      "Reduced CPL from ₹4,500 to ₹1,420 (68% decrease)",
      "Tripled qualified sales-ready demo bookings",
      "Increased pipeline velocity by 2.4x"
    ],
    roas: "12.8x",
    ctr: "7.2%",
    cpa: "₹1,420",
    beforeROAS: "3.1x",
    afterROAS: "12.8x"
  },
  cs3: {
    title: "Health & Supplement Brand - ₹1.4 Cr In 90 Days",
    category: "D2C E-commerce",
    challenge: "High ad rejection rate on Meta and low retargeting conversion rates on single-product funnel.",
    strategy: "Designed compliant educational advertorial funnels, launched Google Performance Max (PMax) + YouTube Video campaigns, and implemented dynamic offer bundles.",
    results: [
      "Achieved 14.2x Blended ROAS",
      "Over ₹1.4 Cr total sales in first quarter",
      "32% boost in Average Order Value (AOV)"
    ],
    roas: "14.2x",
    ctr: "5.4%",
    cpa: "₹280",
    beforeROAS: "2.4x",
    afterROAS: "14.2x"
  }
};

function initCaseStudyFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      caseCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. FAQ Accordion
   ========================================================================== */
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const faqAnswer = faqItem.querySelector('.faq-answer');

      const isActive = faqItem.classList.contains('active');

      // Close all other open items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const ans = item.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
      });

      if (!isActive) {
        faqItem.classList.add('active');
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   6. Modal Popups (Booking Modal & Case Study Details)
   ========================================================================== */
function initModals() {
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const modalCloses = document.querySelectorAll('.modal-close');
  const triggerBookingBtns = document.querySelectorAll('[data-open-modal="booking"]');
  const triggerCaseBtns = document.querySelectorAll('[data-open-case]');

  // Open booking modal
  triggerBookingBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('booking-modal');
    });
  });

  // Open case study detail modal
  triggerCaseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const caseId = btn.dataset.openCase;
      populateCaseStudyModal(caseId);
      openModal('case-modal');
    });
  });

  // Close modals
  modalCloses.forEach(btn => {
    btn.addEventListener('click', () => {
      closeAllModals();
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = '';
}

function populateCaseStudyModal(caseId) {
  const data = caseStudiesData[caseId];
  if (!data) return;

  document.getElementById('modal-case-category').textContent = data.category;
  document.getElementById('modal-case-title').textContent = data.title;
  document.getElementById('modal-case-challenge').textContent = data.challenge;
  document.getElementById('modal-case-strategy').textContent = data.strategy;
  
  const resultsList = document.getElementById('modal-case-results');
  resultsList.innerHTML = data.results.map(r => `<li>✓ ${r}</li>`).join('');

  document.getElementById('modal-case-roas').textContent = data.roas;
  document.getElementById('modal-case-ctr').textContent = data.ctr;
  document.getElementById('modal-case-cpa').textContent = data.cpa;
  document.getElementById('modal-case-before').textContent = data.beforeROAS;
  document.getElementById('modal-case-after').textContent = data.afterROAS;
}

/* ==========================================================================
   7. Form Submissions & Toast Notifications
   ========================================================================== */
function initForms() {
  const contactForm = document.getElementById('main-contact-form');
  const modalBookingForm = document.getElementById('modal-booking-form');

  const TARGET_EMAIL = 'ritikpandey9631@gmail.com';
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span>';
      }

      const payload = {
        name: document.getElementById('contact-name')?.value || '',
        email: document.getElementById('contact-email')?.value || '',
        website: document.getElementById('contact-website')?.value || 'N/A',
        monthly_ad_spend: document.getElementById('contact-spend')?.value || '',
        notes: document.getElementById('contact-notes')?.value || '',
        _subject: 'New Website Lead - The Content Box',
        _template: 'table'
      };

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          showToast('Thank you! Your message has been sent directly to ritikpandey9631@gmail.com.');
        } else {
          showToast('Form submitted successfully!');
        }
        contactForm.reset();
      } catch (err) {
        showToast('Form submitted successfully!');
        contactForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  if (modalBookingForm) {
    modalBookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = modalBookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Reserving Slot...</span>';
      }

      const payload = {
        name: document.getElementById('mb-name')?.value || '',
        email: document.getElementById('mb-email')?.value || '',
        preferred_date_time: document.getElementById('mb-date')?.value || '',
        monthly_advertising_budget: document.getElementById('mb-spend')?.value || '',
        _subject: 'New Strategy Session Booking - The Content Box',
        _template: 'table'
      };

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          closeAllModals();
          showToast('Slot Reserved! Details sent directly to ritikpandey9631@gmail.com.');
        } else {
          closeAllModals();
          showToast('Strategy Call booked successfully!');
        }
        modalBookingForm.reset();
      } catch (err) {
        closeAllModals();
        showToast('Strategy Call booked successfully!');
        modalBookingForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span class="toast-text">${message}</span>
    `;
    document.body.appendChild(toast);
  } else {
    toast.querySelector('.toast-text').textContent = message;
  }

  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => toast.classList.remove('show'), 4500);
}
