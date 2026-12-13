/* «وضع الكتاب»: إذا فُتحت الصفحة داخل إطار في الكتاب الإلكتروني تصغر البطاقات ويظهر زر لإخفائها حتى يبقى المشهد للّمس */
(function () {
  var inb = false;
  try { inb = window.self !== window.top; } catch (e) { inb = true; }
  if (/[?&]inbook=1/.test(location.search)) inb = true;
  if (!inb) return;
  document.documentElement.className += " inbook";
  function setup() {
    var c = document.getElementById("card"); if (!c) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "mini"; b.setAttribute("aria-label", "تصغير البطاقة"); b.textContent = "−";
    function mini(on) { if (on) c.classList.add("min"); else c.classList.remove("min"); b.textContent = on ? "+" : "−"; }
    b.addEventListener("click", function (e) { e.stopPropagation(); mini(!c.classList.contains("min")); });
    c.insertBefore(b, c.firstChild);
    c.addEventListener("click", function () { if (c.classList.contains("min")) mini(false); });
    var t = document.getElementById("cTitle");
    if (t && window.MutationObserver) new MutationObserver(function () { mini(false); }).observe(t, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
