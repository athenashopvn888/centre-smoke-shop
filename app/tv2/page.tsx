import SetbCard from "./SetbCard";
import { meta } from "@/lib/site";
import { getCigaretteDecision } from "@/lib/cigarette-control";
import { menuForSurface } from "@/lib/menu-snapshot";
import { MenuScreen } from "@/components/MenuScreen";

export const metadata = meta("Information Screen", "Centre Smoke Vape Shop in-store menu.", "/tv2");

export default async function Board() {
  const { tvOn } = await getCigaretteDecision();
  const { products, items } = await menuForSurface(tvOn);
  const rows = products.filter(item => item.category !== "flower");
  rows.sort((a, b) => (a.tier || a.category).localeCompare(b.tier || b.category) || a.name.localeCompare(b.name));
  const cigarettes = items.filter(item => item.category === "CIGARETTES");
  if (!tvOn || !cigarettes.length) return <MenuScreen products={rows} flower={false} />;
  return <MenuScreen products={rows.filter(row => row.category !== "cigarettes")} flower={false}
    sideCard={<SetbCard title="🚬 CIGARETTES" items={cigarettes} />} />;
}
