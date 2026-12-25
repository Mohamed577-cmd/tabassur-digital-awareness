import { references, site } from '../data/content';

export function conclusion(): string {
  const refs = references
    .map(
      (r) => `
      <li class="ref-item reveal">
        <span class="ref-num mono" dir="ltr">[${r.id}]</span>
        <div>
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="ref-link">
            <span class="ref-author">${r.author}</span>
            <span class="ref-title" dir="auto">${r.title}</span>
          </a>
          <span class="ref-detail">${r.detail}</span>
        </div>
      </li>`
    )
    .join('');

  const supervisors = site.supervisors
    .map(
      (s) => `
      <li><span class="credit-role">${s.role}</span><span class="credit-name">${s.name}</span></li>`
    )
    .join('');

  return `
  <section id="conclusion" class="section conclusion" aria-labelledby="conclusion-title">
    <div class="conclusion-glow" aria-hidden="true"></div>
    <div class="container conclusion-inner">
      <div class="conclusion-meta reveal">
        <span class="mono" dir="ltr">08 / CONCLUSION</span>
        <span class="stamp">الخلاصة</span>
      </div>
      <h2 id="conclusion-title" class="conclusion-title reveal">
        التقنية تمنحنا الأدوات…<br /><span>والوعي يمنحنا البوصلة</span>
      </h2>
      <p class="conclusion-text reveal">
        لا يضمن تطوّر الذكاء الاصطناعي وحده مستقبلًا أفضل، كما لا يلغي الخطرُ قيمتَه.
        ما يحدّد الأثر في النهاية هو طريقة استخدامنا له: قدرتنا على التحقق، واستعدادنا لحماية خصوصيتنا
        وخصوصية الآخرين، وإصرارنا على أن يبقى العقل الواعي هو صاحب القرار.
      </p>
      <div class="conclusion-signature mono reveal" dir="ltr">
        HUMAN OVERSIGHT · VERIFICATION · RESPONSIBILITY
      </div>
    </div>
  </section>

  <section id="references" class="section references" aria-labelledby="references-title">
    <div class="container references-layout">
      <header class="references-head reveal">
        <span class="mono" dir="ltr">SOURCES / REFERENCES</span>
        <h2 id="references-title">مصادر موثوقة</h2>
        <p>مراجع مختارة من مؤسسات دولية وأبحاث أكاديمية، استُخدمت للتحقق من المعلومات الواردة في هذه المنصة.</p>
      </header>
      <ol class="references-list">${refs}</ol>
    </div>
  </section>

  <section id="credits" class="section credits" aria-labelledby="credits-title">
    <div class="container credits-layout">
      <header class="credits-head reveal">
        <span class="mono" dir="ltr">PROJECT CREDITS</span>
        <h2 id="credits-title">بيانات المشروع</h2>
        <p class="credits-research">البحث العلمي: <strong>«${site.researchTitle}»</strong></p>
      </header>

      <div class="credits-grid">
        <div class="credit-card credit-primary reveal">
          <span class="credit-label">إعداد الطالب</span>
          <strong class="credit-value">${site.student}</strong>
          <span class="credit-label credit-label-second">المدرسة</span>
          <strong class="credit-value">${site.school}</strong>
        </div>
        <div class="credit-card reveal">
          <span class="credit-label">تحت إشراف</span>
          <ul class="supervisors">${supervisors}</ul>
        </div>
      </div>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-wordmark">${site.brand}</span>
        <span class="footer-sub">${site.subtitle}</span>
      </div>
      <div class="footer-credits">
        <span>إعداد الطالب: ${site.student} — ${site.school}</span>
        <span>تحت إشراف: ${site.supervisors.map((s) => `${s.role}: ${s.name}`).join(' · ')}</span>
      </div>
      <a href="#top" class="footer-top">
        <span>العودة إلى الأعلى</span>
        <span aria-hidden="true">↑</span>
      </a>
    </div>
  </footer>`;
}
