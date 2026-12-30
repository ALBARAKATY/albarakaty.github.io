/* One switch for every project: "today" and "my proposal", or the three systems. */
var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
document.querySelectorAll('.sw').forEach(function (box) {
  var buttons = box.querySelectorAll('.switch button');
  var note = box.querySelector('figcaption');
  var timer, watcher;
  function set(button) {
    box.dataset.at = button.dataset.to;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    note.textContent = button.dataset.note;
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      clearTimeout(timer);
      if (watcher) watcher.disconnect();
      box.dataset.live = '';
      set(button);
    });
  });
  function play(i, wait) {
    timer = setTimeout(function () {
      watcher.disconnect();
      set(buttons[i]);
      if (buttons[i + 1]) play(i + 1, 8200);
    }, wait);
  }
  /* The change plays once by itself as soon as the drawing is on screen, unless the visitor asked for less motion. */
  if ('auto' in box.dataset && !calm) {
    watcher = new IntersectionObserver(function (entries) {
      clearTimeout(timer);
      if (entries[0].intersectionRatio < 0.6) return;
      box.dataset.live = '';
      play(1, 2600);
    }, { threshold: [0, 0.6] });
    watcher.observe(box);
  }
});
/* Drawings without a switch play once when they come on screen. */
if (!calm) document.querySelectorAll('.play').forEach(function (box) {
  new IntersectionObserver(function (entries, watcher) {
    if (entries[0].intersectionRatio < 0.5) return;
    watcher.disconnect();
    box.dataset.live = '';
  }, { threshold: [0, 0.5] }).observe(box);
});
