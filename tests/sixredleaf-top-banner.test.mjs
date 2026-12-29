import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { parseSixRedLeafBannerConfig } from "../components/useSixRedLeafBannerConfig.ts";

const root = process.cwd();

test("SixRedLeaf banner stays wired to the fleet config switch and default delivery URL", async () => {
  const [layout, banner, bannerConfig] = await Promise.all([
    readFile(path.join(root, "app", "layout.tsx"), "utf8"),
    readFile(path.join(root, "components", "SixRedLeafTopBanner.tsx"), "utf8"),
    readFile(path.join(root, "components", "useSixRedLeafBannerConfig.ts"), "utf8")
  ]);

  assert.match(layout, /<SixRedLeafTopBanner \/>/);
  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /const srl = useSixRedLeafBannerConfig\(\);/);
  assert.match(banner, /!srl\.visible/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /srl\.desktopImage \?\? "\/images\/sixredleaf-delivery-desktop\.webp"/);
  assert.match(banner, /srl\.mobileImage \?\? "\/images\/sixredleaf-delivery-mobile\.webp"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(bannerConfig, /"use client";/);
  assert.match(bannerConfig, /fleet_banner_config\?id=eq\.srl_top_banner/);
  assert.match(bannerConfig, /SRL_STORE_IDS: string\[\] = \["CSS", "CSS01", "centre-smoke-shop"\]/);
  assert.match(bannerConfig, /https:\/\/sixredleaf\.com\/delivery/);
  assert.match(bannerConfig, /cache: "no-store"/);
  assert.match(bannerConfig, /headers: \{ apikey: CONFIG_KEY \}/);
  assert.match(bannerConfig, /setTimeout\(\(\) => controller\.abort\(\), 4000\)/);
  assert.match(bannerConfig, /visible: false/);
  assert.match(bannerConfig, /record\.enabled !== true/);
  assert.doesNotMatch(bannerConfig, /visible: true,\s*\n\s*href: DEFAULT_HREF/);
  assert.doesNotMatch(bannerConfig, /row\.enabled !== false/);
});

test("SixRedLeaf banner stays hidden unless the fleet config explicitly enables this store", () => {
  assert.equal(parseSixRedLeafBannerConfig(null).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ href: "https://sixredleaf.com/delivery" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "CSS" }]).visible, false);
  assert.equal(parseSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["css01"] }]).visible, false);

  const enabled = parseSixRedLeafBannerConfig([{
    enabled: true,
    href: " https://example.com/srl ",
    desktop_image: " https://cdn.example/desktop.webp ",
    mobile_image: " https://cdn.example/mobile.webp "
  }]);
  assert.equal(enabled.visible, true);
  assert.equal(enabled.href, "https://example.com/srl");
  assert.equal(enabled.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(enabled.mobileImage, "https://cdn.example/mobile.webp");
});
