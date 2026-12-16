# Sikh Community London — Project Documentation

**Document version:** 1.2  
**Date:** 16 December 2026  
**Project type:** Static website (HTML, CSS, JavaScript)

---

## 1. What is this project?

**Sikh Community London** is a multi-page, mobile-friendly website aimed at the Sikh community in London. It acts as a simple **community hub** for:

- Discovering **events** (kirtan, classes, talks, seva, family programmes) with filtering and calendar export  
- Learning about **gurdwaras and sangat** by area (starter content)  
- Browsing **resources** (learning, wellbeing, newcomers, emergency guidance placeholders)  
- Reading about **seva** (volunteering) opportunities  
- **Contacting** the community via forms (when connected to a form service)  
- Legal and attribution pages: **Privacy**, **Terms**, **Credits**

The site is implemented as a **static site**: there is no custom server-side application in the repository. Pages are standard `.html` files, styling is in `styles.css`, and behaviour (language, events, navigation, forms) is in `script.js`. Optional email delivery for forms uses **Formspree** endpoints configured in `config.js`.

**Technology summary**

| Layer | Technology |
|--------|------------|
| Markup | HTML5, semantic landmarks (`header`, `main`, `nav`, `section`) |
| Styling | CSS (custom properties, responsive layout, Gurmukhi font via Google Fonts) |
| Behaviour | Vanilla JavaScript (no React/Vue build step) |
| Fonts | Inter + Tiro Gurmukhi (Google Fonts) |
| Forms (optional) | Formspree (`fetch` POST from the browser) |

---

## Screenshots of the live site

These figures were taken from the production site, [sikh-community-london-website.vercel.app](https://sikh-community-london-website.vercel.app/), on 16 December 2026. They sit here, straight after the project overview, because that is where a reader looks for what the finished website looks like before the planning and technical sections.

**Summary of the live site**

- The public address is the Vercel production site linked above.
- The header carries the ੴ mark, the name Sikh Community London, the line Sangat • Seva • Simran, an English / Punjabi language control, and links for Home, About, Events, Gurdwaras, Resources, Seva, and Contact.
- Home introduces the hub, a daily Gurbani reflection, the next listed event, and a short “built for the community” note.
- Events lists sample programmes with type and area filters, search, and Add to calendar and Share actions.
- Gurdwaras groups sangat by area (Southall, Ilford, Hounslow) and includes a first-visit checklist.
- Resources covers learning, wellbeing, settling in London, and urgent-help guidance.
- Seva describes langar, community support, teaching, and digital volunteering.
- Contact collects a name, email, reason, and message, with a separate newsletter signup.
- About states the purpose, values, and how someone can contribute.
- The pages are static HTML, CSS, and JavaScript. The listings shown are the current sample content on the live site.

![Home page](./screenshots/01-home.png)

**Figure 1. Home — what this screenshot is talking about**

- The welcome line “Find sangat, discover seva, and stay connected.”
- The buttons “See upcoming events” and “Volunteer (Seva)”.
- The three pills: Weekly programmes and classes, London gurdwaras and support, and Seva volunteering opportunities.
- Today’s Gurbani reflection.
- The next listed event, Friday Evening Kirtan & Simran.
- The “Weather-ready” line, “Bring a scarf & water”.
- “Built for the community”: mobile-friendly layout, no trackers, and easy to extend.
- The credited photograph, “A moment of serenity”.

![About page](./screenshots/02-about.png)

**Figure 2. About — what this screenshot is talking about**

- Purpose: help students, families, newcomers, and visitors find sangat and programmes.
- Values: respect and inclusivity, accuracy, and privacy.
- How to contribute: send event details, suggest resources, or offer seva, with “Send details” and “Seva ideas”.
- What’s next: an interactive map, a live contact form, and easier event editing, with “View events” and “Privacy”.

![Events page](./screenshots/03-events.png)

**Figure 3. Events — what this screenshot is talking about**

- The note that this is a sample list edited in the `EVENTS` array in `script.js`.
- Filters for type and area, and a search box.
- Programme cards for kirtan, a youth talk, a Gurmukhi class, seva, and family storytime, each with when, where, and who it is for.
- “Add to calendar” and “Share” on each card.

![Gurdwaras page](./screenshots/04-gurdwaras.png)

**Figure 4. Gurdwaras — what this screenshot is talking about**

- Area guides for Southall (West), Ilford (East), and Hounslow (West), including divan, classes, youth programmes, langar, and support.
- The reminder to check official announcements before travelling.
- “First time visiting a gurdwara?”: cover your head, remove shoes, dress modestly, silence phones, and follow photo guidance.
- “Want a proper map + vetted list?”, with “Send gurdwara details” and “See resources”.

![Resources page](./screenshots/05-resources.png)

**Figure 5. Resources — what this screenshot is talking about**

- Learning: Gurmukhi, Punjabi, kirtan, and Sikh history, for beginners, youth, and adults.
- Wellbeing: peer support, NHS and GP guidance, marked confidential and community-first.
- New to London: visiting a gurdwara, local groups, and transport, for students, families, and visitors.
- Emergency / urgent help, with a note to replace the placeholder numbers.
- “Suggest a resource”, with links to the suggestion form and Privacy.

![Seva page](./screenshots/06-seva.png)

**Figure 6. Seva — what this screenshot is talking about**

- The line “Small consistent seva builds community”, and the offer to help for even one hour a week.
- The buttons “See opportunities” and “Volunteer”.
- The reflection in Gurmukhi about selfless seva.
- The credited langar photograph.
- The start of the opportunity cards: Langar and hospitality, and Community support.

![Contact page](./screenshots/07-contact.png)

**Figure 7. Contact — what this screenshot is talking about**

- The message form: your name, email, reason, and message, with “Send message” and “Reset”.
- The note that the form is a demo until it is connected to a service such as Formspree.
- The optional newsletter signup.
- The Privacy card, “Please avoid sharing personal data about others without consent”, with “Read privacy note” and “About”.

---

## 2. Why does this project exist?

The purpose is to give London sangat a **clear, respectful, and practical** place online to:

1. **Find connection** — events and local context without needing a heavy social platform.  
2. **Lower barriers** — simple navigation, skip links, language toggle (English / Punjabi script).  
3. **Stay maintainable** — community volunteers can update copy in HTML and the `EVENTS` list in `script.js` without a complex CMS (unless you add one later).  
4. **Respect privacy** — no trackers are required by the template; forms can be wired to external email services instead of running a private mail server.

The **About** page in the site explains purpose, values, and how non-technical contributors can help (events, resources, seva).

---

## 3. How the site was produced: planning, creating, and developing

### 3.1 Planning

Typical planning steps for this kind of site:

1. **Audience** — Sikhs in London (families, students, newcomers, visitors).  
2. **Core journeys** — “What’s on?” → Events; “Where can I go?” → Gurdwaras; “I need help / learning” → Resources; “I want to help” → Seva / Contact.  
3. **Content model** — Multi-page structure with a shared header/footer pattern; events as a structured list (id, title, type, area, date, etc.).  
4. **Accessibility & language** — Skip link, ARIA on menus, bilingual UI via a client-side dictionary.  
5. **Deployment** — Static hosting (e.g. Vercel) so updates flow from Git without a dedicated server.

### 3.2 Creating the structure

Development followed a **page-by-page** pattern:

- **Shared chrome** — Each page includes the same header (brand, language toggle, mobile nav) and links to `styles.css` and `script.js`.  
- **Home (`index.html`)** — Hero, trust bullets, embedded sections summarising events, gurdwaras, resources, seva, contact, and media.  
- **Secondary pages** — `about.html`, `events.html`, `gurdwaras.html`, `resources.html`, `seva.html`, `contact.html`, plus `privacy.html`, `terms.html`, `credits.html`.  
- **Assets** — Images under `assets/images/`; `credits.html` records attribution.

### 3.3 Developing behaviour

All interactive logic lives in **`script.js`**, loaded on pages that need it. The file is organised roughly as:

- **Data** — `EVENTS` array (demo/sample events with computed upcoming dates).  
- **Internationalisation** — `I18N` object with keys for English (`en`) and Punjabi in Gurmukhi script (`pa`).  
- **UI** — Rendering event cards, filters, toasts, mobile navigation, Gurbani rotation on the home page.  
- **Forms** — `setupForms()` posts to Formspree URLs from `window.SCL_CONFIG` in `config.js`.

---

## 4. Features and how they were implemented

### 4.1 Responsive layout and design system

- **`styles.css`** defines layout (containers, grids, cards), typography, and colour theme (e.g. deep green theme colour in meta and header).  
- **Mobile navigation** — `setupMobileNav()` toggles `data-nav-open` on the header, updates `aria-expanded`, closes on link click, Escape, or outside click.

### 4.2 English / Punjabi (Gurmukhi) language toggle

- **Storage** — Preference key `scl_lang` in `localStorage`.  
- **Toggle** — `setupLanguageToggle()` switches between `en` and `pa` and calls `applyLanguage()`.  
- **Application** — Elements use `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-aria-label`, `data-i18n-meta-content`, etc. `applyLanguage()` walks the DOM and sets text, HTML, placeholders, and meta description from `I18N`.  
- **Document language** — `html.lang` is set to `en-GB` or `pa-Guru` as appropriate.  
- **Dynamic content** — After language change, `renderEvents()` and `pickNextEvent()` run so event labels (e.g. “When:”) and dates use the same locale.

### 4.3 Events list, filters, and search

- **Source of truth** — The `EVENTS` array at the top of `script.js`. Each event has `id`, `title`, `type`, `area`, `venue`, `dateISO`, `durationMins`, `audience`, `description`.  
- **Date helpers** — `nextWeekdayAt()` builds ISO dates for recurring-style demo events.  
- **Rendering** — `renderEvents()` sorts by date, filters with `matchesFilters()`, and injects cards into `[data-events-grid]`. Empty state uses `[data-events-empty]`.  
- **Filters** — `setupFilters()` listens to type, area, and debounced search query; `clear` resets filters and shows a toast.

### 4.4 Calendar export (.ics) and share

- **Add to calendar** — `downloadIcs()` builds an iCalendar VEVENT (VCALENDAR 2.0), creates a Blob, and triggers download.  
- **Share** — `shareEvent()` uses `navigator.share` when available; otherwise copies text to the clipboard and shows a toast.

### 4.5 “Next event” on home and event cards

- **Next event** — `pickNextEvent()` finds the earliest future event and writes to `[data-next-event]`.  
- **Gurbani rotation** — `setupGurbaniRotation()` cycles lines and meanings on a timer on the home page.

### 4.6 Contact and newsletter forms

- **Configuration** — `config.js` sets `window.SCL_CONFIG.forms.contact` and `window.SCL_CONFIG.forms.newsletter`.  
- **Submission** — `setupForms()` intercepts submit, checks honeypot `_gotcha`, appends `page` and `lang`, and `fetch` POSTs to the Formspree endpoint with `Accept: application/json`.  
- **Without endpoints** — If URLs are empty, the user sees a toast explaining that the form is not configured yet.

### 4.7 Accessibility

- Skip link to `#main`.  
- Nav toggle with `aria-expanded` and `aria-controls`.  
- Semantic headings and `aria-labelledby` where used.

### 4.8 Legal and credits

- **Privacy** and **Terms** pages for policy text.  
- **Credits** page for image licensing and attribution.

---

## 5. Step-by-step: hosting on Vercel

This repository is a **static site**. Vercel does not require a build command for plain HTML/CSS/JS if the files are at the project root.

### 5.1 Prerequisites

- A **GitHub** account and repository containing this project (push your local folder to GitHub).  
- A **Vercel** account at [https://vercel.com](https://vercel.com) (sign in with GitHub).

### 5.2 Connect GitHub to Vercel

1. Log in to Vercel and click **Add New…** → **Project**.  
2. **Import** your GitHub repository.  
   - The first time, GitHub prompts you to **install the Vercel GitHub App** and choose which repositories Vercel may access. Approve access for the repo.  
3. After import, Vercel links the project: **every push** to the chosen branch (usually `main`) triggers a new deployment.

### 5.3 Configure the project

1. **Framework Preset** — Select **Other** (or “Vite” if you add a build later; for static HTML, **Other** is fine).  
2. **Build Command** — Leave **empty** (no build step).  
3. **Output Directory** — Leave default or use **`. `** (project root) if the UI asks for an output folder; your `index.html` must be at the root of what Vercel publishes.  
4. **Root Directory** — If the site lives at repo root (as in this project), leave blank.

### 5.4 Deploy

1. Click **Deploy**.  
2. Vercel builds (trivial for static files) and assigns a URL such as `https://<project>.vercel.app`.  
3. Open the URL — you should see `index.html` as the home page.

### 5.5 Production checks

- Open **Events** and **Contact** and confirm scripts load (check browser console for errors).  
- **Formspree** forms must use **HTTPS** endpoints; Vercel serves the site over HTTPS by default.  
- After changing `config.js` with real Formspree URLs, redeploy (automatic on git push).

### 5.6 Optional: custom domain

In Vercel → Project → **Settings** → **Domains**, add your domain and follow DNS instructions (CNAME or A records).

---

## 6. How Vercel connects to GitHub (summary)

- **GitHub** stores the source code and history.  
- The **Vercel GitHub App** receives webhooks when you push commits or pull requests.  
- **Vercel** clones the repo, runs the configured build (if any), and publishes static files to its CDN.  
- The live site URL always reflects the **latest successful deployment** for the connected branch.

This is why hosting is **successful** when: the repo structure is correct, `index.html` is reachable at the root, assets use correct relative paths, and there are no build errors. For this project, no build means fewer failure points.

---

## 7. Repository map (reference)

| Path | Role |
|------|------|
| `index.html` | Home page |
| `about.html`, `events.html`, `gurdwaras.html`, `resources.html`, `seva.html`, `contact.html` | Main sections |
| `privacy.html`, `terms.html`, `credits.html` | Legal / attribution |
| `styles.css` | Global styles |
| `script.js` | Events, i18n, nav, forms, utilities |
| `config.js` | Formspree endpoints (optional) |
| `assets/images/` | Images |
| `README.md` | Quick local run and edit instructions |
| `docs/screenshots/` | Live Vercel screenshots used in this document |

---

## 8. Maintenance checklist

- Update **`EVENTS`** in `script.js` for real listings.  
- Replace placeholder copy on **Gurdwaras** and **Resources** with vetted information.  
- Set **`config.js`** Formspree URLs for live contact/newsletter.  
- Keep **`credits.html`** aligned with images used.  
- After edits, **commit and push** to GitHub; Vercel redeploys automatically if connected.

---

## 9. Full summary: everything that makes the Sikh Community London website

- **Name and purpose** — Sikh Community London is a community hub for London sangat, built around Sangat, Seva, and Simran.
- **Audience** — Families, students, newcomers, visitors, and volunteers who need events, local context, learning, and ways to help.
- **Kind of product** — A multi-page static website. There is no application server, database, or framework build.
- **How it is made** — HTML pages, one shared stylesheet (`styles.css`), and one shared script (`script.js`). Optional form delivery is configured in `config.js`.
- **Look** — A deep green theme, gold accents, the ੴ mark, Inter for interface text, and Tiro Gurmukhi for Gurbani.
- **Home** — A welcome headline, calls to events and seva, a rotating daily reflection, the next listed event, community notes, and a credited photograph.
- **About** — Purpose, values, and how a non-technical person can contribute events, resources, or seva.
- **Events** — Sample programmes for kirtan, classes, talks, seva, and family sessions, with type, area, and search filters, plus Add to calendar and Share.
- **Gurdwaras** — Area guides for Southall, Ilford, and Hounslow, and a first-visit checklist. Timings are meant to be checked on official channels.
- **Resources** — Starting points for learning, wellbeing, settling in London, and urgent help.
- **Seva** — Langar and hospitality, community support, teaching and mentoring, and digital seva.
- **Contact** — A message form (name, email, reason, message) and a separate newsletter signup. Both stay on the device until Formspree endpoints are added.
- **Legal pages** — Privacy, Terms, and image credits.
- **Language** — English and Punjabi in Gurmukhi, switched from the header and remembered in the browser.
- **Access** — A skip link, labelled navigation, and a menu that collapses on a narrow screen.
- **Privacy stance** — No trackers are built in. Forms use a honeypot field and only send data when a form service is connected.
- **Where it runs** — Production is [sikh-community-london-website.vercel.app](https://sikh-community-london-website.vercel.app/). Pushes to `main` on GitHub deploy through Vercel. GitHub Pages also publishes the public repository.
- **How it is maintained** — Edit the HTML for page text, the `EVENTS` list in `script.js` for programmes, and `config.js` when the contact forms should send email.
- **What is still sample content** — Event dates, gurdwara area notes, and resource links are starter material until the community replaces them with vetted details.

---

*End of document.*
