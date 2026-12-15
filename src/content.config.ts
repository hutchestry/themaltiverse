import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './data/categories';

const ingredient = z.object({
  name: z.string(),
  kind: z.enum(['grain', 'sugar', 'hop', 'yeast', 'other']),
  amount: z.number().positive().optional(),
  unit: z.enum(['lb', 'oz', 'g', 'pkg', 'tsp', 'tab']).optional(),
  srm: z.number().optional(),
  alphaAcid: z.number().optional(),
  // Minutes left in the boil when this goes in.
  boilMinutes: z.number().optional(),
  // For anything added outside the timed boil.
  use: z.enum(['first wort', 'flameout', 'whirlpool', 'dry hop', 'fermenter']).optional(),
  note: z.string().optional(),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    style: z.string(),
    categories: z.array(z.enum(categoryKeys)).min(1),
    // Optional fields are left out when the original notes don't record them.
    brewedOn: z.coerce.date().optional(),
    source: z.object({ name: z.string(), url: z.url().optional() }).optional(),
    method: z.enum(['all-grain', 'extract', 'partial-mash']),
    batchGallons: z.number().positive().optional(),
    boilMinutes: z.number().optional(),
    efficiency: z.number().optional(),
    og: z.number().optional(),
    fg: z.number().optional(),
    abv: z.number().optional(),
    ibu: z.number().optional(),
    srm: z.number().optional(),
    ingredients: z.array(ingredient),
    mash: z.array(z.object({ tempF: z.number(), minutes: z.number().optional() })),
    fermentation: z
      .array(
        z.object({
          stage: z.string(),
          days: z.number().optional(),
          tempF: z.number().optional(),
        }),
      )
      .default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Position on the homebrewing page, lowest first.
    order: z.number(),
  }),
});

const places = defineCollection({
  loader: file('./src/data/places.json'),
  schema: z.object({
    name: z.string(),
    type: z.enum(['brewery', 'taphouse', 'bottle-shop', 'restaurant']),
    street: z.string().optional(),
    city: z.string(),
    state: z.string().length(2),
    zip: z.string().regex(/^\d{5}$/).optional(),
    phone: z.string().optional(),
    website: z.url().optional(),
    // Each line is a group of days, e.g. { days: 'Tue–Thu', time: '3pm–11pm' }.
    hours: z.array(z.object({ days: z.string(), time: z.string() })).optional(),
    // When the details above were last checked, since hours change.
    checkedOn: z.coerce.date().optional(),
    // Needed by the route planner; optional until each place is geocoded.
    coordinates: z
      .object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) })
      .optional(),
    notes: z.string().optional(),
  }),
});

export const collections = { recipes, guides, places };
