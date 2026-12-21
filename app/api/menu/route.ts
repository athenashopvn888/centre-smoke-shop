import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { menuForSurface } from "@/lib/menu-snapshot";
import { contentStatusHeaders, getCigaretteDecision } from "@/lib/cigarette-control";

export const dynamic = "force-dynamic";

export async function GET() {
  const { webOn } = await getCigaretteDecision();
  const { products, stockDate, source } = await menuForSurface(webOn);
  const productHash = createHash("sha256").update(JSON.stringify(products)).digest("hex");
  return NextResponse.json(
    { state: source, storeCode: "CSS01", liveAvailability: source === "full-pos", stockDate, products, productHash },
    { headers: contentStatusHeaders }
  );
}
