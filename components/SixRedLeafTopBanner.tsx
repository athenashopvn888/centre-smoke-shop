"use client";

import { usePathname } from "next/navigation";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

function isTvBoardPath(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/tv" || pathname === "/tv2" || pathname.startsWith("/tv/") || pathname.startsWith("/tv2/");
}

export function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const srl = useSixRedLeafBannerConfig();
  if (isTvBoardPath(pathname) || !srl.visible) return null;

  return (
    <aside className="sixredleaf-banner" aria-label="Sponsored">
      <div className="sixredleaf-banner__inner">
        <a
          className="sixredleaf-banner__link"
          href={srl.href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
        >
          <picture className="sixredleaf-banner__frame">
            <source
              media="(min-width: 768px)"
              srcSet={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
              width={1440}
              height={480}
            />
            <img
              src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
              alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
              width={800}
              height={800}
            />
          </picture>
        </a>
      </div>
    </aside>
  );
}
