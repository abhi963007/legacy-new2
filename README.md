# The Legacey by Ananda Homes — website

Single-project site for **The Legacey** (Manikonda, Hyderabad · TS RERA P02400008615), built on the
Abinandana Infra design system: **Vite + React 19**, **React Router**, **Motion** and **Lenis**.
Content, images, floor plans and colours come from the original `legacy-new` site.

```bash
npm install
npm run dev       # http://localhost:3005
npm run build     # production build in dist/
```

## Pages
| URL | Component |
|---|---|
| `/` | `src/pages/HomePage.jsx` — hero, about, why, residences, location, amenities, gallery, CTA |
| `/residences` (`?type=2-bhk\|2-5-bhk\|3-bhk`) | `ResidencesPage.jsx` — 25 units, filter + sort |
| `/residences/:id` | `ResidenceDetailPage.jsx` — floor plan, PDF, details, tower diagram |
| `/contact-us` (`?unit=113`) | `ContactPage.jsx` |

## Content
- `src/data/site.js` — contact, sales office, nav, RERA
- `src/data/home.js` — home page copy and images
- `src/data/residences.js` — the 25 units (from the original `apartments.json`)
- Palette and fonts: `src/styles/theme.css` (`:root`), brand fonts in `public/fonts`

## Enquiries
Set `VITE_FORM_ENDPOINT` (and `VITE_FORM_ACCESS_KEY` for Web3Forms) to email leads. Without it the form opens WhatsApp with the lead prefilled.

SPA hosting: `vercel.json` / `public/_redirects` serve `index.html` for every route.
