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

const LANG_STORAGE_KEY = "scl_lang";
const DEFAULT_LANG = "en";

const I18N = {
  en: {
    "lang.english": "English",
    "lang.punjabi": "Punjabi",
    "lang.toggleLabel": "Language",
    "lang.hint": "Lang",
    "brand.homeAriaLabel": "Sikh Community London home",
    "brand.title": "Sikh Community London",
    "brand.subtitle": "Sangat • Seva • Simran",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.events": "Events",
    "nav.gurdwaras": "Gurdwaras",
    "nav.resources": "Resources",
    "nav.seva": "Seva",
    "nav.contact": "Contact",
    "footer.builtWithSeva": "Built with seva in mind",
    "footer.note": "A starter template site you can customise for your community.",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
    "footer.credits": "Image credits",
    "ui.skipToContent": "Skip to content",
    "ui.openMenu": "Open menu",
    "ui.backToTop": "Back to top",
    "events.when": "When:",
    "events.where": "Where:",
    "events.for": "For:",
    "events.addToCalendar": "Add to calendar",
    "events.share": "Share",
    "toast.copiedEvent": "Copied event details to clipboard.",
    "toast.couldntCopy": "Couldn’t copy. You can select and copy the details manually.",
    "toast.calendarDownloaded": "Calendar file downloaded (.ics).",
    "toast.filtersCleared": "Filters cleared.",
    "events.noneUpcoming": "No upcoming events listed",

    "resources.title": "Resources",
    "resources.lede": "A practical starting point. You can replace these with your preferred community links.",
    "resources.learning.title": "Learning",
    "resources.learning.desc": "Gurmukhi, Punjabi, kirtan basics, Sikh history.",
    "resources.learning.li1": "Browse classes in the Events page",
    "resources.learning.li2": "Join a weekly reading circle",
    "resources.learning.li3": "Find a local tutor (community-run)",
    "resources.wellbeing.title": "Wellbeing",
    "resources.wellbeing.desc": "Support for mental health, loneliness, settling in.",
    "resources.wellbeing.li1": "Peer support and check-ins",
    "resources.wellbeing.li2": "Guidance on NHS / GP pathways",
    "resources.wellbeing.li3": "Student & worker networks",
    "resources.newToLondon.title": "New to London",
    "resources.newToLondon.desc": "Help finding sangat, food, and practical guidance.",
    "resources.newToLondon.li1": "How to visit a gurdwara",
    "resources.newToLondon.li2": "Local groups (by invite)",
    "resources.newToLondon.li3": "Transport and safety tips",
    "resources.emergency.title": "Emergency / urgent help",
    "resources.emergency.desc": "If someone is in immediate danger or needs urgent medical help, call emergency services.",
    "resources.emergency.li1": "For emergency: call local emergency number",
    "resources.emergency.li2": "For NHS help: use official NHS channels",
    "resources.emergency.li3": "For safeguarding: contact a trusted local organisation",
    "resources.emergency.fineprint": "Replace this section with the specific numbers and policies you want to show.",
    "resources.suggest.title": "Suggest a resource",
    "resources.suggest.desc": "Know a great class, support service, or local initiative? Send it and we’ll add it.",
    "resources.suggest.cta": "Suggest a resource",

    "chip.beginnerFriendly": "Beginner-friendly",
    "chip.youth": "Youth",
    "chip.adults": "Adults",
    "chip.confidential": "Confidential",
    "chip.communityFirst": "Community-first",
    "chip.students": "Students",
    "chip.families": "Families",
    "chip.visitors": "Visitors",

    "meta.resources.title": "Resources • Sikh Community London",
    "meta.resources.description": "Resources for the Sikh community in London—learning, wellbeing, and help for newcomers.",

    "meta.index.title": "Sikh Community London",
    "meta.index.description": "A community website for the Sikh community in London—events, resources, seva, and getting connected.",

    "index.hero.eyebrow": "For the Sikh community in London",
    "index.hero.title": 'Find <span class="accent">sangat</span>, discover <span class="accent">seva</span>, and stay connected.',
    "index.hero.lede":
      "A welcoming hub for events, local gurdwaras, resources for families and students, and ways to serve the community—together.",
    "index.hero.ctaEvents": "See upcoming events",
    "index.hero.ctaSeva": "Volunteer (Seva)",
    "index.hero.pill1.k": "Weekly",
    "index.hero.pill1.v": "programmes & classes",
    "index.hero.pill2.k": "London",
    "index.hero.pill2.v": "gurdwaras & support",
    "index.hero.pill3.k": "Seva",
    "index.hero.pill3.v": "volunteering opportunities",

    "index.reflection.cardAriaLabel": "Daily reflection card",
    "index.reflection.label": "Today’s reflection",
    "index.reflection.meaning": "Recognise your origin: your mind is of the nature of the Divine Light.",
    "index.reflection.nextEventLabel": "Next event",
    "index.reflection.weatherLabel": "Weather-ready",
    "index.reflection.weatherValue": "Bring a scarf & water",

    "index.trust.title": "Built for the community",
    "index.trust.li1": "Mobile-friendly, accessible layout",
    "index.trust.li2": "Privacy-respecting (no trackers)",
    "index.trust.li3": "Easy to extend with new events",

    "index.media.figureAriaLabel": "Gurdwara photo",
    "index.media.imgAlt": "Golden Temple (Sri Harmandir Sahib) illuminated at night, reflected in water.",
    "index.media.title": "A moment of serenity",
    "index.media.notePrefix": "Photo is free-licensed. See",

    "index.events.title": "Events in London",
    "index.events.lede":
      "Browse upcoming programmes, talks, kirtan, classes, and community gatherings. Use the filters to find what you need.",
    "index.events.callout.desc":
      "This site is meant to be maintained by the community. Share your event details and we’ll add it to the list.",
    "index.events.callout.cta": "Send event details",

    "events.filters.ariaLabel": "Event filters",
    "events.filters.type": "Type",
    "events.filters.area": "Area",
    "events.filters.search": "Search",
    "events.filters.searchPlaceholder": "Try: kirtan, Punjabi, youth, langar…",
    "events.filters.all": "All",
    "events.filters.kirtan": "Kirtan",
    "events.filters.class": "Class",
    "events.filters.talk": "Talk",
    "events.filters.seva": "Seva",
    "events.filters.family": "Family",
    "events.area.southall": "Southall",
    "events.area.ilford": "Ilford",
    "events.area.hounslow": "Hounslow",
    "events.area.central": "Central",
    "events.area.online": "Online",
    "events.empty.title": "No events match those filters",
    "events.empty.desc": "Try clearing the search or selecting “All”.",
    "events.empty.clear": "Clear filters",

    "index.gurdwaras.title": "Gurdwaras & Sangat",
    "index.gurdwaras.lede":
      "A starter list to help you find a nearby sangat. Please verify timings on official channels before you travel.",
    "index.gurdwaras.southall.title": "Southall",
    "index.gurdwaras.southall.desc": "A major hub for sangat and programmes in West London.",
    "index.gurdwaras.southall.li1": "Daily divan & kirtan (varies by gurdwara)",
    "index.gurdwaras.southall.li2": "Punjabi/Gurmukhi classes (seasonal)",
    "index.gurdwaras.southall.li3": "Langar & seva opportunities",
    "index.gurdwaras.ilford.title": "Ilford",
    "index.gurdwaras.ilford.desc": "A strong East London community with family programmes.",
    "index.gurdwaras.ilford.li1": "Youth activities",
    "index.gurdwaras.ilford.li2": "Community support and seva",
    "index.gurdwaras.ilford.li3": "Weekend programmes",
    "index.gurdwaras.central.title": "Central London",
    "index.gurdwaras.central.desc": "Helpful for students and workers commuting into the city.",
    "index.gurdwaras.central.li1": "Pop-up meetups and talks",
    "index.gurdwaras.central.li2": "Student support networks",
    "index.gurdwaras.central.li3": "Online options when travel is hard",
    "index.gurdwaras.note":
      "If you’d like, I can also add a proper interactive map and a vetted list of specific gurdwaras (names, addresses, websites) once you provide the details you want included.",

    "index.resources.title": "Resources",
    "index.resources.lede": "Quick links for learning, wellbeing, and getting support in London.",
    "index.resources.learning.desc": "Gurmukhi, Punjabi, kirtan basics, and Sikh history.",
    "index.resources.learning.li1": "Weekly class listings (see Events)",
    "index.resources.learning.li2": "Reading plan ideas",
    "index.resources.learning.li3": "Local tutors & study groups",
    "index.resources.wellbeing.desc": "Support for mental health, loneliness, or settling in.",
    "index.resources.wellbeing.li1": "Peer support (sangat check-ins)",
    "index.resources.wellbeing.li2": "Referral guidance (GP / NHS)",
    "index.resources.wellbeing.li3": "Student/worker networks",
    "index.resources.newToLondon.li2": "What to bring and etiquette",
    "index.resources.newToLondon.li3": "Local WhatsApp groups (by invite)",

    "index.seva.title": "Seva opportunities",
    "index.seva.lede": "Small consistent seva builds community. Pick something that fits your schedule and skills.",
    "seva.langar.title": "Langar & hospitality",
    "seva.langar.desc": "Food prep, serving, dishwashing, welcoming visitors.",
    "seva.langar.li1": "1–2 hours on weekends",
    "seva.langar.li2": "Great for families",
    "seva.langar.li3": "No experience needed",
    "seva.support.title": "Community support",
    "seva.support.desc": "Help elders, new arrivals, students, and anyone isolated.",
    "seva.support.li1": "Buddy check-ins",
    "seva.support.li2": "Translation help",
    "seva.support.li3": "Transport coordination",
    "seva.teaching.title": "Teaching & mentoring",
    "seva.teaching.desc": "Gurmukhi/Punjabi, kirtan, or study circles.",
    "seva.teaching.li1": "Weekly sessions",
    "seva.teaching.li2": "Beginner-friendly formats",
    "seva.teaching.li3": "Remote options possible",
    "seva.digital.title": "Digital seva",
    "seva.digital.desc": "Help run this website, design flyers, or manage updates.",
    "seva.digital.li1": "Web updates",
    "seva.digital.li2": "Photo/video editing",
    "seva.digital.li3": "Event listings & moderation",

    "contact.title": "Contact",
    "index.contact.lede":
      "Send event details, suggest resources, or volunteer. This form stays on your device (demo) unless you connect it to an email/service later.",
    "contact.form.name": "Your name",
    "contact.form.namePlaceholder": "e.g., Jaspreet Singh",
    "contact.form.email": "Email",
    "contact.form.emailPlaceholder": "e.g., jaspreet@email.com",
    "contact.form.reason": "Reason",
    "contact.form.reasonPlaceholder": "Select one…",
    "contact.form.reason.event": "Add an event",
    "contact.form.reason.seva": "Volunteer (seva)",
    "contact.form.reason.resource": "Suggest a resource",
    "contact.form.reason.support": "Ask for support",
    "contact.form.reason.other": "Other",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Share details like date/time, location, audience, contact link…",
    "contact.form.send": "Send message",
    "contact.form.reset": "Reset",
    "contact.form.tip":
      "Tip: to make this “real”, connect it to an email service (Formspree, Netlify Forms) or a small backend.",
    "contact.newsletter.title": "Newsletter (optional)",
    "contact.newsletter.desc": "Get a monthly digest of events and seva opportunities. (Demo only.)",
    "contact.newsletter.emailPlaceholder": "you@email.com",
    "contact.newsletter.subscribe": "Subscribe",
    "contact.newsletter.fineprint": "No spam. No tracking. Unsubscribe anytime.",
    "contact.guidelines.title": "Community guidelines",
    "contact.guidelines.li1": "Be respectful and inclusive",
    "contact.guidelines.li2": "Verify event details before sharing",
    "contact.guidelines.li3": "Avoid posting personal data publicly",

    "index.footer.note": "This is a starter template site. Update the events and gurdwara details to match your community.",

    "meta.about.title": "About • Sikh Community London",
    "meta.about.description": "About Sikh Community London—our purpose, values, and how to contribute.",
    "about.title": "About this community hub",
    "about.lede": "A simple London-focused website to help people find events, local support, and seva opportunities.",
    "about.purpose.title": "Purpose",
    "about.purpose.desc":
      "Make it easier for anyone in London—students, families, newcomers, and visitors—to connect with sangat and participate in programmes.",
    "about.purpose.li1": "Highlight local events and classes",
    "about.purpose.li2": "Share practical resources and support",
    "about.purpose.li3": "Encourage regular seva",
    "about.values.title": "Values",
    "about.values.desc": "We aim to keep this space welcoming, helpful, and community-first.",
    "about.values.li1": "Respect and inclusivity",
    "about.values.li2": "Accuracy (verify details before posting)",
    "about.values.li3": "Privacy and safety (avoid personal data)",
    "about.contribute.title": "How to contribute",
    "about.contribute.desc": "You can help even if you’re not technical.",
    "about.contribute.li1": "Send event details (date/time, venue/area, audience, contact link)",
    "about.contribute.li2": "Suggest resources (learning, wellbeing, settling in)",
    "about.contribute.li3": "Offer seva opportunities (langar, mentoring, digital seva)",
    "about.contribute.cta1": "Send details",
    "about.contribute.cta2": "Seva ideas",
    "about.next.title": "What’s next",
    "about.next.desc": "Optional upgrades if you want a more “real” community platform.",
    "about.next.li1": "Interactive map with vetted gurdwara list",
    "about.next.li2": "Real contact form delivery (email/service)",
    "about.next.li3": "Admin-friendly event editing (Google Sheet / CMS)",
    "about.next.cta1": "View events",

    "forms.contact.sending": "Sending…",
    "forms.contact.success": "Thanks—your message has been sent.",
    "forms.contact.invalid": "Please fix the highlighted fields and try again.",
    "forms.newsletter.sending": "Subscribing…",
    "forms.newsletter.success": "Thanks—you’re subscribed.",
    "forms.newsletter.invalid": "Please enter a valid email address.",
    "forms.error.notConfigured": "Forms are not configured yet. Add your Formspree endpoint in config.js.",
    "forms.error.sendFailed": "Sorry—couldn’t send right now. Please try again.",
    "forms.error.timeout": "That’s taking too long. Please check your connection and try again.",
    "forms.error.name": "Please enter your name.",
    "forms.error.email": "Please enter a valid email address.",
    "forms.error.reason": "Please select a reason.",
    "forms.error.message": "Please enter a message (at least 10 characters).",
  },
  pa: {
    "lang.english": "English",
    "lang.punjabi": "ਪੰਜਾਬੀ",
    "lang.toggleLabel": "ਭਾਸ਼ਾ",
    "lang.hint": "ਭਾਸ਼ਾ",
    "brand.homeAriaLabel": "ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ ਮੁੱਖ ਪੰਨਾ",
    "brand.title": "ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ",
    "brand.subtitle": "ਸੰਗਤ • ਸੇਵਾ • ਸਿਮਰਨ",
    "nav.home": "ਮੁੱਖ ਪੰਨਾ",
    "nav.about": "ਸਾਡੇ ਬਾਰੇ",
    "nav.events": "ਕਾਰਜਕ੍ਰਮ",
    "nav.gurdwaras": "ਗੁਰਦੁਆਰੇ",
    "nav.resources": "ਸਰੋਤ",
    "nav.seva": "ਸੇਵਾ",
    "nav.contact": "ਸੰਪਰਕ",
    "footer.builtWithSeva": "ਸੇਵਾ ਦੀ ਭਾਵਨਾ ਨਾਲ ਬਣਾਇਆ",
    "footer.note": "ਇਹ ਇੱਕ ਸ਼ੁਰੂਆਤੀ ਟੈਂਪਲੇਟ ਹੈ, ਜਿਸਨੂੰ ਤੁਸੀਂ ਆਪਣੀ ਕਮਿਊਨਿਟੀ ਲਈ ਬਦਲ ਸਕਦੇ ਹੋ।",
    "footer.privacy": "ਪਰਦੇਦਾਰੀ",
    "footer.terms": "ਸ਼ਰਤਾਂ",
    "footer.credits": "ਚਿੱਤਰ ਸ਼੍ਰੇਯ",
    "ui.skipToContent": "ਸਮੱਗਰੀ 'ਤੇ ਜਾਓ",
    "ui.openMenu": "ਮੇਨੂ ਖੋਲ੍ਹੋ",
    "ui.backToTop": "ਉੱਪਰ ਜਾਓ",
    "events.when": "ਕਦੋਂ:",
    "events.where": "ਕਿੱਥੇ:",
    "events.for": "ਕਿਸ ਲਈ:",
    "events.addToCalendar": "ਕੈਲੰਡਰ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ",
    "events.share": "ਸਾਂਝਾ ਕਰੋ",
    "toast.copiedEvent": "ਕਾਰਜਕ੍ਰਮ ਦੀ ਜਾਣਕਾਰੀ ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਹੋ ਗਈ।",
    "toast.couldntCopy": "ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਤੁਸੀਂ ਵੇਰਵੇ ਚੁਣ ਕੇ ਖੁਦ ਕਾਪੀ ਕਰ ਸਕਦੇ ਹੋ।",
    "toast.calendarDownloaded": "ਕੈਲੰਡਰ ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਹੋ ਗਈ (.ics)।",
    "toast.filtersCleared": "ਫਿਲਟਰ ਸਾਫ਼ ਹੋ ਗਏ।",
    "events.noneUpcoming": "ਕੋਈ ਆਉਣ ਵਾਲਾ ਕਾਰਜਕ੍ਰਮ ਨਹੀਂ",

    "resources.title": "ਸਰੋਤ",
    "resources.lede": "ਇਹ ਇੱਕ ਵਿਆਵਹਾਰਿਕ ਸ਼ੁਰੂਆਤ ਹੈ। ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਮਨਪਸੰਦ ਕਮਿਊਨਿਟੀ ਲਿੰਕਾਂ ਨਾਲ ਬਦਲ ਸਕਦੇ ਹੋ।",
    "resources.learning.title": "ਸਿੱਖਿਆ",
    "resources.learning.desc": "ਗੁਰਮੁਖੀ, ਪੰਜਾਬੀ, ਕੀਰਤਨ ਦੀਆਂ ਬੁਨਿਆਦਾਂ, ਸਿੱਖ ਇਤਿਹਾਸ।",
    "resources.learning.li1": "ਇਵੈਂਟਸ ਪੰਨੇ 'ਤੇ ਕਲਾਸਾਂ ਵੇਖੋ",
    "resources.learning.li2": "ਹਫ਼ਤਾਵਾਰੀ ਪਾਠ-ਚਰਚਾ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
    "resources.learning.li3": "ਸਥਾਨਕ ਟਿਊਟਰ ਲੱਭੋ (ਕਮਿਊਨਿਟੀ ਵੱਲੋਂ ਚਲਾਇਆ)",
    "resources.wellbeing.title": "ਖੁਸ਼ਹਾਲੀ",
    "resources.wellbeing.desc": "ਮਾਨਸਿਕ ਸਿਹਤ, ਇਕੱਲਾਪਣ, ਅਤੇ ਲੰਡਨ ਵਿੱਚ ਸੈਟਲ ਹੋਣ ਲਈ ਸਹਾਇਤਾ।",
    "resources.wellbeing.li1": "ਸਹਿਯੋਗੀ ਸਹਾਇਤਾ ਅਤੇ ਚੈਕ-ਇਨ",
    "resources.wellbeing.li2": "NHS / GP ਪ੍ਰਕਿਰਿਆ ਬਾਰੇ ਮਾਰਗਦਰਸ਼ਨ",
    "resources.wellbeing.li3": "ਵਿਦਿਆਰਥੀ ਅਤੇ ਵਰਕਰ ਨੈੱਟਵਰਕ",
    "resources.newToLondon.title": "ਲੰਡਨ ਵਿੱਚ ਨਵੇਂ ਹੋ?",
    "resources.newToLondon.desc": "ਸੰਗਤ, ਖਾਣੇ ਅਤੇ ਲੋੜੀਂਦੀ ਵਿਆਵਹਾਰਿਕ ਜਾਣਕਾਰੀ ਲੱਭਣ ਵਿੱਚ ਮਦਦ।",
    "resources.newToLondon.li1": "ਗੁਰਦੁਆਰਾ ਕਿਵੇਂ ਜਾਇਆ ਜਾਵੇ",
    "resources.newToLondon.li2": "ਸਥਾਨਕ ਗਰੁੱਪ (ਨਿਯੋਤੇ ਨਾਲ)",
    "resources.newToLondon.li3": "ਆਵਾਜਾਈ ਅਤੇ ਸੁਰੱਖਿਆ ਸੁਝਾਅ",
    "resources.emergency.title": "ਐਮਰਜੈਂਸੀ / ਤੁਰੰਤ ਮਦਦ",
    "resources.emergency.desc": "ਜੇ ਕਿਸੇ ਨੂੰ ਤੁਰੰਤ ਖ਼ਤਰਾ ਹੈ ਜਾਂ ਜ਼ਰੂਰੀ ਮੈਡੀਕਲ ਮਦਦ ਦੀ ਲੋੜ ਹੈ, ਤਾਂ ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ ਨੂੰ ਕਾਲ ਕਰੋ।",
    "resources.emergency.li1": "ਐਮਰਜੈਂਸੀ ਲਈ: ਆਪਣੇ ਸਥਾਨਕ ਐਮਰਜੈਂਸੀ ਨੰਬਰ 'ਤੇ ਕਾਲ ਕਰੋ",
    "resources.emergency.li2": "NHS ਮਦਦ ਲਈ: ਅਧਿਕਾਰਿਕ NHS ਚੈਨਲ ਵਰਤੋ",
    "resources.emergency.li3": "ਸੇਫਗਾਰਡਿੰਗ ਲਈ: ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਸਥਾਨਕ ਸੰਸਥਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
    "resources.emergency.fineprint": "ਇਸ ਹਿੱਸੇ ਨੂੰ ਆਪਣੇ ਚਾਹੁੰਦੇ ਖ਼ਾਸ ਨੰਬਰਾਂ ਅਤੇ ਨੀਤੀਆਂ ਨਾਲ ਬਦਲੋ।",
    "resources.suggest.title": "ਸਰੋਤ ਸੁਝਾਓ",
    "resources.suggest.desc": "ਕੋਈ ਵਧੀਆ ਕਲਾਸ, ਸਹਾਇਤਾ ਸੇਵਾ, ਜਾਂ ਸਥਾਨਕ ਪਹਲ ਪਤਾ ਹੈ? ਭੇਜੋ — ਅਸੀਂ ਜੋੜ ਦੇਵਾਂਗੇ।",
    "resources.suggest.cta": "ਸਰੋਤ ਸੁਝਾਓ",

    "chip.beginnerFriendly": "ਸ਼ੁਰੂਆਤੀ ਲਈ",
    "chip.youth": "ਨੌਜਵਾਨ",
    "chip.adults": "ਬਾਲਗ",
    "chip.confidential": "ਗੁਪਤ",
    "chip.communityFirst": "ਕਮਿਊਨਿਟੀ ਪਹਿਲਾਂ",
    "chip.students": "ਵਿਦਿਆਰਥੀ",
    "chip.families": "ਪਰਿਵਾਰ",
    "chip.visitors": "ਮਹਿਮਾਨ",

    "meta.resources.title": "ਸਰੋਤ • ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ",
    "meta.resources.description": "ਲੰਡਨ ਦੀ ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲਈ ਸਰੋਤ—ਸਿੱਖਿਆ, ਖੁਸ਼ਹਾਲੀ, ਅਤੇ ਨਵੇਂ ਆਉਣ ਵਾਲਿਆਂ ਲਈ ਮਦਦ।",

    "meta.index.title": "ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ",
    "meta.index.description": "ਲੰਡਨ ਦੀ ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲਈ ਵੈੱਬਸਾਈਟ—ਕਾਰਜਕ੍ਰਮ, ਸਰੋਤ, ਸੇਵਾ ਅਤੇ ਕਨੈਕਟ ਰਹਿਣ ਲਈ।",

    "index.hero.eyebrow": "ਲੰਡਨ ਦੀ ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲਈ",
    "index.hero.title": 'ਲੱਭੋ <span class="accent">ਸੰਗਤ</span>, ਖੋਜੋ <span class="accent">ਸੇਵਾ</span>, ਅਤੇ ਕਨੈਕਟ ਰਹੋ।',
    "index.hero.lede":
      "ਕਾਰਜਕ੍ਰਮ, ਸਥਾਨਕ ਗੁਰਦੁਆਰੇ, ਪਰਿਵਾਰਾਂ ਅਤੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਰੋਤ, ਅਤੇ ਸੇਵਾ ਦੇ ਮੌਕੇ—ਸਭ ਕੁਝ ਇੱਕ ਜਗ੍ਹਾ।",
    "index.hero.ctaEvents": "ਆਉਣ ਵਾਲੇ ਕਾਰਜਕ੍ਰਮ ਵੇਖੋ",
    "index.hero.ctaSeva": "ਵਲੰਟੀਅਰ ਬਣੋ (ਸੇਵਾ)",
    "index.hero.pill1.k": "ਹਫ਼ਤਾਵਾਰੀ",
    "index.hero.pill1.v": "ਕਾਰਜਕ੍ਰਮ ਅਤੇ ਕਲਾਸਾਂ",
    "index.hero.pill2.k": "ਲੰਡਨ",
    "index.hero.pill2.v": "ਗੁਰਦੁਆਰੇ ਅਤੇ ਸਹਾਇਤਾ",
    "index.hero.pill3.k": "ਸੇਵਾ",
    "index.hero.pill3.v": "ਵਲੰਟੀਅਰ ਮੌਕੇ",

    "index.reflection.cardAriaLabel": "ਦਿਨ ਦੀ ਵਿਚਾਰ ਕਾਰਡ",
    "index.reflection.label": "ਅੱਜ ਦੀ ਪ੍ਰੇਰਣਾ",
    "index.reflection.meaning": "ਆਪਣੀ ਮੂਲ ਪਛਾਣੋ: ਮਨ ਦਿਵਿਆ ਜੋਤਿ ਦੇ ਸਰੂਪ ਦਾ ਹੈ।",
    "index.reflection.nextEventLabel": "ਅਗਲਾ ਕਾਰਜਕ੍ਰਮ",
    "index.reflection.weatherLabel": "ਤਿਆਰ ਰਹੋ",
    "index.reflection.weatherValue": "ਰੁਮਾਲ/ਦੁਪੱਟਾ ਅਤੇ ਪਾਣੀ ਨਾਲ ਲਿਆਓ",

    "index.trust.title": "ਕਮਿਊਨਿਟੀ ਲਈ ਬਣਾਇਆ",
    "index.trust.li1": "ਮੋਬਾਈਲ-ਫ੍ਰੈਂਡਲੀ ਅਤੇ ਪਹੁੰਚਯੋਗ ਡਿਜ਼ਾਇਨ",
    "index.trust.li2": "ਪਰਦੇਦਾਰੀ-ਸਨਮਾਨ (ਕੋਈ ਟਰੈਕਰ ਨਹੀਂ)",
    "index.trust.li3": "ਨਵੇਂ ਕਾਰਜਕ੍ਰਮ ਜੋੜਨਾ ਆਸਾਨ",

    "index.media.figureAriaLabel": "ਗੁਰਦੁਆਰਾ ਫੋਟੋ",
    "index.media.imgAlt": "ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ (ਗੋਲਡਨ ਟੈਂਪਲ) ਰਾਤ ਨੂੰ ਰੌਸ਼ਨ, ਪਾਣੀ ਵਿੱਚ ਪਰਛਾਂਵਾਂ ਸਮੇਤ।",
    "index.media.title": "ਸਕੂਨ ਦਾ ਪਲ",
    "index.media.notePrefix": "ਫੋਟੋ ਮੁਫ਼ਤ ਲਾਇਸੈਂਸ ਵਾਲੀ ਹੈ। ਵੇਖੋ",

    "index.events.title": "ਲੰਡਨ ਦੇ ਕਾਰਜਕ੍ਰਮ",
    "index.events.lede": "ਆਉਣ ਵਾਲੇ ਕਾਰਜਕ੍ਰਮ, ਕਥਾ/ਟਾਕ, ਕੀਰਤਨ, ਕਲਾਸਾਂ ਅਤੇ ਕਮਿਊਨਿਟੀ ਮਿਲਣੀਆਂ ਵੇਖੋ। ਫਿਲਟਰ ਵਰਤੋ।",
    "index.events.callout.desc":
      "ਇਹ ਸਾਈਟ ਕਮਿਊਨਿਟੀ ਵੱਲੋਂ ਸੰਭਾਲਣ ਲਈ ਹੈ। ਆਪਣੇ ਕਾਰਜਕ੍ਰਮ ਦੇ ਵੇਰਵੇ ਭੇਜੋ—ਅਸੀਂ ਲਿਸਟ ਵਿੱਚ ਜੋੜ ਦੇਵਾਂਗੇ।",
    "index.events.callout.cta": "ਕਾਰਜਕ੍ਰਮ ਦੇ ਵੇਰਵੇ ਭੇਜੋ",

    "events.filters.ariaLabel": "ਕਾਰਜਕ੍ਰਮ ਫਿਲਟਰ",
    "events.filters.type": "ਕਿਸਮ",
    "events.filters.area": "ਇਲਾਕਾ",
    "events.filters.search": "ਖੋਜ",
    "events.filters.searchPlaceholder": "ਉਦਾਹਰਣ: ਕੀਰਤਨ, ਪੰਜਾਬੀ, ਯੂਥ, ਲੰਗਰ…",
    "events.filters.all": "ਸਭ",
    "events.filters.kirtan": "ਕੀਰਤਨ",
    "events.filters.class": "ਕਲਾਸ",
    "events.filters.talk": "ਟਾਕ",
    "events.filters.seva": "ਸੇਵਾ",
    "events.filters.family": "ਪਰਿਵਾਰ",
    "events.area.southall": "ਸਾਊਥਹਾਲ",
    "events.area.ilford": "ਇਲਫ਼ਰਡ",
    "events.area.hounslow": "ਹੌਂਸਲੋ",
    "events.area.central": "ਸੈਂਟ੍ਰਲ",
    "events.area.online": "ਆਨਲਾਈਨ",
    "events.empty.title": "ਇਨ੍ਹਾਂ ਫਿਲਟਰਾਂ ਨਾਲ ਕੋਈ ਕਾਰਜਕ੍ਰਮ ਨਹੀਂ ਮਿਲਿਆ",
    "events.empty.desc": "ਖੋਜ ਸਾਫ਼ ਕਰੋ ਜਾਂ “ਸਭ” ਚੁਣੋ।",
    "events.empty.clear": "ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ",

    "index.gurdwaras.title": "ਗੁਰਦੁਆਰੇ ਅਤੇ ਸੰਗਤ",
    "index.gurdwaras.lede":
      "ਨੇੜੇ ਦੀ ਸੰਗਤ ਲੱਭਣ ਲਈ ਇੱਕ ਸ਼ੁਰੂਆਤੀ ਲਿਸਟ। ਯਾਤਰਾ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਿਕ ਚੈਨਲਾਂ ਤੋਂ ਟਾਈਮਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    "index.gurdwaras.southall.title": "ਸਾਊਥਹਾਲ",
    "index.gurdwaras.southall.desc": "ਵੈਸਟ ਲੰਡਨ ਵਿੱਚ ਸੰਗਤ ਅਤੇ ਕਾਰਜਕ੍ਰਮਾਂ ਦਾ ਵੱਡਾ ਕੇਂਦਰ।",
    "index.gurdwaras.southall.li1": "ਰੋਜ਼ਾਨਾ ਦੀਵਾਨ ਅਤੇ ਕੀਰਤਨ (ਗੁਰਦੁਆਰੇ ਮੁਤਾਬਕ)",
    "index.gurdwaras.southall.li2": "ਪੰਜਾਬੀ/ਗੁਰਮੁਖੀ ਕਲਾਸਾਂ (ਮੌਸਮੀ)",
    "index.gurdwaras.southall.li3": "ਲੰਗਰ ਅਤੇ ਸੇਵਾ ਦੇ ਮੌਕੇ",
    "index.gurdwaras.ilford.title": "ਇਲਫ਼ਰਡ",
    "index.gurdwaras.ilford.desc": "ਇਸਟ ਲੰਡਨ ਦੀ ਮਜ਼ਬੂਤ ਕਮਿਊਨਿਟੀ ਅਤੇ ਪਰਿਵਾਰਕ ਕਾਰਜਕ੍ਰਮ।",
    "index.gurdwaras.ilford.li1": "ਯੂਥ ਗਤੀਵਿਧੀਆਂ",
    "index.gurdwaras.ilford.li2": "ਕਮਿਊਨਿਟੀ ਸਹਾਇਤਾ ਅਤੇ ਸੇਵਾ",
    "index.gurdwaras.ilford.li3": "ਵੀਕਐਂਡ ਕਾਰਜਕ੍ਰਮ",
    "index.gurdwaras.central.title": "ਸੈਂਟ੍ਰਲ ਲੰਡਨ",
    "index.gurdwaras.central.desc": "ਸ਼ਹਿਰ ਵਿੱਚ ਆਉਣ-ਜਾਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਵਰਕਰਾਂ ਲਈ ਸੁਵਿਧਾਜਨਕ।",
    "index.gurdwaras.central.li1": "ਪੌਪ-ਅੱਪ ਮਿਲਣੀਆਂ ਅਤੇ ਟਾਕਸ",
    "index.gurdwaras.central.li2": "ਵਿਦਿਆਰਥੀ ਸਹਾਇਤਾ ਨੈੱਟਵਰਕ",
    "index.gurdwaras.central.li3": "ਜਦੋਂ ਯਾਤਰਾ ਔਖੀ ਹੋਵੇ ਤਾਂ ਆਨਲਾਈਨ ਵਿਕਲਪ",
    "index.gurdwaras.note":
      "ਜੇ ਤੁਸੀਂ ਚਾਹੋ, ਤਾਂ ਮੈਂ ਇੰਟਰਐਕਟਿਵ ਮੈਪ ਅਤੇ ਖਾਸ ਗੁਰਦੁਆਰਿਆਂ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਲਿਸਟ (ਨਾਂ, ਪਤੇ, ਵੈੱਬਸਾਈਟਾਂ) ਵੀ ਜੋੜ ਸਕਦਾ ਹਾਂ—ਜਦੋਂ ਤੁਸੀਂ ਵੇਰਵੇ ਦਿਓ।",

    "index.resources.title": "ਸਰੋਤ",
    "index.resources.lede": "ਸਿੱਖਣ, ਖੁਸ਼ਹਾਲੀ ਅਤੇ ਲੰਡਨ ਵਿੱਚ ਸਹਾਇਤਾ ਲਈ ਕੁਝ ਤੇਜ਼ ਲਿੰਕ।",
    "index.resources.learning.desc": "ਗੁਰਮੁਖੀ, ਪੰਜਾਬੀ, ਕੀਰਤਨ ਦੀਆਂ ਬੁਨਿਆਦਾਂ, ਅਤੇ ਸਿੱਖ ਇਤਿਹਾਸ।",
    "index.resources.learning.li1": "ਹਫ਼ਤਾਵਾਰੀ ਕਲਾਸ ਲਿਸਟ (ਇਵੈਂਟਸ ਵੇਖੋ)",
    "index.resources.learning.li2": "ਪਾਠ ਯੋਜਨਾ ਦੇ ਵਿਚਾਰ",
    "index.resources.learning.li3": "ਸਥਾਨਕ ਟਿਊਟਰ ਅਤੇ ਸਟਡੀ ਗਰੁੱਪ",
    "index.resources.wellbeing.desc": "ਮਾਨਸਿਕ ਸਿਹਤ, ਇਕੱਲਾਪਣ, ਜਾਂ ਸੈਟਲ ਹੋਣ ਲਈ ਸਹਾਇਤਾ।",
    "index.resources.wellbeing.li1": "ਸਹਿਯੋਗੀ ਸਹਾਇਤਾ (ਸੰਗਤ ਚੈਕ-ਇਨ)",
    "index.resources.wellbeing.li2": "ਰੈਫ਼ਰਲ ਮਾਰਗਦਰਸ਼ਨ (GP / NHS)",
    "index.resources.wellbeing.li3": "ਵਿਦਿਆਰਥੀ/ਵਰਕਰ ਨੈੱਟਵਰਕ",
    "index.resources.newToLondon.li2": "ਕੀ ਲਿਆਉਣਾ ਅਤੇ ਆਦਾਬ",
    "index.resources.newToLondon.li3": "ਸਥਾਨਕ WhatsApp ਗਰੁੱਪ (ਨਿਯੋਤੇ ਨਾਲ)",

    "index.seva.title": "ਸੇਵਾ ਦੇ ਮੌਕੇ",
    "index.seva.lede": "ਛੋਟੀ ਪਰ ਨਿਰੰਤਰ ਸੇਵਾ ਕਮਿਊਨਿਟੀ ਬਣਾਉਂਦੀ ਹੈ। ਆਪਣੇ ਸਮੇਂ ਅਤੇ ਹੁਨਰ ਅਨੁਸਾਰ ਚੁਣੋ।",
    "seva.langar.title": "ਲੰਗਰ ਅਤੇ ਮਹਿਮਾਨਨਵਾਜ਼ੀ",
    "seva.langar.desc": "ਖਾਣਾ ਤਿਆਰ ਕਰਨਾ, ਪਰੋਸਣਾ, ਬਰਤਨ ਧੋਣਾ, ਮਹਿਮਾਨਾਂ ਦਾ ਸਵਾਗਤ।",
    "seva.langar.li1": "ਵੀਕਐਂਡ 'ਤੇ 1–2 ਘੰਟੇ",
    "seva.langar.li2": "ਪਰਿਵਾਰਾਂ ਲਈ ਵਧੀਆ",
    "seva.langar.li3": "ਅਨੁਭਵ ਦੀ ਲੋੜ ਨਹੀਂ",
    "seva.support.title": "ਕਮਿਊਨਿਟੀ ਸਹਾਇਤਾ",
    "seva.support.desc": "ਬਜ਼ੁਰਗਾਂ, ਨਵੇਂ ਆਏ ਲੋਕਾਂ, ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਇਕੱਲੇ ਲੋਕਾਂ ਦੀ ਮਦਦ।",
    "seva.support.li1": "ਬੱਡੀ ਚੈਕ-ਇਨ",
    "seva.support.li2": "ਅਨੁਵਾਦ ਮਦਦ",
    "seva.support.li3": "ਆਵਾਜਾਈ ਸਹਯੋਜਨ",
    "seva.teaching.title": "ਸਿਖਲਾਈ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ",
    "seva.teaching.desc": "ਗੁਰਮੁਖੀ/ਪੰਜਾਬੀ, ਕੀਰਤਨ, ਜਾਂ ਸਟਡੀ ਸਰਕਲ।",
    "seva.teaching.li1": "ਹਫ਼ਤਾਵਾਰੀ ਸੈਸ਼ਨ",
    "seva.teaching.li2": "ਸ਼ੁਰੂਆਤੀ ਲਈ ਮਿੱਤਰਤਾਪੂਰਕ ਫਾਰਮੈਟ",
    "seva.teaching.li3": "ਰਿਮੋਟ ਵਿਕਲਪ ਸੰਭਵ",
    "seva.digital.title": "ਡਿਜੀਟਲ ਸੇਵਾ",
    "seva.digital.desc": "ਵੈੱਬਸਾਈਟ ਚਲਾਉਣ, ਫਲਾਇਰ ਡਿਜ਼ਾਇਨ, ਜਾਂ ਅਪਡੇਟ ਸੰਭਾਲਣ ਵਿੱਚ ਮਦਦ।",
    "seva.digital.li1": "ਵੈੱਬ ਅਪਡੇਟ",
    "seva.digital.li2": "ਫੋਟੋ/ਵੀਡੀਓ ਐਡਿਟਿੰਗ",
    "seva.digital.li3": "ਕਾਰਜਕ੍ਰਮ ਲਿਸਟਿੰਗ ਅਤੇ ਮੋਡਰੇਸ਼ਨ",

    "contact.title": "ਸੰਪਰਕ",
    "index.contact.lede":
      "ਕਾਰਜਕ੍ਰਮ ਦੇ ਵੇਰਵੇ ਭੇਜੋ, ਸਰੋਤ ਸੁਝਾਓ, ਜਾਂ ਵਲੰਟੀਅਰ ਬਣੋ। ਇਹ ਫਾਰਮ ਡੈਮੋ ਹੈ ਜਦ ਤੱਕ ਤੁਸੀਂ ਇਸਨੂੰ ਈਮੇਲ/ਸੇਵਾ ਨਾਲ ਨਾ ਜੋੜੋ।",
    "contact.form.name": "ਤੁਹਾਡਾ ਨਾਂ",
    "contact.form.namePlaceholder": "ਜਿਵੇਂ, ਜਸਪ੍ਰੀਤ ਸਿੰਘ",
    "contact.form.email": "ਈਮੇਲ",
    "contact.form.emailPlaceholder": "ਜਿਵੇਂ, jaspreet@email.com",
    "contact.form.reason": "ਕਾਰਨ",
    "contact.form.reasonPlaceholder": "ਇੱਕ ਚੁਣੋ…",
    "contact.form.reason.event": "ਕਾਰਜਕ੍ਰਮ ਜੋੜੋ",
    "contact.form.reason.seva": "ਵਲੰਟੀਅਰ (ਸੇਵਾ)",
    "contact.form.reason.resource": "ਸਰੋਤ ਸੁਝਾਓ",
    "contact.form.reason.support": "ਸਹਾਇਤਾ ਮੰਗੋ",
    "contact.form.reason.other": "ਹੋਰ",
    "contact.form.message": "ਸੁਨੇਹਾ",
    "contact.form.messagePlaceholder": "ਵੇਰਵੇ ਜਿਵੇਂ ਤਾਰੀਖ/ਸਮਾਂ, ਥਾਂ, ਦਰਸ਼ਕ, ਸੰਪਰਕ ਲਿੰਕ…",
    "contact.form.send": "ਸੁਨੇਹਾ ਭੇਜੋ",
    "contact.form.reset": "ਰੀਸੈੱਟ",
    "contact.form.tip": "ਟਿਪ: ਇਸਨੂੰ “ਅਸਲੀ” ਬਣਾਉਣ ਲਈ, Formspree/Netlify Forms ਜਾਂ ਛੋਟੇ ਬੈਕਐਂਡ ਨਾਲ ਜੋੜੋ।",
    "contact.newsletter.title": "ਨਿਊਜ਼ਲੈਟਰ (ਚੋਣਵਾਂ)",
    "contact.newsletter.desc": "ਕਾਰਜਕ੍ਰਮ ਅਤੇ ਸੇਵਾ ਮੌਕਿਆਂ ਦਾ ਮਹੀਨਾਵਾਰ ਸਾਰ ਲਵੋ। (ਸਿਰਫ਼ ਡੈਮੋ)",
    "contact.newsletter.emailPlaceholder": "you@email.com",
    "contact.newsletter.subscribe": "ਸਬਸਕ੍ਰਾਈਬ ਕਰੋ",
    "contact.newsletter.fineprint": "ਕੋਈ ਸਪੈਮ ਨਹੀਂ। ਕੋਈ ਟਰੈਕਿੰਗ ਨਹੀਂ। ਕਦੇ ਵੀ ਅਨਸਬਸਕ੍ਰਾਈਬ ਕਰੋ।",
    "contact.guidelines.title": "ਕਮਿਊਨਿਟੀ ਹਦਾਇਤਾਂ",
    "contact.guidelines.li1": "ਆਦਰ ਸਹਿਤ ਅਤੇ ਸ਼ਾਮਿਲੀਅਤ ਨਾਲ ਰਹੋ",
    "contact.guidelines.li2": "ਸਾਂਝਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਾਰਜਕ੍ਰਮ ਦੇ ਵੇਰਵਿਆਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
    "contact.guidelines.li3": "ਨਿੱਜੀ ਡਾਟਾ ਸਰਵਜਨਕ ਤੌਰ 'ਤੇ ਨਾ ਪਾਓ",

    "index.footer.note": "ਇਹ ਇੱਕ ਸ਼ੁਰੂਆਤੀ ਟੈਂਪਲੇਟ ਹੈ। ਆਪਣੀ ਕਮਿਊਨਿਟੀ ਮੁਤਾਬਕ ਕਾਰਜਕ੍ਰਮ ਅਤੇ ਗੁਰਦੁਆਰਾ ਵੇਰਵੇ ਅਪਡੇਟ ਕਰੋ।",

    "meta.about.title": "ਸਾਡੇ ਬਾਰੇ • ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ",
    "meta.about.description": "ਸਿੱਖ ਕਮਿਊਨਿਟੀ ਲੰਡਨ ਬਾਰੇ—ਉਦੇਸ਼, ਮੁੱਲ, ਅਤੇ ਯੋਗਦਾਨ ਦੇ ਤਰੀਕੇ।",
    "about.title": "ਇਸ ਕਮਿਊਨਿਟੀ ਹੱਬ ਬਾਰੇ",
    "about.lede": "ਇੱਕ ਸਧਾਰਣ, ਲੰਡਨ-ਕੇਂਦਰਿਤ ਸਾਈਟ ਜੋ ਲੋਕਾਂ ਨੂੰ ਕਾਰਜਕ੍ਰਮ, ਸਥਾਨਕ ਸਹਾਇਤਾ ਅਤੇ ਸੇਵਾ ਮੌਕੇ ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਕਰੇ।",
    "about.purpose.title": "ਉਦੇਸ਼",
    "about.purpose.desc":
      "ਲੰਡਨ ਵਿੱਚ ਹਰ ਕਿਸੇ ਲਈ—ਵਿਦਿਆਰਥੀ, ਪਰਿਵਾਰ, ਨਵੇਂ ਆਏ ਲੋਕ ਅਤੇ ਮਹਿਮਾਨ—ਸੰਗਤ ਨਾਲ ਜੁੜਨਾ ਅਤੇ ਕਾਰਜਕ੍ਰਮਾਂ ਵਿੱਚ ਭਾਗ ਲੈਣਾ ਆਸਾਨ ਬਣਾਉਣਾ।",
    "about.purpose.li1": "ਸਥਾਨਕ ਕਾਰਜਕ੍ਰਮ ਅਤੇ ਕਲਾਸਾਂ ਉਜਾਗਰ ਕਰਨਾ",
    "about.purpose.li2": "ਵਿਆਵਹਾਰਿਕ ਸਰੋਤ ਅਤੇ ਸਹਾਇਤਾ ਸਾਂਝੀ ਕਰਨਾ",
    "about.purpose.li3": "ਨਿਰੰਤਰ ਸੇਵਾ ਲਈ ਪ੍ਰੋਤਸਾਹਿਤ ਕਰਨਾ",
    "about.values.title": "ਮੁੱਲ",
    "about.values.desc": "ਅਸੀਂ ਇਸ ਥਾਂ ਨੂੰ ਸੁਆਗਤੀ, ਮਦਦਗਾਰ ਅਤੇ ਕਮਿਊਨਿਟੀ-ਪਹਿਲਾਂ ਰੱਖਣਾ ਚਾਹੁੰਦੇ ਹਾਂ।",
    "about.values.li1": "ਆਦਰ ਅਤੇ ਸ਼ਾਮਿਲੀਅਤ",
    "about.values.li2": "ਸਹੀ ਜਾਣਕਾਰੀ (ਪੋਸਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪੁਸ਼ਟੀ ਕਰੋ)",
    "about.values.li3": "ਪਰਦੇਦਾਰੀ ਅਤੇ ਸੁਰੱਖਿਆ (ਨਿੱਜੀ ਡਾਟਾ ਤੋਂ ਬਚੋ)",
    "about.contribute.title": "ਯੋਗਦਾਨ ਕਿਵੇਂ ਦਿਓ",
    "about.contribute.desc": "ਤੁਸੀਂ ਗੈਰ-ਟੈਕਨੀਕਲ ਹੋ ਕੇ ਵੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ।",
    "about.contribute.li1": "ਕਾਰਜਕ੍ਰਮ ਦੇ ਵੇਰਵੇ ਭੇਜੋ (ਤਾਰੀਖ/ਸਮਾਂ, ਥਾਂ/ਇਲਾਕਾ, ਦਰਸ਼ਕ, ਸੰਪਰਕ ਲਿੰਕ)",
    "about.contribute.li2": "ਸਰੋਤ ਸੁਝਾਓ (ਸਿੱਖਿਆ, ਖੁਸ਼ਹਾਲੀ, ਸੈਟਲ ਹੋਣਾ)",
    "about.contribute.li3": "ਸੇਵਾ ਦੇ ਮੌਕੇ ਦੱਸੋ (ਲੰਗਰ, ਮਾਰਗਦਰਸ਼ਨ, ਡਿਜੀਟਲ ਸੇਵਾ)",
    "about.contribute.cta1": "ਵੇਰਵੇ ਭੇਜੋ",
    "about.contribute.cta2": "ਸੇਵਾ ਦੇ ਵਿਚਾਰ",
    "about.next.title": "ਅੱਗੇ ਕੀ?",
    "about.next.desc": "ਜੇ ਤੁਸੀਂ “ਅਸਲੀ” ਕਮਿਊਨਿਟੀ ਪਲੇਟਫਾਰਮ ਚਾਹੁੰਦੇ ਹੋ ਤਾਂ ਕੁਝ ਚੋਣਵਾਂ ਅਪਗ੍ਰੇਡ।",
    "about.next.li1": "ਤਸਦੀਕਸ਼ੁਦਾ ਗੁਰਦੁਆਰਾ ਲਿਸਟ ਨਾਲ ਇੰਟਰਐਕਟਿਵ ਮੈਪ",
    "about.next.li2": "ਅਸਲੀ ਕਾਂਟੈਕਟ ਫਾਰਮ ਡਿਲਿਵਰੀ (ਈਮੇਲ/ਸੇਵਾ)",
    "about.next.li3": "ਐਡਮਿਨ-ਫ੍ਰੈਂਡਲੀ ਇਵੈਂਟ ਐਡਿਟਿੰਗ (Google Sheet / CMS)",
    "about.next.cta1": "ਕਾਰਜਕ੍ਰਮ ਵੇਖੋ",

    "forms.contact.sending": "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ…",
    "forms.contact.success": "ਧੰਨਵਾਦ—ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
    "forms.contact.invalid": "ਕਿਰਪਾ ਕਰਕੇ ਹਾਈਲਾਈਟ ਕੀਤੇ ਖੇਤਰ ਠੀਕ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    "forms.newsletter.sending": "ਸਬਸਕ੍ਰਾਈਬ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ…",
    "forms.newsletter.success": "ਧੰਨਵਾਦ—ਤੁਸੀਂ ਸਬਸਕ੍ਰਾਈਬ ਹੋ ਗਏ ਹੋ।",
    "forms.newsletter.invalid": "ਕਿਰਪਾ ਕਰਕੇ ਵੈਧ ਈਮੇਲ ਪਤਾ ਭਰੋ।",
    "forms.error.notConfigured": "ਫਾਰਮ ਹਾਲੇ ਕਨਫਿਗਰ ਨਹੀਂ ਹਨ। `config.js` ਵਿੱਚ ਆਪਣਾ Formspree ਐਂਡਪੋਇੰਟ ਜੋੜੋ।",
    "forms.error.sendFailed": "ਮਾਫ਼ ਕਰਨਾ—ਹੁਣੇ ਭੇਜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    "forms.error.timeout": "ਇਹ ਬਹੁਤ ਸਮਾਂ ਲੈ ਰਿਹਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਕਨੈਕਸ਼ਨ ਚੈੱਕ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    "forms.error.name": "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਂ ਭਰੋ।",
    "forms.error.email": "ਕਿਰਪਾ ਕਰਕੇ ਵੈਧ ਈਮੇਲ ਪਤਾ ਭਰੋ।",
    "forms.error.reason": "ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਕਾਰਨ ਚੁਣੋ।",
    "forms.error.message": "ਕਿਰਪਾ ਕਰਕੇ ਸੁਨੇਹਾ ਭਰੋ (ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰ)।",
  },
};

function getLanguage() {
  const stored = window.localStorage?.getItem?.(LANG_STORAGE_KEY);
  return stored === "pa" || stored === "en" ? stored : DEFAULT_LANG;
}

function setLanguage(lang) {
  const next = lang === "pa" ? "pa" : "en";
  try {
    window.localStorage?.setItem?.(LANG_STORAGE_KEY, next);
  } catch {
    // ignore storage failures
  }
  applyLanguage(next);
}

function t(key) {
  const lang = getLanguage();
  return I18N?.[lang]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key] ?? key;
}

function applyLanguage(lang) {
  const l = lang === "pa" ? "pa" : "en";

  const html = document.documentElement;
  if (html) {
    html.lang = l === "pa" ? "pa-Guru" : "en-GB";
    html.dataset.lang = l;
  }

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.textContent = value;
  }

  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    const key = el.getAttribute("data-i18n-html");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.innerHTML = value;
  }

  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    const key = el.getAttribute("data-i18n-placeholder");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.setAttribute("placeholder", value);
  }

  for (const el of document.querySelectorAll("[data-i18n-alt]")) {
    const key = el.getAttribute("data-i18n-alt");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.setAttribute("alt", value);
  }

  for (const el of document.querySelectorAll("[data-i18n-aria-label]")) {
    const key = el.getAttribute("data-i18n-aria-label");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.setAttribute("aria-label", value);
  }

  for (const el of document.querySelectorAll("[data-i18n-title]")) {
    const key = el.getAttribute("data-i18n-title");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.setAttribute("title", value);
  }

  for (const el of document.querySelectorAll("[data-i18n-meta-content]")) {
    const key = el.getAttribute("data-i18n-meta-content");
    if (!key) continue;
    const value = I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key];
    if (typeof value === "string") el.setAttribute("content", value);
  }

  // Keep browser title in sync
  const titleEl = document.querySelector("head title[data-i18n]");
  if (titleEl) {
    const key = titleEl.getAttribute("data-i18n");
    const value = key ? I18N?.[l]?.[key] ?? I18N?.[DEFAULT_LANG]?.[key] : undefined;
    if (typeof value === "string") document.title = value;
  }

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.setAttribute("aria-label", t("lang.toggleLabel"));
    const labelEl = toggle.querySelector("[data-lang-toggle-label]");
    if (labelEl) labelEl.textContent = l === "pa" ? "ਪੰਜਾਬੀ" : "EN";
  }

  // Rerender dynamic content with translated labels where relevant
  renderEvents();
  pickNextEvent();
}

function setupLanguageToggle() {
  const toggle = document.querySelector("[data-lang-toggle]");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    setLanguage(getLanguage() === "en" ? "pa" : "en");
  });
  applyLanguage(getLanguage());
}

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
  const locale = getLanguage() === "pa" ? "pa-IN" : "en-GB";
  const date = d.toLocaleDateString(locale, { weekday: "short", day: "2-digit", month: "short" });
  const time = d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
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
      <div><strong>${escapeHtml(t("events.when"))}</strong> ${escapeHtml(when)}</div>
      <div><strong>${escapeHtml(t("events.where"))}</strong> ${escapeHtml(event.venue)}</div>
      <div><strong>${escapeHtml(t("events.for"))}</strong> ${escapeHtml(event.audience)}</div>
      <div>${escapeHtml(event.description)}</div>
    </div>
    <div class="event-actions">
      <button class="btn btn-ghost" type="button" data-add-calendar>${escapeHtml(t("events.addToCalendar"))}</button>
      <button class="btn btn-primary" type="button" data-share>${escapeHtml(t("events.share"))}</button>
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
    el.textContent = t("events.noneUpcoming");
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
    showToast(t("toast.copiedEvent"));
  } catch {
    showToast(t("toast.couldntCopy"), { danger: true });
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
  showToast(t("toast.calendarDownloaded"));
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
  if (contact instanceof HTMLFormElement) {
    enhanceForm(contact, {
      endpoint: () => window.SCL_CONFIG?.forms?.contact,
      kind: "contact",
      successMessage: () => t("forms.contact.success"),
      sendingMessage: () => t("forms.contact.sending"),
      invalidMessage: () => t("forms.contact.invalid"),
    });
  }

  const newsletter = document.querySelector("[data-newsletter-form]");
  if (newsletter instanceof HTMLFormElement) {
    enhanceForm(newsletter, {
      endpoint: () => window.SCL_CONFIG?.forms?.newsletter,
      kind: "newsletter",
      successMessage: () => t("forms.newsletter.success"),
      sendingMessage: () => t("forms.newsletter.sending"),
      invalidMessage: () => t("forms.newsletter.invalid"),
    });
  }
}

function enhanceForm(form, { endpoint, kind, successMessage, sendingMessage, invalidMessage }) {
  const statusEl = form.querySelector("[data-form-status]");
  const submitBtn = form.querySelector("button[type='submit'][data-submit-label]") ?? form.querySelector("button[type='submit']");
  const defaultSubmitLabel = submitBtn?.textContent ?? "";

  const setStatus = (message, { variant = "info" } = {}) => {
    if (!(statusEl instanceof HTMLElement)) {
      if (variant === "danger") showToast(message, { danger: true });
      else showToast(message);
      return;
    }
    statusEl.hidden = !message;
    statusEl.textContent = message || "";
    statusEl.dataset.variant = variant;
  };

  const setSubmitting = (isSubmitting) => {
    if (submitBtn instanceof HTMLButtonElement) {
      submitBtn.disabled = isSubmitting;
      submitBtn.setAttribute("aria-busy", isSubmitting ? "true" : "false");
      if (isSubmitting) submitBtn.textContent = sendingMessage();
      else submitBtn.textContent = defaultSubmitLabel;
    }
    for (const el of form.querySelectorAll("input,select,textarea,button")) {
      if (el === submitBtn) continue;
      if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement || el instanceof HTMLButtonElement) {
        el.disabled = isSubmitting;
      }
    }
  };

  const clearErrors = () => {
    for (const el of form.querySelectorAll("[aria-invalid='true']")) el.setAttribute("aria-invalid", "false");
    for (const err of form.querySelectorAll("[data-field-error-for]")) {
      if (!(err instanceof HTMLElement)) continue;
      err.hidden = true;
      err.textContent = "";
    }
  };

  const setFieldError = (name, message) => {
    const control =
      form.querySelector(`[name="${CSS.escape(name)}"]`) ??
      form.querySelector(`[name="${CSS.escape(name)}[]"]`);
    if (control instanceof HTMLElement) control.setAttribute("aria-invalid", "true");

    const err = form.querySelector(`[data-field-error-for="${CSS.escape(name)}"]`);
    if (err instanceof HTMLElement) {
      err.hidden = !message;
      err.textContent = message || "";
    }
  };

  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());

  const validate = () => {
    clearErrors();
    setStatus("", {});

    const fd = new FormData(form);
    // Honeypot
    if (String(fd.get("_gotcha") ?? "").trim()) return { ok: false, silent: true, fd };

    const errors = [];
    if (kind === "contact") {
      const name = String(fd.get("name") ?? "").trim();
      const email = String(fd.get("email") ?? "").trim();
      const reason = String(fd.get("reason") ?? "").trim();
      const message = String(fd.get("message") ?? "").trim();

      if (name.length < 2) {
        setFieldError("name", t("forms.error.name"));
        errors.push("name");
      }
      if (!isEmail(email)) {
        setFieldError("email", t("forms.error.email"));
        errors.push("email");
      }
      if (!reason) {
        setFieldError("reason", t("forms.error.reason"));
        errors.push("reason");
      }
      if (message.length < 10) {
        setFieldError("message", t("forms.error.message"));
        errors.push("message");
      }
    } else if (kind === "newsletter") {
      const email = String(fd.get("email") ?? "").trim();
      if (!isEmail(email)) {
        setFieldError("email", t("forms.error.email"));
        errors.push("email");
      }
    }

    if (errors.length) return { ok: false, silent: false, fd };
    return { ok: true, silent: false, fd };
  };

  const handleReset = () => {
    clearErrors();
    setStatus("", {});
  };

  form.addEventListener("reset", handleReset);

  // Clear error as user edits fields
  form.addEventListener("input", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (!target.name) return;
    if (target.getAttribute("aria-invalid") === "true") {
      target.setAttribute("aria-invalid", "false");
      const err = form.querySelector(`[data-field-error-for="${CSS.escape(target.name)}"]`);
      if (err instanceof HTMLElement) {
        err.hidden = true;
        err.textContent = "";
      }
    }
  });

  form.addEventListener("change", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (!target.name) return;
    if (target.getAttribute("aria-invalid") === "true") {
      target.setAttribute("aria-invalid", "false");
      const err = form.querySelector(`[data-field-error-for="${CSS.escape(target.name)}"]`);
      if (err instanceof HTMLElement) {
        err.hidden = true;
        err.textContent = "";
      }
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const ep = endpoint?.();
    if (!ep) {
      setStatus(t("forms.error.notConfigured"), { variant: "danger" });
      return;
    }

    const v = validate();
    if (!v.ok) {
      if (!v.silent) setStatus(invalidMessage(), { variant: "danger" });
      return;
    }

    const fd = v.fd;
    fd.set("page", location.pathname.split("/").pop() || "index.html");
    fd.set("lang", getLanguage());

    setSubmitting(true);
    setStatus(sendingMessage(), { variant: "info" });

    const controller = new AbortController();
    const tmr = window.setTimeout(() => controller.abort(), 12_000);

    try {
      const res = await fetch(ep, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      let json;
      try {
        json = await res.json();
      } catch {
        json = null;
      }

      if (!res.ok) {
        const formspreeErrors = Array.isArray(json?.errors) ? json.errors : [];
        const msg = formspreeErrors.map((x) => x?.message).filter(Boolean).join(" ") || t("forms.error.sendFailed");
        setStatus(msg, { variant: "danger" });
        return;
      }

      form.reset();
      setStatus(successMessage(), { variant: "success" });
    } catch (err) {
      const isAbort = err?.name === "AbortError";
      setStatus(isAbort ? t("forms.error.timeout") : t("forms.error.sendFailed"), { variant: "danger" });
    } finally {
      window.clearTimeout(tmr);
      setSubmitting(false);
    }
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
    showToast(t("toast.filtersCleared"));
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
  setupLanguageToggle();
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

