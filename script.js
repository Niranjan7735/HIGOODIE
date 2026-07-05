const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

toggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

const menus = document.querySelectorAll('.mega-menu');
document.querySelectorAll('[data-menu]').forEach((button) => {
  button.addEventListener('mouseenter', () => {
    menus.forEach((menu) => menu.classList.remove('open'));
    document.getElementById(button.dataset.menu).classList.add('open');
  });
  button.addEventListener('focus', () => {
    menus.forEach((menu) => menu.classList.remove('open'));
    document.getElementById(button.dataset.menu).classList.add('open');
  });
});

document.querySelector('.site-header').addEventListener('mouseleave', () => {
  menus.forEach((menu) => menu.classList.remove('open'));
});

document.querySelectorAll('.accordion button').forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('open');
    button.nextElementSibling.classList.toggle('open');
  });
});

const tabData = {
  agencies: {
    text: 'Deliver measurable AI search results for multiple clients with multi-domain dashboards, white-label reporting, and automated research workflows.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_agencies_3x-2120x1079.webp',
    alt: 'Agencies'
  },
  travel: {
    text: 'Own AI travel discovery where billions plan trips, compare destinations, and book experiences through ChatGPT and Gemini.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_travel_hospitality_3x-2120x1078.webp',
    alt: 'Travel and Hospitality'
  },
  fintech: {
    text: 'Build trust and authority in AI search with compliance-ready optimization, accurate financial information, and credible brand positioning.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_fintech_3x-2120x1078.webp',
    alt: 'Fintech'
  },
  enterprise: {
    text: 'Scale AEO across thousands of pages with enterprise-grade security, SOC 2 compliance, and the advanced controls global brands require.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_enterprise_3x-2120x1078.webp',
    alt: 'Enterprise'
  },
  saas: {
    text: 'Capture high-intent B2B buyers researching solutions through AI search and position your product as the clear answer to their prompts.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_saas_3x-2120x1079.webp',
    alt: 'SaaS'
  },
  commerce: {
    text: 'Optimize product visibility at scale across AI shopping agents and ensure your catalog dominates where customers discover and compare products.',
    image: 'https://higoodie.com/wp-content/uploads/2026/04/usecases_commerce_3x-2120x1079.webp',
    alt: 'Commerce and Retail'
  }
};

document.querySelectorAll('.tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.tabs .active').classList.remove('active');
    button.classList.add('active');
    const data = tabData[button.dataset.tab];
    document.getElementById('tabText').textContent = data.text;
    const image = document.getElementById('tabImage');
    image.src = data.image;
    image.alt = data.alt;
  });
});

const words = ['Growth', 'Revenue', 'Visibility'];
const wordNode = document.querySelector('.rotating-word');
let wordIndex = 0;
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  wordNode.textContent = words[wordIndex];
}, 1700);

const counters = document.querySelectorAll('[data-count]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = 'true';
    const end = Number(entry.target.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 1000, 1);
      const value = Math.floor(end * progress);
      entry.target.textContent = entry.target.dataset.suffix === 'x' ? (value / 10).toFixed(1) : value;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.4 });

counters.forEach((counter) => observer.observe(counter));
