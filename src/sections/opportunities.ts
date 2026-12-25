import { sectionHeader, sectionOpen } from '../components/ui';
import { opportunities } from '../data/content';

export function opportunitiesSection(): string {
  const rows = opportunities
    .map(
      (item) => `
      <li class="opportunity-row reveal">
        <span class="opportunity-num mono" dir="ltr">${item.number}</span>
        <div class="opportunity-content">
          <div class="opportunity-head">
            <h3>${item.title}</h3>
            <span class="opportunity-tag mono" dir="ltr">${item.latin}</span>
          </div>
          <p>${item.body}</p>
        </div>
        <span class="opportunity-rule" aria-hidden="true"></span>
      </li>`
    )
    .join('');

  return `${sectionOpen('opportunities', 'section-opportunities')}
    <div class="container opportunities-layout">
      <div class="opportunities-aside">
        ${sectionHeader({
          id: 'opportunities',
          code: '02',
          latin: 'OPPORTUNITIES',
          stamp: 'الإمكانات',
          title: 'خمس مساحات يُحدث فيها أثرًا إيجابيًا',
          lead: 'تكمن القيمة الحقيقية للذكاء الاصطناعي في مساعدة الإنسان على أداء عمله بدقة أعلى ووقت أقل، لا في الإبهار التقني. وتبقى فائدته مرتبطة بمدى وضوح الهدف ورقابة من يستخدمه.',
        })}
        <div class="aside-note reveal">
          <span class="mono" dir="ltr">HUMAN IN THE LOOP</span>
          <p>الأداة تُعزّز القدرات البشرية حين تُستخدم داخل إطار واضح المسؤولية.</p>
        </div>
      </div>
      <ol class="opportunity-list">${rows}</ol>
    </div>
  </section>`;
}
