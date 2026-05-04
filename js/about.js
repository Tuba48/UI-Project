function revealCards() {
  let elements = document.querySelectorAll(".reveal");

  elements.forEach(function(el) {
    let position = el.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}
window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);