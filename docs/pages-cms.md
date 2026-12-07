# Editing content with Pages CMS

This site stores **all copy, case data and case images** as files in this
repository. [Pages CMS](https://pagescms.org) gives you a friendly web UI for
editing those files — no Git or code required.

- CMS: <https://app.pagescms.org>
- Config: [`../.pages.yml`](../.pages.yml) (defines what you can edit)
- Content: [`../src/content/`](../src/content)

> **Sharing this with an editor?** Send them
> [`pages-cms-guide.md`](pages-cms-guide.md) — a plain-English walkthrough for
> collaborators who do not use GitHub.

## Connecting (first time)

1. Go to <https://app.pagescms.org> and sign in with GitHub.
2. Install the **Pages CMS GitHub App** on the account that owns
   `ptrmtb/dpi-strategic.id`.
3. Open the repository — Pages CMS reads `.pages.yml` automatically.
4. To invite an editor **without** a GitHub account: add them as a
   **collaborator by email** in Pages CMS (only GitHub users with repo access
   can change `.pages.yml` or manage collaborators).

> Saving in Pages CMS **commits to the repository**, which triggers a rebuild
> and deploy. Changes appear on the site once that build finishes.

## What you can edit

| In the CMS                      | File(s)                                 | Notes                                                  |
| ------------------------------- | --------------------------------------- | ------------------------------------------------------ |
| **Portfolio**                   | `src/content/cases/*.json`              | Add, edit, reorder and illustrate cases                |
| **Service pages**               | `src/content/services/*.json`           | Add, edit and reorder the sub-brand pages              |
| **Page copy → Home**            | `src/content/pages/home.json`           | Hero (+ hero slides), about, services, SEEK, FAQ, CTA… |
| **Page copy → Editorial bands** | `src/content/pages/editorial.json`      | Home bands + the work/contact headings                 |
| **Page copy → Contact / Work**  | `src/content/pages/{contact,work}.json` |                                                        |
| **Case photos**                 | `src/media/cases/**`                    | Uploaded through image fields                          |

### Bilingual content

Every editable string is a **pair** — edit both languages together:

```
Text (ID / EN)
  Bahasa Indonesia:  [ … ]   ← shown at the site root (/)
  English:           [ … ]   ← shown under /en/
```

The two languages are intentionally kept side by side so they never drift.
English is written to read natively — it is never a word-by-word translation.

### Adding a portfolio case

1. Portfolio → **New**.
2. Fill in **Client**, **Tags**, **Objective**, **Metric**, and the bilingual
   **Case title / Location / Type**.
3. Set **Type**:
   - **Real work** — documented client work. Fill the **URL slug** (e.g.
     `nusantara-launch-2026`) and the **Detail page** fields; it gets a detail
     page at `/karya/<slug>` (EN: `/en/work/<slug>`).
   - **Format example** — a placeholder/template. It links to the contact form
     instead of opening a detail page.
4. Upload the **Cover image** and (optionally) a **Gallery**.
5. Real cases you are still writing: set **Copy state** to `mock`; switch it to
   `final` once the client approves the text.

### Adding a service page

A new service page gets its own two URLs **and** its own entry in the header
dropdown and footer, in both languages — no developer needed.

1. Service pages → **New**.
2. **Key** — the title shown in this CMS list (shown in the Service pages
   list only). The **file name** is what other pages link to, so create the
   page from a lowercase, hyphenated name (`workshops`, `market-entry`) —
   after that the Key can be renamed freely.
3. **Sub-brand name** — the bilingual display name.
4. **Navigation → Menu label** (+ **Sort order**) — the label and position in
   the header dropdown and footer. `1, 2, 3 …` order the list; use e.g. `5` to
   put a new page last.
5. **URL slug** — the two URL segments:
   - Indonesian → `dpi-strategic.id/layanan/<id>`
   - English → `dpi-strategic.id/en/services/<en>`

   Use lowercase words joined by hyphens (`workshops`, `team-building`).

6. **Page photos** — pick the hero and section image by **case folder**
   (e.g. `botasupal`) and **photo key** (e.g. `group-final`). The key is the
   file name in `src/media/cases/<folder>/` without its `NN-` prefix and
   extension.
7. **Related cases tag** _(optional)_ — filters the “related work” cards at the
   bottom of the page. Leave it empty and that section is hidden.
8. Fill the **SEO**, **Hero**, **Capabilities**, **Scope**, **Process**,
   **Related cases heading** and **Closing CTA** groups — every text field is
   a bilingual pair.
9. **Publish.** The page appears in the navigation in both languages on the
   next deploy.

**Renaming a URL later** breaks any existing link to the old address. If you
must change it, tell your developer so a redirect can be added.

### The home hero slides

The opening on `/` (and `/en/`) rotates through a set of frames, crossfading
one into the next every ~5.5s.

1. Page copy → **Home** → **Hero** → **Hero slides**.
2. Each entry has an **Image**, an **Alt text** pair and a **Caption** pair.
3. The **caption** is the short line in the top-right of the hero
   (e.g. "VIDA × AFPI · Talkshow & industry panel"). It crossfades with the
   frame — keep it to roughly 40 characters so it stays on one or two lines.
4. **Order matters** — the first slide is also what search engines and social
   previews see, so put the strongest (and lightest) image first.
5. Two or more entries turn the carousel on; **one or zero** falls back to the
   single still frame built into the component. Visitors who prefer reduced
   motion get slide 1 only, with manual controls.

### Uploading images

- Case photos go to **`src/media/cases/<case-folder>/`**. The **Cover image**
  is the first gallery photo; the rest make up the detail-page gallery.
- Prefer **web-sized** photos (roughly ≤ 2000 px on the long edge). The host
  rejects files larger than **25 MiB**.
- Filenames are slugified on upload (`rename: safe`).

## Not editable (yet)

These are intentionally kept in code for now and are the natural next step:

- **The site-navigation shell and contact-form chrome** — `src/i18n/ui.ts`.
  The _service_ links in the header and footer are content-driven (see
  "Adding a service page"); the top-level items (Home, About, Work, Contact)
  and the contact-form labels are not — the form reads its labels in the
  browser, so it stays in code.
- **Section photo slots** — which photo fills a given band is chosen in
  the components (e.g. `photo("afpi-vida", "talkshow-wide")`). The **home hero
  is the exception** … it reads its frames from `hero.slides` (see above),
  falling back to the slots in `HeroSection.astro`.
- **Contact details** (email / WhatsApp / Instagram) — `src/i18n/ui.ts`.

## For developers

Content is stored in **Astro Content Collections**:

- Schema + loaders: [`../src/content.config.ts`](../src/content.config.ts)
- Accessors: [`../src/lib/content.ts`](../src/lib/content.ts)
  (`getPage`, `getServices`, `getService`, `getServiceNav`, `getServiceByUrl`,
  `getCases`, `getRealCases`, `pick`)
- CMS media path → optimized image: `resolveImage()` in
  [`../src/data/caseMedia.ts`](../src/data/caseMedia.ts)

Run `npm run build` after changes; a Zod schema error (e.g. a missing required
field or an invalid icon or URL slug) will fail the build with a clear message.
