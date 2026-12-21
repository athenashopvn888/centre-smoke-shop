import { getCigaretteDecision } from "@/lib/cigarette-control";
import { menuForSurface } from "@/lib/menu-snapshot";
import { tvPayload } from "@/lib/posMenu";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { tvOn, webOn } = await getCigaretteDecision();
  const { body, headers } = tvPayload(await menuForSurface(tvOn), new URL(request.url).searchParams.get("type"));
  return Response.json(body, { headers: { ...headers, "x-tv-data-cig-tv": tvOn ? "1" : "0", "x-tv-data-cig-web": webOn ? "1" : "0" } });
}
