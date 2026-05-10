/* ========================================
   Shared layout fragments
   ======================================== */
const SVU_LOGO = 'https://i.imgur.com/wqDXgrQ.png'; // fallback placeholder

function renderNavbar(activePage) {
  return `
<nav class="navbar navbar-expand-lg svu-navbar">
  <div class="container">
    <a class="navbar-brand" href="index.html">
      <img src="logo.jpg" alt="SVU" class="brand-logo" onerror="this.src='https://placehold.co/48x48/1a3a6b/c9a227?text=SVU'">
      <div>
        <div class="brand-text">دليل فعاليات الجامعة</div>
        <div class="brand-sub">الجامعة الافتراضية السورية</div>
      </div>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item"><a class="nav-link ${activePage==='index'?'active':''}" href="index.html"><i class="bi bi-house-door ms-1"></i> الرئيسية</a></li>
        <li class="nav-item"><a class="nav-link ${activePage==='events'?'active':''}" href="events.html"><i class="bi bi-calendar-event ms-1"></i> الفعاليات</a></li>
        <li class="nav-item"><a class="nav-link ${activePage==='about'?'active':''}" href="about.html"><i class="bi bi-info-circle ms-1"></i> عن الدليل</a></li>
        <li class="nav-item"><a class="nav-link ${activePage==='contact'?'active':''}" href="contact.html"><i class="bi bi-envelope ms-1"></i> اتصل بنا</a></li>
      </ul>
    </div>
  </div>
</nav>`;
}

function renderFooter() {
  return `
<footer class="svu-footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4 col-md-6">
        <img src="logo.jpg" alt="SVU" class="footer-logo" onerror="this.src='https://placehold.co/60x60/1a3a6b/c9a227?text=SVU'">
        <h5>دليل فعاليات الجامعة</h5>
        <p style="font-size:.9rem;color:rgba(255,255,255,.6)">منصتك الشاملة لمتابعة كل فعاليات الجامعة الافتراضية السورية — ثقافة، رياضة، موسيقى وأكثر.</p>
        <div class="social-icons mt-3">
          <a href="#"><i class="bi bi-facebook"></i></a>
          <a href="#"><i class="bi bi-twitter-x"></i></a>
          <a href="#"><i class="bi bi-instagram"></i></a>
          <a href="#"><i class="bi bi-youtube"></i></a>
        </div>
      </div>
      <div class="col-lg-2 col-md-6">
        <h5>روابط سريعة</h5>
        <ul>
          <li><a href="index.html">الرئيسية</a></li>
          <li><a href="events.html">كل الفعاليات</a></li>
          <li><a href="about.html">عن الدليل</a></li>
          <li><a href="contact.html">اتصل بنا</a></li>
        </ul>
      </div>
      <div class="col-lg-3 col-md-6">
        <h5>التصنيفات</h5>
        <ul>
          <li><a href="events.html">🎭 ثقافة وفنون</a></li>
          <li><a href="events.html">⚽ رياضة</a></li>
          <li><a href="events.html">🎵 موسيقى</a></li>
          <li><a href="events.html">👨‍👩‍👧 فعاليات عائلية</a></li>
          <li><a href="events.html">💻 تقنية وابتكار</a></li>
        </ul>
      </div>
      <div class="col-lg-3 col-md-6">
        <h5>تواصل معنا</h5>
        <ul>
          <li><i class="bi bi-envelope text-warning ms-1"></i> events@svu.edu.sy</li>
          <li><i class="bi bi-telephone text-warning ms-1"></i> +963 11 123 4567</li>
          <li><i class="bi bi-geo-alt text-warning ms-1"></i> دمشق، سوريا</li>
        </ul>
      </div>
    </div>
    <hr class="footer-divider">
    <p class="copy">© 2025 الجامعة الافتراضية السورية — جميع الحقوق محفوظة</p>
  </div>
</footer>`;
}
