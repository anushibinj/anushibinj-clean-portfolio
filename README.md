# Anu Shibin Joseph Raj, portfolio

Static portfolio built with Next.js (App Router, `output: 'export'`), TypeScript and Tailwind CSS. Design rules are in the `clean-design` skill (black and white, light and dark following the system setting).

Site URL: https://anushibinj.fastorial.dev

## Setup

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in ./out
pnpm lint
pnpm format
```

## Edit your content

All content is in `/content`. You do not need to touch components.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, headline, tagline, bio, email, social links, keywords, photo path |
| `content/experience.ts` | Jobs, education, certifications |
| `content/skills.ts` | Skill groups and the featured skills on the home page |
| `content/projects.ts` | Projects. One detail page per entry |
| `content/blog.ts` | Blog posts. Each string in `body` is one paragraph |

Search for `TODO:` to find placeholders. Projects, certifications and posts marked `placeholder: true` are set to `noindex` and left out of the sitemap. Set it to `false` when the content is real.

**Profile photo:** replace `public/images/profile-placeholder.svg` (or change `photo` in `content/site.ts`). Use a square image, at least 800px.

**OG image and icons:** `public/og.png` (1200x630), `app/icon.svg`, `app/apple-icon.png`, `public/icon-512.png`. Replace them with your own if you want.

## Google Analytics

Put your measurement ID in `.env.production`:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

It is read at build time. Leave it empty to disable analytics.

## Deploy

The build output is the `out/` folder. Upload it to any static host. Point `anushibinj.fastorial.dev` at that host with the DNS records your host asks for. The domain is set in `content/site.ts` (`url`).

## SEO launch checklist

- [ ] Verify `anushibinj.fastorial.dev` in Google Search Console and submit `https://anushibinj.fastorial.dev/sitemap.xml`.
- [ ] Add the site to Bing Webmaster Tools and submit the same sitemap.
- [ ] Test the home page in Google's Rich Results Test (`Person`) and the Schema Markup Validator.
- [ ] Check the social preview with the LinkedIn Post Inspector and a Twitter/X card check.
- [ ] Run Lighthouse in Chrome DevTools on the live site (mobile and desktop).
- [ ] Replace the profile photo and every `TODO:`, then set `placeholder: false` on finished entries.
- [ ] Rebuild and redeploy.
