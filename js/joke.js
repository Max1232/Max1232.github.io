// 404 page: show one joke at random. The first is shown already, for no-JS readers.
const jokes = document.querySelectorAll(".joke");
if (jokes.length) {
  jokes[0].hidden = true;
  jokes[Math.floor(Math.random() * jokes.length)].hidden = false;
}
