document.addEventListener("DOMContentLoaded", () => {
  const yearElements = document.querySelectorAll("[data-current-year]");
  yearElements.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
