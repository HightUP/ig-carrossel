// Exporta cada .slide do template.html como JPEG 1080x1350, sem navegador/clique manual.
// Uso: node export.mjs <caminho-do-html> <pasta-de-saida>
// Requer: npx playwright install chromium   (uma vez, antes de rodar)

import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [, , htmlPath, outDir] = process.argv;

if (!htmlPath || !outDir) {
  console.error('Uso: node export.mjs <template.html> <pasta-saida>');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 1450 } });

await page.goto(pathToFileURL(path.resolve(htmlPath)).href, { waitUntil: 'networkidle' });
await page.waitForSelector('.slide');

const slides = await page.locator('.slide').all();
if (slides.length < 2 || slides.length > 10) {
  console.error(`Carrossel precisa ter entre 2 e 10 slides — encontrei ${slides.length}.`);
  await browser.close();
  process.exit(1);
}

const files = [];
for (let i = 0; i < slides.length; i++) {
  const n = i + 1;
  const outPath = path.join(outDir, `slide-${n}.jpg`);
  await slides[i].screenshot({ path: outPath, type: 'jpeg', quality: 92 });
  files.push(outPath);
  console.log(`slide ${n}/${slides.length} -> ${outPath}`);
}

await browser.close();
console.log(JSON.stringify({ ok: true, count: files.length, files }));
