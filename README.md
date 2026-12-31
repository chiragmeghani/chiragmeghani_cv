# chiragmeghani_cv

Personal resume website: Next.js 16, React, TypeScript and Tailwind CSS, exported as a static site.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # static output in out/
```

## Update content

| What | Where |
| --- | --- |
| Profile, experience, projects, skills, awards | `src/data/resume.ts` |
| Blog posts | `content/blog/*.md` |
| Thoughts of the day | `content/thoughts.json` |

To show LinkedIn links, set `profile.linkedin` in `src/data/resume.ts`.

### Blog posts

The file name becomes the URL. Each post starts with:

```markdown
---
title: My post title
date: 2027-01-15
summary: One line shown in the list.
tags: Azure, Architecture
draft: false
---
```

The body supports this subset of Markdown (converted by `src/lib/markdown.ts`):

- `##` and `###` headings, and paragraphs separated by blank lines
- `- ` bulleted and `1. ` numbered lists, one line per item
- `> ` blockquotes (a single paragraph)
- fenced code blocks using triple backticks
- `**bold**`, `` `inline code` `` and `[links](https://example.com)` (`http`, `https`, `mailto`, `/path` or `#anchor`)

Anything else, including italics, images, tables, nested lists and raw HTML, shows as plain text.

Posts with `draft: true` show in `npm run dev` but are left out of the production build. Keep at least one post published. This repository is public, so draft files are still readable on GitHub.

### Thoughts

Add `{ "text": "...", "author": "...", "date": "2027-01-15" }` to `content/thoughts.json`; `author` and `date` are optional. A thought dated today is featured, otherwise the list rotates daily.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes `out/` to https://chiragmeghani.com on every push to `main`. It can also be run by hand from the **Actions** tab.

One-time setup, in this order:

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. On the same page, set **Custom domain** to `chiragmeghani.com` and save. No `CNAME` file is needed.
3. At your DNS provider, remove any parking or URL-redirect records for `@` and `www`, then add:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `chiragmeghani.github.io` |

   Leave email records (`MX`, `TXT`) unchanged.
4. Push to `main`.
5. Once GitHub has issued the certificate (this can take up to 24 hours), tick **Enforce HTTPS**.

[Verifying the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) in your account settings also stops others from claiming it on GitHub Pages.

If the domain changes, update `NEXT_PUBLIC_SITE_URL` in the workflow.

## Deploy to Vercel

An alternative to GitHub Pages. A domain can point to only one of the two hosts at a time.

1. Push to GitHub.
2. In Vercel, choose **Add New → Project** and import this repository. The default Next.js settings work.
3. With a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so the sitemap and social metadata use it, then redeploy.
