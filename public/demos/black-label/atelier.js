/* BLACK LABEL. Progressive enhancements for the exported App Router pages. */
(() => {
  const base = "/demos/black-label";
  const rituals = [
    {
      id: "signature-cut",
      title: "Taglio",
      accent: "su misura.",
      name: "Taglio",
      file: "precision-cut.webp",
      photo: "Un barbiere rifinisce il profilo di un taglio con un pettine.",
      caption: "Taglio a forbice, sfumature e styling.",
      time: 45,
      price: 35,
    },
    {
      id: "beard-ritual",
      title: "Barba",
      accent: "a regola d’arte.",
      name: "Barba",
      file: "barber-at-work.jpg",
      photo: "Rifinitura della barba a forbice.",
      caption: "Panno caldo, contorni e rifinitura a mano.",
      time: 30,
      price: 25,
    },
    {
      id: "full-experience",
      title: "Stile",
      accent: "completo.",
      name: "Taglio e barba",
      file: "classic-cut.webp",
      photo: "Il barbiere definisce la forma dei capelli a forbice.",
      caption: "Un unico rituale per capelli e barba.",
      time: 75,
      price: 55,
    },
  ];
  const labels = {
    "signature-cut": "Signature cut",
    "beard-ritual": "Beard ritual",
    "full-experience": "The full experience",
    "precision-fade": "Precision fade",
    "classic-shave": "Classic shave",
    "premium-care": "Premium care",
    marco: "Marco Leone",
    andrea: "Andrea Serra",
    luca: "Luca Riva",
  };
  const make = (name, cls, value) => {
    const node = document.createElement(name);
    node.className = cls;
    if (value) node.textContent = value;
    return node;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const arrow =
    '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19 19 5M6 5h13v13"/></svg>';

  function installHero(hero) {
    const find = (selector) => hero.querySelector(selector);
    const photos = find(".hero-photo"),
      title = find("h1");
    const deck = make("div", "bl-lenses");
    const rail = make("div", "bl-rail");
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", "Scegli il rituale da vedere in copertina");
    const lead = make("span", "bl-lead");
    const accent = make("em", "bl-accent");
    const caption = make("p", "bl-copy");
    const duration = make("span", "bl-duration");
    const book = make("a", "button button-gold bl-book");
    book.innerHTML = "<span>PRENOTA</span>" + arrow;
    const hint = make("a", "bl-more text-link", "Tutti i servizi");
    hint.href = base + "/servizi";
    hint.insertAdjacentHTML("beforeend", arrow);
    const announce = make("span", "sr-only");
    announce.setAttribute("aria-live", "polite");
    let active = -1;
    const images = rituals.map((ritual, i) => {
      const img = make("img", "bl-lens");
      img.alt = ritual.photo;
      img.fetchPriority = i === 0 ? "high" : "low";
      img.src = base + "/images/" + ritual.file;
      deck.append(img);
      return img;
    });
    const buttons = rituals.map((ritual, i) => {
      const control = make("button", "bl-tab");
      control.type = "button";
      control.setAttribute("aria-controls", "hero-title");
      const num = make("span", "bl-number", "0" + (i + 1));
      num.setAttribute("aria-hidden", "true");
      control.append(num, make("span", "bl-name", ritual.name));
      control.addEventListener("click", () => choose(i));
      rail.append(control);
      return control;
    });
    const choose = (next) => {
      if (next === active) return;
      const previous = active;
      active = next;
      const record = rituals[active];
      const backwards =
        (previous > active && previous - active === 1) ||
        (previous === 0 && active === 2);
      images.forEach((img, i) => {
        img.classList.toggle("bl-old", i === previous);
        img.classList.toggle("bl-on", i === active);
        img.setAttribute("aria-hidden", i !== active);
        buttons[i].setAttribute("aria-pressed", i === active);
      });
      const heading = record.title + " " + record.accent;
      title.setAttribute("aria-label", heading);
      lead.textContent = record.title;
      accent.textContent = record.accent;
      accent.classList.toggle("bl-long", active === 1);
      caption.textContent = record.caption;
      duration.textContent = record.time + " min   /   " + record.price + " €";
      book.href = base + "/prenota?servizio=" + record.id;
      book.setAttribute(
        "aria-label",
        "Prenota " + record.name.toLowerCase() + " in modalità demo",
      );
      if (previous === -1) return;
      announce.textContent =
        heading + " " + record.caption + " " + duration.textContent;
      if (reduced.matches || !hero.animate) return;
      images.forEach((img) => img.getAnimations().forEach((a) => a.cancel()));
      const edge = backwards
        ? "0 0,0 0,0 100%,0 100%"
        : "100% 0,100% 0,100% 100%,100% 100%";
      images[active].animate(
        [
          { clipPath: "polygon(" + edge + ")", transform: "scale(1.13)" },
          {
            clipPath:
              "polygon(" +
              (backwards
                ? "0 0,75% 0,55% 100%,0 100%"
                : "45% 0,100% 0,100% 100%,25% 100%") +
              ")",
            offset: 0.42,
          },
          {
            clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
            transform: "scale(1)",
          },
        ],
        { duration: 840, easing: "cubic-bezier(.44,.04,.14,1)" },
      );
      [lead, accent, caption, duration].forEach((el, i) => {
        el.getAnimations().forEach((animation) => animation.cancel());
        el.animate(
          [
            { opacity: 0, translate: "0 20px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 530,
            delay: 35 * i,
            fill: "backwards",
            easing: "cubic-bezier(.19,.7,.25,1)",
          },
        );
      });
    };
    rail.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      choose((active + (event.key === "ArrowLeft" ? 2 : 1)) % 3);
      buttons[active].focus({ preventScroll: true });
    });
    let start;
    hero.addEventListener(
      "touchstart",
      (event) => {
        start =
          event.touches.length === 1 && !event.target.closest("a,button")
            ? event.touches[0]
            : null;
      },
      { passive: true },
    );
    hero.addEventListener(
      "touchcancel",
      () => {
        start = null;
      },
      { passive: true },
    );
    hero.addEventListener(
      "touchend",
      (event) => {
        if (!start) return;
        const dx = event.changedTouches[0].clientX - start.clientX;
        const dy = event.changedTouches[0].clientY - start.clientY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.75)
          choose((active + (dx < 0 ? 1 : 2)) % 3);
        start = null;
      },
      { passive: true },
    );
    photos.append(deck);
    title.append(lead, accent);
    find(".hero-description").append(caption);
    find(".hero-actions").append(book, hint);
    find(".hero-eyebrow").replaceChildren(
      make("span", "gold-line"),
      "Barberia contemporanea",
    );
    find(".hero-bottom").append(rail, announce);
    find(".hero-image-credit").textContent = "Demo · Immagini illustrative";
    find(".scroll-cue span:last-child").textContent = "Scorri";
    find(".hero-actions").before(duration);
    hero.classList.add("bl-studio");
    choose(0);
  }

  /* Keep the native React wizard and select the option from links on the
     services, team and home pages. The static export omits the search params. */
  // The static demo exposes no availability endpoint. End the visit with
  // a local sample time and a downloadable reminder, never a submission.
  function showPlanner(wizard, stage, choices) {
    if (
      stage.querySelector(".bl-planner") ||
      stage.querySelector('input[name="slot"]') ||
      !choices.ritual ||
      !choices.professional
    )
      return;
    const planner = make("section", "bl-planner");
    planner.setAttribute("aria-label", "Promemoria di prova");
    planner.innerHTML =
      '<div class="bl-plan-summary"><strong></strong><p></p><span></span></div>' +
      '<label>Giorno <input type="date" required></label>' +
      "<label>Ora indicativa <select></select></label>" +
      '<p class="bl-note">Orari di esempio nel fuso del dispositivo. Il file è un promemoria personale. Nessun appuntamento viene registrato o inviato.</p>' +
      '<button class="button button-gold" type="button">SCARICA PROMEMORIA .ICS ' +
      arrow +
      "</button>" +
      '<span role="status" class="bl-status"></span>';
    planner.querySelector("strong").textContent = choices.ritual;
    planner.querySelector(".bl-plan-summary p").textContent =
      "Con " + choices.professional;
    planner.querySelector(".bl-plan-summary span").textContent =
      choices.duration + " minuti   /   " + choices.price;
    const date = planner.querySelector("input");
    const time = planner.querySelector("select");
    const day = new Date();
    const localDate = (d) =>
      [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
      ].join("-");
    day.setDate(day.getDate() + 1);
    date.min = date.value = localDate(day);
    for (const slot of ["09:30", "11:00", "12:30", "15:00", "16:30", "18:00"])
      time.add(new Option(slot, slot));
    const status = planner.querySelector(".bl-status");
    planner.addEventListener("change", () => {
      status.textContent = "";
    });
    planner.querySelector("button").addEventListener("click", () => {
      if (!date.reportValidity()) return;
      const start = new Date(date.value + "T" + time.value);
      const end = new Date(+start + choices.duration * 60000);
      const stamp = (d) =>
        d.toISOString().replaceAll("-", "").replaceAll(":", "").split(".")[0] +
        "Z";
      const calendar = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//BLACK LABEL//Demo//IT",
        "BEGIN:VEVENT",
        "UID:bl-" + stamp(start) + "-demo@salvatorecannavale.it",
        "DTSTAMP:" + stamp(new Date()),
        "DTSTART:" + stamp(start),
        "DTEND:" + stamp(end),
        "SUMMARY:Demo BLACK LABEL - " + choices.ritual,
        "DESCRIPTION:Con " +
          choices.professional +
          ". Nessuna prenotazione reale.",
        "END:VEVENT",
        "END:VCALENDAR",
        "",
      ].join("\r\n");
      const file = new Blob([calendar], {
        type: "text/calendar;charset=utf-8",
      });
      const link = document.createElement("a");
      link.download = "black-label-demo.ics";
      link.href = URL.createObjectURL(file);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      status.textContent = "Promemoria di prova creato sul dispositivo.";
    });
    stage.classList.add("bl-local");
    stage.append(planner);
  }
  const wizards = new WeakMap();
  function installBooking(wizard) {
    if (!wizards.has(wizard)) {
      const params = new URLSearchParams(location.search);
      const data = {
        service: params.get("servizio"),
        barber: params.get("barbiere"),
      };
      wizards.set(wizard, data);
      wizard.classList.add("bl-demo");
      wizard.querySelector(
        ".booking-steps li:nth-child(3) span:last-child",
      ).textContent = "Promemoria";
      const heading = document.querySelector(".booking-page-heading");
      heading.querySelector("p").textContent =
        "Scegli servizio e barbiere e salva un promemoria di prova. Prezzi e orari sono dimostrativi. Nessuna prenotazione reale.";
      wizard.addEventListener("change", (event) => {
        const option = event.target.closest(".booking-option");
        if (!option) return;
        if (event.target.name === "service") {
          data.ritual = option.querySelector("strong").textContent;
          data.duration = parseInt(
            option.querySelector(".booking-option-meta").textContent,
            10,
          );
          data.price = option.querySelector(
            ".booking-option-meta b",
          ).textContent;
        } else if (event.target.name === "barber")
          data.professional = option.querySelector("strong").textContent;
      });
    }
    const choices = wizards.get(wizard);
    const stage = wizard.querySelector(".booking-date-stage");
    const step = stage ? 3 : wizard.querySelector(".barber-options") ? 2 : 1;
    const marker = wizard.querySelector(".booking-stage-header");
    marker.querySelector(".eyebrow").textContent = "PASSAGGIO " + step + " / 3";
    marker.querySelector("p").textContent =
      "Modalità demo. Nessun dato personale richiesto.";
    marker.querySelector("h2").textContent = [
      "SCEGLI IL TUO RITUALE.",
      "SCEGLI IL BARBIERE.",
      "IL TUO PROMEMORIA.",
    ][step - 1];
    if (stage) showPlanner(wizard, stage, choices);
    for (const kind of ["service", "barber"]) {
      const slug = choices[kind];
      if (!slug || !Object.hasOwn(labels, slug)) continue;
      const inputs = Array.from(
        wizard.querySelectorAll('input[name="' + kind + '"]'),
      );
      const index = inputs.findIndex(
        (el) =>
          el.closest("label").querySelector("strong")?.textContent.trim() ===
          labels[slug],
      );
      if (index < 0) continue;
      const input = inputs[index];
      choices[kind] = null;
      if (inputs.some((el) => el.checked)) continue;
      input.click();
      const label = input.closest("label");
      if (index > 0 && window.innerWidth < 1024)
        label.scrollIntoView({ block: "center", behavior: "instant" });
      if (!reduced.matches)
        label.animate?.(
          [{ background: "#65451d" }, { background: "transparent" }],
          { duration: 650 },
        );
    }
  }

  const installed = new WeakSet();
  let timer;
  function refresh() {
    clearTimeout(timer);
    const hero = document.querySelector("main .hero");
    const wizard = document.querySelector(".booking-wizard");
    // Wait for this individual Suspense boundary, not just the global header.
    const anchor =
      hero?.querySelector(".hero-actions .button") ||
      wizard?.querySelector(".booking-navigation button");
    if (
      anchor &&
      !Object.keys(anchor).some((k) => k.startsWith("__reactProps"))
    ) {
      if (performance.now() < 15000) timer = setTimeout(refresh, 70);
      return;
    }
    if (hero && !installed.has(hero)) {
      installed.add(hero);
      installHero(hero);
    }
    if (wizard) installBooking(wizard);
  }

  function start() {
    refresh();
    const observer = new MutationObserver((records) => {
      if (
        records.some((r) =>
          Array.from(r.addedNodes).some(
            (el) =>
              el.nodeType === 1 &&
              (el.matches(
                "main, .hero, .booking-wizard, .booking-options, .booking-date-stage",
              ) ||
                el.querySelector(
                  "main, .hero, .booking-wizard, .booking-options, .booking-date-stage",
                )),
          ),
        )
      )
        refresh();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
