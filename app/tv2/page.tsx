import { meta } from "@/lib/site";
import { getCigaretteDecision } from "@/lib/cigarette-control";
import { menuForSurface } from "@/lib/menu-snapshot";
import { MenuScreen } from "@/components/MenuScreen";

export const metadata = meta("Information Screen", "Centre Smoke Vape Shop in-store menu.", "/tv2");

export default async function Board() {
  const { tvOn } = await getCigaretteDecision();
  const { products } = await menuForSurface(tvOn);
  const rows = products.filter(item => item.category !== "flower");
  rows.sort((a, b) => (a.tier || a.category).localeCompare(b.tier || b.category) || a.name.localeCompare(b.name));
  return <MenuScreen products={rows} flower={false} />;
}
