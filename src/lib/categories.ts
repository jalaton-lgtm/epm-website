// Category names for blog posts. A post's `category` frontmatter field picks
// one; `photo: true` adds "photos" to the chip and keeps the category colour.
// The colours are tokens of the same name in src/styles/system.css.

export interface CategoryMeta {
  key: string;
  label: string;     // English label
  labelFi: string;   // Finnish label
  darkText?: boolean; // white on Race Day orange measured 3.59:1, under AA
}

export const CATEGORIES: Record<string, CategoryMeta> = {
  competition: { key: 'competition', label: 'Competition', labelFi: 'Kilpailu' },
  raceday: { key: 'raceday', label: 'Race day', labelFi: 'Kilpapäivä', darkText: true },
  training: { key: 'training', label: 'Training', labelFi: 'Harjoittelu' },
  commercial: { key: 'commercial', label: 'Commercial', labelFi: 'Yhteistyö' },
  personal: { key: 'personal', label: 'Personal', labelFi: 'Henkilökohtainen' },
};

export function getCategory(key: string): CategoryMeta {
  return CATEGORIES[key] ?? CATEGORIES.personal;
}
