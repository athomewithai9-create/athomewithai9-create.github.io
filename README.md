# RepoFindss — cream & white edition

**Same content, same logo, same links, same PDF + ZIP — only a new cream & white UI.**

Original dark-purple version stays safe at `/Users/rishu/website`.
This folder is a separate copy with a lighter design.

## What is identical

- `content.js` — same handle `@repofindss`, follow link, REEL card and gate text (only `theme: "cream"`)
- `assets/avatar.jpg` — your exact logo
- `files/repofindss_guide.pdf` and `files/repofindss-reel-kit.zip`
- `app.js` — same search, follow gate, deep links, copy link

## What changed (UI only)

- Cream background (`#FDFBF7`) + white cards
- Warm tan/brown accents instead of purple
- Cream & white banner, OG preview and favicon (text still says RepoFindss)
- `index.html`: `data-theme="cream"` and `theme-color="#FDFBF7"`

## Switch themes anytime

In `content.js`, `theme:` can be `cream`, `dark`, `light`, `bold`, or `warm`.

## Go live (free)

Drag `/Users/rishu/Desktop/blogger-website.zip` to **https://app.netlify.com/drop**,
or run `npx surge .` inside this folder.

After you get a URL, uncomment `og:url` and canonical at the top of `index.html`.
