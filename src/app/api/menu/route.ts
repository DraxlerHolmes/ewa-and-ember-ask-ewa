import { NextResponse } from "next/server";
import { fetchLiveMenu } from "@/lib/menu";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await fetchLiveMenu();
    return NextResponse.json({
      ok: true,
      count: items.length,
      soldOutCount: items.filter((i) => i.is_sold_out).length,
      eveningOnlyCount: items.filter((i) => i.is_evening_only).length,
      items,
    });
  } catch (err) {
    console.error("Menu health endpoint error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to load live menu items from Supabase.",
      },
      { status: 503 }
    );
  }
}
