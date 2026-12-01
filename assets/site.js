// Idioma: ?lang=en|pt, depois a escolha guardada, depois o idioma do browser.
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = q || saved || ((navigator.language || "pt").toLowerCase().indexOf("pt") === 0 ? "pt" : "en");
  window.setLang = function (l) {
    document.documentElement.classList.toggle("en", l === "en");
    document.documentElement.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
  };
  setLang(lang === "en" ? "en" : "pt");

  // Confetes a cair no topo e link ativo na barra.
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.querySelector(".confetti");
    if (box && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var cols = ["#ff4f81", "#4aa3df", "#c6ff00", "#ffffff", "#ff7a34", "#3d2c6b"];
      for (var i = 0; i < 28; i++) {
        var c = document.createElement("i");
        c.style.left = Math.random() * 100 + "%";
        c.style.background = cols[i % cols.length];
        c.style.animationDuration = 6 + Math.random() * 7 + "s";
        c.style.animationDelay = -Math.random() * 12 + "s";
        box.appendChild(c);
      }
    }
    var page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("header nav a").forEach(function (a) {
      if (a.getAttribute("href") === page) a.classList.add("on");
    });
  });
})();
