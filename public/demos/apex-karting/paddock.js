(() => {
  const lamps =
    '<span class="apx-lights" aria-hidden="true">' +
    Array.from({ length: 5 }, (_, i) => '<i style="--n:' + i + '"></i>').join(
      "",
    ) +
    "</span>";
  // La simulazione misura solo il ritardo sul dispositivo. Nessun dato lascia la pagina.
  let record = Infinity;
  function reaction() {
    const modal = document.createElement("dialog");
    modal.className = "apx-grid";
    modal.setAttribute("aria-labelledby", "apx-grid-title");
    modal.innerHTML = `
      <div class="apx-grid-top"><span>APEX / Griglia di partenza</span><button aria-label="Chiudi la simulazione">✕</button></div>
      <div class="apx-grid-body">
        ${lamps}
        <div role="status" aria-atomic="true">
          <h2 id="apx-grid-title">Riflessi <em>in pista.</em></h2>
          <p>Quando si spengono le cinque luci, premi il pulsante o la barra spaziatrice. Quanto sei rapido?</p>
        </div>
        <button class="apx-pedal" autofocus>Avvia il test</button>
        <small>Simulazione · Il tempo dipende anche dal dispositivo</small>
      </div>`;
    document.body.append(modal);
    const lights = modal.querySelectorAll("i");
    const pedal = modal.querySelector(".apx-pedal");
    const head = modal.querySelector("h2");
    const copy = modal.querySelector("p");
    let timer,
      openedAt,
      phase = "idle";
    const setLights = (n) =>
      lights.forEach((lamp, i) => lamp.classList.toggle("on", i < n));
    function status(state, title, desc, action) {
      phase = state;
      modal.dataset.phase = state;
      head.textContent = title;
      copy.textContent = desc;
      pedal.textContent = action;
    }
    function clear() {
      clearTimeout(timer);
      setLights(0);
    }
    function countdown(n) {
      setLights(n);
      if (n < 5) {
        timer = setTimeout(() => countdown(n + 1), 430);
        return;
      }
      timer = setTimeout(
        () => {
          setLights(0);
          openedAt = performance.now();
          status("go", "Via!", "Premi adesso.", "Parti!");
        },
        650 + Math.random() * 1800,
      );
    }
    function act() {
      if (phase === "wait") {
        clear();
        status(
          "idle",
          "Falsa partenza",
          "Troppo presto. Aspetta che si spengano tutte le luci.",
          "Riprova",
        );
      } else if (phase === "go") {
        const elapsed = Math.round(performance.now() - openedAt);
        record = Math.min(elapsed, record);
        status(
          "idle",
          elapsed + " ms",
          "Il tuo tempo di reazione. Migliore della sessione: " +
            record +
            " ms.",
          "Riprova",
        );
      } else {
        status("wait", "In griglia", "Aspetta il buio.", "Attendi…");
        countdown(1);
      }
    }
    // Misura alla pressione, senza aggiungere il tempo di rilascio del dito.
    pedal.onpointerdown = (e) => {
      if (e.button === 0 && e.isPrimary) act();
    };
    pedal.onclick = (e) => {
      if (e.detail === 0) act();
    };
    pedal.onkeydown = (e) => {
      if ([" ", "Enter"].includes(e.key)) {
        e.preventDefault();
        if (!e.repeat) act();
      }
    };
    const stop = () => {
      if (document.hidden) modal.close();
    };
    document.addEventListener("visibilitychange", stop);
    modal.querySelector(".apx-grid-top button").onclick = () => modal.close();
    modal.onclose = () => {
      document.removeEventListener("visibilitychange", stop);
      clear();
      modal.remove();
    };
    modal.showModal();
  }

  // Stessa geometria della mappa nella pagina Circuito.
  const path =
    "M110 240 C20 240 30 70 110 70 H430 Q540 70 520 145 Q510 185 450 175 L330 150 Q280 145 280 190 Q280 230 340 225 L430 210 Q485 205 470 260 Q460 295 390 280 L235 250 Q195 245 200 200 L210 140 Q210 110 170 115 Q140 120 145 160 L150 200 Q155 240 110 240Z";
  function circuit(preview) {
    const map = document.createElement("div");
    map.className = "apx-lap";
    map.innerHTML = `
      <div><span>Giro virtuale</span><span>850 m · Demo</span></div>
      <svg viewBox="0 30 565 300" fill="none" aria-hidden="true">
        <path stroke="#ffffff47" stroke-width="15" d="${path}"/>
        <path stroke="#ffffff96" stroke-width="1.5" stroke-dasharray="4 5" d="${path}"/>
        <path stroke="var(--signal)" stroke-width="8" d="${path}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-linecap="round"/>
        <circle cx="110" cy="240" r="10" stroke="#1b1b1d" stroke-width="4" fill="white"/>
      </svg>
      <label>Trascina sul tracciato
        <input type="range" min="0" max="850" step="1" value="0" aria-label="Metri percorsi sul tracciato dimostrativo"/>
      </label>
      <output>0 m</output>`;
    preview.append(map);
    const route = map.querySelector("path");
    const trace = map.querySelector("path:last-of-type");
    const marker = map.querySelector("circle");
    const slider = map.querySelector("input");
    const score = map.querySelector("output");
    const length = route.getTotalLength();
    function draw() {
      const progress = slider.valueAsNumber / 850;
      const pos = route.getPointAtLength(length * progress);
      trace.setAttribute("stroke-dashoffset", 1 - progress);
      marker.setAttribute("cx", pos.x);
      marker.setAttribute("cy", pos.y);
      score.textContent = slider.value + " m";
      slider.setAttribute("aria-valuetext", score.textContent);
    }
    slider.oninput = draw;
    draw();
  }
  function mount() {
    let base = document.querySelector(".hero-bottom");
    if (!base || base.querySelector(".apx-start")) return;
    const start = document.createElement("button");
    start.type = "button";
    start.className = "apx-start";
    start.setAttribute("aria-haspopup", "dialog");
    start.innerHTML =
      lamps +
      'Prova la partenza <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
    if (typeof HTMLDialogElement !== "undefined") {
      base.querySelector(".hero-hud").after(start);
      start.onclick = reaction;
    }
    const preview = document.querySelector(".track-preview");
    if (preview && !preview.querySelector(".apx-lap")) circuit(preview);
  }

  // L'export statico usa App Router. Aspettiamo l'annunciatore di Next per evitare
  // di alterare l'HTML iniziale prima che React abbia finito l'idratazione.
  let pending = 0;
  function refresh() {
    if (pending || !document.querySelector("next-route-announcer")) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      mount();
    });
  }
  const observer = new MutationObserver((records) => {
    // Solo i cambi di pagina, senza reagire al testo del cronometro o della mappa.
    if (
      records.some((record) =>
        Array.from(record.addedNodes).some(
          (el) =>
            el.nodeType === 1 &&
            (el.matches("next-route-announcer,.hero,.hero-bottom") ||
              el.querySelector(".hero")),
        ),
      )
    )
      refresh();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  refresh();
})();
