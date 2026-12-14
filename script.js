document.addEventListener("DOMContentLoaded", () => {
  // Set current year in masthead
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = `VOL. ${new Date().getFullYear()}`;
  }

  // Portfolio category filter
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".folio-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
});