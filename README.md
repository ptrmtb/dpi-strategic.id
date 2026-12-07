# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## ✍️ Editing content

All copy, case studies and case photos are stored in this repository and edited
with **[Pages CMS](https://app.pagescms.org)** — see the editor guide in
[`docs/pages-cms.md`](docs/pages-cms.md). Content lives in `src/content/`
(Astro Content Collections) and is configured by `.pages.yml`.

The sidebar's **Rebuild site** button triggers a Cloudflare build — it runs
[`.github/workflows/rebuild.yml`](.github/workflows/rebuild.yml), which calls the
Workers Builds deploy hook stored in the `CLOUDFLARE_DEPLOY_HOOK` repository
secret. Saving content already deploys; use the button after config/code changes
or to retry a failed build.

## 🎨 Favicon

The browser icon is a **static asset**, not CMS content. It is generated from the
flat gold lockup in `public/logo-diatoer-alternative.jpg` (square, ≥512 px):

```sh
L=public/logo-diatoer-alternative.jpg
ffmpeg -y -i "$L" -vf scale=512:512:flags=lanczos public/icon-512.png
ffmpeg -y -i "$L" -vf scale=192:192:flags=lanczos public/icon-192.png
ffmpeg -y -i "$L" -vf scale=180:180:flags=lanczos public/apple-touch-icon.png
ffmpeg -y -i "$L" -vf scale=32:32:flags=lanczos -f ico public/favicon.ico
```

**To change the icon later:** replace those four files directly, or drop in a new
source `.jpg` and re-run the commands above. `src/components/common/BaseLayout.astro`
only references those filenames, so **no code changes are needed**.

Notes: the gold tile is kept as-is (a baked background, no alpha) because it stays
legible on both light and dark browser chrome; at 16 px the `diatoer.` wordmark
reads as a textured gold square rather than legible text. If a transparent or
vector logo ever arrives, regenerate the same four files from it — and consider
adding an `og:image` (social previews are currently blank, since
`twitter:card=summary_large_image` is set with no image).

