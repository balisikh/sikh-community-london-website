# Sikh Community London (Static Site)

This is a simple HTML/CSS/JS website starter for the Sikh community in London.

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

