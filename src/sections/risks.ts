import { sectionHeader, sectionOpen } from '../components/ui';
import { risks } from '../data/content';

export function risksSection(): string {
  const rows = risks
    .map(
      (risk) => `
      <li class="risk-row reveal">
        <div class="risk-code mono" dir="ltr">${risk.code}</div>
        <div class="risk-main">
          <div class="risk-head">
            <h3>${risk.title}</h3>
            <span class="risk-latin mono" dir="ltr">${risk.latin}</span>
          </div>
          <p class="risk-text">${risk.body}</p>
          <div class="risk-protection">
            <span class="risk-protection-label">الوقاية</span>
            <span>${risk.protection}</span>
          </div>
        </div>
      </li>`
    )
    .join('');

  return `${sectionOpen('risks', 'section-risks')}
    <div class="container">
      ${sectionHeader({
        id: 'risks',
        code: '03',
        latin: 'RISK LANDSCAPE',
        stamp: 'التهديدات',
        title: 'حين تُسخَّر القدرة نفسها للضرر',
        lead: 'المخاطر المرتبطة بالذكاء الاصطناعي ليست خيالًا علميًا، بل امتدادٌ لتهديدات رقمية قائمة زادت سرعتها وسهولة تنفيذها. فهمها لا يعني الخوف منها، بل الاستعداد لها؛ ولذلك يقترن كل خطر بإجراء وقائي عملي.',
      })}

      <ol class="risk-list">${rows}</ol>
      <p class="risks-footnote reveal">
        تستند هذه التصنيفات إلى ما رصدته الجهات الأمنية والتوعوية الدولية من استخدامات فعلية للأدوات التوليدية،
        مع تجنّب المبالغة أو عرض سيناريوهات افتراضية بوصفها وقائع. <a class="source-ref mono" dir="ltr" href="#references">[6] [7]</a>
      </p>
    </div>
  </section>`;
}
