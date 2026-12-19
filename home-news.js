(() => {
  const mount = document.querySelector("#home-news-list");
  const records = window.CID_NEWS_DATA;
  if (!mount || !Array.isArray(records)) return;

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  mount.innerHTML = records.slice(0, 3).map((item) => {
    const id = encodeURIComponent(item.id);
    const date = escapeHTML(item.dateLabel || item.date);
    const summaryZh = escapeHTML(item.summary?.zh || "");
    const summaryEn = escapeHTML(item.summary?.en || "");
    return `<a class="news-row home-news-row" data-news-id="${escapeHTML(item.id)}" href="news-detail.html?id=${id}">
      <time class="news-date" datetime="${escapeHTML(item.date)}">${date}</time>
      <div class="news-copy"><p data-zh="${summaryZh}" data-en="${summaryEn}">${summaryZh}</p></div>
      <span class="news-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
    </a>`;
  }).join("");
})();
