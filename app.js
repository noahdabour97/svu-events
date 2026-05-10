/* ========================================
   SVU Events — Shared JavaScript
   ======================================== */

// ── DATA ─────────────────────────────────
const EVENTS = [
  {
    id: 1,
    title: "مهرجان الثقافات العالمية",
    category: "culture",
    catLabel: "ثقافة",
    date: "2025-09-15",
    dateLabel: "15 سبتمبر 2025",
    time: "4:00 مساءً",
    location: "القاعة الكبرى – الحرم الرئيسي",
    desc: "احتفالية سنوية تجمع الطلاب من مختلف الجنسيات لعرض ثقافاتهم وتراثهم عبر العروض الفنية والمعارض.",
    img: "https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600&q=80",
    featured: true
  },
  {
    id: 2,
    title: "بطولة كرة القدم الجامعية",
    category: "sport",
    catLabel: "رياضة",
    date: "2025-09-20",
    dateLabel: "20 سبتمبر 2025",
    time: "3:00 مساءً",
    location: "الملعب الرياضي الجامعي",
    desc: "منافسة رياضية سنوية بين أقسام الجامعة، تُحيي روح الفريق والمنافسة الشريفة.",
    img: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&q=80",
    featured: true
  },
  {
    id: 3,
    title: "حفل الموسيقى الكلاسيكية",
    category: "music",
    catLabel: "موسيقى",
    date: "2025-09-25",
    dateLabel: "25 سبتمبر 2025",
    time: "7:30 مساءً",
    location: "المسرح الجامعي",
    desc: "أمسية موسيقية راقية تقدمها فرقة SVU الموسيقية بأعمال من التراث الكلاسيكي والعربي الأصيل.",
    img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&q=80",
    featured: true
  },
  {
    id: 4,
    title: "يوم العائلة الجامعي",
    category: "family",
    catLabel: "عائلي",
    date: "2025-10-05",
    dateLabel: "5 أكتوبر 2025",
    time: "10:00 صباحاً",
    location: "الحديقة المركزية",
    desc: "يوم مفتوح لأهالي الطلاب لاكتشاف الحرم الجامعي والتعرف على البيئة الأكاديمية.",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    featured: false
  },
  {
    id: 5,
    title: "هاكاثون التكنولوجيا والابتكار",
    category: "tech",
    catLabel: "تقنية",
    date: "2025-10-12",
    dateLabel: "12 أكتوبر 2025",
    time: "9:00 صباحاً",
    location: "مختبر الحوسبة – مبنى B",
    desc: "48 ساعة من الإبداع والبرمجة، فرصة ذهبية لتحويل أفكارك إلى منتجات حقيقية.",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    featured: false
  },
  {
    id: 6,
    title: "معرض الفنون والتصميم",
    category: "art",
    catLabel: "فنون",
    date: "2025-10-20",
    dateLabel: "20 أكتوبر 2025",
    time: "11:00 صباحاً",
    location: "قاعة العروض الفنية",
    desc: "معرض سنوي لأعمال طلاب قسم الفنون والتصميم الجرافيكي بإشراف نخبة من الأساتذة.",
    img: "https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=600&q=80",
    featured: false
  }
];

const CAT_COLORS = {
  culture: 'cat-culture',
  sport:   'cat-sport',
  music:   'cat-music',
  family:  'cat-family',
  tech:    'cat-tech',
  art:     'cat-art'
};

// ── EVENT CARD BUILDER ───────────────────
function buildCard(ev, compact = false) {
  return `
    <div class="event-card" data-cat="${ev.category}" data-date="${ev.date}">
      <div class="card-img-wrap">
        <img src="${ev.img}" alt="${ev.title}" loading="lazy">
        <span class="cat-badge ${CAT_COLORS[ev.category]}">${ev.catLabel}</span>
      </div>
      <div class="card-body">
        <h5 class="card-title">${ev.title}</h5>
        <div class="event-meta">
          <i class="bi bi-calendar3"></i>${ev.dateLabel} &nbsp;|&nbsp;
          <i class="bi bi-clock"></i>${ev.time}<br>
          <i class="bi bi-geo-alt"></i>${ev.location}
        </div>
        ${compact ? '' : `<p class="card-text">${ev.desc}</p>`}
        <div class="card-footer-btn">
          <a href="event.html?id=${ev.id}" class="btn btn-svu btn-sm w-100">التفاصيل</a>
        </div>
      </div>
    </div>`;
}

// ── SLIDER ───────────────────────────────
function initSlider(trackId, dotsId) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  if (!track || !dotsContainer) return;
  const items = track.querySelectorAll('.slide-item');
  let current = 0;

  dotsContainer.innerHTML = '';
  items.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'slider-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i);
    dotsContainer.appendChild(d);
  });

  function goTo(i) {
    current = i;
    items[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    dotsContainer.querySelectorAll('.slider-dot').forEach((d, j) => d.classList.toggle('active', j === i));
  }

  const prev = document.getElementById(trackId + '-prev');
  const next = document.getElementById(trackId + '-next');
  if (prev) prev.onclick = () => goTo(Math.max(0, current - 1));
  if (next) next.onclick = () => goTo(Math.min(items.length - 1, current + 1));

  // Auto-advance
  setInterval(() => goTo((current + 1) % items.length), 5000);
}

// ── CONTACT FORM VALIDATION ─────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    const alertBox = document.getElementById('formAlert');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      showAlert(alertBox, 'danger', '<i class="bi bi-exclamation-circle ms-2"></i> يرجى ملء جميع الحقول المطلوبة.');
      return;
    }
    if (!emailRegex.test(email)) {
      showAlert(alertBox, 'danger', '<i class="bi bi-exclamation-circle ms-2"></i> صيغة البريد الإلكتروني غير صحيحة.');
      return;
    }
    showAlert(alertBox, 'success', `<i class="bi bi-check-circle ms-2"></i> شكراً ${name}! تم إرسال رسالتك بنجاح وسنرد عليك قريباً.`);
    form.reset();
  });
}

function showAlert(el, type, html) {
  el.className = `alert alert-${type} fade-in-up`;
  el.innerHTML = html;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 5000);
}

// ── FILTER ───────────────────────────────
function initFilter(containerId, badgesId) {
  const container = document.getElementById(containerId);
  const badges = document.getElementById(badgesId);
  if (!container || !badges) return;

  // Date filter
  const dateInput = document.getElementById('dateFilter');
  const locationInput = document.getElementById('locationFilter');

  badges.querySelectorAll('.filter-badge').forEach(b => {
    b.addEventListener('click', function () {
      badges.querySelectorAll('.filter-badge').forEach(x => x.classList.remove('active'));
      this.classList.add('active');
      filterCards();
    });
  });

  if (dateInput) dateInput.addEventListener('input', filterCards);
  if (locationInput) locationInput.addEventListener('input', filterCards);

  function filterCards() {
    const activeBadge = badges.querySelector('.filter-badge.active');
    const cat = activeBadge ? activeBadge.dataset.cat : 'all';
    const date = dateInput ? dateInput.value : '';
    const loc  = locationInput ? locationInput.value.toLowerCase() : '';

    container.querySelectorAll('.event-card').forEach(card => {
      const matchCat  = cat === 'all' || card.dataset.cat === cat;
      const matchDate = !date || card.dataset.date === date;
      const matchLoc  = !loc  || card.querySelector('.event-meta').textContent.toLowerCase().includes(loc);
      card.closest('.col, [class*="col-"]').style.display = (matchCat && matchDate && matchLoc) ? '' : 'none';
    });
  }
}

// ── SHARED NAVBAR ACTIVE STATE ───────────
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
  initContactForm();
});
