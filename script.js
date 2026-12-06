/* Minimal dark index: hover/focus/click an item to show its detail. */
(function () {
  "use strict";

  var items = Array.prototype.slice.call(document.querySelectorAll(".item"));
  var pane = document.getElementById("detail");
  var hint = document.querySelector(".hint");

  function show(item) {
    var source = document.getElementById(item.dataset.detail);
    if (!source) return;

    items.forEach(function (other) {
      var active = other === item;
      other.classList.toggle("is-active", active);
      if (active) other.setAttribute("aria-current", "true");
      else other.removeAttribute("aria-current");
    });

    pane.innerHTML = source.innerHTML;
    pane.style.animation = "none";
    void pane.offsetWidth;
    pane.style.animation = "";
    if (hint) hint.style.display = "none";
  }

  items.forEach(function (item) {
    item.addEventListener("mouseenter", function () { show(item); });
    item.addEventListener("focus", function () { show(item); });
    item.addEventListener("click", function () {
      show(item);
      if (window.innerWidth <= 620) {
        document.querySelector(".detail-pane").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if (items.length) show(items[0]);
})();
