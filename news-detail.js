(() => {
  const card = document.querySelector("#news-detail-card");
  const records = window.CID_NEWS_DATA;
  if (!card || !Array.isArray(records)) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const allowedHref = (href) => /^(?:https?:\/\/|mailto:|tel:)/i.test(href)
    || /^(?:\.\/)?(?:news\.html|news-detail\.html|call-for-papers\.html)(?:[?#].*)?$/i.test(href);

  const renderParts = (parts = []) => parts.map((part) => {
    const text = escapeHTML(part.text || "");
    const href = String(part.href || "").trim();
    if (!href || !allowedHref(href)) return text;
    const external = /^https?:\/\//i.test(href);
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeHTML(href)}"${target}>${text}</a>`;
  }).join("");

  const renderBlocks = (blocks = []) => blocks.map((block) => {
    if (block.type === "ul" || block.type === "list") {
      const items = (block.items || []).map((item) => `<li>${renderParts(item)}</li>`).join("");
      return `<ul>${items}</ul>`;
    }
    return `<p>${renderParts(block.parts || [])}</p>`;
  }).join("");

  const returnLink = `<a class="news-detail-return-button" href="news.html" data-zh="返回最新消息" data-en="Back to News">返回最新消息</a>`;
  const id = new URLSearchParams(window.location.search).get("id");
  const item = records.find((record) => record.id === id);

  if (!item) {
    card.innerHTML = `<div class="news-detail-not-found">
      <h2 data-zh="找不到這則公告" data-en="Announcement not found">找不到這則公告</h2>
      <p data-zh="網址未包含有效的公告編號，請返回最新消息列表。" data-en="This link does not contain a valid announcement ID. Please return to the news list.">網址未包含有效的公告編號，請返回最新消息列表。</p>
      ${returnLink}
    </div>`;
    return;
  }

  card.innerHTML = `<time class="news-detail-date" datetime="${escapeHTML(item.date)}">
      <strong>${escapeHTML(item.dateLabel)}</strong>
    </time>
    <h2 class="news-detail-title" data-zh="${escapeHTML(item.title.zh)}" data-en="${escapeHTML(item.title.en)}">${escapeHTML(item.title.zh)}</h2>
    <div class="news-detail-body">
      <div class="news-detail-body-zh">${renderBlocks(item.body.zh)}</div>
      <div class="news-detail-body-en">${renderBlocks(item.body.en)}</div>
    </div>`;
})();
