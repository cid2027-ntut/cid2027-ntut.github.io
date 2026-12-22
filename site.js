const pages = [
  ["about", "關於大會", "About"],
  ["call-for-papers", "徵稿資訊", "Call for Papers"],
  ["speakers", "講者與工作坊", "Speakers & Workshop"],
  ["program", "大會議程", "Program"],
  ["venue", "場地與無障礙", "Venue & Access"],
  ["registration", "報名註冊", "Registration"]
];
const current = document.body.dataset.page || "home";
const isModernShell = current === "home" || current === "call-for-papers";
const navItems = isModernShell
  ? `<span class="home-nav-links"><a href="news.html" data-zh="最新消息" data-en="News">最新消息</a><a href="program.html" data-zh="大會議程" data-en="Program">大會議程</a><a href="speakers.html" data-zh="主題演講" data-en="Keynote">主題演講</a><a href="call-for-papers.html" ${current === "call-for-papers" ? 'aria-current="page"' : ""} data-zh="報名與投稿須知" data-en="Submission">報名與投稿須知</a></span>`
  : pages.map(([slug, zh, en]) => `<a href="${slug}.html" ${current === slug ? 'aria-current="page"' : ""} data-zh="${zh}" data-en="${en}">${zh}</a>`).join("");
const languageButton = `<button class="lang-btn" id="lang-toggle" type="button" aria-label="切換語言" aria-pressed="false">${current === "home" ? "繁中" : "EN"}</button>`;
const homeSubmitButton = isModernShell
  ? `<a class="home-submit-cta" href="call-for-papers.html" data-zh="我要投稿" data-en="Submit">我要投稿</a>`
  : "";
const wordmark = `<a class="wordmark header-brand-link${isModernShell ? " home-wordmark home-header-logo-link" : ""}" href="index.html" aria-label="CID2027 大會首頁"><img class="header-event-logo${isModernShell ? " home-institute-logo" : ""}" src="assets/cid2027-mark.png" alt="CID2027 大會 Logo"><span class="header-brand-divider home-brand-divider" aria-hidden="true"></span><span class="header-brand-event home-brand-event">CID2027</span></a>`;
const wordmarkMarkup = wordmark;
const header = `
  <a class="skip-link" href="#main">跳至主要內容</a>
  <header class="site-header ${isModernShell ? "home-header" : ""}"><div class="shell header-inner">
    ${wordmarkMarkup}
    <nav class="main-nav" id="main-nav" aria-label="主選單">${navItems}${isModernShell ? languageButton + homeSubmitButton : ""}</nav>
    <div class="header-tools">
      ${isModernShell ? "" : languageButton}
      <button class="menu-btn" id="menu-toggle" type="button" aria-label="開啟選單" aria-expanded="false" aria-controls="main-nav"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
    </div>
  </div></header>`;
const globalFooter = `
  <footer class="site-footer"><div class="shell">
    <div class="footer-top"><div class="footer-brand">
      <div class="wordmark"><span class="mark-placeholder" aria-hidden="true">LOGO</span><span>共生迭代．典範移轉<small>2027 CID 32ND INTERNATIONAL DESIGN SYMPOSIUM</small></span></div>
      <p>2027 中華民國設計學會第 32 屆國際設計學術研討會暨設計工作坊</p>
      <div class="footer-units" aria-label="主辦、協辦與指導單位">
        <div class="footer-unit"><span data-zh="主辦單位" data-en="Organized by">主辦單位</span><a class="official-logo-link footer-org-logo-link" href="https://www.cid.org.tw/" target="_blank" rel="noopener noreferrer"><img class="footer-org-logo" src="assets/cid-logo.png" alt="中華民國設計學會 Chinese Institute of Design"></a></div>
        <div class="footer-unit"><span data-zh="協辦單位" data-en="Co-organized by">協辦單位</span><strong data-zh="臺北科技大學設計學院" data-en="College of Design, Taipei Tech">臺北科技大學設計學院</strong><small>College of Design, Taipei Tech</small></div>
        <div class="footer-unit"><span data-zh="指導單位" data-en="Supervised by">指導單位</span><strong data-zh="國家科學及技術委員會" data-en="National Science and Technology Council">國家科學及技術委員會</strong><small>National Science and Technology Council</small></div>
      </div>
    </div><nav class="footer-links" aria-label="頁尾導覽">
      <a href="call-for-papers.html" data-zh="徵稿資訊" data-en="Call for Papers">徵稿資訊</a><a href="program.html" data-zh="大會議程" data-en="Program">大會議程</a><a href="venue.html" data-zh="無障礙資訊" data-en="Accessibility">無障礙資訊</a><a href="registration.html" data-zh="聯絡與報名" data-en="Contact & Registration">聯絡與報名</a><a href="#" data-notice="歷屆研討會連結待提供。" data-zh="歷屆研討會" data-en="Past Symposia">歷屆研討會</a><a href="#" data-notice="純文字導覽指引將於正式版補上。" data-zh="純文字導覽指引" data-en="Text Navigation Guide">純文字導覽指引</a>
    </nav></div>
    <div class="footer-bottom"><span>© 2027 CID 32nd International Design Symposium</span><span>此為網站原型｜識別、圖片、聯絡方式與外部連結待確認</span></div>
    </div></footer>`;
const homeFooter = `
  <footer class="site-footer home-site-footer"><div class="shell">
    <div class="home-footer-units" aria-label="大會相關單位">
      <div class="home-footer-unit"><small class="home-footer-label" data-zh="主辦單位" data-en="Organizer">主辦單位</small><div class="home-footer-body home-footer-organizer"><a class="official-logo-link home-footer-logo-link home-footer-logo-link-cid" href="https://www.cid.org.tw/" target="_blank" rel="noopener noreferrer"><img class="home-footer-org-logo" src="assets/cid-logo.png" alt="中華民國設計學會 Chinese Institute of Design"></a></div></div>
      <div class="home-footer-unit"><small class="home-footer-label" data-zh="協辦單位" data-en="Co-organized by">協辦單位</small><div class="home-footer-body home-footer-body-co"><a class="official-logo-link home-footer-logo-link home-footer-logo-link-ntut" href="https://www.ntut.edu.tw/" target="_blank" rel="noopener noreferrer"><img class="home-footer-ntut-logo" src="assets/ntut-logo.png" alt="國立臺北科技大學 National Taipei University of Technology"></a><a class="official-logo-link home-footer-logo-link home-footer-logo-link-college" href="https://dc.ntut.edu.tw/" target="_blank" rel="noopener noreferrer"><img class="home-footer-college-logo" src="assets/ntut-college-logo.png" alt="國立臺北科技大學設計學院 National Taipei University of Technology College of Design"></a></div></div>
      <div class="home-footer-unit"><small class="home-footer-label" data-zh="指導單位" data-en="Supervised by">指導單位</small><div class="home-footer-body"><a class="official-logo-link home-footer-logo-link home-footer-logo-link-nstc" href="https://www.nstc.gov.tw/?l=ch" target="_blank" rel="noopener noreferrer"><img class="home-footer-nstc-logo" src="assets/nstc-logo.png" alt="國家科學及技術委員會 National Science and Technology Council"></a></div></div>
    </div>
    <div class="home-footer-meta">
      <p class="home-footer-copyright"><span data-zh="2027© CID2027 中華民國設計學會" data-en="2027© Chinese Institute of Design 32nd International Design Symposium | TAIPEI TECH College of Design | All Rights Reserved">2027© CID2027 中華民國設計學會</span> <br class="home-footer-mobile-break"> <span data-zh="第 32 屆學術研究成果研討會–" data-en="32nd Academic Research Symposium –">第 32 屆學術研究成果研討會–</span> <br class="home-footer-mobile-break"> <span data-zh="臺北科技大學設計學院" data-en="Department of Design, National Taipei University of Technology">臺北科技大學設計學院</span> <br class="home-footer-mobile-break"> <span data-zh="All Rights Reserved" data-en="All Rights Reserved">All Rights Reserved</span></p>
      <p class="home-footer-contact"><span data-zh="聯絡方式： " data-en="Contact us： ">聯絡方式： </span><a href="mailto:cid20270522@gmail.com">cid20270522@gmail.com</a></p>
    </div>
  </div></footer>`;
document.querySelector("#site-header").innerHTML = header;
document.querySelector("#site-footer").innerHTML = isModernShell ? homeFooter : globalFooter;
const languageKey = "cid2027_lang";
let activeLanguage = window.CID2027_INITIAL_LANG || (current === "home" ? "en" : "zh");
function applyLanguage(language) {
  activeLanguage = language === "en" ? "en" : "zh";
  const isEnglish = activeLanguage === "en";
  document.body.classList.toggle("english", isEnglish);
  document.documentElement.lang = isEnglish ? "en" : "zh-Hant";
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.setAttribute("aria-pressed", String(isEnglish));
    button.textContent = isEnglish ? "繁中" : "EN";
  });
  document.querySelectorAll("[data-zh][data-en]").forEach((el) => {
    el.textContent = isEnglish ? el.dataset.en : el.dataset.zh;
  });
}
applyLanguage(activeLanguage);
if (document.documentElement.dataset.cidLangPending) {
  delete document.documentElement.dataset.cidLangPending;
  document.documentElement.style.visibility = "";
}
const linkIsAvailable = (link) => {
  const href = link.getAttribute("href")?.trim() || "";
  return /^mailto:/i.test(href)
    || link.classList.contains("home-submit-cta")
    || link.classList.contains("official-logo-link")
    || link.classList.contains("skip-link")
    || link.closest(".home-guide-cards-grid")
    || (link.closest(".news-page, .news-detail-page") && /^(?:\.\/)?(?:news\.html|news-detail\.html|call-for-papers\.html)(?:[?#].*)?$/i.test(href))
    || (link.closest(".news-detail-body") && /^(?:https?:\/\/|mailto:|tel:)/i.test(href))
    || (link.closest(".submission-page") && link.classList.contains("submission-external-link") && /^https:\/\/www\.cid\.org\.tw\/?$/i.test(href))
    || /^#[A-Za-z][\w:.-]*$/.test(href)
    || href === "/"
    || /^(?:\.\/)?index\.html(?:[?#].*)?$/i.test(href);
};
document.querySelectorAll("a[href]").forEach((link) => {
  if (isModernShell && link.closest("#main-nav")) return;
  if (linkIsAvailable(link)) return;
  link.dataset.disabledHref = link.getAttribute("href");
  link.removeAttribute("href");
  link.classList.add("link-disabled");
  link.setAttribute("role", "link");
  link.setAttribute("aria-disabled", "true");
  link.setAttribute("tabindex", "0");
  link.title = link.title || "此連結目前暫停使用";
  link.addEventListener("click", (event) => event.preventDefault());
  link.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
  });
});
const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
document.querySelectorAll("[data-notice]").forEach((el) => {
  if (el.classList.contains("link-disabled")) return;
  el.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(el.dataset.notice);
  });
});
const menuButton = document.querySelector("#menu-toggle");
menuButton.addEventListener("click", () => {
  const nav = document.querySelector("#main-nav");
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "關閉選單" : "開啟選單");
});
document.querySelectorAll("#main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector("#main-nav").classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "開啟選單");
}));
document.querySelectorAll(".lang-btn").forEach((button) => button.addEventListener("click", () => {
  const nextLanguage = activeLanguage === "en" ? "zh" : "en";
  try { window.localStorage.setItem(languageKey, nextLanguage); } catch (_) {}
  applyLanguage(nextLanguage);
  const active = nextLanguage === "en";
  showToast(active ? "English preview; some prototype labels may remain in Chinese." : "已切換為繁體中文預覽。英文資料依新內容整理。");
}));
