# T. Okhiria | WordPress & Front-End Developer Portfolio

> WordPress Designer & Front-End Developer based in Lagos, Nigeria.  
> Engineering clear, fast, and reliable websites, WooCommerce stores, LMS platforms, and front-end web applications for businesses, hiring teams, and agency partners.

🌐 **Live Portfolio:** [tokhiria.vercel.app](https://tokhiria.vercel.app)  
📧 **Email:** otemperate@gmail.com  
💼 **LinkedIn:** [Temperate Okhiria](https://www.linkedin.com/in/temperate-okhiria-bb332926b/)  
💬 **WhatsApp:** [+234 803 549 8494](https://wa.me/2348035498494)

---

## Overview

A complete multi-page portfolio and case-study architecture designed with an Apple-inspired editorial layout, custom 3D technical illustrations, interactive browser-framed previews, and an interactive **AI-Assisted Development & Intelligent Automation** ecosystem.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | Semantic HTML5 (20 generated pages + `404.html` + `sitemap.xml`) |
| Styling | Modern CSS3 (Custom Properties, Grid, Flexbox, Reduced Motion Support) |
| Typography | Native System Stack (`SF Pro Display`, `SF Pro Text`, `-apple-system`, `ui-monospace`) |
| Scripting | Vanilla JavaScript (`ES6+` modules) |
| Build & Data | Node.js static page generator (`scripts/generate-pages.mjs`) + `tests/portfolio.test.ts` |
| Forms | Formspree with client-side validation + WhatsApp & Email fallbacks |
| Hosting | Vercel (`vercel.json` with `outputDirectory: "."` & `cleanUrls: true`) |

---

## Site Architecture (20 Pages)

- **`index.html`** — Homepage: Interactive 3D Hero Preview, Selected Case Studies, AI-Assisted Development & Intelligent Automation Ecosystem, Services Ledger, 5-Step Client Engagement Sequence, and Collaboration Overview
- **`about.html`** — Background & Story, Interactive Capabilities Matrix, 4-Step Delivery Workflow, and FAQ Accordion
- **`services.html`** + **`/services/*.html` (6 pages)** — Dedicated specification pages for WordPress Business Websites, Custom PHP Themes, Elementor Pro Design, E-Commerce & WooCommerce, Website Redesigns, and LMS Academies
- **`projects.html`** + **`/projects/*.html` (9 pages)** — Filterable portfolio archive (status, stack, live search) with full project case studies
- **`contact.html`** — Validated inquiry form, WhatsApp, Email, LinkedIn, and GitHub links

---

## Portfolio Case Studies (9 Projects)

1. **Global Help Initiative (GHSEI)** — Custom WordPress NGO platform with ACF, CPT, and a custom PHP certificate verification system · [globalhelpinitiative.org](https://globalhelpinitiative.org)
2. **Shoziq Connect** — Entertainment talent marketplace built with React, Vite, Tailwind CSS, Supabase, and Capacitor · [shoziq.vercel.app](https://shoziq.vercel.app)
3. **Idea Vector Academy** — Online learning platform staging build combining a bespoke PHP WordPress theme with LMS course workflows · [dev.ideavectorhq.com](https://dev.ideavectorhq.com/)
4. **Kids Edutab** — Live WooCommerce e-commerce storefront for educational tablets and smart devices · [kidsedutab.com](https://kidsedutab.com/)
5. **Idea Vector HQ** — Live corporate WordPress website structured around Business, Technology, Learning, and Execution · [ideavectorhq.com](https://ideavectorhq.com/)
6. **TEMZI** — Self-initiated African-born social technology platform with social feed, chat rooms, games, commerce, and profiles · [temzi.vercel.app](https://temzi.vercel.app/)
7. **VN MarketPlace** — Virtual assistant and administrative services directory built with WordPress, HivePress, and Elementor · [vnmarketplace.kesug.com](https://vnmarketplace.kesug.com)
8. **AbeyTrust Marketplace** — Tech e-commerce catalog structure, WooCommerce listings, and CorelDraw product graphics · [abeytrust.com](https://abeytrust.com)
9. **Green Garden Services** — Multi-page landscaping business website built locally on XAMPP and launched live with SSL and business email

---

## AI-Assisted Development & Intelligent Automation

Interactive ecosystem showcase featuring authentic brand workflows across:
- **AI Development & Coding:** Claude, ChatGPT, Gemini, GitHub Copilot
- **AI-Powered Design & Prototyping:** Lovable, Google AI Studio, Figma AI
- **Automation & Workflow Intelligence:** n8n, Make, Zapier

---

## Local Development & Scripts

```bash
# Install dependencies (Express + SVG brand icon packages)
npm install

# Regenerate all 20 HTML pages + sitemap.xml from src/data/portfolio-data.mjs
npm run generate

# Run unit tests (filtering, contact validation, data & ecosystem integrity)
npx tsx --test tests/portfolio.test.ts

# Start local preview server on http://localhost:3000
npm start
```

---

## Deployment

Deployed on **Vercel** with automatic builds on every push to `master` via `vercel.json`.

---

## License

This project is open source. Feel free to inspect or learn from the architecture—please do not copy personal branding or case studies directly as your own work.

---

*Built by Temperate E. Okhiria — 2026*
