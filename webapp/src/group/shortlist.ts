import { getProgram } from './programs';

export const SHORTLIST_KEY = 'barefoot-shortlist-v2';

export interface ShortlistItem {
  id: string;
  slug: string;
  optionIndex: number;
  name: string;
  optionLabel: string;
}

export function shortlistId(slug: string, optionIndex: number): string {
  return `${slug}:${optionIndex}`;
}

export function loadShortlistIds(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(SHORTLIST_KEY) ?? 'null') as unknown;
    if (!Array.isArray(stored)) return [];
    return stored.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function persistShortlistIds(ids: string[]): boolean {
  try {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}

export function resolveShortlist(ids: string[]): ShortlistItem[] {
  const items: ShortlistItem[] = [];
  for (const id of ids) {
    const splitAt = id.lastIndexOf(':');
    if (splitAt <= 0) continue;
    const slug = id.slice(0, splitAt);
    const index = Number(id.slice(splitAt + 1));
    const program = getProgram(slug);
    if (!program || !Number.isInteger(index) || !program.options[index]) continue;
    items.push({
      id,
      slug,
      optionIndex: index,
      name: program.name,
      optionLabel: program.options[index],
    });
  }
  return items;
}
