window.addEventListener("scroll", function () {
  if (window.scrollY < 400) {
    let scale = 1 + window.scrollY * 0.001;
    document.querySelector(".hero-section").style.setProperty("--bg-scale", scale);
  }
});