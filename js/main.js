// NORMLY – menu, fotogalerij, filters en meldingen
(function () {
  // Menu op mobiel
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("hoofdmenu");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // Fotogalerij op de productpagina
  var main = document.querySelector(".main-img");
  var thumbs = document.querySelectorAll(".thumb");
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      main.src = img.getAttribute("src");
      main.alt = btn.getAttribute("data-alt");
      main.classList.toggle("cover", img.classList.contains("cover"));
      thumbs.forEach(function (b) { b.setAttribute("aria-current", "false"); });
      btn.setAttribute("aria-current", "true");
    });
  });

  // Filters en sorteren op de categoriepagina
  var grid = document.querySelector("[data-products]");
  if (grid) {
    var items = Array.prototype.slice.call(grid.querySelectorAll("[data-price]"));
    var prijs = document.getElementById("f-prijs");
    var cadeau = document.getElementById("f-cadeau");
    var sort = document.getElementById("f-sort");
    var count = document.querySelector(".count");
    var empty = document.querySelector(".empty");

    var hash = window.location.hash.replace("#", "");
    if (hash && cadeau && cadeau.querySelector('option[value="' + hash + '"]')) cadeau.value = hash;

    var apply = function () {
      var p = prijs ? prijs.value : "alle";
      var c = cadeau ? cadeau.value : "alle";
      var visible = items.filter(function (el) {
        var price = parseFloat(el.getAttribute("data-price"));
        var tags = el.getAttribute("data-tags") || "";
        var okP = p === "alle" || (p === "tot25" && price < 25) || (p === "25-40" && price >= 25 && price <= 40) || (p === "vanaf40" && price > 40);
        var okC = c === "alle" || tags.split(" ").indexOf(c) !== -1;
        el.hidden = !(okP && okC);
        return okP && okC;
      });
      var s = sort ? sort.value : "populair";
      var sorted = items.slice().sort(function (a, b) {
        if (s === "prijs-op") return a.getAttribute("data-price") - b.getAttribute("data-price");
        if (s === "prijs-af") return b.getAttribute("data-price") - a.getAttribute("data-price");
        if (s === "nieuw") return b.getAttribute("data-new") - a.getAttribute("data-new");
        return a.getAttribute("data-order") - b.getAttribute("data-order");
      });
      sorted.forEach(function (el) { grid.appendChild(el); });
      if (count) count.textContent = visible.length + (visible.length === 1 ? " product" : " producten");
      if (empty) empty.hidden = visible.length !== 0;
    };
    [prijs, cadeau, sort].forEach(function (el) { if (el) el.addEventListener("change", apply); });
    apply();
  }

  // Bestellen kan nog niet: duidelijke melding in plaats van een knop die niets doet
  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var note = document.getElementById(btn.getAttribute("data-buy"));
      if (note) note.textContent = "Online bestellen kan binnenkort. Vragen of nu al bestellen? Mail naar R-s-handelsonderneming@hotmail.com.";
    });
  });

  // Nieuwsbrief: nog niet gekoppeld
  var nb = document.querySelector(".newsletter form");
  if (nb) {
    nb.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = nb.parentNode.querySelector(".form-note");
      if (note) note.textContent = "Aanmelden kan binnenkort. Bedankt voor je interesse.";
    });
  }
})();
