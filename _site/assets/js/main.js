// 寿書道教室 サイト共通スクリプト

(function () {
  "use strict";

  // モバイル用ナビゲーションの開閉
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".global-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "メニューを閉じる" : "メニューを開く"
      );
    };

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window
      .matchMedia("(min-width: 721px)")
      .addEventListener("change", function (event) {
        if (event.matches) {
          setOpen(false);
        }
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
