// copy.js: puts a [copy] button above each code block on blog posts.
// Loaded from the site's own files, so the Content-Security-Policy allows it.
document.querySelectorAll(".highlight").forEach((block) => {
  const code = block.querySelector("code");
  if (!code || !navigator.clipboard) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "copy";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.innerText);
      button.textContent = "copied";
    } catch {
      button.textContent = "copy failed";
    }
    setTimeout(() => { button.textContent = "copy"; }, 2000);
  });
  block.prepend(button);
});
