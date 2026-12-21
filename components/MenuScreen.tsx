"use client";

import { useEffect, useState } from "react";
import { categoryName, money, type Product } from "@/lib/catalog";
import styles from "./MenuScreen.module.css";

export function MenuScreen({ products, flower }: { products: Product[]; flower: boolean }) {
  const [tick, advance] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => advance(n => n + 1), 12000);
    return () => clearInterval(interval);
  }, []);
  const pages = Math.max(1, Math.ceil(products.length / 14));
  const page = tick % pages;
  const slice = products.slice(page * 14, page * 14 + 14);
  return <main className={styles.board} id="main">
    <header><strong>Centre Smoke</strong><h1>{flower ? "Flower" : "Shop menu"}</h1><span>{page + 1} / {pages}</span></header>
    <section>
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
