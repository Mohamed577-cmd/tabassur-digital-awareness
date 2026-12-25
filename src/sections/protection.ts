import { sectionHeader, sectionOpen } from '../components/ui';
import { recommendationGroups } from '../data/content';

export function protectionSection(): string {
  const groups = recommendationGroups
    .map(
      (group) => `
      <div class="protocol-group">
        <div class="protocol-group-head reveal">
          <span class="mono" dir="ltr">${group.latin}</span>
          <h3>${group.title}</h3>
        </div>
        <ol class="protocol-list">
          ${group.items
            .map(
              (item) => `
            <li class="protocol-item reveal">
              <span class="protocol-num mono" dir="ltr">${item.number}</span>
              <div>
                <h4>${item.title}</h4>
                <p>${item.body}</p>
              </div>
            </li>`
            )
            .join('')}
        </ol>
      </div>`
    )
    .join('');

  return `${sectionOpen('protection', 'section-protection')}
    <div class="container">
      ${sectionHeader({
        id: 'protection',
        code: '06',
        latin: 'PROTECTION PROTOCOL',
        stamp: 'دليل عملي',
        title: 'عشر خطوات عملية لحماية نفسك',
        lead: 'السلامة الرقمية لا تتطلب معرفة تقنية متقدمة، بل عادات منتظمة قابلة للتطبيق اليومي. اقرأها بوصفها بروتوكولًا شخصيًا يمكنك العودة إليه كلما استخدمت أداة جديدة.',
      })}

      <div class="protocol-layout">${groups}</div>
      <p class="protocol-foot reveal">
        هذه الإرشادات توعوية عامة، ولا تُغني عن سياسات الأمان الخاصة بمدرستك أو جهة عملك، ولا عن استشارة المختصين عند التعرّض لحادثة أمنية فعلية.
      </p>
    </div>
  </section>`;
}
