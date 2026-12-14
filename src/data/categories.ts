// Recipe categories, in display order: the key is used in recipe files and page addresses.
// To add one, add a line here, then use its key in a recipe's `categories`.
export const categories = {
  ale: 'Ale',
  lager: 'Lager',
  ipa: 'IPA',
  neipa: 'NEIPA',
  porter: 'Porter',
  stout: 'Stout',
  sour: 'Sour',
} as const;

export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [Category, ...Category[]];
