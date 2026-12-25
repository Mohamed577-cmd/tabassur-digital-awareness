import { heroSignal } from '../components/visuals';
import { site } from '../data/content';

export function hero(): string {
  return `
  <section id="top" class="hero" aria-labelledby="top-title">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span class="mono" dir="ltr">TABASSUR / DIGITAL AWARENESS</span>
          <span class="eyebrow-divider" aria-hidden="true"></span>
          <span class="stamp">الوعي الرقمي</span>
        </div>

        <h1 id="top-title" class="hero-title">
          حين تُجيد الآلة الإجابة،<br />
          <span class="hero-title-accent">يبقى التمييز<br />مسؤولية الإنسان</span>
        </h1>

        <p class="hero-lead">
          منصة توعوية تستكشف علاقة العقل الواعي بالذكاء الاصطناعي: ما تتيحه هذه التقنية من فرص،
          وما تحمله من مخاطر على الهوية الرقمية والخصوصية، وكيف نتعامل معها بوعي ومسؤولية.
        </p>

        <p class="hero-research">
          مستوحاة من البحث العلمي: <strong>«${site.researchTitle}»</strong>
        </p>

        <div class="hero-actions">
          <a href="#era" class="btn btn-primary">
            <span>ابدأ القراءة</span>
            <span class="btn-arrow" aria-hidden="true">←</span>
          </a>
          <a href="#protection" class="btn btn-ghost">
            <span>دليل الحماية العشر</span>
            <span class="mono" dir="ltr">10</span>
          </a>
        </div>

        <div class="hero-facts" aria-label="محاور المنصة">
          <span>الفرص</span>
          <span class="dot" aria-hidden="true"></span>
          <span>المخاطر</span>
          <span class="dot" aria-hidden="true"></span>
          <span>الهوية الرقمية</span>
          <span class="dot" aria-hidden="true"></span>
          <span>الأخلاقيات</span>
        </div>
      </div>

      <div class="hero-media">
        ${heroSignal()}
      </div>
    </div>

    <div class="hero-bottom container">
      <span class="mono" dir="ltr">SCROLL TO EXPLORE ↓</span>
      <span class="hero-note">محتوى توعوي مستند إلى مصادر دولية موثوقة</span>
    </div>
  </section>`;
}
