/**
 * CONTANT BOX - DIGITAL MARKETING AGENCY INTERACTIVE ENGINE
 * Features: Instagram Reels Showcase, Project Detail Modals, Contact Handling, 3D Tilt
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAnimatedCounters();
  initInstagramReelsShowcase();
  initProjectModals();
  initTestimonialCarousel();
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
/* Creative Work Showcase Engine */
const CREATIVE_PROJECTS = [
  {
    id: 'proj-1',
    client: 'GlowSkin Organics',
    industry: 'E-commerce',
    title: 'D2C Skincare Scales Past ₹2.4 Cr/Mo with Creative Testing',
    desc: 'A complete overhaul of UGC creative testing, landing page conversion flow, and Advantage+ shopping budget allocation.',
    services: ['Meta Ads', 'TikTok Ads', 'Creative UGC', 'Funnel CRO'],
    thumb: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-unboxing-a-new-pair-of-shoes-43167-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-unboxing-a-new-pair-of-shoes-43167-large.mp4',
    overview: 'GlowSkin Organics faced flatlining ad performance with high CPA. We overhauled their digital acquisition strategy by building a high-volume UGC creative testing pipeline paired with conversion-optimized landing pages.',
    challenge: 'A static creative setup and a complex checkout funnel led to flatlining Meta ROAS at 1.8x, preventing aggressive budget scaling.',
    strategy: 'Engineered rapid UGC hooks demonstrating skincare application and texture. Implemented high-speed mobile checkout paths and a customized product quiz funnel.',
    results: {
      followers: { before: '18K', after: '64K' },
      reach: { before: '120K', after: '2.4M' },
      engagement: { before: '1.2%', after: '5.8%' },
      leads: { before: '300/mo', after: '2,900/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-applying-creams-and-cosmetic-lotions-43168-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-putting-essential-oils-on-hand-43169-large.mp4'
    ],
    testimonial: {
      quote: 'We went from flatlining to managing a ₹10 Lakh+ ad budget at a highly profitable ROAS in 60 days.',
      author: 'Priya Sharma',
      role: 'Founder, GlowSkin Organics'
    }
  },
  {
    id: 'proj-2',
    client: 'Acre & Arch Residences',
    industry: 'Real Estate',
    title: 'Virtual Walkthroughs Boost High-Value Property Conversions',
    desc: 'Generating high-intent home buyer leads using immersive virtual walkthrough reels and localized search campaigns.',
    services: ['Paid Meta Ads', 'Real Estate SEO', 'Qualified Lead Funnels'],
    thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-home-interior-41582-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-home-interior-41582-large.mp4',
    overview: 'Acre & Arch required a marketing model that pre-qualifies premium homebuyers digitally, minimizing low-intent site visits.',
    challenge: 'Traditional list campaigns and static photos attracted low-intent leads, leading to high CPA and inefficient agent scheduling.',
    strategy: 'Produced cinema-quality vertical walkthrough walkthroughs highlighting architecture and high-end materials. Deployed geotargeted lead qualification funnels.',
    results: {
      followers: { before: '4.2K', after: '15.8K' },
      reach: { before: '24K', after: '680K' },
      engagement: { before: '1.4%', after: '5.6%' },
      leads: { before: '38/mo', after: '290/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-kitchen-interior-in-modern-home-41588-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-modern-bathroom-interior-design-41590-large.mp4'
    ],
    testimonial: {
      quote: 'Contant Box brought in 340+ verified buyer leads in 90 days. The ROI was unmatched.',
      author: 'Rohan Khanna',
      role: 'VP Sales, Acre & Arch'
    }
  },
  {
    id: 'proj-3',
    client: 'Bistro 18',
    industry: 'Restaurant',
    title: 'Viral Culinary Content Drives Local Foot Traffic & Bookings',
    desc: 'Elevating culinary storytelling with slow-motion aesthetic reels and localized influencer collaborations.',
    services: ['Short-form Reels', 'Local Micro-influencers', 'Meta Ads Campaigns'],
    thumb: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-hot-coffee-into-a-cup-43180-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-hot-coffee-into-a-cup-43180-large.mp4',
    overview: 'Bistro 18 wanted to decrease dependency on food delivery apps and increase direct offline table bookings.',
    challenge: 'High app commission rates and local competition depressed margins. Branded online search presence was weak.',
    strategy: 'Filmed close-up, sensory chef preparation clips and promoted them via targeted local campaigns focused within 5km radius.',
    results: {
      followers: { before: '2.1K', after: '12.4K' },
      reach: { before: '8K', after: '350K' },
      engagement: { before: '0.9%', after: '7.2%' },
      leads: { before: '90/mo', after: '520/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-preparing-delicious-sushi-rolls-43171-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-pouring-wine-into-a-glass-43175-large.mp4'
    ],
    testimonial: {
      quote: 'Reservations went up by 42% in the first month alone. Truly impressive creative execution.',
      author: 'Chef Vikram',
      role: 'Founder, Bistro 18'
    }
  },
  {
    id: 'proj-4',
    client: 'The Coffee Lab',
    industry: 'Cafe',
    title: 'Barista Chronicles Establishes Daily Ritual Brand Story',
    desc: 'Developing a dedicated neighborhood following through morning coffee reels and aesthetic lifestyle videos.',
    services: ['Instagram Reels', 'UGC Creative', 'Community Management'],
    thumb: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-barista-dripping-fresh-coffee-43178-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-barista-dripping-fresh-coffee-43178-large.mp4',
    overview: 'To support a new location launch, we designed an aesthetic visual content suite establishing the cafe as a community workspace.',
    challenge: 'Low weekday morning foot traffic and minimal awareness among remote workers in adjacent neighborhoods.',
    strategy: 'Curated calming aesthetic videos of brewing, barista preparation, and work-from-cafe lifestyle vibes to attract freelancers.',
    results: {
      followers: { before: '950', after: '7.1K' },
      reach: { before: '3.2K', after: '180K' },
      engagement: { before: '1.8%', after: '8.9%' },
      leads: { before: '40/mo', after: '320/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-freshly-brewed-coffee-dripping-43177-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-steaming-latte-pour-43182-large.mp4'
    ],
    testimonial: {
      quote: 'We now have morning queues stretching outside our door. The reels captured our vibe perfectly.',
      author: 'Sarah Lin',
      role: 'Owner, The Coffee Lab'
    }
  },
  {
    id: 'proj-5',
    client: 'Apex Tech Labs',
    industry: 'Corporate',
    title: 'Inbound Talent Funnel Built Via Employer Brand Films',
    desc: 'Showcasing workspace culture, micro-documentaries, and engineer spotlight series to scale team building.',
    services: ['Corporate Branding', 'LinkedIn Lead Gen', 'Video Production'],
    thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-businesspeople-having-a-meeting-in-a-modern-office-43128-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-businesspeople-having-a-meeting-in-a-modern-office-43128-large.mp4',
    overview: 'Apex Tech Labs sought an elegant organic model to attract senior engineering talent without exorbitant agency headhunting fees.',
    challenge: 'A high density of open technical positions and low brand affinity among candidates.',
    strategy: 'Filmed developer spotlight documentaries detailing actual engineering challenges, office layouts, and team dynamics.',
    results: {
      followers: { before: '15K', after: '42K' },
      reach: { before: '45K', after: '920K' },
      engagement: { before: '0.5%', after: '3.4%' },
      leads: { before: '15/mo', after: '210/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-woman-working-remotely-on-laptop-43132-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-group-of-engineers-discussing-a-project-43138-large.mp4'
    ],
    testimonial: {
      quote: 'Recruitment spend dropped by 65% as inbound organic resumes reached record highs.',
      author: 'Elena Petrova',
      role: 'HR Director, Apex Tech'
    }
  },
  {
    id: 'proj-6',
    client: 'CodeAcademy Online',
    industry: 'Education',
    title: 'Enrollments Double Via Student Journey Video Testimonials',
    desc: 'Driving high-converting bootcamp registrations using student case studies and interactive webinar ads.',
    services: ['Conversion Funnels', 'Webinar Campaigns', 'Meta Performance Ads'],
    thumb: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    previewVideo: 'https://assets.mixkit.co/videos/preview/mixkit-student-sitting-at-a-desk-and-writing-in-a-notebook-43141-large.mp4',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-student-sitting-at-a-desk-and-writing-in-a-notebook-43141-large.mp4',
    overview: 'CodeAcademy required a system to build high brand credibility and scale enrollment for high-ticket online certification courses.',
    challenge: 'High cost per student lead and low webinar attendance rates using traditional image/static ads.',
    strategy: 'Structured case study video ads sharing graduation success stories, backed by interactive funnel lead forms.',
    results: {
      followers: { before: '12K', after: '35K' },
      reach: { before: '50K', after: '850K' },
      engagement: { before: '1.1%', after: '4.9%' },
      leads: { before: '110/mo', after: '740/mo' }
    },
    gallery: [
      'https://assets.mixkit.co/videos/preview/mixkit-students-attending-a-university-lecture-43143-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-group-of-students-studying-in-a-library-43145-large.mp4'
    ],
    testimonial: {
      quote: 'Our cost per student acquisition fell by 52%, resulting in record high bootcamp enrollment.',
      author: 'Dr. Alan Mercer',
      role: 'Dean of CodeAcademy'
    }
  }
];

function initInstagramReelsShowcase() {
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const reelsGrid = document.querySelector('.reels-grid');
  if (!reelsGrid) return;

  function renderProjects(industry = 'All') {
    reelsGrid.innerHTML = '';
    const filtered = industry === 'All' 
      ? CREATIVE_PROJECTS 
      : CREATIVE_PROJECTS.filter(p => p.industry.toLowerCase() === industry.toLowerCase());

    filtered.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'showcase-card';
      card.setAttribute('data-id', proj.id);
      
      card.innerHTML = `
        <div class="showcase-thumb-wrapper">
          <img src="${proj.thumb}" alt="${proj.title}" class="showcase-thumb-img" loading="lazy">
          <video src="${proj.previewVideo}" class="showcase-hover-video" muted loop playsinline></video>
          <div class="showcase-play-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
        <div class="showcase-body">
          <div class="showcase-meta">
            <span class="showcase-client">${proj.client}</span>
            <span class="showcase-industry-tag">${proj.industry}</span>
          </div>
          <h3 class="showcase-title">${proj.title}</h3>
          <p class="showcase-desc">${proj.desc}</p>
          <div class="showcase-services">
            ${proj.services.map(s => `<span class="service-tag">${s}</span>`).join('')}
          </div>
          <button class="btn btn-primary btn-sm showcase-view-btn" style="width: 100%; margin-top: 1rem;">
            <span>View Case Study</span>
          </button>
        </div>
      `;

      // Autoplay muted video on hover (desktop only)
      const wrapper = card.querySelector('.showcase-thumb-wrapper');
      const video = card.querySelector('.showcase-hover-video');
      if (wrapper && video) {
        wrapper.addEventListener('mouseenter', () => {
          if (window.innerWidth > 992) {
            video.play().catch(err => console.log('Autoplay deferred:', err));
          }
        });
        wrapper.addEventListener('mouseleave', () => {
          if (window.innerWidth > 992) {
            video.pause();
            video.currentTime = 0;
          }
        });
      }

      card.addEventListener('click', () => openProjectDetail(proj));
      reelsGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const ind = btn.getAttribute('data-filter');
      renderProjects(ind);
    });
  });

  renderProjects('All');
}

function openProjectDetail(proj) {
  const modalOverlay = document.getElementById('projectModalOverlay');
  const modalContent = document.getElementById('projectModalContent');
  if (!modalOverlay || !modalContent) return;

  modalContent.innerHTML = `
    <div class="modal-detail-wrapper">
      <!-- Immersive Video Hero -->
      <div class="modal-hero-wrapper" style="position: relative; overflow: hidden; border-radius: var(--radius-md); margin-bottom: 2rem; background: #000;">
        <video src="${proj.heroVideo}" autoplay loop muted playsinline style="width: 100%; height: 350px; object-fit: cover; opacity: 0.85; display: block;"></video>
        <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(15,23,42,0) 50%, rgba(15,23,42,0.9) 100%);"></div>
        <div style="position: absolute; bottom: 1.5rem; left: 1.5rem; right: 1.5rem; z-index: 2;">
          <span style="background: var(--primary); color: var(--white); padding: 0.35rem 0.85rem; border-radius: var(--radius-pill); font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">${proj.industry}</span>
          <h2 style="font-size: 2rem; color: var(--white); font-weight: 800; margin-top: 0.5rem; line-height: 1.2;">${proj.client}</h2>
        </div>
      </div>

      <!-- Core Content Grid -->
      <div class="modal-grid-layout" style="display: grid; grid-template-columns: 1.8fr 1.2fr; gap: 2.5rem; margin-bottom: 2.5rem;">
        <!-- Left: Case Study Details -->
        <div class="modal-narrative">
          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--dark-900); margin-bottom: 0.75rem;">Project Overview</h3>
            <p style="color: var(--slate-600); line-height: 1.7; font-size: 0.95rem;">${proj.overview}</p>
          </div>

          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--dark-900); margin-bottom: 0.75rem;">Client Challenge</h3>
            <p style="color: var(--slate-600); line-height: 1.7; font-size: 0.95rem;">${proj.challenge}</p>
          </div>

          <div style="margin-bottom: 2rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--dark-900); margin-bottom: 0.75rem;">Marketing Strategy & Execution</h3>
            <p style="color: var(--slate-600); line-height: 1.7; font-size: 0.95rem;">${proj.strategy}</p>
          </div>

          <!-- Content Gallery -->
          <div>
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--dark-900); margin-bottom: 1rem;">Social Media Content Gallery</h3>
            <div class="modal-gallery-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
              ${proj.gallery.map(vUrl => `
                <div style="position: relative; border-radius: var(--radius-md); overflow: hidden; background: #000; padding-top: 133%;">
                  <video src="${vUrl}" autoplay loop muted playsinline style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;"></video>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right: Results Dashboard, Testimonials -->
        <div class="modal-sidebar">
          <!-- Services Delivered -->
          <div style="background: var(--slate-50); border: 1px solid var(--slate-200); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
            <h4 style="font-size: 0.95rem; color: var(--dark-900); margin-bottom: 0.75rem; font-weight: 700;">Services Delivered</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${proj.services.map(s => `<span style="background: var(--white); border: 1px solid var(--slate-200); padding: 0.35rem 0.65rem; border-radius: var(--radius-sm); font-size: 0.8rem; font-weight: 600; color: var(--dark-800);">${s}</span>`).join('')}
            </div>
          </div>

          <!-- Campaign Performance -->
          <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #bae6fd; padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
            <h4 style="font-size: 1rem; color: #0369a1; margin-bottom: 1.25rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;">Campaign Performance</h4>
            
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <div style="background: var(--white); border: 1px solid rgba(186,230,253,0.5); padding: 0.75rem 1rem; border-radius: var(--radius-sm);">
                <span style="display: block; font-size: 0.7rem; font-weight: 700; color: #0369a1; text-transform: uppercase; margin-bottom: 0.15rem;">Followers Growth</span>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 1rem; font-weight: 800; color: var(--dark-900);">
                  <span style="color: var(--slate-400); font-weight: 500;">${proj.results.followers.before}</span>
                  <span style="color: #0284c7;">&rarr; ${proj.results.followers.after}</span>
                </div>
              </div>

              <div style="background: var(--white); border: 1px solid rgba(186,230,253,0.5); padding: 0.75rem 1rem; border-radius: var(--radius-sm);">
                <span style="display: block; font-size: 0.7rem; font-weight: 700; color: #0369a1; text-transform: uppercase; margin-bottom: 0.15rem;">Monthly Reach</span>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 1rem; font-weight: 800; color: var(--dark-900);">
                  <span style="color: var(--slate-400); font-weight: 500;">${proj.results.reach.before}</span>
                  <span style="color: #0284c7;">&rarr; ${proj.results.reach.after}</span>
                </div>
              </div>

              <div style="background: var(--white); border: 1px solid rgba(186,230,253,0.5); padding: 0.75rem 1rem; border-radius: var(--radius-sm);">
                <span style="display: block; font-size: 0.7rem; font-weight: 700; color: #0369a1; text-transform: uppercase; margin-bottom: 0.15rem;">Engagement Rate</span>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 1rem; font-weight: 800; color: var(--dark-900);">
                  <span style="color: var(--slate-400); font-weight: 500;">${proj.results.engagement.before}</span>
                  <span style="color: #0284c7;">&rarr; ${proj.results.engagement.after}</span>
                </div>
              </div>

              <div style="background: var(--white); border: 1px solid rgba(186,230,253,0.5); padding: 0.75rem 1rem; border-radius: var(--radius-sm);">
                <span style="display: block; font-size: 0.7rem; font-weight: 700; color: #0369a1; text-transform: uppercase; margin-bottom: 0.15rem;">Monthly Leads</span>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 1rem; font-weight: 800; color: var(--dark-900);">
                  <span style="color: var(--slate-400); font-weight: 500;">${proj.results.leads.before}</span>
                  <span style="color: #0284c7;">&rarr; ${proj.results.leads.after}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Client Testimonial -->
          <blockquote style="border-left: 4px solid var(--primary); padding-left: 1rem; font-style: italic; color: var(--dark-700); font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.5rem;">
            "${proj.testimonial.quote}"
            <cite style="display: block; margin-top: 0.5rem; font-weight: 700; font-style: normal; color: var(--dark-900); font-size: 0.8rem;">— ${proj.testimonial.author}, ${proj.testimonial.role}</cite>
          </blockquote>
        </div>
      </div>

      <!-- Immersive CTA -->
      <div style="background: var(--dark-900); color: var(--white); padding: 2rem; border-radius: var(--radius-md); text-align: center; margin-top: 1.5rem;">
        <h4 style="font-size: 1.25rem; font-weight: 700; color: var(--white); margin-bottom: 0.5rem;">Want Similar Results for Your Brand?</h4>
        <p style="color: var(--slate-400); margin-bottom: 1.5rem; font-size: 0.9rem;">Book a free strategy audit with our growth experts. We will map out a customized marketing road map.</p>
        <a href="#contact" class="btn btn-primary btn-lg" style="display: inline-flex; width: auto; text-decoration: none;" onclick="closeAllModals();">
          <span>Book A Free Strategy Audit</span>
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left: 0.5rem;">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function initProjectModals() {
  // Retained as a dummy function to prevent call exceptions in DOMContentLoaded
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

/* Testimonial Carousel Logic */
function initTestimonialCarousel() {
  const track = document.querySelector('.testimonials-carousel-track');
  const prevBtn = document.querySelector('.carousel-arrow.prev-btn');
  const nextBtn = document.querySelector('.carousel-arrow.next-btn');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (!track) return;

  const cards = Array.from(track.children);
  if (cards.length === 0) return;

  let currentIndex = 0;

  function getCardsPerView() {
    if (window.innerWidth <= 992) return 1;
    return 2;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - getCardsPerView());
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('div');
      dot.className = `carousel-dot ${i === currentIndex ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = maxIdx;
    if (currentIndex < 0) currentIndex = 0;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 24; // 1.5rem
    const offset = currentIndex * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;

    const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  /* Automatic Auto-Play Logic */
  let autoplayTimer = null;

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
      updateCarousel();
    }, 3500); // Slides every 3.5 seconds
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = currentIndex > 0 ? currentIndex - 1 : getMaxIndex();
      updateCarousel();
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
      updateCarousel();
      startAutoplay();
    });
  }

  // Pause autoplay when user hovers over the carousel, resume on leave
  const wrapper = document.querySelector('.testimonials-carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);
  }

  window.addEventListener('resize', () => {
    createDots();
    updateCarousel();
  });

  createDots();
  updateCarousel();
  startAutoplay();
}


