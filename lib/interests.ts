import type { CategoryId } from "@/lib/places";

export const interestStorageKey = "sfl-interests";

export function readInterests(): CategoryId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(interestStorageKey);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is CategoryId => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeInterests(interests: CategoryId[]) {
  window.localStorage.setItem(interestStorageKey, JSON.stringify(interests));
}
