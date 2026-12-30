# thrufin.com

The ThruFin website: plain HTML and CSS, no build step, no cookies, no tracking.
Fonts (Inter and Space Grotesk, SIL Open Font License) are served from the site itself.

## Files

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services |
| `how-we-work.html` | How we work |
| `pricing.html` | Pricing |
| `about.html` | About us |
| `contact.html` | Contact (form) |
| `privacy.html` | Privacy statement |
| `legal.html` | Legal notice (mentions légales) |
| `assets/site.css` | Fonts, base styles, mobile layout |
| `assets/img/` | Favicon, Apple touch icon, social-share image, LinkedIn logo, photo |
| `CNAME` | Tells GitHub Pages to serve the site on thrufin.com |

## Before going live

1. **Photo:** replace `assets/img/jeroen.jpg` with your own photo (portrait, about 400 × 500 px, same file name).
2. **Contact form:** done. The form sends to Formspree (form id xvkryoeo), which forwards to hello@thrufin.com.
3. **Privacy statement and legal notice:** done, with your French EI details (SIREN, address, phone, VAT number).
4. **LinkedIn:** once the company page exists, check that the link `https://www.linkedin.com/company/thrufin` in the footer of every page matches its address.

## Publish with GitHub Pages (free)

1. Create a new repository on GitHub, for example `thrufin-website`, and upload all files in this folder (or clone it in Visual Studio Code, copy the files in, commit and push).
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Under **Custom domain**, enter `thrufin.com` and save. Tick **Enforce HTTPS** once it becomes available (can take up to a day).

## DNS at GoDaddy (thrufin.com)

Under **Domain → DNS → DNS records**:

- Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- One **CNAME** record: `www` → `<your-github-username>.github.io`
- Remove GoDaddy's default parking A record for `@`, if there is one.

Check these values against GitHub's own help page ("Managing a custom domain for your GitHub Pages site") when you set them up.

## The other domains

For thrufin.nl, thrufin.eu, throughfin.com and throughfin.nl, use GoDaddy's **Forwarding**: forward to `https://thrufin.com`, type **Permanent (301)**.

## Email (Microsoft 365)

In the Microsoft 365 admin center: **Settings → Domains → Add domain** → `thrufin.com`. Microsoft shows the DNS records to add at GoDaddy (a TXT record to verify, then MX, CNAME and TXT records for email). Some of these can be added automatically if you sign in to GoDaddy from the wizard. Then make `jeroen.vanderkleij@thrufin.com` your primary address, and add `jeroen@thrufin.com` and `hello@thrufin.com` as aliases. Only thrufin.com needs to be added.

## Changing the site

Edit the HTML files in Visual Studio Code, commit and push. GitHub Pages updates the live site within a minute or two.
