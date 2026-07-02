/* Meccanica Borsatto — prototipo. Nav, i18n IT/EN, wizard, video modal, form demo, reveal. */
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
    "nav.production": "Production",
    "nav.wizard": "Find your line",
    "nav.videos": "Videos",
    "nav.company": "Company",
    "nav.software": "Software & Service",
    "nav.quote": "Request a quote",

    "hero.badge": "Cartigliano · Vicenza · Italy · since 1997",
    "hero.title": "Automatic lines for tube cutting and machining. <em>Tailor-made.</em>",
    "hero.lead": "From cutting to finishing in a single line: cut, inner and outer chamfer, boring, turning and end-machining. Every system is configured around the part you need to produce and the output rate you need.",
    "hero.cta1": "Request a quote",
    "hero.cta2": "Watch the machines in action",

    "trust.since": "founded",
    "trust.families": "line families",
    "trust.range": "mm tube range",
    "trust.custom": "lines configured to order",

    "fam.kicker": "Production range",
    "fam.title": "The range: four line families",
    "fam.sub": "Every line starts from a proven base and is configured with the options your part requires.",
    "fam.link": "Ask for an assessment",
    "fam.1.title": "Cutting and chamfering lines",
    "fam.1.desc": "Cut, outer chamfer, inner chamfer and boring performed directly on the cutting head with a system of our own design. Available as stand-alone or full-optional for in-line integration. If the tube has to stay clean, with no chips, there is a scoring-disc or rolling version for moderate wall thicknesses.",
    "fam.1.chip": "ID/OD chamfer + boring",
    "fam.2.title": "Cutting and turning lines",
    "fam.2.desc": "Two stations working simultaneously: a cutting machine paired with a CNC turning station. Higher precision, deeper turning capacity, different operations on the two ends of the same tube and high throughput.",
    "fam.2.chip": "simultaneous cut + turn",
    "fam.3.title": "Cutting lines with shaving removal",
    "fam.3.desc": "Designed for cutting thick-walled tubes, with integrated outer chamfer. Two line sizes: lighter for diameters from Ø10 to Ø60, larger for diameters from Ø40 to Ø219.",
    "fam.3.chip": "heavy wall Ø10–219",
    "fam.4.title": "Machines for end-machining",
    "fam.4.desc": "Deformation and turning stations in single or double configuration: double versions machine both tube ends simultaneously and automatically — ideal downstream of an existing cutting machine.",
    "fam.4.s1": "deformation",
    "fam.4.s2": "turning",
    "fam.4.s3": "single / double head",

    "wiz.kicker": "Find the right line",
    "wiz.title": "What do you need to cut?",
    "wiz.sub": "Two questions and we'll point you to the most suitable line family for your production.",
    "wiz.q1": "Which operation do you need?",
    "wiz.q1.a": "Cut only, clean tube<span class=\"mono\">chipless, moderate wall</span>",
    "wiz.q1.b": "Cut + chamfer + boring<span class=\"mono\">finished part in one cycle</span>",
    "wiz.q1.c": "Cut + precision turning<span class=\"mono\">high output, 2 stations</span>",
    "wiz.q1.d": "Machine the tube ends<span class=\"mono\">tubes already cut to length</span>",
    "wiz.q2": "What tube do you process?",
    "wiz.q2.a": "Diameter up to Ø60<span class=\"mono\">moderate wall</span>",
    "wiz.q2.b": "Diameter up to Ø219<span class=\"mono\">heavy wall too</span>",
    "wiz.cta": "Discuss it with our technical office",
    "wiz.reset": "Start over",

    "vid.kicker": "Machines in action",
    "vid.title": "Watch the lines at work. No password.",
    "vid.sub": "The best way to evaluate a line is to see it running. Here are the videos of our installations, open to everyone.",
    "vid.l1": "cutting & chamfering",
    "vid.l2": "complete line",
    "vid.l3": "heavy wall",
    "vid.l4": "overseas installation",
    "vid.l5": "end-machining",
    "vid.l6": "end turning",
    "vid.l7": "cartesian palletizer",
    "vid.l8": "downstream automation",
    "vid.note": "Prototype: players show a placeholder. In the final version, videos will be served in adaptive streaming (HLS), with no password and no registration.",
    "vid.modal": "Video placeholder (prototype). The real footage of the machine in action will play here, streamed and password-free.",
    "vid.modalCta": "Request a live demo",

    "cus.kicker": "Company · since 1997",
    "cus.title": "The design comes first, then the machine",
    "cus.p1": "Meccanica Borsatto was founded in 1997 by an engineering design firm, and it still shows: every line starts from a design developed with the customer, not from a catalogue model. In almost thirty years we have installed systems in Italy and abroad, and we specialise in orbital machining.",
    "cus.s1.t": "Base or full optional",
    "cus.s1.d": "Stand-alone machines or ready for in-line integration: bar head/tail separation, internal cleaning station, connection to conveyor belts.",
    "cus.s2.t": "Additional stations",
    "cus.s2.d": "Conveyor belts and cartesian palletizer, optionally with vision system, to build a complete production island.",
    "cus.s3.t": "Close cooperation with the customer",
    "cus.s3.d": "We evaluate the possible solutions together and configure the most suitable line: every supply is a tailor-made product.",

    "sw.kicker": "Software and service",
    "sw.title": "Control software and service for the whole life of the line",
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
    "sv.1.d": "phone support, instruction manual, electrical and hydraulic diagrams, training courses for operators and maintenance staff.",
    "sv.2.t": "After-sales",
    "sv.2.d": "beyond the 12-month warranty: remote and phone assistance, scheduled periodic maintenance.",
    "sv.3.t": "Spare parts",
    "sv.3.d": "continuous supply of spare parts, directly from the manufacturer.",

    "ct.kicker": "Contact",
    "ct.title": "Tell us what you need to produce",
    "ct.sub": "A couple of lines about the part, material and volumes are enough: our technical office replies directly with a concrete proposal.",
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
    "ct.f.send": "Send request",
    "ct.f.note": "Prototype: submission is not active yet. In the final version the request will go straight to the technical office.",
    "ct.f.ok": "Request recorded (demo). Thank you!",

    "ft.proto": "Prototype — not in production",
    "sk.video": "Videos",
    "sk.quote": "Quote"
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
    renderWizardResult(); // aggiorna testo risultato se visibile
  }
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  /* ---------------------------------------------------------- wizard */
  const REC = {
    it: {
      clean_small: { t: "Linee di taglio senza asportazione di truciolo", d: "Solo taglio con due dischi ad incisione, o taglio con rullatura: tubo pulito, senza trucioli.", m: "P30/2D · P60/2D — CNC" },
      clean_big: { t: "Linee di taglio per asportazione di truciolo", d: "Oltre Ø60 o con spessori elevati il taglio pulito a dischi non basta: la soluzione è la linea con asportazione di truciolo e smusso esterno.", m: "P133/4U · P168/4U · P225/4U — CNC" },
      chamfer_small: { t: "Linee di taglio e smussatura", d: "Taglio, smusso esterno, smusso interno e alesatura direttamente sulla testa di taglio, in un unico ciclo.", m: "P133/4U — CNC (base o full optional)" },
      chamfer_big: { t: "Linee di taglio e smussatura", d: "Taglio, smusso esterno, smusso interno e alesatura direttamente sulla testa di taglio, in un unico ciclo.", m: "P133/4U · P168/4U · P225/4U — CNC" },
      turning_small: { t: "Linee di taglio e tornitura", d: "Macchina di taglio + stazione di tornitura CNC in contemporanea: precisione, profondità di tornitura superiore, alta produttività.", m: "P133/4U + T" },
      turning_big: { t: "Linee di taglio e tornitura", d: "Macchina di taglio + stazione di tornitura CNC in contemporanea: precisione, profondità di tornitura superiore, alta produttività.", m: "P133/4U + T · P168/4U + T · P225/4U + T" },
      ends_small: { t: "Macchine per lavorazione estremità", d: "Stazioni di deformazione o tornitura, singole (semi-automatiche) o doppie (entrambe le estremità in contemporanea, in automatico).", m: "Stazioni singole · doppie — deformazione / tornitura" },
      ends_big: { t: "Macchine per lavorazione estremità", d: "Stazioni di deformazione o tornitura, singole (semi-automatiche) o doppie (entrambe le estremità in contemporanea, in automatico).", m: "Stazioni singole · doppie — deformazione / tornitura" }
    },
    en: {
      clean_small: { t: "Cutting lines without shaving removal", d: "Cut only with two scoring discs, or cut with rolling: clean tube, no chips.", m: "P30/2D · P60/2D — CNC" },
      clean_big: { t: "Cutting lines with shaving removal", d: "Above Ø60 or with heavy walls, chipless disc cutting is not enough: the answer is the shaving-removal line with outer chamfer.", m: "P133/4U · P168/4U · P225/4U — CNC" },
      chamfer_small: { t: "Cutting and chamfering lines", d: "Cut, outer chamfer, inner chamfer and boring directly on the cutting head, in a single cycle.", m: "P133/4U — CNC (base or full optional)" },
      chamfer_big: { t: "Cutting and chamfering lines", d: "Cut, outer chamfer, inner chamfer and boring directly on the cutting head, in a single cycle.", m: "P133/4U · P168/4U · P225/4U — CNC" },
      turning_small: { t: "Cutting and turning lines", d: "Cutting machine + CNC turning station working simultaneously: precision, deeper turning capacity, high throughput.", m: "P133/4U + T" },
      turning_big: { t: "Cutting and turning lines", d: "Cutting machine + CNC turning station working simultaneously: precision, deeper turning capacity, high throughput.", m: "P133/4U + T · P168/4U + T · P225/4U + T" },
      ends_small: { t: "Machines for end-machining", d: "Deformation or turning stations, single (semi-automatic) or double (both ends simultaneously, automatically).", m: "Single · double stations — deformation / turning" },
      ends_big: { t: "Machines for end-machining", d: "Deformation or turning stations, single (semi-automatic) or double (both ends simultaneously, automatically).", m: "Single · double stations — deformation / turning" }
    }
  };

  const wizardBox = document.getElementById("wizardBox");
  const answers = { q1: null, q2: null };

  function showStep(n) {
    wizardBox.querySelectorAll(".wizard-step").forEach((s) => {
      s.classList.toggle("active", Number(s.dataset.step) === n);
    });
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

  /* ------------------------------------------------------ video modal */
  const modal = document.getElementById("videoModal");
  const modalTitle = document.getElementById("modalTitle");
  document.querySelectorAll(".video-card").forEach((card) => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.dataset.video;
      modal.classList.add("open");
    });
  });
  function closeModal() { modal.classList.remove("open"); }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalCta").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* -------------------------------------------------------- form demo */
  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.website.value) return; // honeypot
    document.getElementById("formOk").style.display = "block";
  });

  /* ----------------------------------------------------------- reveal */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
