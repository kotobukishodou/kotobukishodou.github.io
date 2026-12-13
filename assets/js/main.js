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
    var href = new URL(link.href).pathname;
    var isCurrent =
      href === path ||
      (href === "/" && path === "/index.html") ||
      (href === "/blog/" && path.indexOf("/blog/") === 0);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    }
  });
  // ブログ一覧のページ分け（5件ごと）
  var pagination = document.querySelector("[data-blog-pagination]");
  var blogCards = document.querySelectorAll(".blog-list .blog-card");
  if (pagination && blogCards.length > 5) {
    var postsPerPage = 5;
    var totalPages = Math.ceil(blogCards.length / postsPerPage);
    var currentPage = parseInt(
      new URLSearchParams(window.location.search).get("page"),
      10
    );
    if (isNaN(currentPage) || currentPage < 1) currentPage = 1;
    if (currentPage > totalPages) currentPage = totalPages;

    var showPage = function (page, updateUrl) {
      currentPage = page;
      blogCards.forEach(function (card, index) {
        var start = (page - 1) * postsPerPage;
        card.hidden = index < start || index >= start + postsPerPage;
      });

      pagination.innerHTML = "";
      var addButton = function (label, targetPage, disabled, isCurrent) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.disabled = disabled;
        if (isCurrent) button.setAttribute("aria-current", "page");
        button.addEventListener("click", function () {
          showPage(targetPage, true);
          document
            .querySelector(".blog-list")
            .scrollIntoView({ behavior: "smooth", block: "start" });
        });
        pagination.appendChild(button);
      };

      addButton("前へ", page - 1, page === 1, false);
      for (var i = 1; i <= totalPages; i++) {
        addButton(String(i), i, false, i === page);
      }
      addButton("次へ", page + 1, page === totalPages, false);
      pagination.hidden = false;

      if (updateUrl) {
        var url = new URL(window.location.href);
        if (page === 1) {
          url.searchParams.delete("page");
        } else {
          url.searchParams.set("page", String(page));
        }
        window.history.pushState(null, "", url);
      }
    };

    showPage(currentPage, false);
    window.addEventListener("popstate", function () {
      var page = parseInt(
        new URLSearchParams(window.location.search).get("page"),
        10
      );
      if (isNaN(page) || page < 1) page = 1;
      if (page > totalPages) page = totalPages;
      showPage(page, false);
    });
  }

})();
