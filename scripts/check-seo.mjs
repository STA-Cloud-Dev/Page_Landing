import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Check the shipped HTML, not just source metadata. Run after next build.
const output = fileURLToPath(new URL("../out/", import.meta.url));
const origin = "https://stacloud.eu.cc";
const read = (file) => readFileSync(path.join(output, file), "utf8");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => match[1],
);
assert.equal(urls.length, 46, "Review the public sitemap when routes change");
assert.ok(
  urls.includes(`${origin}/pricing/`) && urls.includes(`${origin}/network/`),
  "Missing dedicated catalog/map routes",
);
assert.ok(
  urls.includes(`${origin}/about/`),
  "Missing factual brand/service page",
);
assert.ok(urls.includes(`${origin}/history/`), "Missing brand history page");
assert.ok(urls.includes(`${origin}/vps/`), "Missing VPS/hosting service page");
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
assert.deepEqual(
  read("sitemap.txt").trim().split(/\r?\n/),
  urls,
  "Text sitemap must match XML exactly",
);
assert.equal(read("CNAME").trim(), "stacloud.eu.cc");
assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));

for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin, `Wrong sitemap domain: ${url}`);
  assert.ok(parsed.pathname.endsWith("/"), `Noncanonical sitemap path: ${url}`);
  const html = read(path.join(parsed.pathname.slice(1), "index.html"));
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    `Expected one H1: ${url}`,
  );
  const canonicals = [
    ...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/g),
  ];
  assert.equal(canonicals.length, 1, `Expected one canonical: ${url}`);
  assert.equal(canonicals[0][1], url, `Canonical differs from sitemap: ${url}`);
  assert.ok(/<title>[^<]+<\/title>/.test(html), `Missing title: ${url}`);
  assert.ok(
    /<meta name="description" content="[^"]+"/.test(html),
    `Missing description: ${url}`,
  );
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.ok(
    robots?.includes("index") && !robots.includes("noindex"),
    `Not indexable: ${url}`,
  );
  // The support mailbox stacloud.dev@gmail.com is valid; only reject old web URLs.
  assert.ok(
    !/https?:\/\/(?:www\.)?stacloud\.dev(?:[\/"\s<]|$)/i.test(html),
    `Old domain URL in exported page: ${url}`,
  );
}

const home = read("index.html");
const graph = [
  ...home.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  ),
].flatMap((match) => JSON.parse(match[1])["@graph"] || []);
for (const type of ["Organization", "WebSite", "WebPage", "Service"]) {
  assert.equal(
    graph.filter((node) => node["@type"] === type).length,
    type === "Service" ? 2 : 1,
    `Missing/duplicate ${type}`,
  );
}
const website = graph.find((node) => node["@type"] === "WebSite");
assert.equal(website.url, `${origin}/`);
assert.equal(website.name, "STACloud");
assert.ok(website.alternateName.includes("STA Cloud"));
assert.ok(website.alternateName.includes("STA Cloud Hosting"));
const ids = new Set(graph.map((node) => node["@id"]));
function checkReferences(value) {
  if (!value || typeof value !== "object") return;
  if (Object.keys(value).length === 1 && value["@id"]) {
    assert.ok(
      ids.has(value["@id"]),
      `Unresolved schema reference: ${value["@id"]}`,
    );
  }
  Object.values(value).forEach(checkReferences);
}
graph.forEach(checkReferences);
const heading = home
  .match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1]
  .replace(/<[^>]*>/g, " ");
assert.match(heading, /STA Cloud/);
assert.match(heading, /VPS/);
console.log(
  `SEO export checks passed: ${urls.length} pages, canonical URLs, indexability, brand schema.`,
);

const about = read("about/index.html");
const aboutNodes = [
  ...about.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  ),
].flatMap((match) => JSON.parse(match[1])["@graph"] || []);
const aboutPage = aboutNodes.find((node) => node["@type"] === "AboutPage");
assert.equal(aboutPage?.url, `${origin}/about/`);
assert.equal(aboutPage?.mainEntity?.["@id"], `${origin}/#organization`);
assert.ok(
  about.includes("Gia hạn 0đ") && about.includes("CPU"),
  "Missing visible service facts",
);
assert.ok(
  home.includes('href="/about/"'),
  "Brand facts must be linked from home",
);
const llms = read("llms.txt");
assert.ok(
  llms.includes(`${origin}/about/`) && llms.includes(`${origin}/free/`),
  "Missing public facts links in text index",
);
assert.ok(
  !/https?:\/\/(?:www\.)?stacloud\.dev(?:[\/\s]|$)/i.test(llms),
  "Old web domain in text index",
);
const vpsHtml = read("vps/index.html");
const vpsCatalog = [
  ...vpsHtml.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  ),
]
  .flatMap((match) => {
    const node = JSON.parse(match[1]);
    return node["@graph"] || [node];
  })
  .find((node) => node["@type"] === "ItemList");
assert.equal(vpsCatalog?.itemListElement?.length, 37);
for (const entry of vpsCatalog.itemListElement) {
  assert.ok(
    vpsHtml.includes(entry.item.name) ||
      vpsHtml.includes(entry.item.name.replace("ICS Oracle ", "")),
    `Catalog item must be visible: ${entry.item.name}`,
  );
  assert.equal(entry.item.provider.name, "ICS");
  assert.equal(entry.item.url, "https://oci.ics.vn/cloud/pricing");
}
console.log(
  "GEO checks passed: visible facts, AboutPage identity, public discovery links.",
);

// Check customer-visible HTML on both languages and responsive layouts. Next's
// hydration/JSON-LD payloads can contain facts that neither layout renders.
const catalogText = (fragment) => fragment.replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0/g, " ").replace(/\s+/g, " ").trim();

const numberedPlans = (name, quotas) => Object.fromEntries(
  quotas.map((quota, i) => [name + " " + (i + 1), quota])
);
// Snapshot of the provider's monthly outbound allowances, not disk sizes.
const expectedQuotas = {
  standard: numberedPlans("Starter", [100, 100, 100, 100, 200]),
  premium: numberedPlans("Professional", [200, 300, 400, 400, 400, 400]),
  enterprise: numberedPlans("Enterprise", [500, 600, 600, 800, 800, 1200, 1800, 2400]),
  gpu: {
    "VM.GPU2.1": 1200, "VM.GPU.A10.1": 1500, "BM.GPU2.2": 2800,
    "VM.GPU.A10.2": 3000, "BM.GPU.A10.4": 6400, "BM.GPU.L40S.4": 11200,
    "BM.GPU4.8": 6400, "BM.GPU3.8": 5200, "BM.GPU.A100-v2.8": 12800,
    "BM.GPU.RTXPRO.8": 14400, "BM.GPU.MI300X.8": 11200, "BM.GPU.GB200.4": 14400,
    "BM.GPU.MI355X.8": 12800, "BM.GPU.GB300.4": 14400, "BM.GPU.H200.8": 11200,
    "BM.GPU.H100.8": 11200, "BM.GPU.B200.8": 12800, "BM.GPU.B300.8": 12800,
  },
};

for (const [locale, html] of [["vi", vpsHtml], ["en", read("en/vps/index.html")]]) {
  const en = locale === "en";
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  for (const [group, expected] of Object.entries(expectedQuotas)) {
    const section = body.match(new RegExp('<section\\b[^>]*\\bid="' + group + '"[^>]*>([\\s\\S]*?)</section>'))?.[1];
    assert.ok(section, locale + ": missing Oracle section " + group);
    const groupText = catalogText(section);
    if (group === "gpu") {
      assert.doesNotMatch(groupText, /300\s*Mbps|50\s*%/, "GPU must not inherit the standard CPU/network limits");
    } else {
      assert.match(groupText, /50\s*%/, "Missing ICS burstable CPU baseline for " + group);
      assert.match(groupText, /300\s*Mbps/, "Missing ICS standard network speed for " + group);
    }
    const rows = [...(section.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/)?.[1] || "")
      .matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => m[1]);
    const cards = [...section.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map((m) => m[1]);
    for (const [layout, items] of [["table", rows], ["mobile", cards]]) {
      const names = [];
      for (const item of items) {
        const heading = layout === "table" ? /<th\b[^>]*\bscope="row"[^>]*>([\s\S]*?)<\/th>/ : /<h3\b[^>]*>([\s\S]*?)<\/h3>/;
        const title = catalogText(item.match(heading)?.[1] || "");
        const headingText = title.replace(/^ICS Oracle\s+/, "").trim();
        const name = Object.keys(expected).find((key) => headingText === key || headingText.startsWith(key + " "));
        const context = [locale, group, layout, name || title].join(" / ");
        assert.ok(name, "Unexpected catalog item: " + context);
        names.push(name);
        const text = catalogText(item);
        const quota = expected[name].toLocaleString(en ? "en-US" : "vi-VN");
        const allowance = en ? /([\d.,]+) GB outbound\/month/i : /([\d.,]+) GB lưu lượng ra\/tháng/i;
        assert.equal(text.match(allowance)?.[1], quota, "Wrong monthly allowance: " + context);
        assert.ok(text.includes(en ? "$0.04/GB" : "1.000 VNĐ/GB"), "Wrong price for extra traffic: " + context);
        assert.ok(item.includes('href="https://oci.ics.vn/cloud/pricing"'), "Missing provider CTA: " + context);
        assert.match(text, /\b(?:Xeon|EPYC|Grace)\b/i, "Missing host CPU family: " + context);
        if (group !== "gpu") {
          assert.match(text, /\bStandard\.E5\.Flex\b/i, "Missing standard shape: " + context);
          assert.match(text, /\bEPYC\s+9J14\b/i, "Missing standard CPU: " + context);
          assert.match(text, /\b2[.,]4\b/, "Missing standard base clock: " + context);
          assert.match(text, /\b3[.,]7\b/, "Missing standard boost clock: " + context);
        } else {
          // These shapes share a CPU, but only H100.8 has published shape clocks.
          if (name === "BM.GPU.H100.8" || name === "BM.GPU.H200.8") {
            assert.match(text, /Xeon Platinum 8480\+/, "Wrong GPU host CPU: " + context);
            if (name === "BM.GPU.H200.8") assert.doesNotMatch(text, /\bGHz\b/i, "Invented shape clock: " + context);
            else assert.match(text, /3[,.]8\s*GHz/i, "Missing published shape clock: " + context);
          }
          if (name === "BM.GPU.GB200.4" || name === "BM.GPU.GB300.4") {
            assert.match(text, /\bGrace\b/i, "Wrong host CPU for Grace family: " + context);
          }
        }
      }
      assert.deepEqual(names.sort(), Object.keys(expected).sort(), "Catalog plan set: " + [locale, group, layout].join("/"));
    }
  }
  assert.match(body, /href="https:\/\/oci\.ics\.vn\/terms(?:[#/][^"]*)?"/, "Missing provider traffic terms: " + locale);
  const prepaid = en ? /prepaid|prepay|pre-paid/i : /trả trước/i;
  assert.ok([...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].some((match) => {
    const paragraph = catalogText(match[1]);
    return /\b10 GB\b/.test(paragraph) && prepaid.test(paragraph);
  }), "Missing prepaid 10 GB block policy: " + locale);
}
for (const fact of [
  origin + "/vps/", origin + "/en/vps/", "Starter 1", "EPYC 9J14",
  "100 GB lưu lượng ra/tháng", "100 GB outbound/month", "1.000 VNĐ/GB", "$0.04/GB",
  "10 GB", "https://oci.ics.vn/terms",
]) assert.ok(llms.includes(fact), "Missing Oracle discovery fact in llms.txt: " + fact);
console.log("Oracle catalog checks passed: 37 plan quotas and host CPUs in desktop/mobile VI/EN HTML, extra-traffic terms and text discovery.");

const pricing = read("pricing/index.html");
assert.ok(
  pricing.includes("Dev 3") && pricing.includes("1536 MB RAM"),
  "Current Dev plans must be rendered in catalog HTML",
);
assert.ok(
  !pricing.includes("ICS Oracle VM.GPU"),
  "ICS products must remain separate from own hosting catalog",
);
assert.ok(
  read("network/index.html").includes("Canada Southeast (Toronto)"),
  "Region catalog must remain crawlable",
);
for (const anchor of [
  "plans",
  "network",
  "free-hosting",
  "openclaw",
  "benefits",
  "faq",
  "policies",
]) {
  assert.ok(
    home.includes(`id="${anchor}"`),
    `Preserve existing home anchor: ${anchor}`,
  );
}
assert.ok(
  home.includes('href="/pricing/"') && home.includes('href="/network/"'),
  "Missing home links to dedicated pages",
);
assert.ok(
  urls.includes(`${origin}/vps/`) && !urls.includes(`${origin}/vps-hosting/`),
  "Only new VPS canonical belongs in sitemap",
);
for (const group of ["standard", "premium", "enterprise", "gpu"]) {
  assert.ok(
    vpsHtml.includes(`id="${group}"`),
    `Missing VPS product group: ${group}`,
  );
}
const legacyVps = read("vps-hosting/index.html");
assert.ok(
  legacyVps.includes(`0;url=${origin}/vps/`),
  "Legacy VPS path must forward to new URL on static host",
);
assert.ok(
  legacyVps.includes("noindex"),
  "Legacy fallback must not create duplicate indexed content",
);

for (const file of [
  "index.html",
  "pricing/index.html",
  "free/index.html",
  "about/index.html",
  "llms.txt",
]) {
  assert.ok(
    !/node[ -]?test/i.test(read(file)),
    `Retired free plan mentioned: ${file}`,
  );
}
assert.ok(
  read("free/index.html").includes("Free Forever") &&
    read("free/index.html").includes("Cấu hình"),
  "Missing Free Forever policy",
);

// Language and migration checks use the exported documents Google will receive.
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const english = pathname.startsWith("/en/");
  const viPath = english ? pathname.replace(/^\/en/, "") : pathname;
  const enPath = `/en${viPath}`;
  const html = read(path.join(pathname.slice(1), "index.html"));
  assert.ok(
    html.includes(`<html lang="${english ? "en" : "vi"}"`),
    `Wrong document language: ${url}`,
  );
  for (const [lang, translatedPath] of [
    ["vi", viPath],
    ["en", enPath],
    ["x-default", viPath],
  ]) {
    assert.ok(
      html.includes(`hrefLang="${lang}" href="${origin}${translatedPath}"`) ||
        html.includes(`hreflang="${lang}" href="${origin}${translatedPath}"`),
      `Missing language alternate ${lang}: ${url}`,
    );
  }
  assert.ok(
    !html.includes('href="/free-server/') &&
      !html.includes('href="https://stacloud.eu.cc/free-server/'),
    `Old free link in ${url}`,
  );
}
assert.ok(
  urls.includes(`${origin}/free/`) && !urls.includes(`${origin}/free-server/`),
);
const oldFree = read("free-server/index.html");
assert.ok(
  oldFree.includes(`0;url=${origin}/free/`) && oldFree.includes("noindex"),
  "Retired FREE URL must forward and remain noindex",
);
// Check the Free DEV card itself: RAM changed, not its separate 1024 MB disk.
for (const route of ["free/index.html", "en/free/index.html"]) {
  const cards = read(route).match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
  const dev = cards.find((card) => card.includes(">STA Cloud Free DEV</h3>"));
  assert.ok(dev?.includes("<dd>512 MB RAM</dd>"), `Wrong Free DEV RAM on ${route}`);
  assert.ok(dev.includes("<dd>1024 MB</dd>"), `Wrong Free DEV disk on ${route}`);
}
for (const route of ["pricing/index.html", "en/pricing/index.html"]) {
  const html = read(route);
  const cards = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
  const rows = html.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/g) ?? [];
  for (const [id, name, ram] of [
    ["free-dev", "STA Cloud Free DEV", 512],
    ["dev-1", "Dev 1", 768],
  ]) {
    const card = cards.find((entry) => entry.includes(`id="${id}"`));
    const row = rows.find((entry) => entry.includes(`<th scope="row">${name}</th>`));
    assert.ok(card?.includes(`<dd>${ram} MB RAM</dd>`), `Wrong ${name} RAM in card: ${route}`);
    assert.ok(row?.includes(`<td>${ram} MB RAM</td>`), `Wrong ${name} RAM in table: ${route}`);
  }
}
const enFree = read("en/free/index.html");
for (const fact of [
  "Free Forever",
  "75% CPU",
  "50% CPU",
  "2048 MB RAM",
  "512 MB RAM",
  "Resources may change",
  "$0.00",
])
  assert.ok(enFree.includes(fact), `Missing English FREE fact: ${fact}`);
console.log(
  "International SEO checks passed: 46 canonical pages, static VI/EN, reciprocal hreflang, legacy FREE forwarding.",
);

for (const prefix of ['', 'en/']) {
 const hub=read(`${prefix}policies/index.html`);
 const policySchema=[...hub.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1])).find(n=>n['@type']==='CollectionPage');
 assert.equal(policySchema?.mainEntity?.numberOfItems,7,'Policy hub must contain exactly seven documents');
 for(const [page,anchors]of Object.entries({terms:['fair-use','abuse','suspension-appeal','network-policy','tunnel-access','renewal-expiration'],refund:['billing'],sla:['support','sla-credit'],security:['backup-restore'],privacy:['data-retention','mcp-logs'],cookies:['browser-storage'],partner:['partner-voucher']})){
  const html=read(`${prefix}${page}/index.html`);
  for(const anchor of anchors){assert.ok(html.includes(`id="${anchor}"`),`Missing policy anchor ${prefix}${page}#${anchor}`);assert.ok(hub.includes(`/${prefix}${page}/#${anchor}`),`Missing policy discovery link ${anchor}`);}
 }
}
console.log('Policy checks passed: seven documents per language and all required policy topics linked.');

const minimalSitemap = read('sitemap-pages.xml');
assert.ok(!minimalSitemap.includes(String.fromCharCode(92) + 'n'), 'XML must contain real line breaks');
const minimalUrls = [...minimalSitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
assert.deepEqual(minimalUrls, urls, 'Minimal XML must use the same canonical inventory');
assert.ok(!minimalSitemap.includes('xhtml:link'), 'Keep fallback XML minimal');
assert.ok(read('robots.txt').includes(`${origin}/sitemap-pages.xml`), 'Discover minimal sitemap through robots');
console.log('Minimal sitemap checks passed: canonical inventory matches multilingual XML.');

// Verify exported prices, including server-rendered mobile cards and desktop tables.
for (const page of ['', 'pricing/', 'free/', 'about/']) {
  const html = read(`en/${page}index.html`);
  assert.ok(html.includes('US$1 = 25,000 VND = 25,000 Credit'), `Missing USD conversion: en/${page}`);
  for (const price of html.matchAll(/<p class="plan-price[^"]*">([^<]+)<\/p>/g)) {
    assert.match(price[1], /^\$[\d,]+\.\d{2}$/, `Non-USD English price: ${price[1]}`);
  }
}
const englishPricing = read('en/pricing/index.html');
for (const price of ['$0.28', '$0.80', '$2.76']) assert.ok(englishPricing.includes(price), `Wrong hosting USD conversion: ${price}`);
const englishOracle = read('en/vps/index.html');
for (const price of ['$14.21', '$1,044.11']) assert.ok(englishOracle.includes(price), `Wrong VPS/GPU USD conversion: ${price}`);
assert.ok(!/\b[\d.,]+ VNĐ/.test(englishOracle), 'English Oracle catalog must not show VND prices');
assert.ok(read('vps/index.html').includes('355.132 VNĐ'), 'Vietnamese VPS pricing changed');
assert.ok(read('pricing/index.html').includes('69.000 Credit'), 'Vietnamese hosting pricing changed');
assert.ok(read('en/index.html').includes('"priceCurrency":"USD"'), 'English offer schema must use USD');
console.log('Currency checks passed: English USD at 25,000 VND, hosting/VPS/GPU prices, and Vietnamese prices preserved.');

for (const prefix of ['', 'en/']) {
  const terms = read(`${prefix}terms/index.html`);
  const refund = read(`${prefix}refund/index.html`);
  const security = read(`${prefix}security/index.html`);
  assert.equal((terms.match(/id="renewal-expiration"/g) || []).length, 1, 'Unique expiry anchor');
  for (const fact of prefix ? ['Activity', '1 hour', '100%', '3 days', 'Customer-requested deletion'] : ['Activity', '1 giờ', '100%', '3 ngày', 'chủ động yêu cầu xóa']) {
    assert.ok(refund.includes(fact), `Missing deletion/refund condition ${prefix}: ${fact}`);
  }
  for (const fact of prefix ? ['$0.20/GB', 'free download', 'Tuesday, Friday and Sunday'] : ['5.000 Credit/GB', 'tải backup miễn phí', 'Thứ 3, Thứ 6 và Chủ nhật']) {
    assert.ok(security.includes(fact), `Missing backup rule ${prefix}: ${fact}`);
  }
}
console.log('Deletion/refund/backup checks passed in both languages.');

for (const prefix of ['', 'en/']) {
  for (const page of ['terms', 'privacy', 'sla', 'refund', 'security', 'cookies', 'partner']) {
    const html = read(`${prefix}${page}/index.html`);
    const articles = [...html.matchAll(/<article class="legal-article"[^>]*>(.*?)<\/article>/gs)];
    assert.ok(articles.length > 0, `Missing policy sections: ${prefix}${page}`);
    for (const [, content] of articles) {
      assert.ok(content.includes('<ul role="list">') && content.includes('<li>'), `Missing policy bullets: ${prefix}${page}`);
      assert.ok(!content.includes('<p>'), `Unformatted policy paragraph: ${prefix}${page}`);
    }
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate policy anchors: ${prefix}${page}`);
  }
  const privacy = read(`${prefix}privacy/index.html`);
  assert.ok(![...privacy.matchAll(/<article class="legal-article"[^>]*>(.*?)<\/article>/gs)].some(m => m[1].includes('100%')), 'Privacy must not contain refund amounts');
  const security = read(`${prefix}security/index.html`);
  assert.ok(!security.includes('id="renewal-expiration"'), 'Security must not duplicate expiry/refund rules');
  const refund = read(`${prefix}refund/index.html`);
  const free = refund.match(/<article class="legal-article"[^>]*>(.*?)<\/article>/s)?.[1];
  assert.ok(free && !free.includes('Tuesday') && !free.includes('Thứ 3'), 'FREE refund section must not include paid backup schedule');
}
console.log('All 14 legal pages passed list formatting, scope and unique-anchor checks.');

// Documentation routes must ship readable content and reciprocal discovery links.
for (const prefix of ['', 'en/']) {
  const hub = read(`${prefix}docs/index.html`);
  for (const slug of ['mcp', 'mcp-api', 'python', 'nodejs', 'eggs']) {
    const docPath = `${prefix}docs/${slug}/`;
    assert.ok(urls.includes(`${origin}/${docPath}`), `Missing docs sitemap route: ${docPath}`);
    assert.ok(hub.includes(`href="/${docPath}"`), `Missing docs hub link: ${docPath}`);
    const html = read(`${docPath}index.html`);
    assert.ok(html.includes('"@type":"TechArticle"'), `Missing article schema: ${docPath}`);
    assert.ok(html.includes('class="docs-section"'), `Missing static documentation: ${docPath}`);
    const sectionIds = [...html.matchAll(/class="docs-section" id="([^"]+)"/g)].map(m => m[1]);
    assert.ok(sectionIds.length > 0, `Missing sections: ${docPath}`);
    assert.equal(new Set(sectionIds).size, sectionIds.length, `Duplicate docs anchors: ${docPath}`);
    for (const id of sectionIds) assert.ok(html.includes(`href="#${id}"`), `Missing docs contents entry: ${id}`);
  }
  assert.ok(read(`${prefix}index.html`).includes(`href="/${prefix}docs/"`), 'Docs must be discoverable from navigation');
}
console.log('Documentation checks passed: 12 canonical VI/EN pages, static articles, schema and navigation.');

for (const prefix of ['', 'en/']) {
  const free = read(`${prefix}free/index.html`);
  const terms = read(`${prefix}terms/index.html`);
  const privacy = read(`${prefix}privacy/index.html`);
  const security = read(`${prefix}security/index.html`);
  assert.ok(free.includes(prefix ? '1st and 15th' : 'ngày 1 và ngày 15'), 'FREE twice-monthly slot notice missing');
  for (const id of ['free-registration', 'ai-mcp-terms', 'policy-changes']) assert.ok(terms.includes(`id="${id}"`), `Terms section missing ${id}`);
  assert.ok(privacy.includes('id="ai-mcp-data"'), 'MCP data disclosure missing');
  assert.ok(security.includes('id="ai-mcp-security"'), 'MCP security controls missing');
  for (const fact of prefix ? ['0.5 GB costs $0.20', '1.2 GB costs $0.40'] : ['0,5 GB tính 1 GB = 5.000 Credit', '1,2 GB tính 2 GB = 10.000 Credit']) assert.ok(security.includes(fact), `Whole-GB fee example missing ${fact}`);
}
console.log('FREE schedule, whole-GB fees and MCP policy checks passed in both languages.');

for (const prefix of ['', 'en/']) {
  const rules = read(prefix + 'terms/index.html').split('id="tunnel-access"')[1].split('</article>')[0];
  assert.equal((rules.match(/<h3>/g) || []).length, 4);
  assert.equal((rules.match(/<tbody>.*?<\/tbody>/s)?.[0].match(/<tr>/g) || []).length, 10);
  for (const term of ['SSH', 'TCP/UDP', 'STAShield', 'Cloudflare Tunnel', 'DDoS', 'playit.gg']) assert.ok(rules.includes(term));
  const security = read(prefix + 'security/index.html').split('</article>').filter(block => block.includes(prefix ? '$0.20/GB' : '5.000 Credit/GB'));
  assert.equal(security.filter(block => block.includes('<article')).length, 1, 'Keep one backup fee section');
  const partner = read(prefix + 'partner/index.html').split('id="partner-voucher"')[1].split('</article>')[0];
  for (const term of ['10%', 'ticket', 'voucher']) assert.ok(partner.includes(term));
}

for (const prefix of ["", "en/"]) {
  const pages = ["policies", "policies/changelog", "terms", "privacy", "sla", "refund", "security", "partner", "cookies"];
  const history = prefix + "policies/changelog/";
  assert.ok(urls.includes(origin + "/" + history));
  const hub = read(prefix + "policies/index.html");
  assert.equal(hub.match(/<tbody>(.*?)<\/tbody>/s)?.[1].match(/<tr>/g)?.length, 6);
  for (const page of pages) {
    const html = read(prefix + page + "/index.html");
    if (page !== "policies/changelog") assert.ok(html.includes('href="/' + history + '"'), page);
    for (const [, dest, id] of html.matchAll(/href="\/((?:en\/)?(?:terms|privacy|sla|refund|security|partner|cookies|policies)(?:\/changelog)?\/)#([^"]+)"/g)) {
      assert.equal(dest.startsWith("en/"), !!prefix, "Wrong policy language: " + dest);
      assert.ok(read(dest + "index.html").includes('id="' + id + '"'), dest + "#" + id);
    }
  }
  assert.ok(read(prefix + "security/index.html").includes(prefix ? "2 weeks to 1 month" : "2 tuần đến 1 tháng"));
}
console.log("Policy history, six summary rows, retention and bilingual cross-links passed.");
