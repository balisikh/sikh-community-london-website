# Sikh Community London (Static Site)

This is a simple HTML/CSS/JS website starter for the Sikh community in London.

## Screenshots of the live site

These figures were taken from the production site, [sikh-community-london-website.vercel.app](https://sikh-community-london-website.vercel.app/), on 16 December 2026. They sit here, straight after the project overview, because that is where a reader looks for what the finished website looks like.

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

![Figure 1. Home — headline, actions, daily reflection, and the next event.](docs/screenshots/01-home.png)

![Figure 2. About — purpose, values, and how to contribute.](docs/screenshots/02-about.png)

![Figure 3. Events — filters and programme cards with calendar and share actions.](docs/screenshots/03-events.png)

![Figure 4. Gurdwaras — area guides and a first-visit checklist.](docs/screenshots/04-gurdwaras.png)

![Figure 5. Resources — learning, wellbeing, and newcomer guidance.](docs/screenshots/05-resources.png)

![Figure 6. Seva — volunteering introduction and reflection.](docs/screenshots/06-seva.png)

![Figure 7. Contact — message form and newsletter signup.](docs/screenshots/07-contact.png)

## Run it

### Option A: open directly
- Double-click `index.html`

### Option B: run a local web server (recommended)
In PowerShell, from this folder:

```powershell
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

## Edit content

- **Main sections / text**: `index.html`
- **Styles / colors / layout**: `styles.css`
- **Events list + filtering**: `script.js` (edit the `EVENTS` array at the top)

## Make forms send emails (Contact + Newsletter)

This site is static, so forms need a form-to-email service. The template supports **Formspree**.

- Create a Formspree account and make 2 forms (Contact + Newsletter)
- Copy each form’s endpoint URL (looks like `https://formspree.io/f/xxxxxxx`)
- Open `config.js` and paste the endpoints:

```js
window.SCL_CONFIG = {
  forms: {
    contact: "https://formspree.io/f/xxxxxxx",
    newsletter: "https://formspree.io/f/yyyyyyy",
  },
};
```

Then refresh the site and submit a test message — you should receive an email.

## Pages

- `index.html` — Home (one-page overview)
- `about.html` — About
- `events.html` — Events (with filtering)
- `gurdwaras.html` — Gurdwaras guide (by area)
- `resources.html` — Resources
- `seva.html` — Seva / volunteering
- `contact.html` — Contact (demo form)
- `privacy.html` — Privacy Policy
- `terms.html` — Terms & Conditions
- `credits.html` — Image credits / licenses

## Images

- Local images live in `assets/images/`
- If you add/replace images, update `credits.html` to keep attribution correct

