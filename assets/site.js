/* =========================================================
   サイト共通：サイドナビ・上部バー・下部ナビ・フッター・仮の表紙
   ページを増やすとき → 新しい .html を作り、下の NAV に1行足す
   ========================================================= */
window.SITE = {
  title: "教養の麓-生物",
  author: "影山 継人・祥間 駕・田形 悠至",
  contact: "Itaru.write.to.read@gmail.com",
  // トップページの「about this book」の文章（自由に書き換えてよい）
  intro: "用語を覚えるための本ではなく、現象の流れを自分の言葉で説明できるようになるための参考書です。大学入試から大学院入試までを見据えて書いています。",
  // その下の小さな注意書き（不要になったら "" にすると消える）
  notice: "PDF は透かし入りの配布版です（2026年12月21日版）。各冊のページの read で、見開きの画像でも読めます。"
};

window.NAV = [
  { href: "index.html", label: "shelf", jp: "本棚" },
  { href: "about.html", label: "about", jp: "概要" },
  { href: "references.html", label: "references", jp: "参考文献" }
  // 例：{ href: "news.html", label: "news", jp: "お知らせ" }
];

(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.esc = esc;

  /* 仮の表紙：章番号から左右対称のドット模様を作る（赤いドットを1つだけ置く） */
  window.placeholderCover = function (n) {
    let seed = n * 7919 + 104729;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const cols = 9, rows = 9, half = Math.ceil(cols / 2), step = 10, r = 3.4, ox = 20, oy = 22;
    let dots = "", lit = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < half; x++) {
      if (rnd() > 0.5) {
        lit.push([x, y]);
        dots += `<circle cx="${ox + x * step}" cy="${oy + y * step}" r="${r}"/>`;
        if (x !== cols - 1 - x) dots += `<circle cx="${ox + (cols - 1 - x) * step}" cy="${oy + y * step}" r="${r}"/>`;
      }
    }
    const red = lit.length ? lit[Math.floor(rnd() * lit.length)] : [4, 4];
    return `<svg viewBox="0 0 120 160" class="ph" role="img" aria-label="第${n}章の仮の表紙">
      <g class="ph-dot">${dots}</g>
      <circle class="ph-acc" cx="${ox + red[0] * step}" cy="${oy + red[1] * step}" r="${r + 0.6}"/>
      <text x="60" y="146" text-anchor="middle" class="ph-no">${String(n).padStart(2, "0")}</text>
    </svg>`;
  };

  window.coverHTML = function (b) {
    return b.cover ? `<img src="${esc(b.cover)}" alt="${esc(b.title)} の表紙" loading="lazy">` : placeholderCover(b.n);
  };

  /* ページの <main> をアプリの枠で包む */
  const here = location.pathname.split("/").pop() || "index.html";
  const items = cls => NAV.map((i, k) => `<a class="nav-item${i.href === here ? " active" : ""}" href="${esc(i.href)}"${i.href === here ? ' aria-current="page"' : ""}>
      <span class="idx">${String(k + 1).padStart(2, "0")}</span><span class="lbl">${esc(i.label)}</span><span class="jp">${esc(i.jp)}</span></a>`).join("");
  const brand = `<a class="brand" href="index.html"><span class="glyph" aria-hidden="true"></span><span class="name">${esc(SITE.title)}</span></a>`;

  const main = document.querySelector("main");
  main.classList.add("main");
  main.insertAdjacentHTML("beforeend", `<footer class="site-footer">
      <p>© ${new Date().getFullYear()} ${esc(SITE.author)}　無断での転載・複製・再配布、AIの学習への利用を禁じます。</p>
      <p><a href="about.html">利用ルール</a></p></footer>`);

  const shell = document.createElement("div");
  shell.className = "app-shell";
  shell.innerHTML = `<aside class="sidenav"><div class="side-top">${brand}<button class="side-toggle" type="button" aria-label="メニューをたたむ" title="メニューをたたむ／ひらく"><span aria-hidden="true">‹</span></button></div><nav>${items()}</nav><div class="side-foot">biology ／ 15 books + 4</div></aside>
    <div class="content-col"><header class="topbar">${brand}<span class="mono-up">15 + 4 books</span></header></div>`;
  main.parentNode.insertBefore(shell, main);
  shell.querySelector(".content-col").appendChild(main);
  /* 左のメニューをたたむ（開け閉めは次に来たときも覚えておく） */
  const KEY = "sidenav-collapsed";
  const setCollapsed = on => {
    shell.classList.toggle("nav-collapsed", on);
    const t = shell.querySelector(".side-toggle");
    t.setAttribute("aria-label", on ? "メニューをひらく" : "メニューをたたむ");
    t.setAttribute("aria-expanded", String(!on));
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
  };
  let saved = false; try { saved = localStorage.getItem(KEY) === "1"; } catch (e) {}
  setCollapsed(saved);
  shell.querySelector(".side-toggle").addEventListener("click", () => setCollapsed(!shell.classList.contains("nav-collapsed")));
  document.body.insertAdjacentHTML("beforeend", `<nav class="bottomnav">${items()}</nav>`);
})();
