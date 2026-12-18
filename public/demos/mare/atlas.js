/* MARÉ · Gulf edition
 * A progressive, hand-drawn index of the published collection.
 * The chart is illustrative. No geolocation, tracking or storage.
 */
(() => {
  "use strict";
  const base = "/demos/mare";
  // The host is also a Next app. Request the static Flight payloads as plain
  // files so the enclosing server does not interpret them as its own routes.
  const fetchPublic = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (url.origin !== location.origin ||
        !url.pathname.startsWith(base + "/") || !url.pathname.endsWith(".txt") ||
        (init?.method || input.method || "GET").toUpperCase() !== "GET") {
      return fetchPublic(input, init);
    }
    const request = new Request(input, init);
    const headers = new Headers(request.headers);
    for(const key of ["rsc","next-router-prefetch","next-router-state-tree","next-router-segment-prefetch","next-url"]) headers.delete(key);
    const token = url.searchParams.get("_rsc");
    url.searchParams.delete("_rsc");
    if (token) url.searchParams.set("__mare_flight", token);
    return fetchPublic(new Request(url.href, new Request(request, {headers})));
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const arrow =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  const rose =
    '<svg class="mare-rose" viewBox="0 0 60 60" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="30" cy="30" r="24"/><circle cx="30" cy="30" r="20" stroke-dasharray="1 4.24"/><path d="m30 1 4 25 25 4-25 4-4 25-4-25-25-4 25-4Z"/><path d="M30 30V2l4 24Zm0 0v28l-4-24Zm0 0H2l24-4Zm0 0h28l-24 4Z" fill="currentColor"/></svg>';
  const places = [
    {
      slug: "procida",
      name: "Procida",
      subtitle: "Corricella at blue hour",
      image: "procida",
      by: "Matthias Süßen · CC BY-SA 4.0",
      x: 206,
      y: 186,
    },
    {
      slug: "ischia",
      name: "Ischia",
      subtitle: "The Aragonese Castle from the water",
      image: "ischia",
      by: "Dudva · CC0",
      x: 86,
      y: 244,
    },
    {
      slug: "capo-miseno",
      name: "Capo Miseno",
      subtitle: "The volcanic headland",
      image: "capo-detail",
      by: "Dr.Conati · Public domain",
      x: 290,
      y: 134,
    },
    {
      slug: "bacoli",
      name: "Bacoli",
      subtitle: "Between the lagoon and the sea",
      image: "bacoli",
      by: "Giuseppe Guida · CC BY-SA 4.0",
      x: 239,
      y: 56,
    },
    {
      slug: "golfo-di-napoli",
      name: "Golfo di Napoli",
      subtitle: "Vesuvius on the horizon",
      image: "golfo-di-napoli",
      by: "Sergey Ashmarin · CC BY-SA 3.0",
      x: 430,
      y: 190,
    },
  ];
  const atlas = document.createElement("dialog");
  atlas.className = "mare-atlas";
  atlas.setAttribute("aria-label", "Explore the Gulf of Naples");
  atlas.setAttribute("data-lenis-prevent", "");
  // Coastline simplified to keep the five stops legible on a phone.
  atlas.innerHTML = `
    <div class="mare-postcard">
      <div class="mare-images" aria-hidden="true"></div>
      <a class="mare-byline"></a>
      <div class="mare-caption" aria-live="polite" aria-atomic="true">
        <p class="mare-count"></p>
        <h2></h2>
        <p class="mare-subtitle"></p>
      </div>
    </div>
    <div class="mare-chart">
      <div class="mare-chart-title">
        <span class="mare-kicker">MARÉ &nbsp; / &nbsp; The coastal atlas</span>
        <button class="mare-close" type="button" aria-label="Close atlas" autofocus>
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path d="M4 4 20 20M4 20 20 4"/></svg>
        </button>
      </div>
      <div class="mare-heading">
        <h3>The Gulf of <em>Naples.</em></h3>
        <p>Choose a place on the chart or swipe the photograph.</p>
      </div>
      <div class="mare-map" role="group" aria-label="Choose a destination">
        <svg viewBox="0 0 540 310" fill="none" aria-hidden="true">
          <defs>
            <pattern id="gulf-grid" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 46V0H46" stroke="currentColor" opacity=".14"/></pattern>
          </defs>
          <path fill="url(#gulf-grid)" d="M0 0h540v310H0z"/>
          <g fill="#e1ddcf" stroke="#b6ae94" stroke-width="1.2">
            <path d="M95 0q18 5 31 27l28 3 14 25 17 2 6 19 15 3 6 14 18 2 18 13 3 9 23 10 5-7-18-11 7-11-12-10-2-29 17-11 11 8 8-8 9 12 13-5 8-24 26 6 22 17 15-3 16 19 7-8-12-23 13-9 5-11 28 8 9-9 11 9 19-4 7 11 16 1 14 15 29 8V0Z"/>
            <path d="m8 230 29-19 10-19 25 9 21 5 8 7 18 1 4 11-13 12-1 16-18 17-40-3-15 9-28-20 1-13Z"/>
            <path d="m151 186 14-7 6-14 3-10 14 1 6-13 13 3 4 12-11 7-9 14-16 7-7 13-17-2Z"/>
            <path d="m535 259-24 11-13-5-8 13-20 1-8-6-14 8-6 10-15 5-2 12h115v-67Z"/>
          </g>
          <g stroke="currentColor" opacity=".37" stroke-dasharray="4 5">
            <path d="M86 244Q167 261 206 186T290 134Q314 67 239 56M290 134Q365 96 430 190"/>
          </g>
          <path class="mare-sail" pathLength="1" stroke="#95642f" stroke-width="2.4" stroke-linecap="round"/>
          <g transform="translate(48 55)" stroke="currentColor">
            <circle r="24" opacity=".28"/>
            <path d="M0-29V29M-29 0H29" opacity=".3"/>
            <path d="m0-19 5 23-5-4-5 4Z" fill="currentColor"/>
            <path d="m0 19 5-23-5 4-5-4Z"/>
          </g>
        </svg>
      </div>
      <div class="mare-pager"><span>Illustrative chart</span>
        <button type="button" aria-label="Previous destination">←</button>
        <button type="button" aria-label="Next destination">→</button>
      </div>
      <div class="mare-links">
        <a class="mare-discover">Discover the coast ${arrow}</a>
        <a class="mare-enquiry">Plan this trip ${arrow}</a>
      </div>
    </div>
  `;
  let current = 0;
  let still = null;
  let origin;
  const get = (selector) => atlas.querySelector(selector);
  const pins = places.map((place, i) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "mare-pin";
    pin.textContent = place.name;
    pin.style.left = place.x / 5.4 + "%";
    pin.style.top = place.y / 3.1 + "%";
    pin.addEventListener("click", () => select(i));
    get(".mare-map").append(pin);
    return pin;
  });

  function select(index, initial = false) {
    const from = places[current];
    current = (index + places.length) % places.length;
    const to = places[current];
    if (!initial && from === to) return;
    pins.forEach((pin, i) =>
      pin.setAttribute("aria-pressed", String(current === i)),
    );
    get(".mare-count").textContent = "0" + (current + 1) + "  /  05";
    get("h2").textContent = to.name;
    get(".mare-subtitle").textContent = to.subtitle;
    get(".mare-discover").href = base + "/destinations/" + to.slug;
    const query = new URLSearchParams({
      subject: "A destination: " + to.name,
      destination: to.slug,
    });
    get(".mare-enquiry").href = base + "/concierge?" + query;

    const path = get(".mare-sail");
    const start = initial ? places[1] : from;
    const midX = (start.x + to.x) / 2;
    const midY = (start.y + to.y) / 2 + 54;
    path.setAttribute(
      "d",
      `M${start.x} ${start.y} Q${midX} ${midY} ${to.x} ${to.y}`,
    );
    if (!reduced.matches) {
      path.animate([{ strokeDasharray: "0 1" }, { strokeDasharray: "1 0" }], {
        duration: 760,
        easing: "ease-out",
      });
      get(".mare-caption").animate(
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 450, easing: "ease-out" },
      );
    }
    const photo = new Image();
    still = photo;
    get(".mare-byline").hidden = true;
    const frame = get(".mare-images");
    frame.style.opacity = ".35";
    photo.alt = "";
    photo.src = base + "/images/" + to.image + ".jpg";
    photo
      .decode()
      .then(() => {
        if (photo !== still || !atlas.open) return;
        frame.replaceChildren(photo);
        frame.style.opacity = "1";
        if (!reduced.matches)
          photo.animate(
            [
              { clipPath: "inset(0 100% 0 0)", transform: "scale(1.09)" },
              { clipPath: "inset(0)", transform: "none" },
            ],
            { duration: 630, easing: "cubic-bezier(.16,.76,.25,1)" },
          );
        const credit = get(".mare-byline");
        credit.href = base + "/credits#" + to.image;
        credit.textContent = to.by;
        credit.hidden = false;
      })
      .catch(() => {
        if (photo === still) frame.replaceChildren();
      });
  }

  get(".mare-close").onclick = () => atlas.close();
  atlas.addEventListener("close", () => {
    still = null;
    get(".mare-images").replaceChildren();
    origin?.focus({ preventScroll: true });
  });
  const steps = get(".mare-pager").querySelectorAll("button");
  steps[0].onclick = () => select(current - 1);
  steps[1].onclick = () => select(current + 1);
  atlas.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    select(current + (event.key === "ArrowRight" ? 1 : -1));
    if (event.target.classList.contains("mare-pin"))
      pins[current].focus({ preventScroll: true });
  });
  let gesture;
  const surface = get(".mare-postcard");
  surface.addEventListener(
    "touchstart",
    (e) => {
      gesture = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  surface.addEventListener("touchcancel", () => {
    gesture = null;
  });
  surface.addEventListener(
    "touchend",
    (e) => {
      if (!gesture || e.touches.length) return;
      const dx = gesture.clientX - e.changedTouches[0].clientX;
      const dy = gesture.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.65 * Math.abs(dy))
        select(current + Math.sign(dx));
      gesture = null;
    },
    { passive: true },
  );

  function mount() {
    // After Next has hydrated this document, the App Router adds its announcer.
    if (!document.querySelector("next-route-announcer")) return;
    const rail = document.querySelector(
      ".hero#home .hero-meta, .destinations-index .atlas-introduction",
    );
    if (!rail || rail.querySelector(".mare-open")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mare-open";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML =
      rose +
      "Open atlas <span class='mare-steps'>Gulf of Naples</span>" +
      arrow;
    button.addEventListener("click", () => {
      origin = button;
      if (!atlas.isConnected) document.body.append(atlas);
      atlas.showModal();
      atlas.scrollTop = 0;
      select(current, true);
    });
    rail.classList.contains("hero-meta")
      ? rail.append(button)
      : rail.prepend(button);
  }

  function start() {
    if (!window.HTMLDialogElement) return;
    mount();
    // Next can replace the main page without a full document load.
    new MutationObserver((records) => {
      if (records.some((r) => !atlas.contains(r.target) && r.addedNodes.length))
        mount();
    }).observe(document.body, { subtree: true, childList: true });
    window.addEventListener("pagehide", () => {
      if (atlas.open) atlas.close();
    });
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();
