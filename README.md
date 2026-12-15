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
    Hero.jsx               Personal identity, headline, intro, actions, scope card
    SocialLinks.jsx        Social icon links (Email, WhatsApp, LinkedIn, GitHub)
    Summary.jsx            Professional summary
    Education.jsx          Education details
    Skills.jsx             Technical skill categories
    Projects.jsx           Project experience entries
    Experience.jsx         Experience and organizational activities
    Certifications.jsx     Certifications
    Contact.jsx            Contact details and actions
    Pending.jsx            Shared "Not yet confirmed." marker
    Footer.jsx             Footer
css/style.css              Plain CSS theme and responsive layout
public/
  assets/
    documents/             Downloadable CV PDF
    icons/                 Favicon
    images/                Add a genuine portrait here if available
  robots.txt               Crawler instructions
scripts/
  cv-source.html           One-column print template for the CV PDF
```

## ATS-friendly implementation

- `header`, `nav`, `main`, `section`, `article`, `aside`, `dl`/`dt`/`dd`, `ul`/`li`, `h1`–`h3`, and `footer` are used semantically.
- There is one `h1` per page, followed by section `h2` headings and entry `h3` headings.
- All facts are real HTML text, selectable and copyable. No information is rendered only in an image, canvas, modal, or absolutely positioned overlay.
- Every project field is visible inline; there is no filter or detail modal.
- No proficiency percentages, fabricated achievements, invented repositories, or fake credentials are present.

## Content status

Confirmed and published:

- Profile, education, email, WhatsApp, LinkedIn, and GitHub.
- Two projects: the private workshop web information system and the IoT-based home gardening monitoring and plant recommendation system.
- Two experiences: Sobat Bumi (Pertamina Foundation) and the Internet of Things Independent Study program (MySkill).
- Two certifications issued by Digital Talent Scholarship.

Still unconfirmed and shown as `Not yet confirmed.` (or a specific variant) instead of invented data:

- Programming languages, data analytics tools, and general tools/technologies.
- Project periods, project outputs/results, project repository URLs, and the full technology stack of the workshop project.
- Credential ID for the Fundamental of Associate Network Administrator certification.
- Learning topics for the MySkill program and additional skills for the Sobat Bumi program.
- A profile photo.

## Update content

Edit `src/data/portfolio.js` to change profile details, summary, education, skill categories, projects, experience, and certifications.

The hero reads `profile.name`, `profile.professionalIdentity`, `profile.headline`, `profile.intro`, and `profile.focusAreas`, so those values are not duplicated in the component. Social icons are generated from `profile.contactChannels`; a long URL is never printed in the hero, and full contact details remain in the Contact section.

- Leave a text field as `""` when the value is not confirmed; the components render an explicit pending message instead.
- Leave a list as `[]` when no verified items exist; `Skills` and project technologies render a pending message.
- Do not add placeholder strings to the data file and do not estimate dates, results, or links.

Education status must remain “prospective graduate” until the degree is officially conferred.

## Portrait and contact

No portrait photo is displayed because no genuine photo was provided. The hero uses a text profile card instead. Add an image with descriptive `alt` text once a real photo is available.

Contact links come from `profile.contactChannels`. Email uses `mailto:`, WhatsApp uses the international format through `https://wa.me/6288210719644`, and LinkedIn/GitHub point to the verified profiles.

## CV PDF

The download button points to `public/assets/documents/risqi-novriandi-cv.pdf`, a one-column, text-based PDF with standard headings. It must stay consistent with `src/data/portfolio.js`.

The print template is `scripts/cv-source.html`. After changing content, regenerate the PDF and check that it still fits two pages:

```sh
chrome --headless=new --no-pdf-header-footer \
  --print-to-pdf=public/assets/documents/risqi-novriandi-cv.pdf \
  scripts/cv-source.html
```

The executable name differs by platform (for example `chrome.exe` on Windows or `chromium` on Linux).
