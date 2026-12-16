// Beleži događaj u Google Analytics (preko window.hdTrack iz Analytics.astro).
// Ako posetilac nije dozvolio kolačiće, ne šalje se ništa.
type Params = Record<string, string | number | undefined>;

export function track(name: string, params: Params = {}) {
  const w = window as unknown as { hdTrack?: (name: string, params: Params) => void };
  w.hdTrack?.(name, params);
}
