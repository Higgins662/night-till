import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  computePay,
  previousDay,
  todayKey,
  type PayBreakdown,
  type Rarity,
} from "@/lib/story/fate";

export type FrameId = "plain" | "gold" | "cherry" | "thermal";

export const PACKS = [
  {
    id: "pocket",
    name: "Pocket of crumbs",
    crumbs: 80,
    price: "$0.99",
    detail: "Enough to peek at a choice, or rewind once and still have bus fare.",
  },
  {
    id: "envelope",
    name: "Night manager's envelope",
    crumbs: 500,
    price: "$4.99",
    detail: "Untaxed. Do not ask which manager. Do not ask which night.",
  },
  {
    id: "crate",
    name: "Corporate amnesty crate",
    crumbs: 1200,
    price: "$9.99",
    detail: "A small fortune in crumbs, and the Frost-Bite freezer forgets your name.",
  },
  {
    id: "dues",
    name: "Union dues",
    crumbs: 0,
    price: "$3.99",
    detail: "Every finished shift pays time and a half. The raccoons insist.",
  },
  {
    id: "silence",
    name: "Silence the buzz",
    crumbs: 0,
    price: "$1.99",
    detail: "Frost-Bite stops sponsoring the middle of your night.",
  },
] as const;

export type PackId = (typeof PACKS)[number]["id"];

export const COSTS = {
  cam: 8,
  rewind: 15,
  slushie: 60,
  union: 90,
  frame: 30,
  note: 40,
  daily: 20,
} as const;

type SaveState = {
  crumbs: number;
  found: Record<string, number>;
  slushie: boolean;
  raccoonUnion: boolean;
  frames: FrameId[];
  frame: FrameId;
  silence: boolean;
  unionDues: boolean;
  notes: string[];
  nights: number;
  streak: number;
  lastNight: string | null;
  daily: string | null;
  sound: boolean;
};

type SaveActions = {
  spend: (amount: number) => boolean;
  grantNight: (input: { key: string; rarity: Rarity; special: boolean }) => PayBreakdown;
  claimDaily: () => boolean;
  unlock: (which: "slushie" | "union") => boolean;
  buyFrame: (frame: Exclude<FrameId, "plain">) => boolean;
  equip: (frame: FrameId) => void;
  buyNote: (id: string) => boolean;
  ringUp: (pack: PackId) => boolean;
  setSound: (on: boolean) => void;
};

const initial: SaveState = {
  crumbs: 10,
  found: {},
  slushie: false,
  raccoonUnion: false,
  frames: [],
  frame: "plain",
  silence: false,
  unionDues: false,
  notes: [],
  nights: 0,
  streak: 0,
  lastNight: null,
  daily: null,
  sound: false,
};

export const useSave = create<SaveState & SaveActions>()(
  persist(
    (set, get) => ({
      ...initial,
      spend: (amount) => {
        const { crumbs } = get();
        if (crumbs < amount) return false;
        set({ crumbs: crumbs - amount });
        return true;
      },
      grantNight: ({ key, rarity, special }) => {
        const state = get();
        const today = todayKey();
        let streak = state.streak;
        if (state.lastNight !== today) {
          streak = state.lastNight === previousDay(today) ? state.streak + 1 : 1;
        }
        const isNew = state.found[key] === undefined;
        const pay = computePay({
          isNew,
          rarity,
          streak,
          union: state.unionDues,
          special,
        });
        set({
          crumbs: state.crumbs + pay.total,
          found: { ...state.found, [key]: Date.now() },
          nights: state.nights + 1,
          streak,
          lastNight: today,
        });
        return pay;
      },
      claimDaily: () => {
        const today = todayKey();
        if (get().daily === today) return false;
        set({ crumbs: get().crumbs + COSTS.daily, daily: today });
        return true;
      },
      unlock: (which) => {
        const cost = which === "slushie" ? COSTS.slushie : COSTS.union;
        const owned = which === "slushie" ? get().slushie : get().raccoonUnion;
        if (owned) return true;
        if (!get().spend(cost)) return false;
        if (which === "slushie") set({ slushie: true });
        else set({ raccoonUnion: true });
        return true;
      },
      buyFrame: (frame) => {
        if (get().frames.includes(frame)) {
          set({ frame });
          return true;
        }
        if (!get().spend(COSTS.frame)) return false;
        set({ frames: [...get().frames, frame], frame });
        return true;
      },
      equip: (frame) => {
        if (frame !== "plain" && !get().frames.includes(frame)) return;
        set({ frame });
      },
      buyNote: (id) => {
        if (get().notes.includes(id)) return true;
        if (!get().spend(COSTS.note)) return false;
        set({ notes: [...get().notes, id] });
        return true;
      },
      ringUp: (pack) => {
        const state = get();
        if (pack === "dues") {
          if (state.unionDues) return false;
          set({ unionDues: true });
          return true;
        }
        if (pack === "silence") {
          if (state.silence) return false;
          set({ silence: true });
          return true;
        }
        const item = PACKS.find((entry) => entry.id === pack);
        if (!item) return false;
        set({
          crumbs: state.crumbs + item.crumbs,
          silence: pack === "crate" ? true : state.silence,
        });
        return true;
      },
      setSound: (on) => set({ sound: on }),
    }),
    {
      name: "night-till-save",
      version: 1,
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
