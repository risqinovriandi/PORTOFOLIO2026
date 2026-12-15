# Risqi Novriandi — ATS-Friendly Portfolio

A responsive single-page portfolio built with React 19, Vite, HTML5 through JSX, JavaScript ES6+, and plain CSS3. The information architecture follows a professional CV: personal identity, professional summary, education, technical skills, project experience, experience and organizational activities, certifications, and contact.

No UI framework, CSS framework, icon library, or other frontend dependency is used.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`).

## Production

```sh
npm run build
npm run preview
```

The static output is written to `dist/`.

## Project structure

```text
index.html                 Vite HTML shell, metadata, Open Graph tags, JSON-LD
vite.config.js             Vite configuration with the React plugin
src/
  main.jsx                 React entry point
  App.jsx                  Semantic page composition
  data/portfolio.js        All portfolio content in one place
  components/
    Header.jsx             Sticky navigation and mobile menu
    Hero.jsx               Personal identity and profile snapshot
    Summary.jsx            Professional summary
    Education.jsx          Education details
    Skills.jsx             Technical skill categories
    Projects.jsx           Project experience entries
    Experience.jsx         Experience and organizational activities
    Certifications.jsx     Certifications
    Contact.jsx            Contact details
    Footer.jsx             Footer
css/style.css              Plain CSS theme and responsive layout
public/
  assets/
    documents/             Downloadable CV PDF
    icons/                 Favicon
    images/                Add a genuine portrait here if available
  robots.txt               Crawler instructions
```

## ATS-friendly implementation

- `header`, `nav`, `main`, `section`, `article`, `aside`, `dl`/`dt`/`dd`, `ul`/`li`, `h1`–`h3`, and `footer` are used semantically.
- There is one `h1` per page, followed by section `h2` headings and entry `h3` headings.
- All facts are real HTML text, selectable and copyable. No information is rendered only in an image, canvas, modal, or absolutely positioned overlay.
- The previous project filter and detail modal were removed because they hid content from the normal document flow. Every project field is now visible inline.
- No proficiency percentages, fabricated achievements, invented repositories, or fake credentials are present.

## Update content

Edit `src/data/portfolio.js` to change profile details, summary, education, skill categories, projects, experience, and certifications. Missing information is marked with the shared `placeholder` string and displayed with a `Placeholder entry` badge or muted text. Replace those values with verified information before publishing.

Education status must remain “prospective graduate” until the degree is officially conferred.

## Portrait, contact, and CV

Place a genuine portrait in `public/assets/images/` and set `profile.photo` to a path such as `/assets/images/risqi-profile.webp`. The hero will use it with descriptive alt text; no stock portrait is included by default.

Set `profile.email` and add verified `profile.socials` URLs in `src/data/portfolio.js`. The contact button stays disabled until an email is provided.

The download button points to `public/assets/documents/risqi-novriandi-cv.pdf`. That PDF is a one-column, text-based starter CV using standard headings and containing only verified facts plus clearly marked placeholders. Replace it with a verified personal CV before professional use.
