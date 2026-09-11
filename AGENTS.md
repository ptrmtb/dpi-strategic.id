## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Content & CMS

All copy, case data and case images live in **Astro Content Collections**
under `src/content/`, and are edited by clients through **Pages CMS**:

- CMS config: `.pages.yml` (media, reusable `bi` components, collections).
- Schema + loaders: `src/content.config.ts` (Zod; build fails loudly on bad data).
- Accessors: `src/lib/content.ts` (`getPage`, `getService`, `getCases`,
  `getRealCases`, `pick`) — components are `async` and `await` these.
- Bilingual values are always `{ id, en }` objects (edit both sides together).
- CMS image paths (`/media/...`) are resolved to optimized `ImageMetadata` via
  `resolveImage()` in `src/data/caseMedia.ts`.

See [`docs/pages-cms.md`](docs/pages-cms.md) for the editor guide.
Do **not** hardcode page copy in components — add a field to the relevant
`src/content/**` JSON (and `.pages.yml`) instead.

