// 寿書道教室 サイト共通スクリプト

(function () {
  "use strict";

  // モバイル用ナビゲーションの開閉
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".global-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // フッターの年表示
  var year = document.querySelector("[data-current-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // 現在のページのナビゲーションを強調
  var path = window.location.pathname;
  document.querySelectorAll(".global-nav a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var normalized = href.replace(/^\.\.\//, "").replace(/^\.\//, "");
    if (
      (normalized === "index.html" &&
        (path.endsWith("/") || path.endsWith("/index.html"))) ||
      (normalized !== "index.html" && path.endsWith("/" + normalized))
    ) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
