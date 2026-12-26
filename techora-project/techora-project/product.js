const categories = document.querySelectorAll(".category");

const products = document.querySelectorAll(".product-card");

const priceRange = document.getElementById("priceRange");

const priceValue = document.getElementById("priceValue");

const productsCount = document.getElementById("productsCount");

const emptyMessage = document.getElementById("emptyMessage");

const productsGrid = document.getElementById("productsGrid");

let selectedCategory = "all";

let maxPrice = 900;


// Category Filter

categories.forEach(category => {

    category.addEventListener("click", () => {

        categories.forEach(item => {
            item.classList.remove("active");
        });

        category.classList.add("active");

        selectedCategory = category.dataset.category;

        filterProducts();

    });

});


// Price Filter

priceRange.addEventListener("input", () => {

    maxPrice = Number(priceRange.value);

    priceValue.textContent = "$" + maxPrice;

    filterProducts();

});


// Filter Function

function filterProducts() {

    let visibleCount = 0;

    products.forEach(product => {

        const productCategory = product.dataset.category;

        const productPrice = Number(product.dataset.price);

        const categoryMatch =
            selectedCategory === "all" ||
            selectedCategory === productCategory;

        const priceMatch = productPrice <= maxPrice;

        if (categoryMatch && priceMatch) {

            product.style.display = "";

            visibleCount++;

        } else {

            product.style.display = "none";

        }

    });

    productsCount.textContent =
        `Showing ${visibleCount} products`;

    if (visibleCount === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}


// Initial Filter

filterProducts();