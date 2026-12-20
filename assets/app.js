(function () {
  "use strict";

  // Menu mobile
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  // Tandai menu aktif berdasarkan nama file halaman
  var file = location.pathname.split("/").pop() || "index.html";
  if (file.indexOf(".") === -1) file += ".html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    var target = a.getAttribute("href");
    if (target === file || (file === "" && target === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  // Tahun di footer
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Estimasi waktu baca + progress bar (halaman artikel)
  var article = document.querySelector(".article");
  if (article) {
    var words = (article.innerText || "").trim().split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 200));
    var out = document.getElementById("read-time");
    if (out) out.textContent = mins + " menit baca · " + words + " kata";

    var bar = document.querySelector(".progress");
    if (bar) {
      var update = function () {
        var h = document.documentElement;
        var total = h.scrollHeight - h.clientHeight;
        var pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
        bar.style.width = pct + "%";
      };
      window.addEventListener("scroll", update, { passive: true });
      update();
    }
  }
})();
