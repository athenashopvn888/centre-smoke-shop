"use client";

import { usePathname } from "next/navigation";

function isTvBoardPath(pathname: string | null) {
  if (!pathname) return false;
  return pathname === "/tv" || pathname === "/tv2" || pathname.startsWith("/tv/") || pathname.startsWith("/tv2/");
}

export function SixRedLeafTopBanner() {
  const pathname = usePathname();
  if (isTvBoardPath(pathname)) return null;

  return (
    <aside className="sixredleaf-banner" aria-label="Sponsored">
      <div className="sixredleaf-banner__inner">
        <a
          className="sixredleaf-banner__link"
          href="https://sixredleaf.com/delivery"
          target="_blank"
          rel="sponsored noopener noreferrer"
          aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
        >
          <picture className="sixredleaf-banner__frame">
            <source
              media="(min-width: 768px)"
              srcSet="/images/sixredleaf-delivery-desktop.webp"
              width={1440}
              height={480}
            />
            <img
              src="/images/sixredleaf-delivery-mobile.webp"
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
