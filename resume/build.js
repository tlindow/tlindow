// Builds resume.html into a PDF with Playwright's Chromium.
//   node resume/build.js                                   the public copy, no phone number
//   RESUME_PHONE="..." node resume/build.js out.pdf        a private copy with it
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const picture = require('./picture');

const FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:SOFT,opsz,wght@100,144,400&family=Instrument+Sans:wght@400;500;600;700';

// A plain client name gets one TrueType file per weight. Variable fonts would be
// embedded as Type 3, which bloats the PDF and trips up resume parsers.
async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'resume-build' } });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function fontCss() {
  let css = String(await get(FONTS));
  const urls = css.match(/https:[^)]+\.ttf/g) || [];
  if (urls.length !== 5) throw new Error(`Expected 5 font files, got ${urls.length}`);
  for (const url of urls) css = css.replace(url, `data:font/ttf;base64,${(await get(url)).toString('base64')}`);
  return css;
}

(async () => {
  const out = process.argv[2] || path.join(__dirname, 'Tyler_Lindow_Resume.pdf');
  const phone = process.env.RESUME_PHONE;
  const html = fs.readFileSync(path.join(__dirname, 'resume.html'), 'utf8')
    .replace('<!--PHONE-->', () => (phone ? `${phone} &nbsp;|&nbsp; ` : ''))
    .replace('<!--PICTURE-->', () => picture.header(126))
    .replace('<!--STRIP-->', () => picture.strip(20))
    .replace('<style>', await fontCss().then(css => () => `<style>\n${css}`));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => {
    // Keep hyphenated words on one line.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement.closest('a, h1, .sub') || !/\w-\w/.test(node.data)) continue;
      const parts = document.createDocumentFragment();
      for (const part of node.data.split(/([^\s]*\w-\w[^\s]*)/)) {
        if (!/\w-\w/.test(part)) { parts.append(part); continue; }
        const span = document.createElement('span');
        span.className = 'nb';
        span.textContent = part;
        parts.append(span);
      }
      node.replaceWith(parts);
    }
    return document.fonts.ready;
  });
  await page.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true });
  await browser.close();
  console.log(out);
})().catch(err => { console.error(err.message); process.exit(1); });
