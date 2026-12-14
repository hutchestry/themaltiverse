# The Maltiverse

Homebrew recipes and beer places, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
```

- Recipes: one markdown file each in `src/content/recipes/`
- Recipe categories: `src/data/categories.ts`
- Guides and tips: one markdown file each in `src/content/guides/`
- Places: `src/data/places.json`
- All are validated by the schemas in `src/content.config.ts`

Pushing to `main` publishes the site through `.github/workflows/deploy.yml`.
