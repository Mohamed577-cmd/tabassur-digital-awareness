import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cssFiles = ['tokens.css', 'base.css', 'layout.css', 'sections.css', 'responsive.css'];

function cssBundle() {
  let css = cssFiles
    .map((name) => fs.readFileSync(path.join(root, 'src', 'styles', name), 'utf8'))
    .join('\n');

  css = css.replace(/url\('\/fonts\/([^']+)'\)/g, (_, file) => {
    const fontPath = path.join(root, 'public', 'fonts', file);
    const b64 = fs.readFileSync(fontPath).toString('base64');
    return `url('data:font/woff2;base64,${b64}')`;
  });
  return css;
}

const result = await esbuild.build({
  entryPoints: [path.join(root, 'src', 'main.ts')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  write: false,
  loader: { '.css': 'empty' },
  logLevel: 'warning',
});
const js = result.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');

const favicon = fs.readFileSync(path.join(root, 'public', 'favicon.svg'), 'utf8');
const faviconUri = `data:image/svg+xml;base64,${Buffer.from(favicon).toString('base64')}`;

const html = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#05080F" />
    <meta name="description" content="تبصّر — منصة عربية توعوية عن الذكاء الاصطناعي والوعي الرقمي والهوية الرقمية والخصوصية، مستوحاة من البحث العلمي: العقل الواعي في عصر الذكاء الاصطناعي." />
    <title>تبصّر | الوعي الرقمي في عصر الذكاء الاصطناعي</title>
    <link rel="icon" type="image/svg+xml" href="${faviconUri}" />
    <style>${cssBundle()}</style>
  </head>
  <body>
    <a class="skip-link" href="#main">تخطَّ إلى المحتوى الرئيسي</a>
    <div id="app"></div>
    <script>${js}</script>
  </body>
</html>
`;

const outDir = path.join(root, 'release');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Tabassur.html');
fs.writeFileSync(outFile, html, 'utf8');
console.log(`Standalone file: ${outFile} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
