import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ingredient = z.object({
  name: z.string(),
  kind: z.enum(['grain', 'sugar', 'hop', 'yeast', 'other']),
  amount: z.number().positive().optional(),
  unit: z.enum(['lb', 'oz', 'g', 'pkg']).optional(),
  srm: z.number().optional(),
  alphaAcid: z.number().optional(),
  // Minutes left in the boil when this goes in.
  boilMinutes: z.number().optional(),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    style: z.string(),
    brewedOn: z.coerce.date(),
    method: z.enum(['all-grain', 'extract', 'partial-mash']),
    batchGallons: z.number().positive(),
    boilMinutes: z.number(),
    efficiency: z.number().optional(),
    og: z.number(),
    fg: z.number(),
    abv: z.number().optional(),
    ibu: z.number().optional(),
    ingredients: z.array(ingredient),
    mash: z.array(z.object({ tempF: z.number(), minutes: z.number() })),
    fermentation: z.array(
      z.object({ stage: z.string(), days: z.number().optional(), tempF: z.number() }),
    ),
  }),
});

const places = defineCollection({
  loader: file('./src/data/places.json'),
  schema: z.object({
    name: z.string(),
    type: z.enum(['brewery', 'taphouse', 'bottle-shop', 'restaurant']),
    city: z.string(),
    state: z.string().length(2),
    // Needed by the route planner; optional until each place is geocoded.
    coordinates: z
      .object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) })
      .optional(),
    notes: z.string().optional(),
  }),
});

export const collections = { recipes, places };
