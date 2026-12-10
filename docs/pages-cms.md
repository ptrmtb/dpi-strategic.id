# Editing content with Pages CMS

This site stores **all copy, case data and case photos** as files in this
repository. [Pages CMS](https://pagescms.org) gives you a web UI for editing
those files — no Git or code required.

- **CMS:** <https://app.pagescms.org> · repository `ptrmtb/dpi-strategic.id`
- **Config:** [`../.pages.yml`](../.pages.yml) (defines what you can edit)
- **Content:** [`../src/content/`](../src/content)

You need an invitation. You do **not** need a GitHub account or any software.

---

## 1. Getting started

1. Accept the email invitation to become a collaborator on the website.
2. Go to <https://app.pagescms.org> and sign in with that email.
3. Open the **`dpi-strategic.id`** repository. The left sidebar lists
   everything you can edit.

> First time only: if the repository is not listed, sign in with GitHub once and
> approve the **Pages CMS GitHub App** for the account that owns the repository.
> After that, email sign-in works.

## 2. How saving works (please read this first)

- **Save** writes your change into the website's files as a commit.
- That triggers an automatic **rebuild and deploy**; the change appears on the
  live site **a minute or two** after saving.
- There is no separate publish step — **saving is publishing**.
- Every save is a recorded change, so a developer can always roll it back. If
  something looks broken, say which section you edited instead of guessing.

## 3. The two languages

The site exists in **Bahasa Indonesia** (`/`) and **English** (`/en/`).

Bilingual fields are edited through the **Language** menu in the header:

1. Set **Language** to *Bahasa Indonesia* and fill in the fields you see.
2. Switch it to *English* and fill in the same fields — each language keeps its
   own value.
3. Use **Copy from…** (header menu) to copy the other language as a starting
   point, then rewrite it; use the same item in a field's menu to copy a single
   field.

Notes:

- Fields that are not translated (dates, sort order, phone numbers, …) stay the
  same in every language.
- All languages are saved together in one commit.
- **There is no automatic fallback:** a field you leave empty in one language
  renders empty on that language's pages. Fill in both.
- Write English as natural English, not a word-for-word translation.

## 4. What you can edit

| Sidebar section                        | What it controls                                                       |
| -------------------------------------- | ---------------------------------------------------------------------- |
| **Site copy**                          | Everything on every page: footer, header menu, contact details, the contact form's wording and the screen-reader labels |
| **Portfolio**                          | Case studies — add, edit, reorder, add photos                          |
| **Service pages**                      | The sub-brand pages (one file per service page)                        |
| **Page copy → Home page**              | Home: hero, hero slides, about, services cards, SEEK, FAQ, closing CTA |
| **Page copy → Editorial bands (home)** | Full-width photo/film/statement bands and section headings             |
| **Page copy → Contact page**           | Contact hero, “what happens next”, direct channels                     |
| **Page copy → Work page**              | Work listing page: hero, filters, footnote                            |
| **Case photos**                        | Where uploaded images live (`src/media/cases/…`)                       |

Not editable here (ask your developer): the logo and the site's URLs (menu items
link to fixed pages).

**Site copy → Contact details** feeds the footer, the contact page and every
service page from one place. Two fields matter more than they look:

- **WhatsApp → Number used in links** — digits only, country code first
  (`6281218966916`). This builds every “send on WhatsApp” link; a typo sends all
  enquiries to a stranger. **Displayed number** is the human-readable version.
- **Profile URL** must be the full `https://…` link, not the `@handle`.

**Site copy → Header menu** lets you rename and reorder the top menu. Each item
keeps a fixed link — you choose *which* page it points at from a list, never type
a URL — so a menu edit cannot 404. The **Services** entry is the dropdown: its
contents come from **Service pages**, so do not delete that item.

Two things in **Site copy → Footer** are not free text:

- **Copyright line** — keep the `{year}` placeholder where the year belongs; it
  is replaced with the current year every time the site is built.
- The **Explore** column reuses the top menu (without *Services*), so changing a
  menu label or order changes both places at once.

**Site copy → Contact form** is the enquiry form's wording — field labels,
placeholders, the dropdown choices, the button, the error message. Three things
to know:

- **WhatsApp opener** is the first line of the message the visitor sends you.
  The *from a case* variant contains `{case}` — keep it, it is replaced with the
  case study's name.
- **Internal value** on each choice (e.g. `corporate`) is not shown to visitors.
  A service page uses it to pre-select the matching type; leave it alone. Labels
  are yours to rewrite, and you can add or reorder choices.
- **WhatsApp message labels** are the little words in front of each answer in the
  message you receive (`Company/Organization: …`). Say “Company:” instead if you
  prefer — that is what it is for.

**Site copy → Accessibility labels** are read aloud by screen readers. They are
not visible on the page, so leave them unless a translation is clearly wrong.

## 5. Editing existing text (the most common task)

1. Pick the section in the sidebar — e.g. **Page copy → Home page**.
2. Expand the group you need (e.g. **Hero**).
3. Choose the language, edit, switch language, edit again.
4. **Save**, wait for the build, then hard-refresh the live page
   (`Ctrl`/`Cmd` + `Shift` + `R`).

Fields are grouped top-to-bottom in the same order they appear on the page.

## 6. Adding a portfolio case

1. **Portfolio** → **Add a case**.
2. Fill in **Client**, **Tags**, and the bilingual **Case title / Location /
   Type / Objective / Headline metric**.
3. **Event date** — set it and the case jumps to the top of the Work page, the
   home Work section and every “related work” band (**newest first**). Leave it
   empty when unknown; undated cases list after dated ones.
3. Set **Type**:
   - **Real work** — documented client work. Also fill in the **URL slug**
     (`nusantara-launch-2026`) and the **Detail page** group; it gets a page at
     `/karya/<slug>` (EN `/en/work/<slug>`).
   - **Format example** — a placeholder that links to the contact form instead of
     opening a detail page. Never use it for real client work.
4. Upload a **Cover image** and (optionally) a **Gallery**.
5. While copy is unapproved set **Copy state** to `mock`; switch to `final` once
   approved.
6. **Save.**

Slugs are validated: lowercase letters, numbers and hyphens only.

## 7. Adding a service page

A new service page automatically gets **two URLs** _and_ its own entry in the
header menu and footer, in both languages.

1. **Service pages** → **Add a service page**.
2. **List title** — how the page is labelled *inside this CMS list only*. It is
   safe to rename later.
3. **Sub-brand name** — the bilingual display name.
4. **Navigation → Menu label** + **Sort order** — the label and position in the
   “Layanan / Services” dropdown and the footer (`1, 2, 3 …`; use `5` to place a
   new page last).
5. **URL slug** — one value per language:
   - Indonesian → `dpi-strategic.id/layanan/<value>`
   - English → `dpi-strategic.id/en/services/<value>`

   Lowercase words joined by hyphens (`team-building`).

   **Do not change a URL slug after launch** — old links and search results break.
   Tell your developer so a redirect can be added.

6. **Page photos** — pick the hero and mid-page image by **case folder**
   (e.g. `botasupal`) and **photo key** (e.g. `group-final`). The key is the file
   name in `src/media/cases/<folder>/` without its `NN-` prefix and extension —
   `15-group-final.jpg` → `group-final`. Ask your developer for a new folder.
7. **Related cases tag** _(optional)_ — filters the “related work” cards; leave it
   empty to hide that section.
8. Fill in **SEO**, **Hero**, **Capabilities**, **Scope of work**, **Process**,
   **Related cases heading** and **Closing CTA** — in both languages.
9. **Save.** The page and its menu entry go live on the next deploy.

> The **file name** of a service page is what the home-page cards link to, so
> renaming and deleting service pages is switched off in the CMS. Ask your
> developer if a service page must be removed or its address changed.

## 8. Linking home-page cards to a service page

Each card under **Page copy → Home page → Services → Service cards** has a
**Linked service page** field. It is a **picker** — choose the page from the
list; you cannot type a name. (Previously this was a free-text “service key”,
which is what let a rename break the home page links.)

## 9. Home page photos (pinned or newest)

Most homepage photos follow your **newest case** automatically. Where a section
has a **Photo (optional)** field, you can pin a specific shot instead:

| Section                                        | Photo field                                    | Follows when blank        |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------- |
| Home → Hero → **Hero slides**                  | each slide's **Image**                         | the 5 newest case covers  |
| Editorial bands → **Photo band**                | **Photo (optional)**                           | the newest case cover     |
| Home → **Service cards** → each card            | **Photo (optional)**                           | that service page's photo |
| Home → **Final CTA**                            | **Photo (optional)**                           | the newest case cover     |
| Photo strip + Work section + Work page chapters | —                                              | always automatic          |

To pin: choose the **Case** (a picker) and, if you want a specific shot, the
**Photo key** — the file name without its `NN-` prefix and extension
(`15-group-final.jpg` → `group-final`). Leave the key empty to use the case
cover. Leave the whole field empty to let the section follow recent work.

The opening (Hero) is the exception that always starts from its **Hero slides**
list — reorder that list to choose which frame visitors see first.

## 10. The hero slides

The opening on `/` and `/en/` rotates through frames, crossfading every ~5.5s.

1. **Page copy → Home page → Hero → Hero slides.**
2. Each entry has an **Image**, **Alt text** and **Caption** (both bilingual).
3. The caption is the short line in the top-right corner — keep it to roughly 40
   characters.
4. **Order matters:** the first slide is what search engines and social previews
   see, so put the strongest, lightest image first.
5. Two or more entries turn the carousel on; one or zero falls back to the single
   still frame built into the component.

## 11. Uploading photos

- Upload straight from an **Image** field (Cover image, Gallery, hero slide, …).
- Case photos are stored in `src/media/cases/…` and optimised automatically.
- **Upload web-sized images:** ~2000 px on the longest edge and under 25 MB.
  Straight-from-camera files are far too large and slow the site down.
- File names are tidied automatically (lowercased, spaces → hyphens).

## 12. Please be careful with these

| Action                         | Why it matters                                                        |
| ------------------------------ | --------------------------------------------------------------------- |
| Changing a **URL slug**        | Old links and search results stop working; a redirect is needed.       |
| Adding a service page          | Its file name becomes the link target for home-page cards.             |
| Long text in a short field     | **Menu label** fields should stay short (a few words) or layout breaks.|
| Leaving one language empty     | That language's page shows a gap — there is no fallback.               |
| Editing `.pages.yml`           | It drives the whole editing UI; ask your developer first.              |

Service pages **cannot be renamed or deleted** from the CMS (by design).

## 13. Troubleshooting

**I saved but the site still shows the old text.** Wait a minute or two for the
build, then hard-refresh (`Ctrl`/`Cmd` + `Shift` + `R`).

**The site looks broken after my change.** Tell your developer which section you
edited — every save is a recorded commit and can be reverted.

**A field is missing in one language.** Switch the **Language** menu in the header
and fill it in. Missing translations never fall back to the other language.

**The site failed to build.** Usually an empty required field, a slug with
spaces/uppercase, or an unknown icon. The error message names the field.

**A photo on a service page is not showing.** Re-check **Case folder** and **Photo
key** against the actual file name in the photo library.

## 14. Quick reference

| I want to…                          | Go to                                                       |
| ----------------------------------- | ----------------------------------------------------------- |
| Change a headline or paragraph      | Page copy → _(the page)_                                    |
| Change footer text or copyright     | Site copy → Footer                                          |
| Rename or reorder the top menu      | Site copy → Header menu                                     |
| Change email / phone / Instagram    | Site copy → Contact details                                 |
| Reword the contact form             | Site copy → Contact form                                    |
| Change the WhatsApp message wording | Site copy → Contact form (opener + message labels)          |
| Add / edit a case study             | Portfolio                                                   |
| Add a new service page              | Service pages → Add a service page                          |
| Reorder the service menu            | Service pages → _page_ → Navigation → Sort order            |
| Point a home card at a service page | Page copy → Home page → Services → Service cards            |
| Change the home opening slides      | Page copy → Home page → Hero → Hero slides                  |
| Update the SEO title/description    | The **SEO** group inside the page you are editing           |
| Add photos to a case                | Portfolio → _case_ → Cover image / Gallery                  |
| Rebuild the whole site              | Sidebar → **Rebuild site**                                  |

Full CMS documentation: <https://pagescms.org/docs>

---

## 15. Rebuilding the site manually

Saving content already publishes: every save commits and Cloudflare rebuilds.
The **Rebuild site** button in the sidebar is for the cases where nothing
changed in the content:

- after a developer changed `.pages.yml`, a workflow or the code;
- to retry a build that failed on Cloudflare;
- to force a fresh deploy of the same commit.

How it works: the button runs `.github/workflows/rebuild.yml`, which pings the
Cloudflare **Workers Builds deploy hook** for `master`. Cloudflare then builds
the current commit; watch the result in Cloudflare (**Workers & Pages →
`dpi-strategic-id` → Deployments**) or in Pages CMS → **Actions**.

Requires the repository secret `CLOUDFLARE_DEPLOY_HOOK` (the deploy hook URL).
If the button errors immediately, that secret or the GitHub Actions permission
for the Pages CMS app is missing — ask your developer.


---

## For developers

Content lives in **Astro Content Collections**; `.pages.yml` only describes how
to edit those same files.

- Schema + loaders: [`../src/content.config.ts`](../src/content.config.ts)
- Accessors: [`../src/lib/content.ts`](../src/lib/content.ts) —
  `getSite`, `getPage`, `getServices`, `getServiceNav`, `getService`,
  `getServiceByKey`, `getServiceByUrl`, `resolveService`, `getCases`,
  `getRealCases`, `pick`
- CMS media path → optimised image: `resolveImage()` in
  [`../src/data/caseMedia.ts`](../src/data/caseMedia.ts)

### Site copy (`src/content/site/site.json`)

The copy that renders on **every** route — footer, header menu, contact details,
form labels — is a single file, not a page. It is a separate `site` collection
rather than a fifth `pages/*.json` because the `pages` collection is `z.any()`:
a section deleted from a loosely-typed page file renders blank silently, whereas
chrome that appears on every route should fail the build. `site` therefore has a
strict Zod schema — **add a field there and in `.pages.yml`, never in a
component.**

Sub-objects map to a sidebar group, in sidebar order: `brand`, `nav`, `footer`,
`contact`, `form`, `a11y`. Strings that are not translated (email address,
WhatsApp number, option values) sit next to their labels so a change is one edit,
not five.

### What is still hard-coded (deliberately)

`brand.name` (`"diatoer."`) is the logo wordmark — the logo image spells it, so
editing it would disagree with the picture. The **route map** (`src/i18n/ui.ts`)
is code: it is what makes `/karya` ↔ `/en/work` swap work, and `isActive()` and
the language switcher depend on it.

Two blocks of *page* copy are still literal objects in components and are the
obvious next candidates, if you get the request:

- `CaseDetailPage.astro` — the case-page headings (`Overview`, `What we did`,
  `Result`, its CTA) are one `const t = { id: …, en: … }[locale]` object.
- `AboutPage.astro` — the About eyebrow and closing CTA title are inline
  bilingual literals.

Put those in `pages/*.json` (they belong to a page), not in `site.json`.

### Service identity (do not "simplify" this)

A service page's identity is its **file name** (`market-entry.json` →
`entry.id === "market-entry"`). The `key` field is only the label Pages CMS shows
in its list, and editors may rename it. `resolveService()` therefore matches a
reference against `id` → `key` → `url.id` → `url.en` (case-insensitive), and the
home cards use a `reference` field that stores `{name}` = the file name.

Consequences: keep `operations: { rename: false, delete: false }` on the
`services` collection, and never make the linking a free-text field again.

### Bilingual content

Every translated value is stored as an `{ id, en }` object **in the same file**.
`.pages.yml` encodes that with native localisation:

```yaml
i18n:
  default: id
  locales: [id, en]
```

plus `i18n: { scheme: fields }` on each collection/file and `localized: true` on
each translated field (`type: string|text`, add `list: true` for lists). Editors
then get a **Language** menu instead of duplicated ID/EN inputs. The JSON shape
does not change, so `pick(value, locale)` and the Zod schema stay as they are.

Rules of thumb:

- One level only — never nest `localized` inside an already-localized object
  (`services.meta` is a single localized object; `services.url` is one localized
  string per language).
- No fallback: the site renders whatever the chosen language holds, so leave
  `required` off translated fields unless both languages are guaranteed.
- `label` is the same for both languages; put per-language hints in
  `description`.

Docs: <https://pagescms.org/docs/configuration/localization/> ·
<https://pagescms.org/docs/configuration/fields/reference/>

### Two interpolation tokens

Content contains `{token}` placeholders that the build replaces — an editor can
reorder the words around them but must not delete the token:

| Token   | Where              | Replaced with                      |
| ------- | ------------------ | ---------------------------------- |
| `{year}` | `site.footer.copyright` | the build year (`Footer.astro`) |
| `{case}` | `site.form.introCase`   | the case study's name (`ContactForm.astro`) |

Both use `String.replace`/`replaceAll`, so a missing token silently drops the
value instead of failing. Keep `description` hints on those fields.

### Editing `.pages.yml`

- `.pages.yml` can be edited in the CMS (Configuration) with autocompletion.
  Unknown keys warn, wrong types block saving; the YAML keeps its spelling.
- `settings.content.merge: true` is load-bearing: keys the schema does not
  describe survive a save (that is how `tipe` and image paths are kept).
- Validate locally before committing: `npx js-yaml .pages.yml > $null`.
- New content field → add it to `src/content.config.ts` **and** `.pages.yml`;
  components never hard-code copy.

### Eyebrows were pruned on purpose (do not re-add blindly)

Nine eyebrow fields plus one hardcoded label were **deleted**, because they only
restated the heading right below them — `FAQ` over “Pertanyaan yang sering
diajukan”, `Karya` over “Karya yang berbicara lewat gambar”, `Layanan`,
`Kontak`, `Film`, `Tentang`, and `cases.eyebrow` on all four service pages. A
tracked uppercase micro-label above *every* section is uniform decoration: it
stops signalling hierarchy and starts reading as a template.

The rule now: **an eyebrow must add information the heading cannot** — sequence
(`01`), place, date, count, or a category the heading doesn't name. Never a label
that repeats the heading or the menu item. At most one per viewport band.

Surviving eyebrows and why they earn their place: `seek` (the SEEK framework
name), `why` (poses the question the copy answers), `statement` (orients an
otherwise abstract band), the service-page sections (real document structure) and
the case-detail landmarks.

The sections that lost their eyebrow had their two-column heading grid collapsed
to full width — see `ServicesSection`, `WorkSection`, `AboutPage`,
`ServicePage` (related work).

### The Kicker has two forms

`src/components/ui/Kicker.astro` sets the label in the display serif, sentence
case, at reading size — **not** the tracked uppercase micro-label. `.eyebrow`
still exists for badges, footer column headings and small data labels, so the two
registers stay distinct; do not use `.eyebrow` to open a section.

- **Label** (`<Kicker text={…} />`) — the default. Use where the label adds
  orientation: `statement` ("Siapa Kami"), `seek` ("Core Value"), `why`
  ("Kenapa Diatoer?"), the case-detail landmarks, the closing CTA.
- **Sequence** (`<Kicker index={n} text={…} />`) — renders `01 — Proses`. Only on
  the service pages, where the sections are genuinely ordered. Indices live in
  `ServicePage.astro` in render order; the CTA is deliberately unnumbered, and
  the related-work band has no label at all.

Reordering or adding a section on a service page means re-checking those indices.

### Fields that were removed

`contact.json` lost everything nothing rendered: the whole `hero` group (the
contact hero has always read from `editorial.contact`), the whole `seeAlso` group,
`steps.eyebrow`, and `channels.{wa,email,ig,note}` (the channel labels are brand
names, built in the component). What survives is `steps.items` and
`channels.title` — that's all `ContactPage.astro` ever read, so fifteen editable
fields that went nowhere are gone. If the "See also" band is ever wanted, it needs
markup first, then fields.

`home.hero.eyebrow` was folded into `brand.tagline` (`Site copy → Brand`): it held
the same sentence, in two different CMS screens. The hero now renders the tagline,
so the promise above the H1 and the footer line are one field. (It had also
drifted to a plain string in the file, because the CMS field was declared without
`localized` — the tagline is a proper `{ id, en }` pair.)

`services.hero.{ctaSub,tileGlyph,tileIndex,tileIcon,tileTone}`,
`home.portfolio.metricKicker`, `home.segmented`, `home.final.expect*`,
`home.services.cards[].{icon,badge}` were deleted because no component rendered
them. Bring them back only together with the markup that uses them.

`src/i18n/ui.ts` lost `footer.*` and `brand.tagline` to `site.json` (they were
never rendered from there once the footer became CMS-driven), then `nav` and
`navCta` (the header menu), then the `contact` constant (now
`site.contact`), and finally `langLabel` / `skipToContent` / `openMenu` /
`closeMenu` and the whole `formFields` object (now `site.a11y` and `site.form`).
`formFields.required` was never rendered and is gone. `footer.privacy`,
`footer.subBrands` and the whole `labels` block (`all`, `readMore`, `close`) were
**deleted without a replacement** — grep found no consumer. `brand.name` stays in
code on purpose: it is the logo wordmark, and changing it silently breaks the
wordmark, the `og:site_name` tag and the logo's accessible name.

`src/i18n/ui.ts` is now down to the locale/route scaffolding plus `brand.name` and
the `NavItem` view model. Anything copy-shaped added to it is a regression.

### Content the browser needs cannot be `await`ed

`contact` used to be a `const` in `src/i18n/ui.ts`; it now lives in `site.json`
(`getSite().contact`), and the form's copy moved the same way. Server-rendered
consumers just `await getSite()`. The one exception is the WhatsApp form's submit
handler ([ContactForm.astro](src/components/common/ContactForm.astro)): a client
`<script>` is bundled separately and cannot await content. Everything it needs is
handed over as `data-*` attributes on the `<form>` — `data-wa-number`,
`data-intro`, `data-intro-case` and `data-message-labels` (a JSON blob, because
the five line prefixes are a map) — and read from `form.dataset`. Do the same for
any further content a browser script needs: never import content into a client
script, and never re-hard-code it there.

`waLink(number, message)` therefore takes the number explicitly. Its numeric
input is `^\d{8,15}$` in `.pages.yml` because a typo there silently redirects
every lead.

`site.form.eventTypeOptions[].value` is a slug (`market-entry`) because service
pages deep-link `/kontak?tipe=<value>` to pre-select a type; the failure mode of
renaming one is mild (the dropdown simply is not pre-filled), which is why the
values are free text with a pattern rather than a locked enum.

### Menu links stay route-keyed

`site.nav.items[].route` is an **enum** (`home | about | services | work |
contact`), never a URL. The href is `routes[locale][route]`. That is what keeps
three things in sync when an editor reorders or renames the menu: the header, the
footer's Explore column (same list, minus the Services dropdown), and the
language switcher. Never expose a free-text href for site navigation — it would
let the CMS produce `/en/` links on the Indonesian site and break `isActive()`.

### Other entry points

Pages CMS also exposes a REST API and an MCP server for agent-driven editing, and
a compact configuration reference aimed at coding agents:
<https://pagescms.org/docs/api/> · <https://pagescms.org/docs/mcp/>


