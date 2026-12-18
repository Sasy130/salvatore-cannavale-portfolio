(() => {
  'use strict';
  const fg = window.FG;
  if (!fg) return;
  const byId = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const quick = byId('quick-field');
  const date = byId('quick-date');
  function paintDate() {
    byId('friendly-date').textContent = date.value && date.validity.valid
      ? fg.formatDate(date.value, {weekday:'short', day:'numeric', month:'short'})
      : '';
  }
  date.addEventListener('input', paintDate);
  paintDate();
  const formats = document.querySelectorAll('[data-quick]');
  const choices = document.querySelectorAll('[data-preview]');
  const cards = document.querySelectorAll('.field-card');
  const board = byId('playbook');
  const pitch = board.querySelector('.chalk-pitch');
  const slider = byId('attendance');
  const adjusters = board.querySelectorAll('[data-adjust]');
  const reserves = board.querySelector('.reserves');

  // Retain the native select as the source for the existing match search.
  function showFormat(field) {
    for (const button of formats) button.setAttribute('aria-pressed', String(button.dataset.quick === field));
  }
  for (const button of formats) {
    button.addEventListener('click', () => {
      quick.value = button.dataset.quick;
      showFormat(quick.value);
    });
  }
  quick.hidden = true;
  quick.parentNode.querySelector('label').removeAttribute('for');
  document.querySelector('.quick-choices').hidden = false;

  // Formation in percentages, mirrored for the opponents. Reuse the same players
  // so their positions can interpolate when a side changes size.
  const positions = {
    3: [[12,50],[30,27],[39,73]],
    5: [[9,50],[23,50],[30,22],[30,78],[42,50]],
    7: [[9,50],[20,29],[20,71],[31,17],[31,50],[31,83],[43,50]]
  };
  const markers = Array.from({length:14}, (_, i) => {
    const marker = document.createElement('i');
    marker.className = 'player-marker' + (i % 2 ? ' away' : '');
    pitch.append(marker);
    return marker;
  });
  const bench = Array.from({length:4}, () => reserves.appendChild(document.createElement('i')));
  const state = fg.get();
  function initialCount(match) {
    const players = fg.fields[match.field].players;
    const max = players + (players === 14 ? 4 : 3);
    return match.splitPeople >= players && match.splitPeople <= max ? match.splitPeople : players;
  }
  function preview(count) {
    const field = count < 10 ? '3' : count < 14 ? '5' : '7';
    const {name, players, price} = fg.fields[field];
    const substitutes = count - players;
    const {duration} = fg.get();
    const total = price * duration / 60;
    const perPlayer = Math.ceil(total/count);
    const divided = (total % count ? 'fino a ' : '') + fg.money(perPlayer) + ' a testa';
    slider.value = String(count);
    byId('squad-size').value = String(count);
    byId('starters').textContent = players + ' in campo';
    byId('reserve-count').textContent = substitutes ? (substitutes === 1 ? '1 cambio' : substitutes + ' cambi') : 'Nessun cambio';
    slider.style.setProperty('--share', ((count - 6) / 12 * 100) + '%');
    for (const button of adjusters) button.disabled = Number(button.dataset.adjust) < 0 ? count === 6 : count === 18;
    markers.forEach((marker, index) => {
      const pair = positions[field][Math.floor(index / 2)];
      marker.classList.toggle('on', Boolean(pair));
      if (!pair) return;
      marker.style.left = (index % 2 ? 100 - pair[0] : pair[0]) + '%';
      marker.style.top = (index % 2 ? 100 - pair[1] : pair[1]) + '%';
    });
    bench.forEach((dot,index) => { dot.hidden = index >= substitutes; });
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.preview === field));
    for (const card of cards) {
      const button = card.querySelector('[data-field]');
      card.hidden = button.dataset.field !== field;
      if (card.hidden) continue;
      card.querySelector('.field-bottom strong').textContent = fg.money(total);
      card.querySelector('.field-bottom p > span').textContent = divided + ' · extra esclusi';
      card.querySelector('.field-specs span:nth-child(2)').textContent = duration + ' minuti';
      button.dataset.shares = String(count);
    }
    byId('quote-live').textContent = name + ', ' + players + ' in campo, ' + substitutes + ' cambi. ' + fg.money(total) + ' per il campo, ' + divided;
  }
  for (const card of cards) {
    const button = card.querySelector('[data-field]');
    button.className = 'button select-game';
    button.innerHTML = 'Scegli il campo <span aria-hidden="true">↗</span>';
    button.setAttribute('aria-label', 'Scegli il campo da calcio a ' + button.dataset.field);
  }
  byId('tactics').hidden = false;
  board.querySelector('.field-choices').hidden = false;
  board.classList.add('interactive');
  slider.addEventListener('input', () => preview(slider.valueAsNumber));
  for (const button of adjusters) button.addEventListener('click', () => preview(slider.valueAsNumber + Number(button.dataset.adjust)));
  for (const button of choices) button.addEventListener('click', () => preview(Number(button.dataset.preview)*2));
  showFormat(state.field);
  preview(initialCount(state));
  let previous = state;
  fg.subscribe(match => {
    showFormat(match.field);
    paintDate();
    if (match.field !== previous.field || match.splitPeople !== previous.splitPeople) preview(initialCount(match));
    else if (match.duration !== previous.duration) preview(slider.valueAsNumber);
    previous = match;
  });

  // One small native scroll-linked movement; avoid a permanent frame loop.
  const camera = document.querySelector('.camera');
  if (typeof ScrollTimeline === 'function' && typeof CSS.percent === 'function') {
    let move;
    function setMotion() {
      move?.cancel();
      if (reduce.matches) return;
      const end = camera.parentNode.offsetHeight;
      move = camera.animate([{translate: '0px 0px'}, {translate: '0px 12%'}], {
        timeline: new ScrollTimeline({source: document.scrollingElement}),
        fill: 'both',
        rangeStart: '0px',
        rangeEnd: end + 'px',
      });
    }
    setMotion();
    reduce.addEventListener('change', setMotion);
    new ResizeObserver(setMotion).observe(camera.parentNode);
  }
})();
