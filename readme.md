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

## Hosting

The site and its contact form run as one Cloudflare Worker (`wrangler.jsonc`, `worker/index.ts`).
Cloudflare builds and deploys it when `main` changes.

- `npm run preview` builds the site and runs it with the Worker at http://localhost:8787
- Local secrets go in `.dev.vars`, which isn't committed. Use Turnstile's test secret there.
- In Cloudflare, set the `TURNSTILE_SECRET` and `CONTACT_TO` secrets, and the
  `PUBLIC_TURNSTILE_SITE_KEY` build variable.
