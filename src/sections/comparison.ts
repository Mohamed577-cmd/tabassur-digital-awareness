import { sectionHeader, sectionOpen } from '../components/ui';
import { comparison } from '../data/content';

export function comparisonSection(): string {
  const rows = comparison
    .map(
      (row) => `
      <tr class="compare-row reveal">
        <th scope="row" class="compare-context">${row.context}</th>
        <td class="compare-good" data-label="استخدام مسؤول">
          <span class="compare-marker" aria-hidden="true"></span>
          <span>${row.responsible}</span>
        </td>
        <td class="compare-bad" data-label="استخدام غير مسؤول">
          <span class="compare-marker" aria-hidden="true"></span>
          <span>${row.irresponsible}</span>
        </td>
      </tr>`
    )
    .join('');

  return `${sectionOpen('comparison', 'section-comparison')}
    <div class="container">
      ${sectionHeader({
        id: 'comparison',
        code: '05',
        latin: 'RESPONSIBLE USE',
        stamp: 'الاستخدام المسؤول',
        title: 'الفرق ليس في التقنية… بل في القرار',
        lead: 'الأداة نفسها قد تُستخدم لخدمة العلم أو للإخلال بالأمانة. يستعرض الجدول ستة مواقف يومية يتضح فيها أثر الاختيار الإنساني قبل الضغط على «إرسال».',
      })}

      <div class="compare-wrap reveal">
        <table class="compare-table">
          <caption class="sr-only">مقارنة بين الاستخدام المسؤول وغير المسؤول للذكاء الاصطناعي في ستة سياقات</caption>
          <thead>
            <tr>
              <th scope="col">السياق</th>
              <th scope="col" class="col-good">
                <span class="compare-state">استخدام مسؤول</span>
                <span class="mono" dir="ltr">RESPONSIBLE</span>
              </th>
              <th scope="col" class="col-bad">
                <span class="compare-state">استخدام غير مسؤول</span>
                <span class="mono" dir="ltr">IRRESPONSIBLE</span>
              </th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  </section>`;
}
