const EVENTS = [
  {
    id: "kirtan-southall-friday",
    title: "Friday Evening Kirtan & Simran",
    type: "kirtan",
    area: "southall",
    venue: "West London (Southall)",
    dateISO: nextWeekdayAt(5, 19, 0),
    durationMins: 120,
    audience: "All",
    description: "A calm evening of kirtan and simran. Arrive a little early to settle in.",
  },
  {
    id: "gurmukhi-class-sunday",
    title: "Gurmukhi Basics (Beginner Class)",
    type: "class",
    area: "ilford",
    venue: "East London (Ilford)",
    dateISO: nextWeekdayAt(0, 11, 0),
    durationMins: 75,
    audience: "Beginners",
    description: "Learn the foundations of Gurmukhi reading and pronunciation in a friendly pace.",
  },
  {
    id: "youth-talk-central",
    title: "Youth Talk: Identity & Sikhi in London",
    type: "talk",
    area: "central",
    venue: "Central London",
    dateISO: nextWeekdayAt(6, 16, 0),
    durationMins: 60,
    audience: "Youth / Students",
    description: "A practical talk and Q&A about navigating work, study, and faith with confidence.",
  },
  {
    id: "seva-fooddrive-hounslow",
    title: "Seva: Community Food Drive Packing",
    type: "seva",
    area: "hounslow",
    venue: "Hounslow",
    dateISO: nextWeekdayAt(2, 18, 30),
    durationMins: 90,
    audience: "Volunteers",
    description: "Pack and organise food parcels. Suitable for first-time volunteers.",
  },
  {
    id: "family-kids-storytime-online",
    title: "Family Online: Kids Storytime (Sakhi)",
    type: "family",
    area: "online",
    venue: "Online",
    dateISO: nextWeekdayAt(3, 19, 30),
    durationMins: 35,
    audience: "Families",
    description: "Short stories (sakhis), reflection, and a simple activity for kids.",
  },
];

const $ = (sel, root = document) => root.querySelector(sel);

function nextWeekdayAt(weekday, hour, minute) {
  // weekday: 0=Sun ... 6=Sat
  const now = new Date();
  const d = new Date(now);
  d.setSeconds(0, 0);
  d.setHours(hour, minute, 0, 0);

  const diff = (weekday - now.getDay() + 7) % 7;
  if (diff === 0 && d <= now) {
    d.setDate(d.getDate() + 7);
  } else {
    d.setDate(d.getDate() + diff);
  }
  return d.toISOString();
}

function formatWhen(isoString) {
  const d = new Date(isoString);
  const date = d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${date} • ${time}`;
}

function durationLabel(mins) {
  if (!Number.isFinite(mins) || mins <= 0) return "—";
  if (mins < 60) return `${mins} mins`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function badgeClass(type) {
  return `badge badge--${type}`;
}

function titleCase(s) {
  return String(s).slice(0, 1).toUpperCase() + String(s).slice(1);
}

function renderEventCard(event) {
  const wrapper = document.createElement("article");
  wrapper.className = "card";

  const when = formatWhen(event.dateISO);
  const typeLabel = titleCase(event.type);

  wrapper.innerHTML = `
    <div class="event-top">
      <span class="${badgeClass(event.type)}">${escapeHtml(typeLabel)}</span>
      <span class="muted" title="Estimated duration">${escapeHtml(durationLabel(event.durationMins))}</span>
    </div>
    <h3 class="event-title">${escapeHtml(event.title)}</h3>
    <div class="event-meta">
      <div><strong>When:</strong> ${escapeHtml(when)}</div>
      <div><strong>Where:</strong> ${escapeHtml(event.venue)}</div>
      <div><strong>For:</strong> ${escapeHtml(event.audience)}</div>
      <div>${escapeHtml(event.description)}</div>
    </div>
    <div class="event-actions">
      <button class="btn btn-ghost" type="button" data-add-calendar>Add to calendar</button>
      <button class="btn btn-primary" type="button" data-share>Share</button>
    </div>
  `;

  const addBtn = wrapper.querySelector("[data-add-calendar]");
  addBtn.addEventListener("click", () => downloadIcs(event));

  const shareBtn = wrapper.querySelector("[data-share]");
  shareBtn.addEventListener("click", () => shareEvent(event));

  return wrapper;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function matchesFilters(event, { type, area, query }) {
  const typeOk = type === "all" || event.type === type;
  const areaOk = area === "all" || event.area === area;
  if (!typeOk || !areaOk) return false;

  if (!query) return true;
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const hay = `${event.title} ${event.description} ${event.venue} ${event.audience} ${event.type} ${event.area}`.toLowerCase();
  return hay.includes(q);
}

function getFilters() {
  return {
    type: $("[data-filter-type]")?.value ?? "all",
    area: $("[data-filter-area]")?.value ?? "all",
    query: $("[data-filter-query]")?.value ?? "",
  };
}

function setFilters({ type = "all", area = "all", query = "" }) {
  const typeEl = $("[data-filter-type]");
  const areaEl = $("[data-filter-area]");
  const queryEl = $("[data-filter-query]");
  if (typeEl) typeEl.value = type;
  if (areaEl) areaEl.value = area;
  if (queryEl) queryEl.value = query;
}

function renderEvents() {
  const grid = $("[data-events-grid]");
  const empty = $("[data-events-empty]");
  if (!grid || !empty) return;

  const filters = getFilters();
  const visible = EVENTS.slice()
    .sort((a, b) => new Date(a.dateISO) - new Date(b.dateISO))
    .filter((e) => matchesFilters(e, filters));

  grid.innerHTML = "";
  for (const event of visible) grid.append(renderEventCard(event));

  empty.hidden = visible.length !== 0;
  if (visible.length === 0) return;
}

function pickNextEvent() {
  const now = new Date();
  const upcoming = EVENTS.map((e) => ({ e, t: new Date(e.dateISO).getTime() }))
    .filter((x) => Number.isFinite(x.t) && x.t > now.getTime())
    .sort((a, b) => a.t - b.t)[0]?.e;

  const el = $("[data-next-event]");
  if (!el) return;
  if (!upcoming) {
    el.textContent = "No upcoming events listed";
    return;
  }

  el.textContent = `${upcoming.title} (${formatWhen(upcoming.dateISO)})`;
}

function showToast(message, { danger = false } = {}) {
  const toast = $("[data-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("toast--danger", danger);
  toast.hidden = false;

  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

async function shareEvent(event) {
  const text = `${event.title}\n${formatWhen(event.dateISO)}\n${event.venue}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: event.title, text });
      return;
    }
  } catch {
    // user cancelled or share failed; fall back to clipboard
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied event details to clipboard.");
  } catch {
    showToast("Couldn’t copy. You can select and copy the details manually.", { danger: true });
  }
}

function downloadIcs(event) {
  const start = new Date(event.dateISO);
  const end = new Date(start.getTime() + (event.durationMins ?? 60) * 60_000);

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sikh Community London//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@sikhcommunitylondon.local`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(start)}`,
    `DTEND:${toIcsDate(end)}`,
    `SUMMARY:${icsEscape(event.title)}`,
    `DESCRIPTION:${icsEscape(`${event.description} (${event.audience})`)}`,
    `LOCATION:${icsEscape(event.venue)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Calendar file downloaded (.ics).");
}

function toIcsDate(d) {
  // UTC, basic format: YYYYMMDDTHHMMSSZ
  const z = new Date(d.getTime());
  const pad = (n) => String(n).padStart(2, "0");
  return (
    z.getUTCFullYear() +
    pad(z.getUTCMonth() + 1) +
    pad(z.getUTCDate()) +
    "T" +
    pad(z.getUTCHours()) +
    pad(z.getUTCMinutes()) +
    pad(z.getUTCSeconds()) +
    "Z"
  );
}

function icsEscape(s) {
  return String(s).replaceAll("\\", "\\\\").replaceAll("\n", "\\n").replaceAll(",", "\\,").replaceAll(";", "\\;");
}

function setupMobileNav() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!header || !toggle || !nav) return;

  const close = () => {
    header.dataset.navOpen = "false";
    toggle.setAttribute("aria-expanded", "false");
  };
  const open = () => {
    header.dataset.navOpen = "true";
    toggle.setAttribute("aria-expanded", "true");
  };
  const isOpen = () => header.dataset.navOpen === "true";

  close();

  toggle.addEventListener("click", () => {
    isOpen() ? close() : open();
  });

  nav.addEventListener("click", (e) => {
    if (e.target?.closest?.("a")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.addEventListener("click", (e) => {
    if (!isOpen()) return;
    if (e.target === toggle || toggle.contains(e.target)) return;
    if (nav.contains(e.target)) return;
    close();
  });
}

function setupForms() {
  const contact = document.querySelector("[data-contact-form]");
  contact?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(contact);
    const reason = fd.get("reason");
    showToast(`Thanks—your message is ready to send (${reason}). Connect a form backend to deliver it.`);
    contact.reset();
  });

  const newsletter = document.querySelector("[data-newsletter-form]");
  newsletter?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Subscribed (demo). You can connect this to Mailchimp/SendGrid later.");
    newsletter.reset();
  });
}

function setupBackToTop() {
  const btn = document.querySelector("[data-back-to-top]");
  btn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupFilters() {
  const typeEl = $("[data-filter-type]");
  const areaEl = $("[data-filter-area]");
  const queryEl = $("[data-filter-query]");
  const clearBtn = $("[data-clear-filters]");

  const onChange = () => {
    renderEvents();
    pickNextEvent();
  };

  typeEl?.addEventListener("change", onChange);
  areaEl?.addEventListener("change", onChange);
  queryEl?.addEventListener("input", debounce(onChange, 80));

  clearBtn?.addEventListener("click", () => {
    setFilters({ type: "all", area: "all", query: "" });
    renderEvents();
    pickNextEvent();
    showToast("Filters cleared.");
  });
}

function debounce(fn, ms) {
  let t;
  return (...args) => {
    window.clearTimeout(t);
    t = window.setTimeout(() => fn(...args), ms);
  };
}

function setupFooterYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

function setupGurbaniRotation() {
  const lines = [
    {
      gurmukhi: "ਮਨ ਤੂੰ ਜੋਤਿ ਸਰੂਪੁ ਹੈ ਆਪਣਾ ਮੂਲੁ ਪਛਾਣੁ ॥",
      meaning: "Recognise your origin: your mind is of the nature of the Divine Light.",
    },
    {
      gurmukhi: "ਸੇਵਾ ਕਰਤ ਹੋਇ ਨਿਹਕਾਮੀ ॥ ਤਿਸ ਕਉ ਹੋਤ ਪਰਾਪਤਿ ਸੁਆਮੀ ॥",
      meaning: "Serve selflessly; through such seva one draws closer to the Divine.",
    },
    {
      gurmukhi: "ਨਾਨਕ ਨਾਮ ਚੜ੍ਹਦੀ ਕਲਾ ॥ ਤੇਰੇ ਭਾਣੇ ਸਰਬੱਤ ਦਾ ਭਲਾ ॥",
      meaning: "In the spirit of rising optimism—may all be in Chardi Kala and in Your will, well-being for all.",
    },
  ];

  const g = document.querySelector("[data-gurbani]");
  const m = document.querySelector("[data-gurbani-meaning]");
  if (!g || !m) return;

  let idx = 0;
  window.setInterval(() => {
    idx = (idx + 1) % lines.length;
    g.textContent = lines[idx].gurmukhi;
    m.textContent = lines[idx].meaning;
  }, 10_000);
}

function init() {
  setupMobileNav();
  setupFilters();
  setupForms();
  setupBackToTop();
  setupFooterYear();
  setupGurbaniRotation();

  renderEvents();
  pickNextEvent();
}

document.addEventListener("DOMContentLoaded", init);

