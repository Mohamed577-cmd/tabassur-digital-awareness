export function sectionHeader(opts: {
  id: string;
  code: string;
  latin: string;
  stamp: string;
  title: string;
  lead?: string;
}): string {
  return `
  <header class="section-head reveal">
    <div class="section-meta">
      <span class="section-index mono" dir="ltr">${opts.code} / ${opts.latin}</span>
      <span class="section-stamp">${opts.stamp}</span>
    </div>
    <h2 id="${opts.id}-title" class="section-title">${opts.title}</h2>
    ${opts.lead ? `<p class="section-lead">${opts.lead}</p>` : ''}
  </header>`;
}

export function sectionOpen(id: string, extraClass = ''): string {
  return `<section id="${id}" class="section ${extraClass}" aria-labelledby="${id}-title">`;
}

export function mono(text: string, className = ''): string {
  return `<span class="mono ${className}" dir="ltr">${text}</span>`;
}
