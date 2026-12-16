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

![Home page](docs/screenshots/01-home.png)

**Figure 1. Home — what this screenshot is talking about**

- The welcome line “Find sangat, discover seva, and stay connected.”
- The buttons “See upcoming events” and “Volunteer (Seva)”.
- The three pills: Weekly programmes and classes, London gurdwaras and support, and Seva volunteering opportunities.
- Today’s Gurbani reflection.
- The next listed event, Friday Evening Kirtan & Simran.
- The “Weather-ready” line, “Bring a scarf & water”.
- “Built for the community”: mobile-friendly layout, no trackers, and easy to extend.
- The credited photograph, “A moment of serenity”.

![About page](docs/screenshots/02-about.png)

**Figure 2. About — what this screenshot is talking about**

- Purpose: help students, families, newcomers, and visitors find sangat and programmes.
- Values: respect and inclusivity, accuracy, and privacy.
- How to contribute: send event details, suggest resources, or offer seva, with “Send details” and “Seva ideas”.
- What’s next: an interactive map, a live contact form, and easier event editing, with “View events” and “Privacy”.

![Events page](docs/screenshots/03-events.png)

**Figure 3. Events — what this screenshot is talking about**

- The note that this is a sample list edited in the `EVENTS` array in `script.js`.
- Filters for type and area, and a search box.
- Programme cards for kirtan, a youth talk, a Gurmukhi class, seva, and family storytime, each with when, where, and who it is for.
- “Add to calendar” and “Share” on each card.

![Gurdwaras page](docs/screenshots/04-gurdwaras.png)

**Figure 4. Gurdwaras — what this screenshot is talking about**

- Area guides for Southall (West), Ilford (East), and Hounslow (West), including divan, classes, youth programmes, langar, and support.
- The reminder to check official announcements before travelling.
- “First time visiting a gurdwara?”: cover your head, remove shoes, dress modestly, silence phones, and follow photo guidance.
- “Want a proper map + vetted list?”, with “Send gurdwara details” and “See resources”.

![Resources page](docs/screenshots/05-resources.png)

**Figure 5. Resources — what this screenshot is talking about**

- Learning: Gurmukhi, Punjabi, kirtan, and Sikh history, for beginners, youth, and adults.
- Wellbeing: peer support, NHS and GP guidance, marked confidential and community-first.
- New to London: visiting a gurdwara, local groups, and transport, for students, families, and visitors.
- Emergency / urgent help, with a note to replace the placeholder numbers.
- “Suggest a resource”, with links to the suggestion form and Privacy.

![Seva page](docs/screenshots/06-seva.png)

**Figure 6. Seva — what this screenshot is talking about**

- The line “Small consistent seva builds community”, and the offer to help for even one hour a week.
- The buttons “See opportunities” and “Volunteer”.
- The reflection in Gurmukhi about selfless seva.
- The credited langar photograph.
- The start of the opportunity cards: Langar and hospitality, and Community support.

![Contact page](docs/screenshots/07-contact.png)

**Figure 7. Contact — what this screenshot is talking about**

- The message form: your name, email, reason, and message, with “Send message” and “Reset”.
- The note that the form is a demo until it is connected to a service such as Formspree.
- The optional newsletter signup.
- The Privacy card, “Please avoid sharing personal data about others without consent”, with “Read privacy note” and “About”.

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

