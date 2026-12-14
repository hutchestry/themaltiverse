/** Prefix a site path with the configured base, e.g. "recipes/" -> "/themaltiverse/recipes/". */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

// Front matter dates parse as UTC midnight, so format in UTC to avoid showing the day before.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const gravity = (value: number) => value.toFixed(3);
