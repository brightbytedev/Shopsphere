
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const productContainer =
        document.getElementById("product-list") ||
        document.getElementById("products-container") ||
        document.getElementById("product-grid") ||
        document.querySelector(".product-grid");

    const searchInput =
        document.getElementById("search-input") ||
        document.getElementById("search-bar") ||
        document.querySelector('input[type="search"]');

    const cartCount = document.getElementById("cart-count");

    // =====================================
    // 2. LOAD PRODUCTS
    // =====================================

    let products = [];

    if (typeof getProducts === "function") {
        products = getProducts();
    } else {
        try {
            products = JSON.parse(
                localStorage.getItem("products")
            ) || [];
        } catch (error) {
            products = [];
        }
    }

    // =====================================
    // 3. GET PRODUCT IMAGE
    // =====================================

    function getImage(product) {

        return product.image ||
               product.imageUrl ||
               product.img ||
               "https://placehold.co/300x200?text=Product";
    }

    // =====================================
    // 4. FORMAT PRICE
    // =====================================

    function formatPrice(price) {

        return "₹" + Number(price).toLocaleString("en-IN");
    }

    // =====================================
    // 5. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList) {

        if (!productContainer) {
            console.error("Product container not found!");
            return;
        }

        productContainer.innerHTML = "";

        if (productList.length === 0) {

            productContainer.innerHTML =
                "<p class='no-products'>No products found.</p>";

            return;
        }

        productList.forEach(function (product) {

            const card = document.createElement("div");
            card.className = "product-card";

            // PRODUCT IMAGE
            const image = document.createElement("img");

            image.src = getImage(product);
            image.alt = product.name || "Product";
            image.loading = "lazy";

            image.onerror = function () {
                this.onerror = null;
                this.src =
                    "https://placehold.co/300x200?text=Product";
            };

            // PRODUCT NAME
            const name = document.createElement("h3");
            name.textContent = product.name || "Product";

            // PRODUCT PRICE
            const price = document.createElement("p");
            price.className = "price";
            price.textContent = formatPrice(product.price);

            // PRODUCT RATING
            const rating = document.createElement("p");
            rating.className = "rating";
            rating.textContent =
                "⭐ " + (product.rating || "4.0");

            // ADD TO CART BUTTON
            const button = document.createElement("button");

            button.className = "add-to-cart";
            button.textContent = "Add to Cart";

            button.dataset.productId = product.id;

            // ADD ELEMENTS
            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(price);
            card.appendChild(rating);
            card.appendChild(button);

            productContainer.appendChild(card);

        });
    }

    // =====================================
    // 6. GET CART FROM LOCAL STORAGE
    // =====================================

    function getCart() {

        try {

            const cart = JSON.parse(
                localStorage.getItem("cart")
            );

            return Array.isArray(cart) ? cart : [];

        } catch (error) {

            return [];

        }
    }

    // =====================================
    // 7. SAVE CART
    // =====================================

    function saveCart(cart) {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }

    // =====================================
    // 8. UPDATE CART COUNT
    // =====================================

    function updateCartCount() {

        const cart = getCart();

        const totalItems = cart.reduce(
            function (total, item) {

                return total + (Number(item.quantity) || 1);

            },
            0
        );

        if (cartCount) {
            cartCount.textContent = totalItems;
        }

    }

    // =====================================
    // 9. ADD PRODUCT TO CART
    // =====================================

    function addToCart(product) {

        let cart = getCart();

        const productImage = getImage(product);

        const existingProduct = cart.find(
            function (item) {

                return String(item.id) === String(product.id);

            }
        );

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;

            // FIX: PRESERVE PRODUCT IMAGE
            existingProduct.image = productImage;

            existingProduct.name = product.name;
            existingProduct.price = product.price;

        } else {

            // SAVE COMPLETE PRODUCT DETAILS
            const cartItem = {

                id: product.id,
                name: product.name,
                price: Number(product.price),
                image: productImage,
                quantity: 1

            };

            cart.push(cartItem);

        }

        saveCart(cart);

        updateCartCount();

        alert(product.name + " added to cart!");

    }

    // =====================================
    // 10. ADD TO CART BUTTON EVENT
    // =====================================

    if (productContainer) {

        productContainer.addEventListener(
            "click",
            function (event) {

                const button = event.target.closest(
                    ".add-to-cart"
                );

                if (!button) return;

                const productId = button.dataset.productId;

                const selectedProduct = products.find(
                    function (product) {

                        return String(product.id) ===
                               String(productId);

                    }
                );

                if (!selectedProduct) {

                    alert("Product not found!");

                    return;
                }

                addToCart(selectedProduct);

            }
        );

    }

    // =====================================
    // 11. SEARCH PRODUCTS
    // =====================================

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchText =
                    searchInput.value.toLowerCase().trim();

                const filteredProducts = products.filter(
                    function (product) {

                        return (
                            (product.name || "")
                                .toLowerCase()
                                .includes(searchText) ||

                            (product.category || "")
                                .toLowerCase()
                                .includes(searchText)
                        );

                    }
                );

                displayProducts(filteredProducts);

            }
        );

    }

    // =====================================
    // 12. CATEGORY FILTER
    // =====================================

    const categoryButtons = document.querySelectorAll(
        "[data-category]"
    );

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const selectedCategory =
                button.dataset.category.toLowerCase();

            if (
                selectedCategory === "all" ||
                selectedCategory === ""
            ) {

                displayProducts(products);

            } else {

                const filteredProducts = products.filter(
                    function (product) {

                        return (
                            (product.category || "").toLowerCase() ===
                            selectedCategory
                        );

                    }
                );

                displayProducts(filteredProducts);

            }

            if (searchInput) {
                searchInput.value = "";
            }

        });

    });

    // =====================================
    // 13. INITIALIZE HOMEPAGE
    // =====================================

    displayProducts(products);

    updateCartCount();

});





