(() => {
  const mount = document.querySelector("#news-list");
  const records = window.CID_NEWS_DATA;
  if (!mount || !Array.isArray(records)) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  mount.innerHTML = records.map((item) => {
    const id = encodeURIComponent(item.id);
    return `<a class="news-row" data-news-id="${escapeHTML(item.id)}" href="news-detail.html?id=${id}">
      <time class="news-date" datetime="${escapeHTML(item.date)}">${escapeHTML(item.dateLabel)}</time>
      <div class="news-copy">
        <p data-zh="${escapeHTML(item.summary.zh)}" data-en="${escapeHTML(item.summary.en)}">${escapeHTML(item.summary.zh)}</p>
      </div>
      <span class="news-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
    </a>`;
  }).join("");
})();
