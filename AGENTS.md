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

- CMS config: `.pages.yml` (media, `i18n`, collections).
- Schema + loaders: `src/content.config.ts` (Zod; build fails loudly on bad data).
- Accessors: `src/lib/content.ts` (`getSite`, `getPage`, `getService`, `getServiceNav`,
  `resolveService`, `getCases`, `getRealCases`, `pick`) — components are
  `async` and `await` these.
- Copy that renders on **every** page — footer, header menu, contact details,
  contact-form wording, accessibility labels — lives in
  `src/content/site/site.json` (`getSite()`), never back in `src/i18n/ui.ts`.
  Menu entries store a *route key*, not a URL.
- Bilingual values are always `{ id, en }` objects (edit both sides together).
  `.pages.yml` expresses them as native localisation — root `i18n` block +
  `localized: true` per field — so editors get a language switcher.
- A service page's identity is its **file name** (`entry.id`), not the editable
  `key` label: link to it with a `reference` field and resolve it with
  `resolveService()`.
- CMS image paths (`/media/...`) are resolved to optimized `ImageMetadata` via
  `resolveImage()` in `src/data/caseMedia.ts`.
- Cases are **newest first** (`date` field; undated ones last) in `getCases()` /
  `getRealCases()`. Homepage photo slots are optional `{ slug, key }` picks
  (`slotPhoto()`), falling back to the newest case — so the home page follows
  recent work without code changes.
- **Manual rebuild:** the Pages CMS sidebar button (`.pages.yml` → `actions`)
  runs `.github/workflows/rebuild.yml`, which POSTs to the Cloudflare Workers
  Builds deploy hook stored in the `CLOUDFLARE_DEPLOY_HOOK` repo secret. Saving
  content already triggers a build; the button is for config/code changes or
  retrying a failed build.

See [`docs/pages-cms.md`](docs/pages-cms.md) for the editor guide (merged: setup,
bilingual workflow, adding cases/service pages, developer notes).
Validate `.pages.yml` before committing: `npx js-yaml .pages.yml > $null`.
Pages CMS also has an MCP server and REST API for agent-driven content edits.
Do **not** hardcode page copy in components — add a field to the relevant
`src/content/**` JSON (and `.pages.yml`) instead.

