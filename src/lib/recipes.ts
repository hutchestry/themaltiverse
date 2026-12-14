import { getCollection } from 'astro:content';

/** All recipes, newest first, with undated ones at the end. */
export const getRecipes = async () =>
  (await getCollection('recipes')).sort(
    (a, b) => (b.data.brewedOn?.getTime() ?? 0) - (a.data.brewedOn?.getTime() ?? 0),
  );
