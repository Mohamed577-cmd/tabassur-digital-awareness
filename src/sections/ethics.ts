import { sectionHeader, sectionOpen } from '../components/ui';
import { principles } from '../data/content';

export function ethicsSection(): string {
  const items = principles
    .map(
      (p) => `
      <li class="principle reveal">
        <div class="principle-top">
          <span class="principle-num mono" dir="ltr">${p.number}</span>
          <span class="principle-latin mono" dir="ltr">${p.latin}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.body}</p>
      </li>`
    )
    .join('');

  return `${sectionOpen('ethics', 'section-ethics')}
    <div class="container">
      ${sectionHeader({
        id: 'ethics',
        code: '07',
        latin: 'ETHICS CHARTER',
        stamp: 'ميثاق رقمي',
        title: 'مبادئ تحفظ الإنسان في قلب التقنية',
        lead: 'تُجمع المرجعيات الدولية، وعلى رأسها توصية اليونسكو بشأن أخلاقيات الذكاء الاصطناعي وإطار إدارة المخاطر الصادر عن NIST، على مبادئ تحفظ كرامة الإنسان وتجعل التقنية خاضعة للشفافية والمساءلة.',
      })}

      <ol class="charter">${items}</ol>

      <blockquote class="charter-quote reveal">
        <p>تؤكد توصية اليونسكو بشأن أخلاقيات الذكاء الاصطناعي أن أنظمة الذكاء الاصطناعي لا ينبغي أن تُزيح المسؤولية والقرار النهائي عن الإنسان؛ وهو ما ينسجم مع تأكيد إطار NIST على وجوب إبقاء الحكم البشري في تقدير جدارة الثقة وحدود الاستخدام.</p>
        <footer>
          <span>خلاصة مبدأ الرقابة البشرية — اليونسكو 2021 · NIST 2023</span>
          <a class="source-ref mono" dir="ltr" href="#references">[3] [4]</a>
        </footer>
      </blockquote>
    </div>
  </section>`;
}
