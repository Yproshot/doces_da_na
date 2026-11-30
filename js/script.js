const menuToggle = document.querySelector("[data-menu-toggle]");
const siteNav = document.querySelector("[data-site-nav]");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const productCards = document.querySelectorAll(".menu-item[data-category]");
const productSearch = document.querySelector("[data-product-search]");
const emptyState = document.querySelector("[data-empty-state]");
let activeFilter = "todos";

function updateProductList() {
  const searchTerm = productSearch ? productSearch.value.trim().toLocaleLowerCase("pt-BR") : "";
  let visibleCount = 0;

  productCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const searchableText = card.textContent.toLocaleLowerCase("pt-BR");
    const matchesCategory = activeFilter === "todos" || categories.includes(activeFilter);
    const matchesSearch = searchableText.includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    updateProductList();
  });
});

if (productSearch) {
  productSearch.addEventListener("input", updateProductList);
}