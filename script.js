/**
 * Emma Rabe — Creative Portfolio 2026
 * Popup-Fenster (Modal) mit dynamischer Text-Einbindung aus den Projekt-HTML-Dateien.
 */

const projects = {
  lego: {
    index: "01",
    file: "lego-rendering.html",
    title: "3D Rendering",
    subtitle: "3D Rendering · 4. Semester · Blender & Cycles",
    cover: "content/3DRendering/rendering01.png",
    lead: "Fotorealistische Darstellung einer Lego-Minifigur in Blender.",
    description: "Im vierten Semester haben wir im Modul 3D-Rendering in Blender an einer fotorealistischen Darstellung einer Lego-Minifigur gearbeitet. Die Aufgabe bestand darin, dem 3D-Modell authentische Materialeigenschaften mit Glanz und Oberflächenbeschaffenheit zuzuweisen und es durch ein abgestimmtes Licht- und Schattenspiel realistisch in eine fotografierte Straßenumgebung einzubetten.",
    facts: [["Tools", "Blender, Cycles"], ["Fokus", "Shading & Lighting"], ["Semester", "04"]],
    models: [{ src: "content/3DRendering/lego.glb", alt: "Interaktives 3D-Modell der Lego-Figur" }],
    gallery: ["content/3DRendering/LegoMan-Render.jpg", "content/3DRendering/rendering02.png"]
  },
  plakate: {
    index: "02",
    file: "projekt-plakate.html",
    title: "Plakatgestaltung",
    subtitle: "Editorial · 1. Semester · Typografie & Print",
    cover: "content/GG/Plakat-WS2425-HA-3.png",
    lead: "Plakat- und Printmedienserie für die Jahresausstellung der Hochschule.",
    description: "In dem Kurs Grundlagen Gestaltung im ersten Semester habe ich in einer Gruppenarbeit folgende Plakat- und Printmedien gestaltet. Unser Design hat es in die engere Auswahl für den offiziellen Rundgang der Hochschule 2025 geschafft.",
    facts: [["Tools", "InDesign"], ["Fokus", "Typografie & Raster"], ["Format", "Printserie"], ["Semester", "01"]],
    gallery: [
      "content/GG/Plakat-WS2425-HA-1.png",
      "content/GG/Plakat-WS2425-HA-2.png",
      "content/GG/Plakat-WS2425-HA-4.png",
      "content/GG/Flyer01.png",
      "content/GG/Flyer02.png",
      "content/GG/Einladung01.png",
      "content/GG/Einladung02.png"
    ]
  },
  chatroom: {
    index: "03",
    file: "emmaschatroom.html",
    title: "Emmas Chatroom",
    subtitle: "Mobile App · 3. Semester · UI/UX & Android",
    cover: "content/mobileComputing/chat-login-screen.jpg",
    lead: "Echtzeit-Messenger-Applikation für Android mit Raumverwaltung und GPS.",
    description: "Im dritten Semester haben wir im Modul Mobile Computing als Partnerarbeit eine Android-Chat-Applikation („EmMasChatroom“) entwickelt. Die App kommuniziert in Echtzeit mit einem zentralen Server und bietet neben Raumverwaltung auch Bildübertragung, Hintergrund-Services und GPS-Standortfreigabe mit Kartenintegration.",
    facts: [["Tools", "Android Studio, Java/Kotlin"], ["Fokus", "Realtime UX & Maps"], ["Plattform", "Android"], ["Semester", "03"]],
    gallery: [
      "content/mobileComputing/chat-nachrichtenverlauf.jpg",
      "content/mobileComputing/chat-maps-standort.jpg",
      "content/mobileComputing/chat-foto-standort.jpg",
      "content/mobileComputing/chat-raeume-beitreten.jpg",
      "content/mobileComputing/chat-funktions-menu.jpg"
    ]
  },
  malzan: {
    index: "04",
    file: "corporate-design.html",
    title: "Corporate Design",
    subtitle: "Corporate Design · 4. Semester · Branding & Strategy",
    cover: "content/KDM/styleguide-page-03.png",
    lead: "Ganzheitliches Corporate Design und modularer Marken-Styleguide.",
    description: "Im vierten Semester haben wir im Kurs Konzeption digitaler Medien (KDM) in einer Gruppenarbeit ein ganzheitliches Corporate Design für das Unternehmen Malzan MediaWorks entwickelt. Die Arbeit umfasst die Konzeption des Markenauftritts, ein modulares Logo-System mit Schutzraum- und Anwendungsregeln, Farbwelten, Typografie sowie Printmedien und einen interaktiven Web-Prototyp.",
    facts: [["Tools", "Illustrator"], ["Fokus", "Design System"], ["Umfang", "50 Seiten"], ["Semester", "04"]],
    gallery: [
      "content/KDM/styleguide-page-16.png",
      "content/KDM/styleguide-page-18.png",
      "content/KDM/styleguide-page-26.png",
      "content/KDM/styleguide-page-46.png",
      "content/KDM/styleguide-page-48.png"
    ]
  },
  hand: {
    index: "05",
    file: "hand-modellierung.html",
    title: "Hand-Modellierung",
    subtitle: "3D Modelling · 3. Semester · Blender & Anatomie",
    cover: "content/3dModellierung/hand-perspektive-01.jpg",
    lead: "Anatomisch präzise 3D-Modellierung einer menschlichen Hand in Blender.",
    description: "Im dritten Semester bestand im Modul 3D-Modellierung die gestalterische Aufgabe darin, die eigene Hand als dreidimensionales Objekt in Blender detailgetreu nachzubauen. Der Schwerpunkt lag auf sauberer Mesh-Topologie, anatomischen Proportionen, fließenden Edge-Loops an Gelenken und Fingerknöcheln sowie präzise ausgearbeiteten Fingernägeln und Daumenansätzen.",
    facts: [["Tools", "Blender"], ["Fokus", "Topologie & Anatomie"], ["Output", "3D Asset"], ["Semester", "03"]],
    models: [{ src: "content/3dModellierung/hand.glb", alt: "Interaktives 3D-Modell der Hand" }],
    gallery: ["content/3dModellierung/hand-perspektive-02.jpg", "content/3dModellierung/hand-modellierung-poster.jpg"]
  },
  recipes: {
    index: "06",
    file: "website-vegane-rezepte.html",
    title: "Website vegane Rezepte",
    subtitle: "Frontend · 4. Semester · Webdesign & HTML/CSS",
    cover: "content/Frontend/Fansite/screenshots/start.jpg",
    lead: "Sammlung einfacher veganer Rezepte, gestaltet und programmiert.",
    description: "Für die Fansite „Plant based“ habe ich eine Sammlung einfacher veganer Rezepte gestaltet und mit HTML und CSS umgesetzt – von Waffeln, Pancakes und Pfannenkuchen bis zu Linsenbolognese und Erdnusscurry. Texte und Logo sind selbst geschrieben und gestaltet, geschwungene Formen in Grüntönen ziehen sich als grafisches Element durch die Seite.",
    facts: [["Tools", "HTML, CSS"], ["Fokus", "Responsive Grid"], ["Typ", "Website"], ["Semester", "04"]],
    gallery: [
      "content/Frontend/Fansite/screenshots/pancakes.jpg",
      "content/Frontend/Fansite/screenshots/linsenbolognese.jpg",
      "content/Frontend/Fansite/screenshots/erdnusscurry.jpg"
    ]
  },
  game: {
    index: "07",
    file: "spieleprogrammierung.html",
    title: "Spieleprogrammierung",
    subtitle: "Game Design · 4. Semester · C# & Unity Engine",
    cover: "content/SP/spieleprogrammierung-poster.jpg",
    lead: "Dreidimensionales interaktives Spiel mit Unity und Blender.",
    description: "Im vierten Semester haben wir im Modul Spieleprogrammierung im Zweier-Team ein eigenständiges dreidimensionales Spiel entwickelt. Die 3D-Modelle, Assets und visuellen Elemente wurden in Blender modelliert und texturiert, während die Spiellogik, Steuerung, Kollisionsabfragen und das Level-Design in der Unity Engine umgesetzt wurden.",
    facts: [["Tools", "C#, Unity, Blender"], ["Fokus", "Spiellogik & Leveldesign"], ["Typ", "3D Game"], ["Semester", "04"]],
    gallery: [],
    playUrl: "spiel.html"
  },
  compositing: {
    index: "08",
    file: "dbb.html",
    title: "Digitale Bildbearbeitung",
    subtitle: "Compositing · 2. Semester · Photoshop & Matte Painting",
    cover: "content/DBB/Motiv-Mix.png",
    lead: "Atmosphärische Bildmontagen und Composings in Adobe Photoshop.",
    description: "Im Kurs Digitale Bildbearbeitung lag der Schwerpunkt auf dem professionellen Umgang mit Adobe Photoshop, fortgeschrittenen Maskierungen, Farbkorrekturen und kreativen Composings rund um das Motiv der Blauen Blume.",
    facts: [["Tools", "Adobe Photoshop"], ["Fokus", "Compositing & Retusche"], ["Typ", "Digital Art"], ["Semester", "02"]],
    gallery: ["content/DBB/DBB01.png", "content/DBB/Landschaft.png"]
  },
  frontend: {
    index: "09",
    file: "website.html",
    title: "Website Pflanzlich Kochen",
    subtitle: "UI/UX & Frontend · 4. Semester · Barrierefreiheit & Dokumentation",
    cover: "content/Frontend/Hausarbeit/dokumentation/banner.png",
    lead: "Plattform für vegane Rezepte und Wissenswertes mit Code-Dokumentation.",
    description: "Als Semester-Hausarbeit im Zweier-Team entwickelte Plattform für vegane Rezepte und Wissenswertes („Pflanzlich Kochen“). Das Projekt umfasst ein responsives Banner-Design, modulare Rezeptseiten, ein Formular zum Einsenden eigener Kreationen und eine umfassende Code-Dokumentation.",
    facts: [["Tools", "HTML, CSS"], ["Fokus", "Accessibility & UX"], ["Typ", "Web App"], ["Semester", "04"]],
    gallery: [
      "content/Frontend/Hausarbeit/dokumentation/header.png",
      "content/Frontend/Hausarbeit/dokumentation/Rezept-1.png",
      "content/Frontend/Hausarbeit/dokumentation/Rezept-2.png",
      "content/Frontend/Hausarbeit/dokumentation/kreisBild.png"
    ]
  }
};

const projectKeys = Object.keys(projects);
const modal = document.querySelector("#project-modal");
const closeButton = modal.querySelector(".modal-close");
const nextButton = modal.querySelector("#modal-next");
const previousButton = modal.querySelector("#modal-prev");
let activeProject = projectKeys[0];
let lastTrigger = null;

// Cache für dynamisch geladene HTML-Dateien
const htmlCache = new Map();

/**
 * Lädt die Projekt-Texte dynamisch direkt aus den entsprechenden HTML-Dateien.
 * Unterstützt sowohl HTTP(S) als auch Fallback für lokale file:// Umgebungen.
 */
async function fetchProjectHtmlData(key) {
  const project = projects[key];
  if (!project || !project.file) return null;
  if (htmlCache.has(key)) return htmlCache.get(key);

  try {
    const res = await fetch(project.file);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const htmlText = await res.text();
    const doc = new DOMParser().parseFromString(htmlText, "text/html");

    // Titel aus der HTML-Datei extrahieren
    const titleEl = doc.querySelector(".project-hero-title") || doc.querySelector("h1");
    const title = titleEl ? titleEl.textContent.trim().replace(/\u00ad/g, "") : null;

    // Semester aus der HTML-Datei extrahieren
    const semEl = doc.querySelector(".project-meta-semester");
    const semester = semEl ? semEl.textContent.trim() : null;

    // Einleitungstext / Projektbeschreibung aus der HTML-Datei extrahieren
    const introEl = doc.querySelector(".project-intro-paragraph") || doc.querySelector(".project-intro-row p");
    const description = introEl ? introEl.textContent.trim() : null;

    const parsed = {
      title: title || project.title,
      description: description || project.description,
      semester: semester || project.subtitle,
      sourceLoaded: true
    };
    htmlCache.set(key, parsed);
    return parsed;
  } catch (err) {
    // Bei lokalem file:// Aufruf (CORS-Restriktion mancher Browser) wird transparent der bereitgestellte HTML-Text verwendet
    return null;
  }
}

const themes = [
  { key: "rendering", title: "3D & Rendering", projects: ["lego", "hand"] },
  { key: "editorial", title: "Brand & Editorial", projects: ["plakate", "malzan"] },
  { key: "interface", title: "Web & Interface", projects: ["chatroom", "recipes", "frontend"] },
  { key: "interactive", title: "Interactive Worlds", projects: ["game", "compositing"] }
];

const galleryFilters = [
  { key: "recent", title: "Zuletzt hinzugefügt", projects: [...projectKeys].reverse() },
  ...themes
];

function updateTrackState(track, activeCard) {
  track.querySelectorAll(".project").forEach((card) => {
    const isActive = card === activeCard;
    card.classList.toggle("is-active", isActive);
    const hint = card.querySelector(".view-hint");
    if (hint) hint.textContent = "Mehr zum Projekt";
  });
}

function centerTrackCard(track, card) {
  if (!card) return;
  updateTrackState(track, card);
  card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
}

function buildThemeSections() {
  const container = document.querySelector(".theme-sections");
  if (!container) return;

  const cards = new Map(
    [...container.querySelectorAll(".project")].map((card) => [
      card.querySelector(".project-open").dataset.project,
      card
    ])
  );
  container.replaceChildren();

  container.innerHTML = `
    <div class="work-filters" role="tablist" aria-label="Arbeiten filtern">
      ${galleryFilters.map((filter) => `<button class="work-filter" type="button" role="tab" data-gallery-filter="${filter.key}" aria-selected="false">${filter.title}</button>`).join("")}
    </div>
    <section class="theme-row" aria-label="Gefilterte Projektgalerie">
      <div class="gallery-status" aria-live="polite"></div>
      <svg class="theme-line" viewBox="0 0 1400 430" aria-hidden="true">
        <path d="M-120 318 C92 103 231 386 423 236 C602 97 724 335 922 209 C1093 100 1215 284 1515 93" />
        <path d="M-107 343 C106 128 243 411 439 258 C618 119 737 357 937 231 C1109 122 1227 306 1527 116" />
      </svg>
      <div class="theme-stage">
        <div class="theme-track" tabindex="0" aria-label="Projektgalerie, horizontal scrollbar"></div>
      </div>
    </section>
  `;

  const track = container.querySelector(".theme-track");
  const status = container.querySelector(".gallery-status");
  const filterButtons = container.querySelectorAll(".work-filter");

  function showFilter(filterKey) {
    const filter = galleryFilters.find((item) => item.key === filterKey) ?? galleryFilters.at(-1);
    track.replaceChildren(...filter.projects.map((key) => cards.get(key)).filter(Boolean));
    track.scrollLeft = 0;
    updateTrackState(track, track.querySelector(".project"));
    track.setAttribute("aria-label", `${filter.title}, horizontal scrollbar`);
    status.innerHTML = `<span>${filter.projects.length} Projekte</span><span>Wischen oder nächste Vorschau anklicken</span>`;
    filterButtons.forEach((button) => {
      const isActive = button.dataset.galleryFilter === filter.key;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => showFilter(button.dataset.galleryFilter));
  });

  let scrollFrame;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      const closest = [...track.querySelectorAll(".project")].reduce((best, card) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
        return !best || distance < best.distance ? { card, distance } : best;
      }, null);
      if (closest) updateTrackState(track, closest.card);
    });
  }, { passive: true });

  showFilter("recent");
}

buildThemeSections();

async function renderProject(key) {
  const project = projects[key];
  if (!project) return;
  activeProject = key;

  // Header & Zähler
  modal.querySelector("#modal-index").textContent = `Projekt ${project.index} / 09`;
  modal.querySelector("#modal-header-index").textContent = `${project.index} / 09`;

  // Texte aus den HTML-Daten setzen
  modal.querySelector("#modal-title").textContent = project.title;
  modal.querySelector("#modal-subtitle").textContent = project.subtitle;
  modal.querySelector("#modal-lead").textContent = project.lead;
  modal.querySelector("#modal-description").textContent = project.description;

  // Link zur Original-HTML-Datei
  const htmlLink = modal.querySelector("#modal-html-link");
  if (htmlLink && project.file) {
    htmlLink.href = project.file;
    const textSpan = htmlLink.querySelector("span");
    if (textSpan) textSpan.textContent = `Originalseite ansehen (${project.file})`;
  }

  // Fakten
  modal.querySelector("#modal-facts").innerHTML = project.facts
    .filter(([label]) => !["Rolle", "Format"].includes(label))
    .map(([label, value]) => `<div class="modal-fact"><span>${label}</span><span>${value}</span></div>`)
    .join("");

  // Galerie & 3D-Modelle
  const galleryImages = [project.cover, ...project.gallery].filter(Boolean);
  const models = project.models ?? [];
  const modelMarkup = models
    .map((model) => `<figure class="modal-gallery-item modal-gallery-item--model"><model-viewer src="${model.src}" alt="${model.alt}" camera-controls disable-zoom auto-rotate touch-action="pan-y" shadow-intensity="1"></model-viewer><div class="model-loader" role="status" aria-live="polite"><span class="model-loader-spinner" aria-hidden="true"></span><span class="model-loader-text">3D-Modell wird geladen · 0%</span></div><figcaption>Interaktives 3D-Modell · Zum Drehen bewegen</figcaption></figure>`)
    .join("");
  const imageMarkup = galleryImages
    .map((src, index) => `<figure class="modal-gallery-item"><img src="${src}" alt="${project.title}, Projektansicht ${index + 1}" loading="lazy"></figure>`)
    .join("");
  modal.querySelector("#modal-gallery").innerHTML = modelMarkup + imageMarkup;
  modal.querySelector(".modal-gallery-section").hidden = galleryImages.length === 0 && models.length === 0;

  modal.querySelectorAll("model-viewer").forEach((modelViewer) => {
    const loader = modelViewer.closest(".modal-gallery-item--model").querySelector(".model-loader");
    const loaderText = loader.querySelector(".model-loader-text");
    const hideLoader = () => {
      loader.classList.add("is-loaded");
      loaderText.textContent = "3D-Modell geladen";
    };

    modelViewer.addEventListener("progress", (event) => {
      const progress = Math.round((event.detail?.totalProgress ?? 0) * 100);
      loaderText.textContent = `3D-Modell wird geladen · ${progress}%`;
    });
    modelViewer.addEventListener("load", hideLoader, { once: true });
    modelViewer.addEventListener("error", () => {
      loader.classList.add("has-error");
      loaderText.textContent = "3D-Modell konnte nicht geladen werden";
    }, { once: true });
    if (modelViewer.loaded) hideLoader();
  });

  const playLink = modal.querySelector("#modal-play-link");
  if (playLink) {
    playLink.classList.toggle("is-visible", Boolean(project.playUrl));
    if (project.playUrl) playLink.href = project.playUrl;
  }

  modal.scrollTop = 0;
  modal.querySelector(".modal-shell").scrollTop = 0;

  // Asynchrones Live-Nachladen der neuesten Inhalte aus der entsprechenden HTML-Datei
  const liveData = await fetchProjectHtmlData(key);
  if (liveData && activeProject === key) {
    if (liveData.title) modal.querySelector("#modal-title").textContent = liveData.title;
    if (liveData.description) modal.querySelector("#modal-description").textContent = liveData.description;
    if (liveData.semester && liveData.semester !== project.subtitle) {
      modal.querySelector("#modal-subtitle").textContent = `${project.subtitle.split("·")[0].trim()} · ${liveData.semester}`;
    }
  }
}

// Event Listeners für Projekt-Karten
document.addEventListener("click", (event) => {
  const button = event.target.closest(".project-open");
  if (!button) return;

  const card = button.closest(".project");
  const track = card?.closest(".theme-track");
  if (card && track && !card.classList.contains("is-active")) {
    centerTrackCard(track, card);
    return;
  }
  lastTrigger = button;
  renderProject(button.dataset.project);
  document.body.classList.add("modal-open");
  modal.showModal();
});

function closeModal() {
  modal.close();
  document.body.classList.remove("modal-open");
  lastTrigger?.focus();
}

closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
modal.addEventListener("cancel", () => {
  document.body.classList.remove("modal-open");
  lastTrigger?.focus();
});
nextButton.addEventListener("click", () => {
  const index = projectKeys.indexOf(activeProject);
  renderProject(projectKeys[(index + 1) % projectKeys.length]);
});
previousButton.addEventListener("click", () => {
  const index = projectKeys.indexOf(activeProject);
  renderProject(projectKeys[(index - 1 + projectKeys.length) % projectKeys.length]);
});
modal.addEventListener("keydown", (event) => {
  const index = projectKeys.indexOf(activeProject);
  if (event.key === "ArrowRight") {
    renderProject(projectKeys[(index + 1) % projectKeys.length]);
  }
  if (event.key === "ArrowLeft") {
    renderProject(projectKeys[(index - 1 + projectKeys.length) % projectKeys.length]);
  }
});
