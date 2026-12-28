import Link from "next/link";
import { Catalog } from "@/components/Catalog";
import { CatalogNotice } from "@/components/CatalogPage";
import type { Product } from "@/lib/catalog";
import { getCigaretteDecision } from "@/lib/cigarette-control";
import { visibleProducts } from "@/lib/menu-snapshot";
import { SITE, canonical, meta } from "@/lib/site";

const PAGE_PATH = "/native-cigarettes-centre-st";
const PAGE_URL = canonical(PAGE_PATH);

export const metadata = meta(
  "Native Cigarettes at 15 Centre St S",
  "Native cigarette packs and cartons at Centre Smoke Vape Shop, 15 Centre St S. Call 289-804-0155 to confirm hours and the current pack and carton selection. Adults 19+.",
  PAGE_PATH
);

const FAQS = [
  {
    q: "Where can I ask about native cigarette packs and cartons at Centre Smoke Vape Shop?",
    a: "Centre Smoke Vape Shop is at 15 Centre St S. Call 289-804-0155 to ask about the cigarette packs and cartons listed for adult shoppers, then visit the shop with government-issued ID."
  },
  {
    q: "Are cigarette sales at 15 Centre St S packs and cartons only?",
    a: "Yes. This page covers cigarette packs and cartons at Centre Smoke Vape Shop. Ask staff for the pack or carton format you want when you call or visit 15 Centre St S."
  },
  {
    q: "What hours should I use before visiting for cigarette packs and cartons?",
    a: "Approved public hours are not published on this website yet. Call 289-804-0155 to confirm today's hours before travelling to 15 Centre St S."
  },
  {
    q: "Do adults need ID to buy cigarette packs and cartons at Centre Smoke?",
    a: "Yes. Cigarette packs and cartons are for adults 19+. Bring government-issued photo ID, because age verification may be required in store at 15 Centre St S."
  },
  {
    q: "Where do the cigarette pack and carton cards on this Centre St S page come from?",
    a: "The cards load from the same Centre Smoke menu used on the cigarette category. Names and listed prices can change. Open a card for the product page, or call 289-804-0155 if the grid is empty."
  }
] as const;

function isCigaretteCategory(category: string) {
  const key = category.trim().toUpperCase();
  return key === "CIGARETTE" || key === "CIGARETTES";
}

function isPackOrCartonCigarette(product: Product) {
  if (!isCigaretteCategory(product.category)) return false;
  const label = `${product.category} ${product.name}`;
  return !/BACKWOOD|CIGARILLO|PAPER|POUCH|ZYN|VELO|WRAP|GRABBA/i.test(label);
}

async function loadCigaretteCards(): Promise<{ webOn: boolean; products: Product[] }> {
  try {
    const { webOn } = await getCigaretteDecision();
    if (!webOn) return { webOn: false, products: [] };
    return { webOn: true, products: (await visibleProducts(true)).filter(isPackOrCartonCigarette) };
  } catch {
    return { webOn: false, products: [] };
  }
}

export default async function NativeCigarettesCentreStPage() {
  const { webOn, products: cigarettes } = await loadCigaretteCards();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonical("/") },
      { "@type": "ListItem", position: 2, name: "Native Cigarettes Centre St", item: PAGE_URL }
    ]
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />

      <section className="page-hero native-cig-hero">
        <div className="shell narrow">
          <p className="eyebrow">Native cigarettes · 15 Centre St S</p>
          <h1>Native cigarettes</h1>
          <p className="lede">
            Adult shoppers can review cigarette packs and cartons for {SITE.name} at {SITE.address}.
            Call {SITE.phone} to confirm today&apos;s hours and the current pack and carton selection before you visit.
          </p>
          <div className="button-row">
            {webOn ? <Link className="button button--primary" href="/menu/cigarettes">Browse cigarette packs</Link> : <Link className="button button--primary" href="/visit">Visit details</Link>}
            <a className="button button--ghost" href={SITE.tel}>Call {SITE.phone}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="status-grid">
            <article className="status-card">
              <h3>Shop details</h3>
              <p><strong>{SITE.name}</strong></p>
              <p>{SITE.address}</p>
              <p><a href={SITE.tel}>{SITE.phone}</a></p>
              <p>Call to confirm today&apos;s hours. The city and postal code stay unpublished until the store record is approved.</p>
            </article>
            <article className="status-card">
              <h3>Packs and cartons</h3>
              <p>This Centre St S page is for cigarette packs and cartons only. Ask for the pack or carton format you want when you call or visit.</p>
              <p>Adults 19+ should bring government-issued photo ID. Age verification may be required in store.</p>
            </article>
          </div>

          <h2 className="catalog-products-heading">Cigarette packs and cartons on the Centre Smoke menu</h2>
          <p>
            These cards come from the same menu loader used for the cigarette category. Open a card for the product page.
            Listed names and prices can change, so call {SITE.phone} if one pack or carton is the reason for the trip.
          </p>
          <CatalogNotice />
          {cigarettes.length > 0 ? (
            <Catalog products={cigarettes} />
          ) : (
            <div className="notice">
              <strong>Cigarette cards are unavailable right now</strong>
              {webOn
                ? <>Open the <Link href="/menu/cigarettes">cigarette category</Link> or call <a href={SITE.tel}>{SITE.phone}</a> to confirm current packs and cartons at {SITE.address}.</>
                : <>Call <a href={SITE.tel}>{SITE.phone}</a> to confirm current packs and cartons at {SITE.address}, or review <Link href="/visit">visit details</Link>.</>}
            </div>
          )}
        </div>
      </section>

      <section className="section split-section">
        <div className="shell narrow prose">
          <h2>Visit {SITE.address} for packs and cartons</h2>
          <p>
            {SITE.name} is the shop named on this website for {SITE.address}. Use this page for native cigarette packs and cartons,
            then call {SITE.phone} before travelling because approved public hours are still held.
          </p>
          <p>
            Compare pack and carton listings on the cards above{webOn ? <>, or open the <Link href="/cigarettes">cigarette category notes</Link> and the <Link href="/menu/cigarettes">cigarette menu</Link></> : null}.
            Nicotine vapes stay on the <Link href="/nicotine-vape">nicotine vape page</Link>. Visit planning stays on the <Link href="/visit">visit page</Link>.
          </p>
          <p>
            Tobacco products are for adults 19+. Follow the package information supplied with each pack or carton.
            This page does not publish a locked brand list, a city name, or a postal code.
          </p>

          <h2>Centre St S cigarette questions</h2>
          <div className="faq-list">
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
