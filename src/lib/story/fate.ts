import {
  BRIDGE_GUEST_OFFER,
  BRIDGE_SNAP_ALLY,
  DAILY_BLURB,
  DAWN_HEAD,
  DAWN_TAIL,
  GUEST_BIT,
  GUEST_NAME,
  LEGENDS,
  OPEN_BIT,
  SCENES,
  SNAP_NAME,
  type Legend,
} from "./content.ts";

export const BASE = [5, 5, 5, 4, 4, 5] as const;
export const CANON_TOTAL = 10_000;
export const LEGEND_TOTAL = LEGENDS.length;

export type Rarity = "common" | "uncommon" | "rare" | "legendary";

const WEIRD = new Set([
  "candle",
  "machine",
  "gummy",
  "listen",
  "tuesday",
  "ice",
  "slush",
  "union",
]);

export type Fate = {
  key: string;
  canon: boolean;
  number: string;
  title: string;
  crumbs: string;
  rarity: Rarity;
  lines: string[];
  story: string;
  transcript: string[];
  guestId: string;
  legendId: string | null;
};

export function decodeCanon(id: number): number[] {
  const indices: number[] = [];
  let n = id;
  for (const width of BASE) {
    indices.push(n % width);
    n = Math.floor(n / width);
  }
  return indices;
}

export function encodeCanon(indices: number[]): number | null {
  let id = 0;
  let mult = 1;
  for (let i = 0; i < BASE.length; i++) {
    const pick = indices[i];
    if (pick === undefined || pick < 0 || pick >= BASE[i]) return null;
    id += pick * mult;
    mult *= BASE[i];
  }
  return id;
}

export function indicesFromKey(key: string): number[] {
  if (key.startsWith("c")) return decodeCanon(Number(key.slice(1)));
  return key.slice(1).split("").map(Number);
}

function legendFor(ids: string[]): Legend | undefined {
  return LEGENDS.find((legend) => legend.ids.every((id, index) => id === ids[index]));
}

function rarityFor(ids: string[], legendary: boolean): Rarity {
  if (legendary) return "legendary";
  let weird = 0;
  for (const id of ids) if (WEIRD.has(id)) weird += 1;
  if (weird >= 4) return "rare";
  if (weird >= 2) return "uncommon";
  return "common";
}

export function composeFate(indices: number[]): Fate {
  if (indices.length !== SCENES.length) throw new Error("A night needs six choices.");
  const picks = indices.map((pick, scene) => {
    const choice = SCENES[scene]?.choices[pick];
    if (!choice) throw new Error("That choice is not on the menu.");
    return choice;
  });
  const ids = picks.map((pick) => pick.id);
  const legend = legendFor(ids);
  const canonId = encodeCanon(indices);
  const canon = canonId !== null;
  const guest = ids[1] ?? "";
  const offer = ids[2] ?? "";
  const snap = ids[3] ?? "";
  const ally = ids[4] ?? "";
  const open = ids[0] ?? "";
  const dawn = ids[5] ?? "";

  const lines = [
    picks[0]?.line ?? "",
    picks[1]?.line ?? "",
    BRIDGE_GUEST_OFFER[guest]?.[offer] ?? "",
    picks[2]?.line ?? "",
    picks[3]?.line ?? "",
    BRIDGE_SNAP_ALLY[snap]?.[ally] ?? "",
    picks[4]?.line ?? "",
    picks[5]?.line ?? "",
  ];
  if (legend) lines.push(legend.coda);

  const story = [
    picks[0]?.resolve,
    picks[1]?.resolve,
    BRIDGE_GUEST_OFFER[guest]?.[offer],
    picks[2]?.resolve,
    picks[3]?.resolve,
    BRIDGE_SNAP_ALLY[snap]?.[ally],
    picks[4]?.resolve,
    picks[5]?.resolve,
    legend?.coda,
  ]
    .filter((line): line is string => Boolean(line))
    .join(" ");

  const title = legend
    ? legend.title
    : `${GUEST_NAME[guest] ?? "A customer"}, the ${SNAP_NAME[snap] ?? "trouble"}, and ${DAWN_TAIL[dawn] ?? "a filing"}`;

  return {
    key: canon ? `c${canonId}` : `x${indices.join("")}`,
    canon,
    number: canon ? `#${String((canonId ?? 0) + 1).padStart(5, "0")}` : `#X-${indices.join("")}`,
    title,
    crumbs: picks.map((pick) => pick.tag).join(" · "),
    rarity: rarityFor(ids, Boolean(legend)),
    lines,
    story,
    transcript: picks.map((pick) => pick.resolve),
    guestId: guest,
    legendId: legend?.id ?? null,
  };
}

export function todayKey(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function previousDay(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1);
  date.setDate(date.getDate() - 1);
  return todayKey(date);
}

const GUEST_ORDER = ["kid", "ex", "nurse", "bees", "machine"] as const;

export function dailyGuest(day = todayKey()): string {
  let hash = 0;
  for (const char of day) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return GUEST_ORDER[hash % GUEST_ORDER.length] ?? "kid";
}

export function dailyBlurb(day = todayKey()): string {
  return DAILY_BLURB[dailyGuest(day)] ?? "";
}

export type PayBreakdown = {
  shift: number;
  discovery: number;
  streak: number;
  special: number;
  total: number;
  isNew: boolean;
};

export function computePay(input: {
  isNew: boolean;
  rarity: Rarity;
  streak: number;
  union: boolean;
  special: boolean;
}): PayBreakdown {
  const shift = input.union ? 12 : 8;
  let discovery = input.isNew ? 18 : 2;
  if (input.isNew && input.rarity === "uncommon") discovery += 4;
  if (input.isNew && input.rarity === "rare") discovery += 10;
  if (input.isNew && input.rarity === "legendary") discovery += 36;
  const streak = Math.min(Math.max(input.streak, 1), 7);
  const special = input.special ? 6 : 0;
  return {
    shift,
    discovery,
    streak,
    special,
    total: shift + discovery + streak + special,
    isNew: input.isNew,
  };
}

export function auditCanon(): { nights: number; texts: number; legends: number } {
  const texts = new Set<string>();
  const keys = new Set<string>();
  let legends = 0;
  for (let id = 0; id < CANON_TOTAL; id++) {
    const fate = composeFate(decodeCanon(id));
    texts.add(`${fate.title}\n${fate.crumbs}\n${fate.lines.join("\n")}`);
    keys.add(fate.key);
    if (fate.rarity === "legendary") legends += 1;
  }
  return { nights: keys.size, texts: texts.size, legends };
}

export function progressLine(found: number): string {
  if (found <= 0) return "The roller is patient. You have not filed a night.";
  if (found < 8) return "You have barely dented the night.";
  if (found < 40) return "Regulars are starting to recognize your shoes.";
  if (found < 150) return "Corporate has a folder with your name. It is getting thick.";
  return "The highway tells stories about you. Some of them are accurate.";
}
