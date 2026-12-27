// The two figures that move during a season. Every page that shows them reads
// them here, so there is one file to edit after a race.
export const telemetry = {
  worldRank: 8,           // update when the ranking moves
  rankYear: 2026,         // the season that ranking belongs to
  seasonBest: "14.10",    // update after races
};

/** 8 -> "8th" in English, "8." in Finnish. */
export function ordinal(n: number, lang: 'en' | 'fi'): string {
  if (lang === 'fi') return `${n}.`;
  const suffix = { one: 'st', two: 'nd', few: 'rd' } as Record<string, string>;
  return n + (suffix[new Intl.PluralRules('en', { type: 'ordinal' }).select(n)] ?? 'th');
}
