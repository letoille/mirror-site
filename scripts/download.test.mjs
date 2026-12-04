import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const script = read("assets/download.js");
const direct = "https://resources.kalandraeye.com:8443/client/latest/Mirror_setup.zip";
const manifest = "https://resources.kalandraeye.com:8443/client/latest/manifest.json";
const github = "https://github.com/letoille/mirror-site/releases/download/download/Mirror_setup.zip";
const betaDirect = "https://resources.kalandraeye.com:8443/client/beta/latest/Mirror_setup.zip";
const betaManifest = "https://resources.kalandraeye.com:8443/client/beta/latest/manifest.json";
const betaGithub = "https://github.com/letoille/mirror-site/releases/download/download-beta/Mirror_setup.zip";
const quark = "https://pan.quark.cn/s/88d3ae4da328?pwd=Tx4q";
const languages = { zh: "", en: "en/", tw: "tw/" };
const phrases = JSON.parse(read("src/i18n/download.json"));
const structure = html => html.replace(/^---\n[\s\S]*?\n---\n/, "")
  .replace(/<!--[\s\S]*?-->/g, "").match(/<[^>]+>/g).join("");

for (const [lang, prefix] of Object.entries(languages)) {
  test(`${lang}: native stable download and both fallbacks survive generation`, () => {
    const source = read(`src/pages/download.${lang}.html`);
    const output = read(`${prefix}download.html`);
    for (const html of [source, output]) {
      assert.match(html, /<div class="dl-methods">/); // Visible even without shell.js.
      assert.equal((html.match(/class="dl-card(?: featured)?"/g) || []).length, 3);
      assert.equal((html.match(/class="dl-card featured"/g) || []).length, 1);
      assert.ok(html.includes(`id="direct-btn" href="${direct}" onclick="bump('direct')"`));
      assert.ok(html.includes(`id="github-btn" href="${github}" onclick="bump('github')"`));
      assert.match(html, /id="quark-btn"[^>]+onclick="bump\('quark'\)"/);
      assert.match(html, /copyCode\('quark', event\)/);
      assert.ok(html.includes(phrases["最新稳定版"][lang]));
      assert.doesNotMatch(html, /<p class="lead">/);
      const methods = html.match(/<div class="dl-methods">([\s\S]*?)<!-- requirements/)[1];
      assert.doesNotMatch(methods, /<p\b/);
      assert.equal((html.match(/id="direct-version"/g) || []).length, 1);
      assert.ok(html.indexOf('id="direct-version"') < html.indexOf('class="dl-methods"'));
      assert.doesNotMatch(methods, /id="direct-version"/);
      assert.doesNotMatch(html, /dl-apology|Bandwidth costs|暂不提供直接下载|暫不提供直接下載|fastest|高速|最快/i);
      const beta = html.match(/<section id="beta"[\s\S]*?<\/section>/)?.[0];
      assert.ok(beta, 'App beta fallback anchor exists without JavaScript');
      assert.ok(beta.includes(`id="beta-direct-btn" href="${betaDirect}" onclick="bump('beta-direct')"`));
      assert.ok(beta.includes(`id="beta-github-btn" href="${betaGithub}" onclick="bump('beta-github')"`));
      for (const key of ['测试版 Beta', '提前体验新功能，可能不稳定。日常使用请选择上方稳定版。', '下载测试版', '从 GitHub 下载测试版']) assert.ok(beta.includes(phrases[key][lang]));
      assert.ok(html.indexOf('id="direct-btn"') < html.indexOf('id="beta"'));
      assert.doesNotMatch(beta, /releases\/download\/download\/|\/client\/latest\/|quark|reveal/);
      assert.match(html, /<style>[\s\S]*?#beta:not\(:target\)\s*\{\s*display:\s*none;?\s*\}[\s\S]*?<\/style>/);
      assert.doesNotMatch(beta, /<section\b[^>]*\shidden(?:\s|>)/); // #beta must work without JavaScript.
      if (html === output) assert.ok(html.indexOf('#beta:not(:target)') < html.indexOf('</head>'));
      assert.match(html, /<script src="\/assets\/download\.js(?:\?v=[a-f0-9]+)?" defer><\/script>/);
    }
  });
}

test("download pages invalidate the cache when the download script changes", () => {
  const hash = createHash("sha256").update(script).digest("hex").slice(0, 10);
  for (const prefix of Object.values(languages)) {
    assert.ok(read(`${prefix}download.html`).includes(`/assets/download.js?v=${hash}`));
  }
});

test("download translations are complete and keep identical markup", () => {
  for (const [key, phrase] of Object.entries(phrases)) {
    assert.deepEqual(Object.keys(phrase), ["zh", "en", "tw"], key);
    for (const lang of Object.keys(languages)) assert.ok(phrase[lang].trim(), `${key}: ${lang}`);
  }
  const zh = structure(read("src/pages/download.zh.html"));
  for (const lang of ["en", "tw"]) assert.equal(structure(read(`src/pages/download.${lang}.html`)), zh);
});

test("three-card layout shrinks safely and stacks on narrow screens", () => {
  const css = read("assets/site.css");
  assert.match(css, /\.dl-methods\s*\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media \(max-width: 860px\)\s*\{\s*\.dl-methods\s*\{[^}]*grid-template-columns:1fr/);
  assert.match(css, /\.dl-card \.btn\s*\{[^}]*white-space:normal/);
  assert.match(css, /\.dl-code\s*\{[^}]*flex-wrap:wrap; max-width:100%/);
});

function element(attrs = {}) {
  const classes = new Set();
  return {
    attrs, style: {}, hidden: true, textContent: "",
    setAttribute(key, value) { attrs[key] = value; },
    classList: { add: key => classes.add(key), remove: key => classes.delete(key), contains: key => classes.has(key) },
    querySelector() { return null; }
  };
}

function load({ response = { version: "0.6.4" }, failure, beta = false, betaResponse = { version: "0.6.5-beta.10" }, betaFailure, counterFailure = false, clipboardFailure = false } = {}) {
  const code = element();
  const box = element();
  box.querySelector = selector => selector === "[data-code]" ? code : null;
  const elements = {
    "direct-btn": element({ href: direct }), "direct-version": element(),
    "quark-btn": element(), "code-quark": box, "github-btn": element({ href: github }),
    "stat-downloads": element(),
    ...(beta ? { "beta-version": element(), "beta-direct-btn": element({ href: betaDirect }), "beta-github-btn": element({ href: betaGithub }) } : {})
  };
  const requests = [], events = [], animations = [], copies = [], timers = [];
  const fetch = async (url, options) => {
    requests.push({ url, options });
    if (url === manifest || url === betaManifest) {
      const error = url === betaManifest ? betaFailure : failure;
      if (error === "offline") throw new Error("offline");
      return { ok: error !== "http", json: async () => {
        if (error === "json") throw new SyntaxError("invalid JSON");
        return url === betaManifest ? betaResponse : response;
      } };
    }
    assert.equal(url, "https://counter.invalid/hit/mirror/downloads");
    if (counterFailure) throw new Error("counter offline");
    return { json: async () => ({ value: 123 }) };
  };
  const gtag = (...args) => events.push(args);
  const window = {
    COUNTER_BASE: "https://counter.invalid", COUNTER_NS: "mirror", gtag,
    animateTo: (el, value) => animations.push([el, value])
  };
  runInNewContext(script, {
    document: { getElementById: id => elements[id], documentElement: { getAttribute: () => "en" } },
    window, gtag, fetch,
    navigator: { clipboard: { writeText: async text => {
      copies.push(text);
      if (clipboardFailure) throw new Error("denied");
    } } },
    setTimeout: callback => { timers.push(callback); return timers.length; }, clearTimeout() {}
  });
  return { window, elements, code, requests, events, animations, copies, timers };
}

const settle = () => new Promise(resolve => setImmediate(resolve));

for (const version of ["0.6.4", "v1.2.3", "1.2.3+build.5"]) {
  test(`stable manifest ${version} only enhances the label, never trusts its URL`, async () => {
    const ctx = load({ response: { version, url: "https://untrusted.invalid/installer.zip" } });
    await settle();
    assert.equal(ctx.elements["direct-version"].textContent, "v" + version.replace(/^v/, ""));
    assert.equal(ctx.elements["direct-version"].hidden, false);
    assert.equal(ctx.elements["direct-btn"].attrs.href, direct);
    assert.equal(ctx.requests.length, 1);
    assert.equal(ctx.requests[0].url, manifest);
    assert.equal(ctx.requests[0].options.credentials, "omit");
    assert.equal(ctx.requests[0].options.cache, "no-store");
  });
}

for (const response of [null, {}, { version: 604 }, { version: "0.6.4-beta.1" }, { version: "v1.2.3-rc.1" }, { version: "1.2.3+" }, { version: "01.2.3" }, { version: "<img src=x>" }]) {
  test(`invalid/prerelease metadata ${JSON.stringify(response)} leaves downloads intact`, async () => {
    const ctx = load({ response });
    await settle();
    assert.equal(ctx.elements["direct-version"].hidden, true);
    assert.equal(ctx.elements["direct-version"].textContent, "");
    assert.equal(ctx.elements["direct-btn"].attrs.href, direct);
    assert.equal(ctx.elements["quark-btn"].attrs.href, quark);
    assert.equal(ctx.elements["github-btn"].attrs.href, github);
  });
}

for (const failure of ["offline", "http", "json"]) {
  test(`${failure} metadata does not block counters or Quark copy`, async () => {
    const ctx = load({ failure });
    for (const method of ["direct", "quark", "github"]) ctx.window.bump(method);
    let prevented = false;
    ctx.window.copyCode("quark", { preventDefault() { prevented = true; } });
    await settle();
    assert.equal(ctx.elements["direct-version"].hidden, true);
    assert.equal(ctx.elements["direct-btn"].attrs.href, direct);
    assert.equal(ctx.elements["quark-btn"].attrs.href, quark);
    assert.equal(ctx.elements["github-btn"].attrs.href, github);
    assert.equal(ctx.code.textContent, "Tx4q");
    assert.equal(ctx.elements["code-quark"].style.display, "inline-flex");
    assert.deepEqual(ctx.copies, ["Tx4q"]);
    assert.equal(prevented, true);
    assert.equal(ctx.elements["code-quark"].classList.contains("copied"), true);
    ctx.timers[0]();
    assert.equal(ctx.elements["code-quark"].classList.contains("copied"), false);
    assert.deepEqual(ctx.events.map(event => event[2].method), ["direct", "quark", "github"]);
    assert.equal(ctx.animations.length, 3);
    assert.ok(ctx.animations.every(([el, value]) => el === ctx.elements["stat-downloads"] && value === 123));
  });
}

test("Beta optional label is isolated, anonymous and never replaces native download links", async () => {
  for (const version of ['0.6.5-beta.10', '1.2.3-rc.1+build.2', '1.2.3-1']) {
    const ctx = load({ beta: true, betaResponse: { version, url: 'https://untrusted.invalid/file' } });
    await settle();
    assert.equal(ctx.elements['beta-version'].textContent, 'v' + version);
    assert.equal(ctx.elements['beta-version'].hidden, false);
    assert.equal(ctx.elements['direct-version'].textContent, 'v0.6.4');
    assert.equal(ctx.elements['beta-direct-btn'].attrs.href, betaDirect);
    assert.equal(ctx.elements['beta-github-btn'].attrs.href, betaGithub);
    assert.equal(ctx.requests.length, 2);
    assert.equal(ctx.requests[1].url, betaManifest);
    assert.equal(ctx.requests[1].options.credentials, 'omit');
    assert.equal(ctx.requests[1].options.cache, 'no-store');
  }
});

test("Beta metadata failures or wrong-channel versions never send Beta visitors to Stable", async () => {
  for (const options of [
    ...['offline', 'http', 'json'].map(betaFailure => ({ betaFailure })),
    ...[null, {}, { version: '1.2.3' }, { version: '1.2.3+build.5' }, { version: '1.2.3-01' }, { version: '<img src=x>' }].map(betaResponse => ({ betaResponse }))
  ]) {
    const ctx = load({ beta: true, ...options });
    await settle();
    assert.equal(ctx.elements['beta-version'].hidden, true);
    assert.equal(ctx.elements['beta-direct-btn'].attrs.href, betaDirect);
    assert.equal(ctx.elements['beta-github-btn'].attrs.href, betaGithub);
    assert.equal(ctx.elements['direct-btn'].attrs.href, direct);
  }
});

test("counter and clipboard rejection remain non-fatal", async () => {
  const ctx = load({ failure: "offline", counterFailure: true, clipboardFailure: true });
  ctx.window.bump("direct");
  ctx.window.copyCode("quark", { preventDefault() {} });
  await settle();
  assert.equal(ctx.animations.length, 0);
  assert.equal(ctx.elements["direct-btn"].attrs.href, direct);
  assert.equal(ctx.elements["quark-btn"].attrs.href, quark);
});
