import { getServerSupabaseClient } from "./supabase";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string | null;
  is_sold_out: boolean;
  is_evening_only: boolean;
}

interface RawMenuRow {
  id?: string | number;
  name?: string | null;
  category?: string | null;
  price?: number | string | null;
  description?: string | null;
  is_sold_out?: boolean | null;
  is_evening_only?: boolean | null;
}

function parsePrice(value: number | string | null | undefined): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.]/g, "");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return 0;
}

export function formatGbp(price: number): string {
  return `£${price.toFixed(2)}`;
}

/**
 * Fetches all rows from Supabase `menu_items` on the server so Ask Ewa
 * always grounds answers in live stock, pricing, and evening-only flags.
 */
export async function fetchLiveMenu(): Promise<MenuItem[]> {
  const supabase = getServerSupabaseClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select("id, name, category, price, description, is_sold_out, is_evening_only")
    .order("category", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Supabase menu_items query failed: ${error.message}`);
  }

  const rows = (data ?? []) as RawMenuRow[];

  return rows
    .filter((row) => typeof row.name === "string" && row.name.trim().length > 0)
    .map((row, idx) => ({
      id: String(row.id ?? idx),
      name: row.name!.trim(),
      category:
        typeof row.category === "string" && row.category.trim().length > 0
          ? row.category.trim()
          : "House Specials",
      price: parsePrice(row.price),
      description:
        typeof row.description === "string" && row.description.trim().length > 0
          ? row.description.trim()
          : null,
      is_sold_out: Boolean(row.is_sold_out),
      is_evening_only: Boolean(row.is_evening_only),
    }));
}

/**
 * Formats live Supabase `menu_items` into an explicit, unambiguous context block
 * for the LLM system prompt.
 */
export function formatMenuForPrompt(items: MenuItem[]): string {
  if (items.length === 0) {
    return "LIVE MENU DATA: Currently 0 items returned from menu_items. Do not invent any dishes or prices; tell the customer to call or WhatsApp Mama Funmi on 020 7946 0123 for today's menu.";
  }

  const grouped = new Map<string, MenuItem[]>();
  for (const item of items) {
    const existing = grouped.get(item.category) ?? [];
    existing.push(item);
    grouped.set(item.category, existing);
  }

  const soldOutNames = items.filter((i) => i.is_sold_out).map((i) => i.name);
  const eveningOnlyNames = items
    .filter((i) => i.is_evening_only)
    .map((i) => i.name);

  const lines: string[] = [
    `LIVE MENU DATA (${items.length} total dishes from Supabase \`menu_items\`):`,
    `- Currently Sold Out (${soldOutNames.length}): ${
      soldOutNames.length > 0 ? soldOutNames.join(", ") : "None"
    }`,
    `- Evening-Only Dishes (${eveningOnlyNames.length}): ${
      eveningOnlyNames.length > 0 ? eveningOnlyNames.join(", ") : "None"
    }`,
    "",
  ];

  for (const [category, categoryItems] of grouped.entries()) {
    lines.push(`### ${category}`);
    for (const item of categoryItems) {
      const stockTag = item.is_sold_out ? "[SOLD OUT]" : "[AVAILABLE]";
      const timingTag = item.is_evening_only ? "[EVENING ONLY]" : "[ALL DAY]";
      const desc = item.description ? ` — ${item.description}` : "";
      lines.push(
        `- ${item.name} | ${formatGbp(item.price)} | ${stockTag} ${timingTag}${desc}`
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}
