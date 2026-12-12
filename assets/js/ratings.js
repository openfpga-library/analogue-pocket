// Community star ratings and player counts from the openFPGA cores service
// (https://github.com/mattpannella/openfpga-cores). Fills in the gallery cards
// and list rows that carry data-core-id, and sets data-rating, data-ratings and
// data-players for script.js to sort by.
(function () {
  const API = document.currentScript?.dataset.api;
  if (!API) return;

  const QUESTION = 'rating';
  const STARS = 5;
  const RATING_SORTS = ['rating', 'platform_rating', 'players'];

  const counts = {};   // core id -> { '1': n, ... '5': n }
  const players = {};  // core id -> { players, share }
  let mine = {};       // 'core id|rating' -> '1'..'5'
  let canVote = false;
  const messages = {};

  const getJson = (path, cache) => fetch(API + path, { cache: cache }).then(function (response) {
    if (!response.ok) throw new Error(path + ' answered ' + response.status);
    return response.json();
  }).then(r => r.data);

  const summary = function (coreId) {
    const c = counts[coreId] || {};
    let n = 0, sum = 0;
    for (let star = 1; star <= STARS; star++) {
      const count = Number(c[star]) || 0;
      n += count;
      sum += count * star;
    }
    return { n: n, score: n ? Math.round(sum / n * 10) / 10 : null };
  };

  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

  const el = function (tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const scoreBadge = function (s) {
    const badge = el('span', 'badge text-bg-warning core-score-badge');
    badge.title = 'Average of ' + plural(s.n, 'rating');
    badge.append(el('i', 'bi bi-star-fill'), ' ' + s.score.toFixed(1) + ' ', el('span', 'fw-normal', '(' + s.n + ')'));
    return badge;
  };

  const starButtons = function (coreId) {
    const chosen = Number(mine[coreId + '|' + QUESTION]) || 0;
    const group = el('div', 'core-stars d-inline-flex');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Rate this core');
    for (let star = 1; star <= STARS; star++) {
      const button = el('button', 'btn core-star' + (star <= chosen ? ' on' : ''));
      const label = plural(star, 'star');
      button.type = 'button';
      button.dataset.choice = String(star);
      button.title = label;
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(star === chosen));
      button.append(el('i', 'bi bi-star-fill'));
      group.append(button);
    }
    return group;
  };

  const playerCount = function (coreId) {
    const p = players[coreId];
    if (!p) return null;
    const span = el('span', 'small text-body-secondary text-nowrap');
    span.title = Math.round(p.share * 100) + '% of this platform\'s players last used this core (past 90 days)';
    span.append(el('i', 'bi bi-people me-1'), String(p.players));
    return span;
  };

  const render = function (item) {
    const coreId = item.dataset.coreId;
    const s = summary(coreId);
    const p = players[coreId];

    if (s.score === null) delete item.dataset.rating;
    else item.dataset.rating = s.score;
    item.dataset.ratings = s.n;
    item.dataset.players = p ? p.players : 0;

    const score = item.querySelector('.core-score');
    const rating = item.querySelector('.core-rating');
    const playersCell = item.querySelector('.core-players');

    // List row
    if (playersCell) {
      score.textContent = s.score === null ? '' : s.score.toFixed(1) + ' (' + s.n + ')';
      playersCell.textContent = p ? p.players : '';
      return;
    }

    // Gallery card
    score?.replaceChildren(...(s.score === null ? [] : [scoreBadge(s)]));
    if (!rating) return;
    const row = el('div', 'd-flex align-items-center justify-content-between gap-2 mt-2');
    if (canVote) row.append(starButtons(coreId));
    const count = playerCount(coreId);
    if (count) row.append(count);
    const parts = row.childNodes.length ? [row] : [];
    if (messages[coreId]) parts.push(el('div', 'small text-danger', messages[coreId]));
    rating.replaceChildren(...parts);
  };

  const renderCore = (coreId) => document.querySelectorAll('[data-core-id="' + CSS.escape(coreId) + '"]').forEach(render);

  const vote = async function (button) {
    const coreId = button.closest('[data-core-id]').dataset.coreId;
    const key = coreId + '|' + QUESTION;
    const previous = mine[key] || '';
    const choice = button.dataset.choice;
    const next = previous === choice ? '' : choice;  // tapping your own rating withdraws it

    button.parentElement.querySelectorAll('button').forEach(b => { b.disabled = true; });
    try {
      const response = await fetch(API + '/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ core_id: coreId, question: QUESTION, choice: next }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || 'the rating service answered ' + response.status);
      }
      const c = (counts[coreId] ||= {});
      if (previous) c[previous] = Math.max(0, (c[previous] || 0) - 1);
      if (next) c[next] = (c[next] || 0) + 1;
      if (next) mine[key] = next;
      else delete mine[key];
      delete messages[coreId];
    } catch (e) {
      messages[coreId] = 'Couldn\'t save your rating: ' + e.message;
    }
    renderCore(coreId);
  };

  document.getElementById('gallery-cores')?.addEventListener('click', function (e) {
    const button = e.target.closest('button.core-star');
    if (button) vote(button);
  });

  Promise.all([
    getJson('/ratings/scores', 'no-cache').catch(() => ({})),
    getJson('/usage/cores').catch(() => ({})),
    getJson('/ratings/mine', 'no-store').then(r => { canVote = true; return r; }, () => ({})),
  ]).then(function ([scores, usage, own]) {
    for (const [coreId, entry] of Object.entries(scores))
      counts[coreId] = Object.assign({}, entry.questions?.[QUESTION]);
    Object.assign(players, usage);
    mine = own;

    document.querySelectorAll('[data-core-id]').forEach(render);

    // Re-run the sort if it depends on what just arrived.
    const sort = document.getElementById('sort');
    if (sort && RATING_SORTS.includes(sort.value))
      sort.dispatchEvent(new Event('change'));
  });
})();
