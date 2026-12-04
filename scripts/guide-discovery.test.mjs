import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { ORIGIN } from "../src/site.mjs";
import { llmFullText } from "../src/guide-export.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(resolve(root, path), "utf8");
const local = url => {
  const parsed = new URL(url, ORIGIN);
  assert.equal(parsed.origin, ORIGIN);
  return resolve(root, "." + (parsed.pathname.endsWith("/") ? parsed.pathname + "index.html" : parsed.pathname));
};
const guides = ["campaign", "pob-import", "campaign-skills", "build-planner", "build-share"];

for (const language of ["zh", "en"]) for (const name of guides) {
  const prefix = language === "en" ? "/en" : "";
  const path = `${prefix}/guide/${name}.html`;
  test(`${path}: source-consistent Article and BreadcrumbList data`, () => {
    const html = readFileSync(local(path), "utf8");
    const source = read(`src/pages/guide/${name}.${language}.md`);
    const schema = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)].map(([, json]) => JSON.parse(json));
    const article = schema.find(value => value["@type"] === "Article");
    const breadcrumb = schema.find(value => value["@type"] === "BreadcrumbList");
    assert.ok(article);
    assert.ok(breadcrumb);
    assert.equal(article.headline, /^# (.+)$/m.exec(source)[1]);
    assert.equal(article.description, /^description: (.+)$/m.exec(source)[1]);
    assert.deepEqual(article.keywords, /^keywords: (.+)$/m.exec(source)[1].split(",").map(value => value.trim()));
    assert.equal(article.inLanguage, language === "en" ? "en" : "zh-CN");
    assert.equal(article.url, ORIGIN + path);
    assert.equal(article.mainEntityOfPage["@id"], article.url);
    assert.equal(article.encoding.encodingFormat, "text/markdown");
    assert.equal(article.encoding.contentUrl, article.url.replace(/\.html$/, ".md"));
    const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
    const images = [...main.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(([, url]) => ORIGIN + url);
    assert.deepEqual(article.image, images);
    for (const url of article.image) {
      assert.ok(url.includes(`/campaign/${language}/`));
      assert.ok(existsSync(local(url)));
    }
    assert.deepEqual(breadcrumb.itemListElement.map(value => value.position), [1, 2, 3]);
    assert.deepEqual(breadcrumb.itemListElement.map(value => value.item), [ORIGIN + prefix + "/", ORIGIN + prefix + "/guide/", article.url]);
  });
}

test("llms-full.txt contains every indexed guide verbatim with canonical URLs and languages", () => {
  const index = read("llms.txt");
  assert.ok(index.includes(`${ORIGIN}/llms-full.txt`));
  const full = read("llms-full.txt");
  const urls = [...index.matchAll(/HTML: (https:\/\/\S+)/g)].map(([, url]) => url);
  assert.ok(urls.length >= 26);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal([...full.matchAll(/^> Canonical: /gm)].length, urls.length);
  for (const url of urls) {
    const markdown = readFileSync(local(url.replace(/\.html$/, ".md")), "utf8");
    assert.ok(full.includes(markdown.trim()), `Missing or stale guide text: ${url}`);
    assert.ok(markdown.includes(`> Canonical: ${url}`));
    assert.match(markdown, /^> Language: (?:en|zh-Hans|zh-Hant|ja)$/m);
  }
  assert.ok(!/<(?:nav|script|style)\b/i.test(full));
});

test("robots and sitemap permit discovery of static, indexable bilingual articles", () => {
  const robots = read("robots.txt");
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`));
  assert.ok(!/^Disallow:/m.test(robots));
  const sitemap = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.equal(new Set(sitemap).size, sitemap.length);
  for (const language of ["zh", "en"]) for (const name of guides) {
    const prefix = language === "en" ? "/en" : "";
    const path = `${prefix}/guide/${name}.html`;
    assert.ok(sitemap.includes(ORIGIN + path));
    const html = readFileSync(local(path), "utf8");
    assert.ok(!/<meta[^>]*\bname="(?:robots|googlebot|bingbot)"[^>]*\bcontent="[^"]*noindex/i.test(html));
    const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
    assert.ok(main.includes("<h1"));
    assert.ok((main.match(/<h2/g) || []).length >= 6);
    assert.ok((main.match(/<p>/g) || []).length >= 10, "The article must be text in the delivered HTML, not fetched by JavaScript");
    assert.ok(html.includes('<link rel="alternate" type="text/markdown"'));
  }
});

test("full-text export is deterministic and rejects missing article bodies", () => {
  const first = { canonical: ORIGIN + "/guide/a.html", body: "# A\n\nText A.\n" };
  const second = { canonical: ORIGIN + "/guide/b.html", body: "# B\n\nText B.\n" };
  assert.equal(llmFullText([second, first]), llmFullText([first, second]));
  assert.throws(() => llmFullText([{ canonical: first.canonical }]), /Missing guide text/);
  assert.throws(() => llmFullText([{ canonical: first.canonical, body: "  " }]), /Missing guide text/);
});
