import { sectionHeader, sectionOpen } from '../components/ui';
import { mediumGuides, deepfakePipeline } from '../data/content';
import { mediumSchematic, transformationSchematic } from '../components/visuals';

export function deepfakesSection(): string {
  const pipeline = deepfakePipeline
    .map(
      (step, i) => `
      <li class="pipeline-step ${step.accent ? 'is-accent' : ''} reveal">
        <span class="pipeline-num mono" dir="ltr">${step.step}</span>
        <h4>${step.title}</h4>
        <p>${step.body}</p>
        ${i < deepfakePipeline.length - 1 ? '<span class="pipeline-connector" aria-hidden="true"></span>' : ''}
      </li>`
    )
    .join('');

  const tabs = mediumGuides
    .map(
      (guide, i) => `
      <button
        type="button"
        class="medium-tab ${i === 0 ? 'is-active' : ''}"
        role="tab"
        id="tab-${guide.id}"
        aria-selected="${i === 0 ? 'true' : 'false'}"
        aria-controls="panel-${guide.id}"
        tabindex="${i === 0 ? '0' : '-1'}"
        data-medium-tab="${guide.id}"
      >
        <span class="medium-tab-name">${guide.label}</span>
        <span class="medium-tab-latin mono" dir="ltr">${guide.latin}</span>
      </button>`
    )
    .join('');

  const panels = mediumGuides
    .map(
      (guide, i) => `
      <div
        class="medium-panel ${i === 0 ? 'is-active' : ''}"
        role="tabpanel"
        id="panel-${guide.id}"
        aria-labelledby="tab-${guide.id}"
        data-medium-panel="${guide.id}"
        ${i === 0 ? '' : 'hidden'}
      >
        <div class="medium-panel-visual">${mediumSchematic(guide.id)}</div>
        <div class="medium-panel-content">
          <p class="medium-lead">${guide.lead}</p>
          <ul class="medium-checks">
            ${guide.checks.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>
      </div>`
    )
    .join('');

  return `${sectionOpen('deepfakes', 'section-deepfakes')}
    <div class="container">
      ${sectionHeader({
        id: 'deepfakes',
        code: '04',
        latin: 'DEEPFAKES & IDENTITY',
        stamp: 'ملفّ التزييف العميق',
        title: 'حين لا يكفي أن ترى بعينك',
        lead: 'التزييف العميق (Deepfake) محتوى صوتي أو بصري يُنتَج أو يُعدَّل باستخدام نماذج تعلّم الآلة ليبدو حقيقيًا، بينما هو مُركّب أو مُحرَّف. تكمن خطورته في أنه يمسّ الثقة نفسها: الثقة بصوت سمعناه، بصورة رأيناها، وبشخص نظنّ أننا نعرفه.',
      })}

      <div class="schematic-wrap reveal">
        ${transformationSchematic()}
        <div class="schematic-caption">
          <span class="stamp">رسم توضيحي</span>
          <span>آلية عامة لتحويل الإشارة الأصلية إلى محتوى مُركّب — لا يعرض هذا الرسم أي شخص أو واقعة حقيقية.</span>
        </div>
      </div>

      <div class="pipeline-block">
        <div class="pipeline-head reveal">
          <span class="mono" dir="ltr">HOW IT WORKS · 04 STAGES</span>
          <h3>كيف يُبنى المحتوى المُزيَّف، وأين نتدخّل؟</h3>
        </div>
        <ol class="pipeline">${pipeline}</ol>
      </div>

      <div class="deepfake-impact">
        <article class="impact-col reveal">
          <span class="mono impact-code" dir="ltr">01 / TRUST</span>
          <h3>أثره في الثقة بالمعلومة</h3>
          <p>حين يصعب التمييز بين الأصيل والمُركّب، لا يقتصر الضرر على المقطع الكاذب وحده؛ بل يتراجع أيضًا الإقبال على تصديق المحتوى الحقيقي، فتتآكل الثقة بالوسائط عمومًا ويصبح التحقق جزءًا أساسيًا من القراءة الرقمية.</p>
        </article>
        <article class="impact-col reveal">
          <span class="mono impact-code" dir="ltr">02 / IDENTITY</span>
          <h3>أثره في الهوية الشخصية</h3>
          <p>استخدام صورة أو صوت شخص دون إذنه في محتوى مزيّف يمسّ سمعته وخصوصيته، وقد يُستغلّ لانتحال هويته في التواصل أو المعاملات. حماية البصمة الرقمية، والتأكيد عبر قناة ثانية، خطوة عملية للحدّ من هذا الأثر.</p>
        </article>
      </div>

      <div class="verification-block reveal">
        <div class="verification-head">
          <div>
            <span class="mono" dir="ltr">VERIFICATION GUIDE</span>
            <h3>كيف تتحقّق قبل أن تصدّق أو تشارك؟</h3>
          </div>
          <p>اختر نوع المحتوى لاستعراض خطوات فحص عملية تنطبق عليه.</p>
        </div>

        <div class="medium-tabs" role="tablist" aria-label="أنواع المحتوى المُركّب">${tabs}</div>
        <div class="medium-panels">${panels}</div>

        <p class="verification-caveat">
          ترفع هذه الخطوات احتمال التحقق، لكنها لا تضمن الجزم وحدها؛ فالقدرة على التوليد تتطور باستمرار،
          والمرجع الأقوى يظلّ المصدر الأصلي أو الجهة الموثوقة.
        </p>
      </div>

      <div class="provenance-note reveal">
        <div class="provenance-label">
          <span class="stamp">الأصالة والشفافية</span>
          <span class="mono" dir="ltr">C2PA · EU AI ACT ART. 50</span>
        </div>
        <p>
          تُلزم المادة 50 من قانون الاتحاد الأوروبي للذكاء الاصطناعي، التي بدأ تطبيقها في أغسطس 2026،
          بالإفصاح الواضح عن المحتوى المُولَّد أو المُعدَّل اصطناعيًا. ويوفّر معيار <span class="mono" dir="ltr">C2PA</span>
          وسيلة لتوثيق مصدر الوسائط وسجلّ تعديلها؛ ومع ذلك فإن غياب بيانات الأصالة لا يعني تلقائيًا أن المحتوى مزيّف،
          فالتحقق يظلّ عملية تجمع بين المصدر والسياق وأدلة التقنية.
          <a class="source-ref mono" dir="ltr" href="#references">[8] [9]</a>
        </p>
      </div>
    </div>
  </section>`;
}
