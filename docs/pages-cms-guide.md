# Pages CMS — Content Editor Guide

A step-by-step guide for editing this website's text, portfolio cases, service
pages and photos — **without touching code**.

Everything you change here is saved to the website's files and published
automatically. You do not need a GitHub account, and you do not need to
install anything.

- **CMS address:** <https://app.pagescms.org>
- **Repository:** `ptrmtb/dpi-strategic.id`

---

## 1. Getting started

### Accept your invitation

You will receive an email invitation to become a collaborator on the website.
Open it and accept.

If the email has expired or never arrived, ask the site owner to send a new
invitation.

### Sign in

1. Go to <https://app.pagescms.org>.
2. Sign in with the account or email you were invited with.
3. Open the **`dpi-strategic.id`** repository from your list.

You will land on the content screen. The left-hand sidebar lists everything you
can edit.

> **First time only:** if the repository is not listed yet, sign in with GitHub
> once and approve the **Pages CMS GitHub App** for the account that owns the
> repository. After that you can use the email sign-in.

---

## 2. How saving works (please read this first)

- When you press **Save**, your change is written into the website's files as a
  commit.
- That triggers an automatic **rebuild and deploy**.
- Your change therefore appears on the live site **a minute or two after**
  saving — not instantly.
- There is no separate "publish" step. **Saving is publishing.**

Two practical consequences:

1. **Check your work before saving.** Proofread both languages; the site goes
   live as soon as you save.
2. **Every save is undoable.** Each save is a recorded change, so the developer
   can always roll back an accidental edit. If you break something, just tell
   them — do not try to fix it by guessing.

---

## 3. The rule of two languages

Every text field is a **pair**:

| Field                | What it controls                         |
| -------------------- | ---------------------------------------- |
| **Bahasa Indonesia** | The page at `dpi-strategic.id/…`         |
| **English**          | The same page at `dpi-strategic.id/en/…` |

**Always fill in both.** If one side is left empty the page will show a blank
line where text should be.

English should read as natural English, not a word-for-word translation of the
Indonesian. Write it the way you would say it to an English-speaking client.

---

## 4. What you can edit

| Section in the sidebar                 | What it controls                                                      |
| -------------------------------------- | --------------------------------------------------------------------- |
| **Portfolio**                          | The case studies — add, edit, reorder, add photos                     |
| **Service pages**                      | The sub-brand pages (one file per service page)                       |
| **Page copy → Home page**              | Home page: hero, hero slides, about, services, SEEK, FAQ, closing CTA |
| **Page copy → Editorial bands (home)** | The full-width photo/film/statement bands and section headings        |
| **Page copy → Contact page**           | Contact page hero, "what happens next", direct channels               |
| **Page copy → Work page**              | Work/portfolio listing page: hero, filters, footnote                  |
| **Case photos**                        | Where uploaded images are stored                                      |

Not editable here (ask your developer): the top-level menu items, the logo,
contact details (email / WhatsApp / Instagram), and the contact form's labels.

---

## 5. Editing existing text (the most common task)

1. Pick the section in the sidebar — for example **Page copy → Home page**.
2. Expand the group you need (for example **Hero**).
3. Edit the **Bahasa Indonesia** and **English** boxes together.
4. Press **Save**.
5. After a minute or two, reload the live page (hard refresh:
   `Ctrl` + `Shift` + `R`, or `Cmd` + `Shift` + `R` on Mac) to see the change.

**Tip:** the fields are grouped exactly as the page is laid out, top to bottom —
Hero, then About, then Services, and so on. If you are unsure which field
controls an element, work down the groups in order.

---

## 6. Adding a portfolio case

1. **Portfolio** → **New**.
2. Fill in:
   - **Client** — the client name.
   - **Case title**, **Location**, **Type**, **Objective**, **Headline metric** —
     all bilingual pairs.
   - **Tags** — one or more, used by the filter on the Work page.
3. Set **Type**:
   - **Real work** — documented client work. Also fill in the **URL slug**
     (e.g. `nusantara-launch-2026`) and the **Detail page** group. This creates
     a landing page at `/karya/<slug>` (English: `/en/work/<slug>`).
   - **Format example** — a template/placeholder that links to the contact form
     instead of opening a detail page. Never use this for real client work.
4. Upload a **Cover image**, and optionally a **Gallery**.
5. If the write-up is not approved yet, set **Copy state** to `mock`; switch it
   to `final` once it is approved.
6. **Save.**

---

## 7. Adding a service page

A new service page automatically gets **two URLs** _and_ its own entry in the
header menu and footer, in both languages. No developer needed.

1. **Service pages** → **New**.
2. **Key** — a short, permanent file name, for example `workshops`.
   **Set this once and never change it.** It is the internal name of the page.
3. **Sub-brand name** — the bilingual display name.
4. **Navigation → Menu label** and **Sort order**:
   - **Menu label** is what appears in the "Layanan / Services" dropdown and in
     the footer.
   - **Sort order** positions it in that list (`1, 2, 3 …`). Use `5` to place a
     new page last.
5. **URL slug** — the two web addresses for the page:
   - **Indonesian** → `dpi-strategic.id/layanan/<id>`
   - **English** → `dpi-strategic.id/en/services/<en>`

   Use lowercase words joined by hyphens, e.g. `team-building`.

6. **Page photos** — choose the big hero image and the mid-page image:
   - **Case folder** is a folder name in the photo library, e.g. `botasupal`.
   - **Photo key** is the file name inside that folder **without** the leading
     number and the extension. For a file named `15-group-final.jpg`, the key
     is `group-final`.

   Ask your developer if you need a new photo folder.

7. **Related cases tag** _(optional)_ — filters the "related work" cards shown
   near the bottom of the page. If you leave it empty, that section is hidden.
8. Fill in the remaining groups — **SEO** (the Google title + description),
   **Hero**, **Capabilities**, **Scope of work**, **Process**,
   **Related cases heading** and **Closing CTA**. Every text field is a
   bilingual pair.
9. **Save.** The page and its menu entry go live on the next deploy.

**Do not change a URL slug after launch** — it breaks links and search results
for the old address. If the URL really must change, tell your developer so a
redirect can be added.

---

## 8. Uploading photos

- Photos are uploaded straight from an **Image** field (Cover image, Gallery,
  hero slide, …).
- Uploaded case photos are stored in `src/media/cases/…` and optimised
  automatically.
- **Please upload web-sized images:** roughly **2000 px on the longest edge**,
  and under **25 MB** per file. Straight-from-camera files are usually far too
  large and slow the site down.
- File names are tidied up automatically (lowercased, spaced → hyphens).

For a service page you refer to a photo by its **folder** and **key** rather
than uploading it directly — see step 6 in the section above.

---

## 9. Please be careful with these

| Action                            | Why it matters                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| Changing a service page's **Key** | It renames the file. Ask your developer instead.                                                  |
| Changing a **URL slug**           | Old links and search results stop working. Redirect needed.                                       |
| Deleting a service page           | It disappears from the menu and its URLs stop working.                                            |
| Long text in a short field        | **Menu label** and **Badge** fields should stay short (a few words); long text breaks the layout. |
| Leaving one language empty        | The other language's page shows a gap.                                                            |

---

## 10. Troubleshooting

**I saved but the site still shows the old text.**
Wait a minute or two for the build, then hard-refresh (`Ctrl`/`Cmd` + `Shift` +
`R`). Browser caching is the usual cause.

**The site looks broken after my change.**
Tell your developer which section you edited. Every save is a recorded commit,
so it can be reverted.

**I filled everything in but the page is missing something.**
Some fields are optional and some are required. A required field left empty will
stop the site from building — your developer sees a clear error message naming
the field. Check for empty bilingual pairs first.

**A photo I referenced on a service page is not showing.**
Check the **Case folder** and **Photo key** spelling against the actual file name
in the photo library.

---

## 11. Quick reference

| I want to…                          | Go to                                                        |
| ----------------------------------- | ------------------------------------------------------------ |
| Change a headline or paragraph      | Page copy → _(the page)_                                     |
| Add / edit a case study             | Portfolio                                                    |
| Add a new service page              | Service pages → New                                          |
| Reorder the service menu            | Service pages → _each page_ → Navigation → Sort order        |
| Change the home page opening slides | Page copy → Home page → Hero → Hero slides                   |
| Update the SEO title/description    | The **SEO** / **Meta** group inside the page you are editing |
| Add photos to a case                | Portfolio → _(case)_ → Cover image / Gallery                 |

---

_For the technical documentation (schema, file layout, build commands), see
[`pages-cms.md`](pages-cms.md)._
