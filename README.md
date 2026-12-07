# Prajana AI website

A static website for GitHub Pages. There is no build step: HTML, CSS and JavaScript only.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page: hero, services, selected work by industry, featured products, principles, FAQ, contact |
| `case-studies.html` | All case studies, filterable by industry (`case-studies.html#healthcare`) |
| `case-study.html` | One case study, chosen by the link (`case-study.html#xrayai`) |
| `assets/data.js` | **All content and contact details.** Edit this file to change the site. |
| `assets/site.css` | Styles |
| `assets/site.js` | Draws the header, footer, tabs, product screens and case-study pages from `data.js` |
| `CNAME` | Not included yet. Add it only after you buy a domain (one line: the domain name). |
| `404.html`, `.nojekyll` | GitHub Pages helpers |

## Before going live

Open `assets/data.js` and fill in the `SITE` block at the top:

- `whatsapp`: your number with country code and no `+`, for example `919800000000`. While empty, the WhatsApp buttons stay hidden.
- `booking`: a Calendly or Google Calendar booking link. While empty, "Book a free audit" opens an email.
- `email`: check that this mailbox exists on your domain.
- `domain`: leave empty until you own a domain. The site works at `https://YOUR-USER.github.io/REPO-NAME/` meanwhile.

## Add or edit a case study

1. Open `assets/data.js`.
2. Copy one object inside `CASES`, paste it below, and change the text.
3. Give it a new `slug` (lowercase, hyphens). Its page will be `case-study.html#your-slug`.
4. Set `industry` to one of the ids in `INDUSTRIES`.
5. Add `featured: true` and a `mock` block only if it should appear in "A head start, already built" on the home page.

Keep client names anonymised in `client`, and keep results qualitative unless the client approves figures.

## Preview on your computer

Double-click `index.html`. Everything works from the file system.

## Publish on GitHub Pages

```
git init
git add .
git commit -m "Prajana AI website"
git branch -M main
git remote add origin https://github.com/YOUR-USER/prajana-ai-website.git
git push -u origin main
```

Then on GitHub: **Settings > Pages > Build and deployment > Deploy from a branch > main / (root)**.

## Connect the domain

1. Buy the domain first. Then on GitHub, **Settings > Pages > Custom domain**: enter it and save.
2. At your domain registrar, add DNS records:
   - Four `A` records for the root domain (`@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - A `CNAME` record for `www` pointing to `YOUR-USER.github.io`.
3. After DNS updates (minutes to a few hours), tick **Enforce HTTPS** on the Pages settings.
