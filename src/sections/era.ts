import { sectionHeader, sectionOpen } from '../components/ui';
import { timeline } from '../data/content';

export function era(): string {
  const items = timeline
    .map(
      (item) => `
      <li class="timeline-item reveal">
        <div class="timeline-year mono" dir="ltr">${item.year}</div>
        <div class="timeline-body">
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-text">${item.body} <a class="source-ref mono" dir="ltr" href="#references">${item.source}</a></p>
        </div>
      </li>`
    )
    .join('');

  return `${sectionOpen('era', 'section-era')}
    <div class="container">
      ${sectionHeader({
        id: 'era',
        code: '01',
        latin: 'THE AI ERA',
        stamp: 'السياق التاريخي',
        title: 'من فكرة أكاديمية إلى بنية يومية',
        lead: 'لم يصل الذكاء الاصطناعي فجأة؛ فهو مسار بحثي طويل تحوّل تدريجيًا من تساؤلات نظرية إلى أنظمة تشارك في تفاصيل الحياة اليومية. يوضّح هذا المسار أن التقنية نتاجٌ لقرارات علمية واجتماعية، لا قوةً خارجة عن إرادة الإنسان.',
      })}

      <ol class="timeline">${items}</ol>

      <div class="era-note reveal">
        <span class="era-note-label stamp">ملاحظة توعوية</span>
        <p>تعمل أنظمة الذكاء الاصطناعي اليوم في البحث، والترجمة، والمهام المكتبية، والدعم الطبي المساند؛ غير أن سرعة الانتشار لا تعني جاهزية الاستخدام، ولا تُغني عن فهم حدود النموذج ومسؤولية من يوجّهه.</p>
      </div>
    </div>
  </section>`;
}
