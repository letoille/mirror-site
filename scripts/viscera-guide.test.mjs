import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { ORIGIN } from "../src/site.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const route = "/guide/poe1-viscera-price-check.html";
const variants = [
  { prefix: "", lang: "zh-Hans", schemaLang: "zh-CN" },
  { prefix: "/en", lang: "en", schemaLang: "en" },
  { prefix: "/ja", lang: "ja", schemaLang: "ja" },
];
const read = path => readFileSync(join(root, path.replace(/^\//, "")), "utf8");
const fileFor = href => {
  const path = new URL(href, ORIGIN).pathname;
  return join(root, (path.endsWith("/") ? path + "index.html" : path).replace(/^\//, ""));
};

for (const { prefix, lang, schemaLang } of variants) {
  const path = prefix + route;
  const html = read(path);
  const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
  test(`${path}: canonical and only the three published translations`, () => {
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN + path}"`));
    const alts = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
      .map(([, key, href]) => [key, href]));
    assert.deepEqual(alts, { "zh-Hans": ORIGIN + route, en: ORIGIN + "/en" + route, ja: ORIGIN + "/ja" + route, "x-default": ORIGIN + route });
    assert.ok(!html.includes('/tw/guide/poe1-viscera-price-check'));
  });

  test(`${path}: localized article, source citation and Markdown encoding`, () => {
    const data = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)]
      .map(([, json]) => JSON.parse(json));
    const article = data.find(value => value["@type"] === "Article");
    assert.equal(article.inLanguage, schemaLang);
    assert.equal(article.url, ORIGIN + path);
    assert.equal(article.mainEntityOfPage["@id"], ORIGIN + path);
    assert.equal(article.about.name, "Path of Exile");
    assert.equal(article.datePublished, "2026-11-16");
    assert.match(article.citation, /^https:\/\/poedb\.tw\/(cn|us|jp)\/Viscera$/);
    assert.equal(article.encoding.contentUrl, (ORIGIN + path).replace(/\.html$/, ".md"));
    const breadcrumbs = data.find(value => value["@type"] === "BreadcrumbList");
    assert.equal(breadcrumbs.itemListElement.at(-1).item, ORIGIN + path);
  });

  test(`${path}: default search leaves the base unchecked in HTML and Markdown`, () => {
    const policy = {
      "zh-Hans": "默认不勾选基底",
      en: "The base is unchecked by default.",
      ja: "ベースは初期状態では選択されません。",
    }[lang];
    assert.ok(main.includes(policy));
    assert.ok(read(path.replace(/\.html$/, ".md")).includes(policy));
    assert.ok(!/默认保留基底|keeps the base selected|初期状態ではベースが選択され/.test(main));
  });

  test(`${path}: five illustrated steps with valid assets and internal links`, () => {
    const pictures = [...main.matchAll(/<picture>([\s\S]*?)<\/picture>/g)];
    assert.equal(pictures.length, 5);
    for (const [, picture] of pictures) {
      assert.ok(/<source type="image\/avif" srcset="\/[^"]+\.avif"/.test(picture));
      assert.ok(/width="\d+" height="\d+"/.test(picture));
      assert.ok(/alt="[^"]+"/.test(picture));
    }
    for (const [, , href] of main.matchAll(/\b(href|src|srcset)="([^\"]+)"/g)) {
      if (href.startsWith("/")) assert.ok(existsSync(fileFor(href)), href);
    }
    assert.ok(!/drafts\/|配图待补|undefined/.test(main));
  });

  test(`${path}: readable Markdown with stable section IDs`, () => {
    const markdown = read(path.replace(/\.html$/, ".md"));
    assert.ok(markdown.includes(`> Canonical: ${ORIGIN + path}`));
    assert.ok(markdown.includes(`> Language: ${lang}`));
    assert.ok(!/<(?:figure|picture|img|source|script|style)\b/.test(markdown));
    const ids = [...main.matchAll(/<h[1-3] id="([^"]+)"/g)].map(([, id]) => id);
    assert.ok(ids.length >= 8);
    assert.equal(new Set(ids).size, ids.length);
  });
}

test("viscera guides are linked from the indexes, sitemap and llms.txt", () => {
  const sitemap = read("/sitemap.xml");
  const index = read("/llms.txt");
  for (const { prefix } of variants) {
    const path = prefix + route;
    assert.equal(sitemap.split(`<loc>${ORIGIN + path}</loc>`).length - 1, 1);
    assert.ok(index.includes((ORIGIN + path).replace(/\.html$/, ".md")));
  }
  assert.ok(read("/guide/index.html").includes(`href="${route}"`));
  assert.ok(read("/en/guide/index.html").includes(`href="/en${route}"`));
  assert.ok(!sitemap.includes(ORIGIN + "/tw" + route));
});
