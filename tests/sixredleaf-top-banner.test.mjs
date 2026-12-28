import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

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
  assert.match(bannerConfig, /visible: true/);
});
