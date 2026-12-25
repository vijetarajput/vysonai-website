// Writes one HTML file per page with its text, title and structured data already in it,
// so search engines and AI assistants can read the site without running JavaScript.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pages, render } from '../node_modules/.prerender/entry-server.js';

const OUT = new URL('../out/', import.meta.url).pathname;
const EMPTY_ROOT = '<div id="root"></div>';

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const replaceOnce = (html, pattern, replacement) => {
  if (!(typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html))) {
    throw new Error(`prerender: index.html has no match for ${pattern}`);
  }
  return html.replace(pattern, replacement);
};

const fill = (html, pattern, value) =>
  replaceOnce(html, pattern, (_match, before, after) => before + escapeHtml(value) + after);

const withHead = (html, { title, description, canonical }) =>
  [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<link rel="canonical" href=")[^"]*(")/, canonical],
    [/(<meta property="og:title" content=")[^"]*(")/, title],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:url" content=")[^"]*(")/, canonical],
    [/(<meta name="twitter:title" content=")[^"]*(")/, title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, description],
  ].reduce((result, [pattern, value]) => fill(result, pattern, value), html);

const template = await readFile(join(OUT, 'index.html'), 'utf8');

for (const page of pages) {
  const body = await render(page.path);
  if (!body.includes('<h1')) throw new Error(`prerender: ${page.path} has no heading, so its content is missing`);
  const jsonLd = page.jsonLd.replace(/</g, '\\u003c');
  let html = withHead(template, page);
  html = replaceOnce(html, '</head>', () => `<script type="application/ld+json" id="page-jsonld">${jsonLd}</script>\n</head>`);
  html = replaceOnce(html, EMPTY_ROOT, () => `<div id="root">${body}</div>`);
  const file = join(OUT, page.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Vercel answers unknown addresses with this file and a real 404 status.
let notFound = fill(template, /(<title>)[^<]*(<\/title>)/, 'Page not found | VYSON AI');
notFound = replaceOnce(notFound, /<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
await writeFile(join(OUT, '404.html'), notFound);

console.log(`prerendered ${pages.length} pages`);
