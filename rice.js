// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Read More / Read Less
document.querySelectorAll(".read-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const moreText = btn.previousElementSibling.querySelector(".readmore");
    const isHidden = window.getComputedStyle(moreText).display === "none";

    if (isHidden) {
      moreText.style.display = "inline";
      btn.textContent = "Read Less";
    } else {
      moreText.style.display = "none";
      btn.textContent = "Read More";
    }
  });
});
