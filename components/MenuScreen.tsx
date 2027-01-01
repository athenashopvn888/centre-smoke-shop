"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { categoryName, money, type Product } from "@/lib/catalog";
import styles from "./MenuScreen.module.css";

export function MenuScreen({ products, flower, sideCard }: { sideCard?: React.ReactNode; products: Product[]; flower: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (flower) return;
    // Re-read the store TV schedule and POS stock without resetting pagination.
    const refresh = window.setInterval(() => router.refresh(), 60_000);
    return () => window.clearInterval(refresh);
  }, [flower, router]);

  const [tick, advance] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => advance(n => n + 1), 12000);
    return () => clearInterval(interval);
  }, []);
  const capacity = sideCard ? 7 : 14;
  const pages = Math.max(1, Math.ceil(products.length / capacity));
  const page = tick % pages;
  const slice = products.slice(page * capacity, page * capacity + capacity);
  return <main className={styles.board} id="main">
    <header><strong>Centre Smoke</strong><h1>{flower ? "Flower" : "Shop menu"}</h1><span>{page + 1} / {pages}</span></header>
    <section style={sideCard ? {gridTemplateColumns:"1fr 1fr"} : undefined}>
      {sideCard && <div style={{gridArea:"1 / 2 / -1 / 3",alignSelf:"center",width:"100%",aspectRatio:"1.45",maxHeight:"100%"}}>{sideCard}</div>}
      {slice.map(item => <article key={item.slug}>
        <div><small>{item.tier || categoryName(item.category)}</small><h2>{item.name}</h2></div>
        <aside>{item.prices.map(price => <strong key={price.label}>
          {flower && <small>{price.label}</small>}{money(price.amount)}
        </strong>)}</aside>
      </article>)}
      {!products.length && <h2>Menu updating</h2>}
    </section>
    <footer>19+ <span>In-store prices · CAD</span></footer>
  </main>;
}
