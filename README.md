# SHIVA GROUP — Official 3D Multi-Sector Website

Official corporate website for **SHIVA GROUP** (Hyderabad, Telangana & Andhra Pradesh) uniting:
- **Design & Marketing**
- **Real Estate & Interiors**
- **Study Abroad**
- **Education Loans**

Contact: `+91 95814 25197` | `shivagroup5197@gmail.com`

## Deploy via GitHub Pages (Automatic)

1. Push all files in this repository to your GitHub repository (`main` branch).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically builds `dist/` with your exact repository URL, generates `robots.txt`, `sitemap.xml`, `404.html`, and SEO HTML files for all 24 routes, and publishes your live site.

## Appear in Google Search (Required One-Time Step)

Pushing code to GitHub or deploying a site does **not** automatically notify Google to index it. To make your live website appear on Google Search:

1. Open [Google Search Console](https://search.google.com/search-console/) and click **Add property** → **URL prefix**.
2. Enter your exact live website URL (for example `https://<username>.github.io/<repo-name>/` or your custom domain) and verify ownership.
3. In the left menu, open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
4. Open **URL Inspection**, paste your homepage URL, and click **Request Indexing**.
5. *(Recommended for local Hyderabad visibility)* Create or update your free **Google Business Profile** for **SHIVA GROUP** with your website link and phone number (`+91 95814 25197`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm start
```
