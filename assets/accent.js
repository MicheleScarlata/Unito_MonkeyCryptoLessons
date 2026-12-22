/* Monkey Crypto Lessons: accent-colour switcher (blue / red / green).
   Inlined into every page by .github/scripts/inject_accent.py after `myst build --html`.
   Stores the choice in localStorage and sets <html data-accent="...">; colours live in assets/theme.css. */
(function () {
  // Remove our own <script> tag right away: React hydrates the whole document and
  // would report a mismatch (error #418) for an element it did not render.
  if (document.currentScript) document.currentScript.remove();

  var KEY = "mcl-accent";
  var ORDER = ["blue", "red", "green"];
  var LABEL = { blue: "Blue", red: "Red", green: "Green" };

  function current() {
    try { var v = localStorage.getItem(KEY); if (ORDER.indexOf(v) >= 0) return v; } catch (e) {}
    return "blue";
  }

  function apply() {
    var a = current(), html = document.documentElement;
    if (html.getAttribute("data-accent") !== a) html.setAttribute("data-accent", a);
    var b = document.getElementById("mcl-accent-button");
    if (b) {
      var next = ORDER[(ORDER.indexOf(a) + 1) % ORDER.length];
      var t = "Accent colour: " + LABEL[a] + " (click for " + LABEL[next] + ")";
      if (b.title !== t) { b.title = t; b.setAttribute("aria-label", t); }
    }
  }

  function ensureButton() {
    if (document.getElementById("mcl-accent-button")) return;
    var themeBtn = document.querySelector(".myst-theme-button");
    if (!themeBtn || !themeBtn.parentNode) return;
    // Wait until React has hydrated the top bar (it tags its nodes with __reactFiber…):
    // adding our button earlier would make the server HTML and React's render differ.
    if (!Object.keys(themeBtn).some(function (k) { return k.indexOf("__reactFiber") === 0; })) {
      setTimeout(ensureButton, 50);
      return;
    }
    var b = document.createElement("button");
    b.id = "mcl-accent-button";
    b.type = "button";
    b.className = "mcl-accent-button";
    b.appendChild(document.createElement("span"));
    b.addEventListener("click", function () {
      var next = ORDER[(ORDER.indexOf(current()) + 1) % ORDER.length];
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply();
    });
    themeBtn.parentNode.insertBefore(b, themeBtn);
    apply();
  }

  apply(); // before first paint: no flash of the wrong colour
  // The site is a single-page app: re-apply after navigation / re-renders
  new MutationObserver(function () { apply(); ensureButton(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-accent", "class"], childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensureButton);
  else ensureButton();
})();
