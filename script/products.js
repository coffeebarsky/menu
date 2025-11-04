const productList = document.getElementById("productList");
const pageTitle = document.querySelector(".page-title");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll("#categoryButtons button");
const categoriesContainer = document.getElementById("categoryButtons");

const language = localStorage.getItem("language") || "en";

const urlParams = new URLSearchParams(window.location.search);
let categoryKey = urlParams.get("category") || "water";

function updateActiveButton() {
    categoryButtons.forEach(btn => {
        if (btn.dataset.category === categoryKey) {
            btn.classList.add("active");

            setTimeout(() => {
                const btnLeft = btn.offsetLeft;
                const btnWidth = btn.offsetWidth;
                const containerWidth = categoriesContainer.offsetWidth;
                const currentScroll = categoriesContainer.scrollLeft;

                // Calculate the button's center position
                const btnCenter = btnLeft + (btnWidth / 2);

                // Calculate where to scroll to center the button
                const scrollPos = btnCenter - (containerWidth / 2);

                // Ensure we don't scroll past boundaries
                const maxScroll = categoriesContainer.scrollWidth - containerWidth;
                const finalScroll = Math.max(0, Math.min(scrollPos, maxScroll));

                categoriesContainer.scroll({
                    left: finalScroll,
                    behavior: "smooth"
                });
            }, 50); 

        } else {
            btn.classList.remove("active");
        }
    });
}


function loadProducts(key) {
    fetch("data/products.json")
        .then(res => res.json())
        .then(data => {
            if (!data[key]) return;
            pageTitle.textContent = data.categories[key][language];
            productList.innerHTML = "";
            data[key].forEach(p => {
                const card = document.createElement("div");
                card.classList.add("category-card");
                card.innerHTML = `
                    <img src="${p.img}" alt="${p.name[language]}">
                    <h3>${p.name[language]}</h3>
                    <div class="price">${p.price[language]}</div>
                `;
                productList.appendChild(card);
            });
        })
        .catch(err => console.error("Error loading products:", err));

    fetch("data/translations.json")
        .then(res => res.json())
        .then(t => {
            searchInput.placeholder = t[language].search;

            categoryButtons.forEach(btn => {
                const catKey = btn.dataset.category;
                if (t[language].categoriesCards[catKey]) {
                    btn.textContent = t[language].categoriesCards[catKey];
                }
            });
        });
}

document.addEventListener("DOMContentLoaded", () => {

    categoryButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryKey = btn.dataset.category;

            const newUrl = `${window.location.pathname}?category=${categoryKey}`;
            window.history.pushState({ category: categoryKey }, "", newUrl);

            loadProducts(categoryKey);
            updateActiveButton();
        });
    });

    window.addEventListener("popstate", (event) => {
        categoryKey = event.state?.category || "water";
        loadProducts(categoryKey);
        updateActiveButton();
    });

    updateActiveButton();
    loadProducts(categoryKey);
});
