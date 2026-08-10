# Jutti Tales Website

A static website for [Jutti Tales](https://www.instagram.com/jutti_tales/) — handcrafted Punjabi juttis with cash on delivery across Nepal.

**Live site:** https://juttitales.com/

## Features

- Product catalog with bridal and jewelry sections
- Instagram DM ordering (no checkout on site)
- SEO: meta tags, Open Graph, JSON-LD structured data, sitemap, robots.txt
- Mobile-responsive design
- GitHub Pages deployment via GitHub Actions

## Local preview

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080

## Deploy to GitHub Pages

1. Merge this branch to `main`
2. In your repo **Settings → Pages**, set **Source** to **GitHub Actions**
3. Push to `main` — the workflow deploys automatically

## Order flow

Customers browse the site, then DM [@jutti_tales](https://www.instagram.com/jutti_tales/) on Instagram with their chosen pair and size. Payment is cash on delivery, with delivery all over Nepal.

## SEO notes

After publishing, submit the sitemap to [Google Search Console](https://search.google.com/search-console) using a **juttitales.com** property (not the github.io URL):

```
https://juttitales.com/sitemap.xml
```

Use `https://juttitales.com` everywhere you share the site (Instagram bio, messages, ads). The old `wanderer056.github.io/jutti-tales-website/` link redirects to juttitales.com but should not be used for SEO or sharing.
