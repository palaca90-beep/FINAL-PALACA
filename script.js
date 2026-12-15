// Small interactions for the portfolio. No external JavaScript libraries required.
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Update these values with your real public profile links and contact email.
const portfolioContact = {
  email: "palaca90gmail.com",
  github: "https://palaca90-beep.github.io/FINAL-PALACA",
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE"
};

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.href = `mailto:${portfolioContact.email}`;
});
document.querySelectorAll("[data-social]").forEach((link) => {
  const destination = portfolioContact[link.dataset.social];
  if (destination) {
    link.href = destination;
  } else {
    link.hidden = true;
  }
});
