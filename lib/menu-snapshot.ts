import "server-only";
import { cache } from "react";
import data from "@/data/menu-snapshot.json";
import type { Product } from "@/lib/catalog";
import { createReader } from "./posMenu";

const read = createReader(data.products);
const categories: Record<string, string> = {
  "CIGARETTES": "cigarettes", "PREROLLS": "pre-rolls", "ADD ONS": "accessories",
  "VAPE PENS": "vape-disposables", "VAPE DISPOSABLE": "vape-disposables",
  "EDIBLES": "edibles", "CONCENTRATES": "concentrates",
};

function controlled(category: string, name: string) {
  const label = category + " " + name;
  return !/BACKWOOD|CIGARILLO|PAPER|POUCH|ZYN|VELO|WRAP/i.test(label) && /CIGARETTE|GRABBA/i.test(label);
}

export function controlledProduct(product: Product) {
  return controlled(product.category, product.name);
}

export const menuForSurface = cache(async (show: boolean) => {
  const result = await read();
  const items = result.items.filter(item => show || !controlled(item.category, item.name));
  const products: Product[] = result.flowers.map(f => ({
    sku: f.sku, name: f.name, slug: f.slug.endsWith("-flower-" + f.sku) ? f.slug : f.slug + "-flower-" + f.sku,
    category: "flower", tier: f.tier, type: f.type, thc: f.thc, mg: "", image: f.image,
    prices: (["3g", "5g", "14g", "28g"] as const).flatMap(size => {
      const point = f[`price${size}`];
      const label = size === "5g" && f.tier !== "AA" ? "6g" : size;
      return point ? [{ label, amount: point.regular, regular: point.regular, sale: null }] : [];
    }),
  }));
  for (const item of items) {
    const amount = Number(item.price.slice(1));
    const category = categories[item.category] || "other";
    products.push({
      sku: item.sku, name: item.name, slug: item.slug.endsWith("-item-" + item.sku) ? item.slug : item.slug + "-item-" + item.sku,
      category: !show && category === "cigarettes" ? "other" : category, tier: "",
      type: item.type, thc: item.thc, mg: item.mg, image: item.image,
      prices: [{ label: "Each", amount, regular: amount, sale: null }],
    });
  }
  return { ...result, items, products };
});

export async function visibleProducts(webOn: boolean) {
  return (await menuForSurface(webOn)).products;
}
