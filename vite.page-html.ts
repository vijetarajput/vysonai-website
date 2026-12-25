import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import type { Plugin } from "vite";
import { posts } from "./src/pages/blog/posts";
import { SITE_URL, blogPostSeo, pageSeo, type PageSeo } from "./src/lib/pageSeo";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const replaceOnce = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) throw new Error(`page-html: index.html has no match for ${pattern}`);
  return html.replace(pattern, (_match, before: string, after: string) => before + escapeHtml(value) + after);
};

const withSeo = (html: string, { title, description, canonical }: PageSeo) =>
  (
    [
      [/(<title>)[^<]*(<\/title>)/, title],
      [/(<meta name="description" content=")[^"]*(")/, description],
      [/(<link rel="canonical" href=")[^"]*(")/, canonical],
      [/(<meta property="og:title" content=")[^"]*(")/, title],
      [/(<meta property="og:description" content=")[^"]*(")/, description],
      [/(<meta property="og:url" content=")[^"]*(")/, canonical],
      [/(<meta name="twitter:title" content=")[^"]*(")/, title],
      [/(<meta name="twitter:description" content=")[^"]*(")/, description],
    ] as [RegExp, string][]
  ).reduce((result, [pattern, value]) => replaceOnce(result, pattern, value), html);

/**
 * Writes one HTML file per page, so search engines and link previews get the right title,
 * description and canonical address without having to run the app first.
 */
export default function pageHtml(): Plugin {
  let outDir = "";
  return {
    name: "page-html",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const template = await readFile(join(outDir, "index.html"), "utf8");
      const pages = [...Object.values(pageSeo), ...posts.map(blogPostSeo)];
      await Promise.all(
        pages.map(async (page) => {
          const dir = join(outDir, page.canonical.slice(SITE_URL.length));
          await mkdir(dir, { recursive: true });
          await writeFile(join(dir, "index.html"), withSeo(template, page));
        }),
      );
    },
  };
}
