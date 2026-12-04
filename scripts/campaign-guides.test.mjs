import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { ORIGIN } from "../src/site.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const guides = ["campaign", "pob-import", "campaign-skills", "build-planner", "build-share"];
const variants = [{ language: "zh", prefix: "", htmlLang: "zh-Hans" }, { language: "en", prefix: "/en", htmlLang: "en" }];
const read = path => readFileSync(resolve(root, path), "utf8");
const localFile = path => resolve(root, "." + (path.endsWith("/") ? path + "index.html" : path));
const screenshotManifest = JSON.parse(read("shots/guides/campaign/manifest.json"));
const screenshots = new Map(screenshotManifest.assets.map(asset => [asset.formats.webp.path, asset]));

function webpDimensions(bytes) {
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  const kind = bytes.toString("ascii", 12, 16);
  if (kind === "VP8X") return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  if (kind === "VP8 ") return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  assert.equal(kind, "VP8L");
  const bits = bytes.readUInt32LE(21);
  return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
}

for (const { language, prefix, htmlLang } of variants) for (const name of guides) {
  const route = `${prefix}/guide/${name}.html`;
  const html = () => readFileSync(localFile(route), "utf8");
  test(`${route}: complete article, metadata and matching translations`, () => {
    const source = read(`src/pages/guide/${name}.${language}.md`);
    for (const field of ["title", "description", "keywords"]) assert.match(source, new RegExp(`^${field}: .+`, "m"));
    assert.equal((source.match(/^# /gm) || []).length, 1);
    assert.ok((source.match(/^## /gm) || []).length >= 6);
    assert.ok(!/配图待补|TODO|__\w+__/.test(source));
    const page = html();
    assert.ok(page.includes(`<html lang="${htmlLang}"`));
    assert.ok(page.includes(`<link rel="canonical" href="${ORIGIN + route}"`));
    assert.ok(page.includes('<meta property="og:type" content="article"'));
    assert.ok(page.includes(`<link rel="alternate" type="text/markdown" href="${ORIGIN + route.replace(/\.html$/, ".md")}"`));
    const alts = Object.fromEntries([...page.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, url]) => [lang, url]));
    assert.deepEqual(alts, { "zh-Hans": `${ORIGIN}/guide/${name}.html`, en: `${ORIGIN}/en/guide/${name}.html`, "x-default": `${ORIGIN}/guide/${name}.html` });
    for (const variant of variants) assert.ok(page.includes(`href="${variant.prefix}/guide/${name}.html" hreflang="${variant.htmlLang}"`));
    const ids = [...page.matchAll(/<h[1-3]\b([^>]*)>/g)].map(([, attrs]) => /\bid="([^"]+)"/.exec(attrs)?.[1]);
    assert.ok(ids.every(Boolean));
    assert.equal(new Set(ids).size, ids.length);
  });

  test(`${route}: valid local links and real screenshots in the article's language`, () => {
    const main = html().match(/<main\b[\s\S]*?<\/main>/)[0];
    for (const [, url] of main.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
      if (url.startsWith("/")) assert.ok(existsSync(localFile(new URL(url, ORIGIN).pathname)), `Missing local resource: ${url}`);
    }
    for (const other of guides.filter(other => other !== name)) assert.ok(main.includes(`${prefix}/guide/${other}.html`), `Missing series link: ${other}`);
    if (language === "en") assert.ok(!/href="\/(?:guide\/|download\.html)/.test(main), "English article links must stay in English");
    const images = [...main.matchAll(/<img\b([^>]+)>/g)];
    assert.ok(images.length > 0, "Each guide has a real screenshot");
    assert.ok(!main.includes('class="guide-image"'), "Use the existing figure and zoom styling");
    for (const [, attrs] of images) {
      assert.match(attrs, /width="\d+" height="\d+"/);
      assert.match(attrs, /alt="[^"]+"/);
      const src = /\bsrc="([^"]+)"/.exec(attrs)[1];
      const screenshot = screenshots.get(src);
      assert.ok(screenshot, `Screenshot provenance missing: ${src}`);
      assert.equal(screenshot.language, language, `Screenshot language mismatch: ${src}`);
      assert.ok(main.includes(`srcset="${screenshot.formats.avif.path}"`));
      const dimensions = [+(/\bwidth="(\d+)"/.exec(attrs)[1]), +(/\bheight="(\d+)"/.exec(attrs)[1])];
      assert.deepEqual(dimensions, [screenshot.width, screenshot.height]);
      assert.deepEqual(dimensions, webpDimensions(readFileSync(localFile(src))));
    }
  });

  test(`${route}: Markdown alternative, local index and search discovery`, () => {
    const markdown = readFileSync(localFile(route.replace(/\.html$/, ".md")), "utf8");
    assert.ok(markdown.includes(`> Canonical: ${ORIGIN + route}`));
    assert.ok(markdown.includes(`> Language: ${htmlLang}`));
    assert.ok(!/<(?:figure|picture|source|img|kbd|script|style)\b/.test(markdown));
    assert.ok(readFileSync(localFile(`${prefix}/guide/`), "utf8").includes(`href="${route}"`));
    assert.equal(read("sitemap.xml").split(`<loc>${ORIGIN + route}</loc>`).length - 1, 1);
    assert.ok(read("llms.txt").includes(ORIGIN + route.replace(/\.html$/, ".md")));
    for (const [, url] of markdown.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
      const parsed = new URL(url);
      if (parsed.origin === ORIGIN) assert.ok(existsSync(localFile(parsed.pathname)), url);
    }
  });
}

test("PoB guides retain supported providers and distinguish import from activation", () => {
  for (const { language } of variants) {
    const source = read(`src/pages/guide/pob-import.${language}.md`);
    for (const domain of ["pobb.in", "pob.codes", "poedb.tw", "poe2db.tw", "pastebin.com"]) assert.ok(source.includes(domain));
  }
  assert.ok(read("src/pages/guide/pob-import.zh.md").includes("导入 maxroll BD"));
  assert.ok(read("src/pages/guide/pob-import.zh.md").includes("导入并不等于已经设为当前使用"));
  assert.ok(read("src/pages/guide/pob-import.en.md").includes("Importing does not automatically make the build active"));
});

test("campaign setup describes automatic discovery and an installation-directory fallback", () => {
  assert.ok(read("src/pages/guide/campaign.zh.md").includes("自动寻找"));
  assert.ok(read("src/pages/guide/campaign.zh.md").includes("安装目录"));
  assert.ok(read("src/pages/guide/campaign.en.md").includes("automatically looks"));
  for (const { language } of variants) assert.ok(!read(`src/pages/guide/campaign.${language}.md`).includes("Client.txt"));
});

test("all unique screenshots retain game, language, dimensions and both output formats", () => {
  assert.equal(screenshotManifest.assets.length, 24);
  assert.equal(new Set(screenshotManifest.assets.map(asset => asset.sourceSha256)).size, 24);
  assert.deepEqual(screenshotManifest.duplicateSources.map(asset => [asset.sourceImage, asset.sameAs]), [["19.png", "18.png"]]);
  for (const game of ["poe1", "poe2"]) for (const language of ["zh", "en"]) assert.ok(screenshotManifest.assets.some(asset => asset.game === game && asset.language === language));
  for (const asset of screenshotManifest.assets) {
    assert.deepEqual(webpDimensions(readFileSync(localFile(asset.formats.webp.path))), [asset.width, asset.height]);
    for (const extension of ["webp", "avif"]) {
      const output = asset.formats[extension];
      assert.ok(output.path.includes(`/${asset.language}/${asset.game}-`));
      const bytes = readFileSync(localFile(output.path));
      assert.equal(bytes.length, output.bytes);
      assert.equal(createHash("sha256").update(bytes).digest("hex"), output.sha256);
    }
  }
  assert.deepEqual(screenshotManifest.assets.filter(asset => asset.redactions.length).map(asset => asset.sourceImage), ["9.png", "12.png", "15.png", "21.png"]);
});

test("captions distinguish unmatched passives and the recipient's import screen in both languages", () => {
  assert.ok(read("src/pages/guide/build-planner.zh.md").includes("不表示该构筑已完整匹配"));
  assert.ok(read("src/pages/guide/build-share.zh.md").includes("不是链接生成界面"));
  assert.ok(read("src/pages/guide/build-planner.en.md").includes("34 passives could not be matched"));
  assert.ok(read("src/pages/guide/build-planner.en.md").includes("not a fully matched"));
  assert.ok(read("src/pages/guide/build-share.en.md").includes("not the link-creation screen"));
});
