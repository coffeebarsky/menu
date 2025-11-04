let language = localStorage.getItem("language") || "en"; 

const categoryList = document.getElementById("categoryList");
const pageTitle = document.querySelector(".page-title");
const footerAddress = document.querySelector(".footer-right span");
const mapLink = document.querySelector(".map-link");
const searchInput = document.getElementById("searchInput");

fetch('data/translations.json')
  .then(response => response.json())
  .then(translations => {
    let t = translations[language];

    pageTitle.textContent = t.categoriesPageTitle;
    searchInput.placeholder = t.search;
    footerAddress.textContent = t.footer.address;
    mapLink.textContent = t.footer.mapLink;

    const keys = Object.keys(t.categories); 
    categoryList.innerHTML = ""; 

    keys.forEach(key => {
      const cat = t.categories[key];

      const card = document.createElement("div");
      card.className = "category-card";
      card.dataset.link = `products.html?category=${key}`;
      card.setAttribute("tabindex", "0"); 

      card.innerHTML = `
        <img src="images/${key}.jpg" alt="${cat.title}" loading="lazy">
        <h3>${cat.title}</h3>
        <p>${cat.desc}</p>
      `;

      const goToPage = () => window.location.href = card.dataset.link;
      card.addEventListener("click", goToPage);
      card.addEventListener("keypress", (e) => { if (e.key === "Enter") goToPage(); });

      categoryList.appendChild(card);
    });

    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll(".category-card");
      cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const desc = card.querySelector("p").textContent.toLowerCase();
        card.style.display = (title.includes(query) || desc.includes(query)) ? "block" : "none";
      });
    });

  })
  .catch(err => console.error("Error loading translations:", err));
