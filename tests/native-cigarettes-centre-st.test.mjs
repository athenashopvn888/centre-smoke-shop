import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (file) => readFile(path.join(root, file), "utf8");

test("native cigarettes Centre St page keeps URL, metadata, NAP and schema", async () => {
  const page = await read("app/native-cigarettes-centre-st/page.tsx");
  const site = await read("lib/site.ts");
  assert.match(page, /Native Cigarettes at 15 Centre St S/);
  assert.match(page, /\/native-cigarettes-centre-st/);
  assert.match(page, /SITE\.name/);
  assert.match(page, /SITE\.address/);
  assert.match(page, /SITE\.phone/);
  assert.match(page, /SITE\.tel/);
  assert.match(page, /FAQPage/);
  assert.match(page, /BreadcrumbList/);
  assert.match(page, /<details/);
  assert.match(site, /indexable: false/);
  assert.match(site, /address: "15 Centre St S"/);
  assert.match(site, /phone: "289-804-0155"/);
  assert.doesNotMatch(page, /loose cigarette|single-stick|single stick|single cigarette/i);
  assert.doesNotMatch(page, /delivery available|we deliver|order delivery/i);
});

test("live cigarette grid uses the store menu loader and product routes", async () => {
  const page = await read("app/native-cigarettes-centre-st/page.tsx");
  assert.match(page, /visibleProducts/);
  assert.match(page, /CIGARETTE/);
  assert.match(page, /CIGARETTES/);
  assert.match(page, /Catalog/);
  assert.match(page, /packs and cartons/i);
  assert.match(page, /19\+/);
  assert.match(page, /Call to confirm/);
});

test("homepage, footer and gated sitemap point at the new route", async () => {
  const [home, footer, sitemap] = await Promise.all([
    read("app/page.tsx"),
    read("components/SiteChrome.tsx"),
    read("app/sitemap.ts")
  ]);
  assert.match(home, /href="\/native-cigarettes-centre-st"/);
  assert.match(footer, /href="\/native-cigarettes-centre-st"/);
  assert.match(sitemap, /\/native-cigarettes-centre-st/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(sitemap, /if \(!SITE\.indexable\) return \[\]/);
});
