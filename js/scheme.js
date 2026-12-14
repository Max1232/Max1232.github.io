// Light/dark toggle. Loaded in <head> without defer, so a saved light choice
// applies before the first paint. Kept in a file, not inline, so the page's
// Content-Security-Policy can forbid all inline script.
(() => {
  const root = document.documentElement;
  if (localStorage.getItem("scheme") === "light") root.dataset.scheme = "light";
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".scheme-toggle");
    const label = () => btn.textContent = root.dataset.scheme === "light" ? "Dark mode" : "Light mode";
    btn.hidden = false; label();
    btn.onclick = () => {
      if (root.dataset.scheme === "light") { delete root.dataset.scheme; localStorage.removeItem("scheme"); }
      else { root.dataset.scheme = "light"; localStorage.setItem("scheme", "light"); }
      label();
    };
  });
})();
