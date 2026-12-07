# wchare.com

Will Hare's personal professional site. Astro, static output, deployed on Netlify.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves the built dist/
```

Node 22.12 or newer.

## What's here

```
src/
  data/archive.json     57 Meeple Mountain pieces, the only content data in the project
  layouts/Base.astro    head, nav, the teal header band
  pages/
    index.astro         homepage: hero, three experience rows, writing block
    writing.astro       the full archive, grouped by year
    resume.astro        full experience, writing credential, education
    rss.xml.js          feed, so the old /feed/ redirect has somewhere to land
    404.astro
  styles/global.css     the whole stylesheet, no framework
public/robots.txt
netlify.toml            build command, redirects, security headers
```

## Design

The "Signal" direction, approved on the Claude Design canvas.

| Token | Value |
| --- | --- |
| Deep teal | `#10403B` |
| Cream | `#FDFBF7` |
| Ochre | `#E3A93C` |
| Body ink | `#241F19` |
| Display face | Fraunces |

This is deliberately not the Reckless Abandon palette. No acid green, no near-black.

## The archive

`src/data/archive.json` is the source of truth for the writing pages and the RSS feed. Each entry:

```json
{
  "id": "stationfall",
  "date": "2026-10-16",
  "kind": "review",
  "authors": 1,
  "title": "Stationfall Game Review",
  "path": "/reviews/stationfall/"
}
```

- `kind` is `review`, `article` or `top-six`, mirroring Meeple Mountain's three path shapes.
- `authors` is the total byline count. Anything above 1 renders as "with N others".
- `roundup: true` marks the eight Quick Peaks pieces.
- `note` is optional. Add a string and it renders under the title on `/writing/` as your own one-line framing. Nothing is generated for these: an entry without a `note` simply shows the title and date.

Titles link out to Meeple Mountain. No body text is republished, so no canonical tags are needed.

## Deploying

1. Push to a GitHub repo.
2. In Netlify, add a new site from that repo. The build command and publish directory come from `netlify.toml`, so leave them alone.
3. Once the registrar transfer to Namecheap finishes, point the apex at Netlify with an ALIAS record and add `www` as a CNAME.

## Redirects

Four 301s in `netlify.toml`, carried over from the old WordPress site:

| From | To |
| --- | --- |
| `/blog/*` | `/writing/` |
| `/about-me/*` | `/` |
| `/category/digital-marketing/*` | `/writing/` |
| `/feed/*` | `/rss.xml` |

Everything else from the old site 404s on purpose. The 404 page says so.
