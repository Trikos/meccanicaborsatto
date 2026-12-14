(function () {
  "use strict";

  /* ------------------------------------------------------------- nav */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------ i18n */
  const EN = {
    "slide.1": "CNC turning",
    "slide.2": "Tube cutting",
    "slide.3": "Chamfering",
    "nav.production": "Production",
    "nav.wizard": "Find your line",
    "nav.videos": "Gallery",
    "nav.company": "Company",
    "nav.software": "Service",
    "nav.quote": "Request a quote",

    "hero.badge": "Cartigliano, Italy · Since 1997",
    "hero.title": "Automatic tube<br>cutting and<br>machining lines<em>.</em>",
    "hero.lead":
      "We design and build complete lines, from cutting to finishing, around your tube dimensions and production volumes.",
    "hero.cta1": "Explore our lines",
    "hero.cta2": "Find your line",

    "trust.since": "Year founded",
    "trust.families": "Product families",
    "trust.range": "Tube diameter in mm",
    "trust.custom": "Custom built",

    "fam.kicker": "Production",
    "fam.title": "Our production lines",
    "fam.sub": "From raw tube to finished part. Choose a process to see how it fits into your line.",
    "fam.link": "Ask for an assessment",
    "fam.1.title": "Cutting and chamfering lines",
    "fam.1.desc":
      "Cut, outer chamfer, inner chamfer and boring performed directly on the cutting head with a system of our own design. Available as stand-alone or full-optional for in-line integration. If the tube has to stay clean, with no chips, there is a scoring-disc or rolling version for moderate wall thicknesses.",
    "fam.1.chip": "ID/OD chamfer + boring",
    "fam.2.title": "Cutting and turning lines",
    "fam.2.desc":
      "Two stations working simultaneously: a cutting machine paired with a CNC turning station. Higher precision, deeper turning capacity, different operations on the two ends of the same tube and high throughput.",
    "fam.2.chip": "simultaneous cut + turn",
    "fam.3.title": "Cutting lines with chip removal",
    "fam.3.desc":
      "Designed for cutting thick-walled tubes, with integrated outer chamfer. Two line sizes: lighter for diameters from Ø10 to Ø60, larger for diameters from Ø40 to Ø219.",
    "fam.3.chip": "heavy wall Ø10–219",
    "fam.4.title": "Machines for end-machining",
    "fam.4.desc":
      "Deformation and turning stations in single or double configuration: double versions machine both tube ends simultaneously and automatically — ideal downstream of an existing cutting machine.",
    "fam.4.s1": "deformation",
    "fam.4.s2": "turning",
    "fam.4.s3": "single / double head",

    "wiz.kicker": "Find the right line",
    "wiz.title": "What do you need to cut?",
    "wiz.sub": "Two questions and we'll point you to the most suitable line family for your production.",
    "wiz.q1": "Which operation do you need?",
    "wiz.q1.a": 'Cut only, clean tube<span class="mono">chipless, moderate wall</span>',
    "wiz.q1.b": 'Cut + chamfer + boring<span class="mono">finished part in one cycle</span>',
    "wiz.q1.c": 'Cut + precision turning<span class="mono">high output, 2 stations</span>',
    "wiz.q1.d": 'Machine the tube ends<span class="mono">tubes already cut to length</span>',
    "wiz.q2": "What tube do you process?",
    "wiz.q2.a": 'Diameter up to Ø60<span class="mono">moderate wall</span>',
    "wiz.q2.b": 'Diameter up to Ø219<span class="mono">heavy wall too</span>',
    "wiz.cta": "Discuss it with our technical office",
    "wiz.reset": "Start over",

    "vid.kicker": "Gallery",
    "vid.title": "Installations",
    "vid.sub": "Open an image to view a configuration or request a demo.",
    "vid.l1": "cutting & chamfering",
    "vid.l2": "complete line",
    "vid.l3": "heavy wall",
    "vid.l4": "overseas installation",
    "vid.l5": "end-machining",
    "vid.l6": "end turning",
    "vid.l7": "cartesian palletizer",
    "vid.l8": "downstream automation",
    "vid.modalCta": "Request a demo",

    "cus.kicker": "Company · since 1997",
    "cus.title": "The design comes first, then the machine",
    "cus.p1":
      "Meccanica Borsatto was founded in 1997 by an engineering design firm, and it still shows: every line starts from a design developed with the customer, not from a catalogue model. In almost thirty years we have installed systems in Italy and abroad, and we specialise in orbital machining.",
    "cus.s1.t": "Base or full optional",
    "cus.s1.d":
      "Stand-alone machines or ready for in-line integration: bar head/tail separation, internal cleaning station, connection to conveyor belts.",
    "cus.s2.t": "Additional stations",
    "cus.s2.d":
      "Conveyor belts and cartesian palletizer, optionally with vision system, to build a complete production island.",
    "cus.s3.t": "Close cooperation with the customer",
    "cus.s3.d":
      "We evaluate the possible solutions together and configure the most suitable line: every supply is a tailor-made product.",

    "sw.kicker": "Software and service",
    "sw.title": "Software and technical support",
    "sw.sw.title": "Software",
    "sw.1.t": "Standard optimisation",
    "sw.1.d": "bar splitting and scrap optimisation, up to 9 different sequences per bar.",
    "sw.2.t": "Remote assistance",
    "sw.2.d": "included with every installation: remote support with minimum waiting times.",
    "sw.3.t": "Tool monitoring",
    "sw.3.d": "real-time insert breakage control (Artis Genior Modular) on cutting and turning lines.",
    "sw.4.t": "Production monitoring",
    "sw.4.d": "machine status in real time from computer, tablet or smartphone.",
    "sw.5.t": "Predictive maintenance",
    "sw.5.d": "machine health monitoring to prevent breakdowns and downtime.",
    "sw.sv.title": "Service",
    "sv.1.t": "At delivery",
    "sv.1.d":
      "phone support, instruction manual, electrical and hydraulic diagrams, training courses for operators and maintenance staff.",
    "sv.2.t": "After-sales",
    "sv.2.d": "beyond the 12-month warranty: remote and phone assistance, scheduled periodic maintenance.",
    "sv.3.t": "Spare parts",
    "sv.3.d": "continuous supply of spare parts, directly from the manufacturer.",

    "ct.kicker": "Contact",
    "ct.title": "Tell us what you need to produce",
    "ct.sub":
      "A couple of lines about the part, material and volumes are enough: our technical office replies directly with a concrete proposal.",
    "ct.addr": "Headquarters",
    "ct.phone": "Phone",
    "ct.vat": "VAT no.",
    "ct.f.name": "Name and company",
    "ct.f.email": "Email",
    "ct.f.material": "Tube material",
    "ct.f.m0": "Steel",
    "ct.f.m1": "Stainless steel",
    "ct.f.m2": "Aluminium",
    "ct.f.m3": "Other",
    "ct.f.dims": "Diameter × wall (mm)",
    "ct.f.msg": "What do you need to produce?",
    "ct.f.send": "Prepare email",
    "ct.f.note": "Your email app will open. Review and send your request there.",
    "ct.f.ok": "If your email app does not open, write to borsatto@meccanicaborsatto.it.",

    "ft.proto": "Prototype — not in production",
    "sk.video": "Find your line",
    "sk.quote": "Quote",
  };

  const IT = {}; // riempito dal DOM al primo passaggio
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    IT[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    IT[el.dataset.i18nHtml] = el.innerHTML;
  });

  let lang = "it";
  function setLang(next) {
    lang = next;
    const dict = next === "en" ? EN : IT;
    document.documentElement.lang = next;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const v = dict[el.dataset.i18nHtml];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll(".lang-switch button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === next);
    });
    renderWizardResult();
    document.title =
      next === "en" ? "Meccanica Borsatto — Automatic tube cutting and machining lines" : italianTitle;
    const en = next === "en";
    document
      .querySelectorAll(".lang-switch button")
      .forEach((button) => button.setAttribute("aria-pressed", button.dataset.lang === lang));
    for (const [selector, label] of Object.entries({
      "#prev": en ? "Previous" : "Precedente",
      "#next": en ? "Next" : "Successiva",
      ".modal-close": en ? "Close" : "Chiudi",
      "#selection button": en ? "Remove" : "Rimuovi",
      ".lang-switch": en ? "Language" : "Lingua",
    }))
      document.querySelector(selector).setAttribute("aria-label", label);
    document.querySelector("[name=dims]").placeholder = (en ? "e.g." : "es.") + " Ø60 × 2";
    document
      .querySelectorAll(".family-media img")
      .forEach((img, i) => (img.alt = dict["fam." + (i + 1) + ".title"]));
    document.querySelectorAll(".video-card").forEach((card) => (card.querySelector("img").alt = ""));
    document.querySelector(".custom-grid img").alt = en
      ? "Markets served worldwide"
      : "Mercati serviti nel mondo";
    refreshSelection();
  }
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  /* ---------------------------------------------------------- wizard */
  const REC = {
    it: {
      clean_small: {
        t: "Linee di taglio senza asportazione di truciolo",
        d: "Solo taglio con due dischi ad incisione, o taglio con rullatura: tubo pulito, senza trucioli.",
        m: "P30/2D · P60/2D — CNC",
      },
      clean_big: {
        t: "Linee di taglio per asportazione di truciolo",
        d: "Oltre Ø60 o con spessori elevati il taglio pulito a dischi non basta: la soluzione è la linea con asportazione di truciolo e smusso esterno.",
        m: "P133/4U · P168/4U · P225/4U — CNC",
      },
      chamfer_small: {
        t: "Linee di taglio e smussatura",
        d: "Taglio, smusso esterno, smusso interno e alesatura direttamente sulla testa di taglio, in un unico ciclo.",
        m: "P133/4U — CNC (base o full optional)",
      },
      chamfer_big: {
        t: "Linee di taglio e smussatura",
        d: "Taglio, smusso esterno, smusso interno e alesatura direttamente sulla testa di taglio, in un unico ciclo.",
        m: "P133/4U · P168/4U · P225/4U — CNC",
      },
      turning_small: {
        t: "Linee di taglio e tornitura",
        d: "Macchina di taglio + stazione di tornitura CNC in contemporanea: precisione, profondità di tornitura superiore, alta produttività.",
        m: "P133/4U + T",
      },
      turning_big: {
        t: "Linee di taglio e tornitura",
        d: "Macchina di taglio + stazione di tornitura CNC in contemporanea: precisione, profondità di tornitura superiore, alta produttività.",
        m: "P133/4U + T · P168/4U + T · P225/4U + T",
      },
      ends_small: {
        t: "Macchine per lavorazione estremità",
        d: "Stazioni di deformazione o tornitura, singole (semi-automatiche) o doppie (entrambe le estremità in contemporanea, in automatico).",
        m: "Stazioni singole · doppie — deformazione / tornitura",
      },
      ends_big: {
        t: "Macchine per lavorazione estremità",
        d: "Stazioni di deformazione o tornitura, singole (semi-automatiche) o doppie (entrambe le estremità in contemporanea, in automatico).",
        m: "Stazioni singole · doppie — deformazione / tornitura",
      },
    },
    en: {
      clean_small: {
        t: "Cutting lines without chip removal",
        d: "Cut only with two scoring discs, or cut with rolling: clean tube, no chips.",
        m: "P30/2D · P60/2D — CNC",
      },
      clean_big: {
        t: "Cutting lines with chip removal",
        d: "Above Ø60 or with heavy walls, chipless disc cutting is not enough: the answer is the chip-removal line with outer chamfer.",
        m: "P133/4U · P168/4U · P225/4U — CNC",
      },
      chamfer_small: {
        t: "Cutting and chamfering lines",
        d: "Cut, outer chamfer, inner chamfer and boring directly on the cutting head, in a single cycle.",
        m: "P133/4U — CNC (base or full optional)",
      },
      chamfer_big: {
        t: "Cutting and chamfering lines",
        d: "Cut, outer chamfer, inner chamfer and boring directly on the cutting head, in a single cycle.",
        m: "P133/4U · P168/4U · P225/4U — CNC",
      },
      turning_small: {
        t: "Cutting and turning lines",
        d: "Cutting machine + CNC turning station working simultaneously: precision, deeper turning capacity, high throughput.",
        m: "P133/4U + T",
      },
      turning_big: {
        t: "Cutting and turning lines",
        d: "Cutting machine + CNC turning station working simultaneously: precision, deeper turning capacity, high throughput.",
        m: "P133/4U + T · P168/4U + T · P225/4U + T",
      },
      ends_small: {
        t: "Machines for end-machining",
        d: "Deformation or turning stations, single (semi-automatic) or double (both ends simultaneously, automatically).",
        m: "Single · double stations — deformation / turning",
      },
      ends_big: {
        t: "Machines for end-machining",
        d: "Deformation or turning stations, single (semi-automatic) or double (both ends simultaneously, automatically).",
        m: "Single · double stations — deformation / turning",
      },
    },
  };

  const wizardBox = document.getElementById("wizardBox");
  const answers = { q1: null, q2: null };

  function showStep(n) {
    wizardBox.querySelectorAll(".wizard-step").forEach((s) => {
      s.classList.toggle("active", Number(s.dataset.step) === n);
    });
    wizardBox.querySelector(".active [tabindex]").focus();
  }
  function renderWizardResult() {
    if (!answers.q1 || !answers.q2) return;
    const rec = REC[lang][answers.q1 + "_" + answers.q2];
    if (!rec) return;
    document.getElementById("wizRecTitle").textContent = rec.t;
    document.getElementById("wizRecDesc").textContent = rec.d;
    document.getElementById("wizRecModels").textContent = rec.m;
  }
  wizardBox.querySelector('[data-step="1"]').addEventListener("click", (e) => {
    const b = e.target.closest("button[data-answer]");
    if (!b) return;
    answers.q1 = b.dataset.answer;
    showStep(2);
  });
  wizardBox.querySelector('[data-step="2"]').addEventListener("click", (e) => {
    const b = e.target.closest("button[data-answer]");
    if (!b) return;
    answers.q2 = b.dataset.answer;
    renderWizardResult();
    showStep(3);
  });
  document.getElementById("wizReset").addEventListener("click", () => {
    answers.q1 = answers.q2 = null;
    showStep(1);
  });

  const italianTitle = document.title;
  function closeMenu() {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  document.querySelector(".brand").addEventListener("click", closeMenu);
  matchMedia("(min-width: 1041px)").addEventListener("change", closeMenu);

  let current = 0;
  const slides = document.querySelectorAll(".hero-media img");
  function moveSlide(delta) {
    current = (current + delta + slides.length) % slides.length;
    slides.forEach((image, i) => image.classList.toggle("selected", i === current));
    document.querySelectorAll(".slide-name span").forEach((label, i) => (label.hidden = i !== current));
    document.querySelector(".track").style.setProperty("--step", current);
    document.querySelector("#current").textContent = String(current + 1).padStart(2, "0");
  }
  document.querySelector("#next").onclick = () => moveSlide(1);
  document.querySelector("#prev").onclick = () => moveSlide(-1);

  const selection = document.querySelector("#selection");
  let selectedLabel = null;
  function refreshSelection() {
    selection.hidden = !selectedLabel;
    selection.querySelector("span").textContent = selectedLabel?.() || "";
  }
  function choose(label) {
    selectedLabel = label;
    refreshSelection();
  }
  selection.querySelector("button").onclick = () => choose(null);
  document.querySelectorAll(".family-card").forEach((card) => {
    card.querySelector(".family-link").onclick = () => choose(() => card.querySelector("h3").textContent);
  });
  document.querySelector(".wizard-result a").onclick = () => {
    const key = answers.q1 + "_" + answers.q2;
    choose(() => REC[lang][key].t + " · " + REC[lang][key].m);
  };
  const gallery = document.querySelector("#gallery");
  document.querySelectorAll(".video-card").forEach((card) => {
    card.onclick = () => {
      const label = () => card.querySelector(".vc-label").textContent;
      document.querySelector("#preview").src = card.querySelector("img").src;
      document.querySelector("#modalTitle").textContent = label();
      document.querySelector("#modalCta").onclick = () => {
        choose(() => "Demo · " + label());
        gallery.close();
      };
      gallery.showModal();
    };
  });
  gallery.querySelector("button").onclick = () => gallery.close();
  gallery.onclick = (event) => {
    if (event.target === gallery) gallery.close();
  };

  document.querySelector("#quoteForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const dict = lang === "it" ? IT : EN;
    const fields = ["name", "email", "material", "dims", "message"];
    const body = fields
      .filter((key) => data.get(key))
      .map((key) => dict["ct.f." + key] + ": " + data.get(key));
    if (selectedLabel) body.unshift(selectedLabel());
    const subject = dict["nav.quote"] + " - " + data.get("name").replace(/[\r\n]/g, " ");
    document.querySelector("#formOk").hidden = false;
    location.href =
      "mailto:borsatto@meccanicaborsatto.it?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body.join("\r\n"));
  });
  const sticky = document.querySelector(".sticky-cta");
  const hero = document.querySelector(".hero"),
    contact = document.querySelector("#contatti");
  function syncSticky() {
    sticky.classList.toggle(
      "visible",
      hero.getBoundingClientRect().bottom < 0 && contact.getBoundingClientRect().top > innerHeight,
    );
  }
  window.addEventListener("scroll", syncSticky, { passive: true });
  window.addEventListener("resize", syncSticky);
  syncSticky();
  setLang("it");
})();
