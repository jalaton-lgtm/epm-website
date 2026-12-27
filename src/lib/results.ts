// Major championship results, 100 m T54. One list per language, shown in full
// on the press page and from 2021 on the home page.
//
// Time gets its own column so the progression reads down the page. Every row
// carries one, including the semifinal exits — the times are the honest measure
// of those years, where the placing needs a qualifier.
//
// Scope is major championships only: Paralympics, Worlds, Europeans. The 14.08
// PB in the fact sheet above was set at a Motonet GP meet, so it is deliberately
// not here, and the caption states the scope rather than claiming "all results"
// — otherwise the sourced PB link reads as a row the table is missing.
//
// The four World Championships EP raced without reaching a final — 2011
// Christchurch, 2013 Lyon, 2015 Doha, 2017 London — are now here. They were
// held back until EP supplied the times on 3.8.2026, because the IPC database
// gives placings but no times and every row in this table carries one.
//
// The result column has exactly TWO bases and every cell says which it is.
// A final gives the finishing place. Everything else reads "Semifinal, Nth
// overall" — the placing across the whole championship, never the position
// within one section. Because each cell is self-describing, the explanatory
// note that used to sit under the table is gone: it was restating what the
// cells already say. Keep it that way. If a row is ever added that cannot
// describe itself in the cell, the note comes back rather than the reader
// guessing.
//
// Do not "tidy" these into section placings: Nth overall and Nth in a section
// are different claims, and the IPC database labels rounds inconsistently
// enough ("Semifinal 2: 9th" for Lyon, "Heat 1: 9th" for London) to make the
// two easy to confuse. A semifinal has no ninth finisher, which is how we know
// those 9s were always overall ranks — the check that confirmed EP's memory
// against the database.
//
// The Paralympic rows moved to this form on 3.8.2026 too, on EP's figures:
// Tokyo 15th, Rio 11th, London 15th, all semifinals. They previously read
// "Heat, 6th" and the like, which was a section placing and so not comparable
// with any other row in the column.
//
// There is NO missing row at 2018: EP was on hiatus from late 2017 to 2019.
// Recorded here so a future pass does not go hunting for one.
//
// The caption still does not say "all". Everything from 2011 on is now
// covered, but EP has competed since 2005 and whether any senior championship
// before Christchurch 2011 is missing is unconfirmed. One yes from EP and the
// caption gains "All"/"Kaikki".

import type { Lang } from './i18n';

export interface Result {
  year: string;
  event: string;
  result: string;
  time: string;
  medal?: boolean;
}

export const results: Record<Lang, Result[]> = {
  en: [
    { year: '2025', event: 'World Championships, New Delhi', result: '7th', time: '14.15' },
    { year: '2024', event: 'World Championships, Kobe', result: '5th', time: '14.33' },
    { year: '2023', event: 'World Championships, Paris', result: '8th', time: '14.57' },
    { year: '2021', event: 'European Championships, Bydgoszcz', result: 'Bronze', time: '14.39', medal: true },
    { year: '2020', event: 'Paralympic Games, Tokyo', result: 'Semifinal, 15th overall', time: '14.71' },
    { year: '2017', event: 'World Championships, London', result: 'Semifinal, 9th overall', time: '15.09' },
    { year: '2016', event: 'Paralympic Games, Rio', result: 'Semifinal, 11th overall', time: '15.07' },
    // The European rows are all FINAL placings, not heats. Sourced from the
    // races: Grosseto from the official IPC event results (eight-man final, EP
    // 8th in 16.30), Swansea from the full six-man final (EP 5th in 15.43).
    // Stadskanaal (4th, 15.21) is EP's own figure and matches the independent
    // record. EP confirmed all three on 3.8.2026.
    { year: '2016', event: 'European Championships, Grosseto', result: '8th', time: '16.30' },
    { year: '2015', event: 'World Championships, Doha', result: 'Semifinal, 11th overall', time: '14.87' },
    { year: '2014', event: 'European Championships, Swansea', result: '5th', time: '15.43' },
    { year: '2013', event: 'World Championships, Lyon', result: 'Semifinal, 9th overall', time: '14.71' },
    { year: '2012', event: 'Paralympic Games, London', result: 'Semifinal, 15th overall', time: '14.99' },
    { year: '2012', event: 'European Championships, Stadskanaal', result: '4th', time: '15.21' },
    { year: '2011', event: 'World Championships, Christchurch', result: 'Semifinal, 15th overall', time: '15.53' },
  ],
  fi: [
    { year: '2025', event: 'MM-kisat, New Delhi', result: '7.', time: '14,15' },
    { year: '2024', event: 'MM-kisat, Kobe', result: '5.', time: '14,33' },
    { year: '2023', event: 'MM-kisat, Pariisi', result: '8.', time: '14,57' },
    { year: '2021', event: 'EM-kisat, Bydgoszcz', result: 'Pronssi', time: '14,39', medal: true },
    { year: '2020', event: 'Paralympialaiset, Tokio', result: 'Välierä, kokonaissijoitus 15.', time: '14,71' },
    { year: '2017', event: 'MM-kisat, Lontoo', result: 'Välierä, kokonaissijoitus 9.', time: '15,09' },
    { year: '2016', event: 'Paralympialaiset, Rio', result: 'Välierä, kokonaissijoitus 11.', time: '15,07' },
    // EM-rivit ovat kaikki FINAALIsijoituksia, eivät alkueriä. Lähteinä itse
    // kisat: Grosseto IPC:n virallisesta tulospalvelusta (kahdeksan miehen
    // finaali, EP 8. ajalla 16,30), Swansea täydestä kuuden miehen finaalista
    // (EP 5. ajalla 15,43). Stadskanaal (4., 15,21) on EP:n oma tieto ja vastaa
    // riippumatonta lähdettä. EP vahvisti kaikki kolme 3.8.2026.
    { year: '2016', event: 'EM-kisat, Grosseto', result: '8.', time: '16,30' },
    { year: '2015', event: 'MM-kisat, Doha', result: 'Välierä, kokonaissijoitus 11.', time: '14,87' },
    { year: '2014', event: 'EM-kisat, Swansea', result: '5.', time: '15,43' },
    { year: '2013', event: 'MM-kisat, Lyon', result: 'Välierä, kokonaissijoitus 9.', time: '14,71' },
    { year: '2012', event: 'Paralympialaiset, Lontoo', result: 'Välierä, kokonaissijoitus 15.', time: '14,99' },
    { year: '2012', event: 'EM-kisat, Stadskanaal', result: '4.', time: '15,21' },
    { year: '2011', event: 'MM-kisat, Christchurch', result: 'Välierä, kokonaissijoitus 15.', time: '15,53' },
  ],
};

/** The current run: every championship since the 2021 bronze. */
export const recentResults = (lang: Lang) => results[lang].filter((r) => Number(r.year) >= 2021);
