/**
 * CONTANT BOX - DIGITAL MARKETING AGENCY INTERACTIVE ENGINE
 * Features: Instagram Reels Showcase, Project Detail Modals, Contact Handling, 3D Tilt
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAnimatedCounters();
  initInstagramReelsShowcase();
  initProjectModals();
  initContactForm();
  init3DTiltEffect();
  initSmoothScroll();
});

/* Navigation & Header Logic */
function initNavigation() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

/* Animated Counters (Intersection Observer) */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.counter-number[data-target]');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetStr = el.getAttribute('data-target');
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const targetVal = parseFloat(targetStr);

        let current = 0;
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeProgress = 1 - (1 - progress) * (1 - progress);
          current = Math.floor(easeProgress * targetVal);

          el.textContent = `${prefix}${current.toLocaleString()}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = `${prefix}${targetStr}${suffix}`;
          }
        }

        requestAnimationFrame(updateCounter);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  counterElements.forEach(el => observer.observe(el));
}

/* Instagram Reels & Video Showcase Engine */
const INSTAGRAM_REELS = [
  {
    id: 'reel-1',
    category: 'Instagram Reels',
    title: '5 Viral Hook Formula for D2C Brands',
    handle: '@contantbox',
    views: '420K Views',
    likes: '28.4K',
    thumb: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    igUrl: 'https://instagram.com/'
  },
  {
    id: 'reel-2',
    category: 'Meta Ads Creatives',
    title: 'High-Converting UGC Ad Teardown',
    handle: '@contantbox',
    views: '280K Views',
    likes: '19.1K',
    thumb: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    igUrl: 'https://instagram.com/'
  },
  {
    id: 'reel-3',
    category: 'Influencer Campaigns',
    title: 'Creator Collab Strategy Breakdown',
    handle: '@contantbox',
    views: '510K Views',
    likes: '34.8K',
    thumb: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    igUrl: 'https://instagram.com/'
  },
  {
    id: 'reel-4',
    category: 'Brand Films',
    title: 'Luxury Product Aesthetic Video Edit',
    handle: '@contantbox',
    views: '360K Views',
    likes: '22.5K',
    thumb: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
    igUrl: 'https://instagram.com/'
  }
];

function initInstagramReelsShowcase() {
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const reelsGrid = document.querySelector('.reels-grid');
  if (!reelsGrid) return;

  function renderReels(category = 'All') {
    reelsGrid.innerHTML = '';
    const filtered = category === 'All' 
      ? INSTAGRAM_REELS 
      : INSTAGRAM_REELS.filter(r => r.category.toLowerCase() === category.toLowerCase());

    filtered.forEach(reel => {
      const card = document.createElement('div');
      card.className = 'reel-card';
      card.setAttribute('data-id', reel.id);
      card.innerHTML = `
        <div class="reel-thumb-wrapper">
          <img src="${reel.thumb}" alt="${reel.title}" class="reel-thumb-img" loading="lazy">
          <div class="reel-overlay-gradient">
            <div class="reel-top-bar">
              <span class="reel-ig-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Reels</span>
              </span>
              <span class="reel-views-badge">👁️ ${reel.views}</span>
            </div>
            <div class="reel-play-center">
              <div class="reel-play-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
            <div class="reel-bottom-info">
              <h4>${reel.title}</h4>
              <p>${reel.handle} • ❤️ ${reel.likes}</p>
            </div>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openReelModal(reel));
      reelsGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      renderReels(cat);
    });
  });

  renderReels('All');
}

function openReelModal(reel) {
  const overlay = document.getElementById('videoModalOverlay');
  const titleEl = document.getElementById('videoModalTitle');
  const descEl = document.getElementById('videoModalDesc');
  const iframeEl = document.getElementById('videoModalIframe');

  if (!overlay) return;

  titleEl.textContent = `${reel.title} (${reel.handle})`;
  descEl.textContent = `${reel.category} • ${reel.views} • ${reel.likes} Likes`;
  iframeEl.src = reel.videoUrl;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* Project Detail Modal */
const PROJECT_DETAILS = {
  'proj-1': {
    title: 'D2C Skincare Scale - 14.2x ROAS',
    client: 'GlowSkin Organics',
    industry: 'E-commerce / D2C',
    services: 'Meta Ads, Creative Strategy, CRO',
    results: '₹2.4 Cr Monthly Revenue',
    problem: 'High customer acquisition costs (CAC) and stagnant 2.1x ROAS on existing ad setups.',
    strategy: 'Implemented UGC creative testing machine, funnel landing page redesign, and Advantage+ shopping budget allocation.',
    metrics: [
      { label: 'ROAS', val: '14.2x' },
      { label: 'CAC Reduction', val: '-48%' },
      { label: 'Orders', val: '45,000+' }
    ],
    testimonial: '"Contant Box turned our ad spend from a money pit into our primary revenue driver within 60 days." — CEO, GlowSkin'
  },
  'proj-2': {
    title: 'Real Estate Leads - 340+ Qualified Buyers',
    client: 'Skyline Luxury Towers',
    industry: 'Real Estate / Luxury',
    services: 'Google Search Ads, Performance Max, Landing Page',
    results: '₹45 Cr Property Sales',
    problem: 'Poor quality lead forms with zero intent and high cost per lead.',
    strategy: 'Built multi-step qualifying quiz lander and targeted high net worth search keywords with strict geographic fencing.',
    metrics: [
      { label: 'Verified Leads', val: '340+' },
      { label: 'CPA', val: '₹850' },
      { label: 'Conversion Rate', val: '7.8%' }
    ],
    testimonial: '"The lead quality delivered by Contant Box is unmatched in the real estate industry." — Sales Director'
  }
};

function initProjectModals() {
  const projectCards = document.querySelectorAll('[data-project-id]');
  const modalOverlay = document.getElementById('projectModalOverlay');
  const modalContent = document.getElementById('projectModalContent');

  if (!projectCards.length || !modalOverlay) return;

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = card.getAttribute('data-project-id');
      const details = PROJECT_DETAILS[projId] || PROJECT_DETAILS['proj-1'];

      modalContent.innerHTML = `
        <span class="project-client-name">${details.client} • ${details.industry}</span>
        <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--dark-900);">${details.title}</h2>
        
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem;">
          <span class="service-stat-tag">${details.services}</span>
        </div>

        <div style="background: var(--slate-50); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2rem; border: 1px solid var(--slate-200);">
          <h4 style="margin-bottom: 0.5rem; color: var(--primary);">Key Impact & Results</h4>
          <p style="font-size: 1.25rem; font-weight: 700; color: var(--dark-900);">${details.results}</p>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.15rem; margin-bottom: 0.5rem;">The Challenge</h3>
          <p>${details.problem}</p>
        </div>

        <div style="margin-bottom: 2rem;">
          <h3 style="font-size: 1.15rem; margin-bottom: 0.5rem;">Marketing Strategy & Execution</h3>
          <p>${details.strategy}</p>
        </div>

        <div class="project-results-grid" style="margin-bottom: 2rem;">
          ${details.metrics.map(m => `
            <div class="project-stat-item">
              <div class="project-stat-val">${m.val}</div>
              <div class="project-stat-lbl">${m.label}</div>
            </div>
          `).join('')}
        </div>

        <blockquote style="border-left: 4px solid var(--primary); padding-left: 1rem; font-style: italic; color: var(--dark-800); margin-bottom: 2rem;">
          ${details.testimonial}
        </blockquote>

        <a href="#contact" class="btn btn-primary btn-lg" style="width: 100%;" onclick="closeAllModals();">
          <span>Get In Touch For Your Brand</span>
        </a>
      `;

      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
}

/* Contact Form */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.innerHTML = `
      <div style="text-align: center; padding: 2rem 0;">
        <div style="width: 70px; height: 70px; border-radius: 50%; background: #10b981; color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; font-size: 2rem;">✓</div>
        <h2 style="font-size: 2rem; margin-bottom: 0.75rem; color: var(--dark-900);">Message Sent!</h2>
        <p style="font-size: 1.1rem; color: var(--slate-600); margin-bottom: 2rem;">Thank you! Our growth team will reach out via WhatsApp & Email within 2 hours.</p>
      </div>
    `;
  });
}

function closeAllModals() {
  const overlays = document.querySelectorAll('.modal-overlay');
  const iframeEl = document.getElementById('videoModalIframe');
  if (iframeEl) iframeEl.src = '';

  overlays.forEach(o => o.classList.remove('active'));
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay') || e.target.closest('.modal-close-btn')) {
    closeAllModals();
  }
});

/* Interactive 3D Card Tilt */
function init3DTiltEffect() {
  const cards = document.querySelectorAll('.service-glass-card, .project-card, .why-us-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* Smooth Hash Scroll */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
