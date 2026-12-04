
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // 1. GET ELEMENTS
    // ==================================

    const cartItemsContainer =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const subtotalElement =
        document.getElementById("cart-subtotal");

    const totalElement =
        document.getElementById("cart-total");

    const checkoutButton =
        document.getElementById("checkout-btn");

    // ==================================
    // 2. GET CART
    // ==================================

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

    // ==================================
    // 3. SAVE CART
    // ==================================

    function saveCart(cart) {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }

    // ==================================
    // 4. FORMAT PRICE
    // ==================================

    function formatPrice(price) {

        return "₹" + Number(price).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }

    // ==================================
    // 5. CALCULATE TOTAL
    // ==================================

    function calculateTotal(cart) {

        return cart.reduce(function (total, item) {

            return total +
                (Number(item.price) || 0) *
                (Number(item.quantity) || 1);

        }, 0);

    }

    // ==================================
    // 6. DISPLAY EMPTY CART
    // ==================================

    function displayEmptyCart() {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty</h2>
                <p>You haven't added any products yet.</p>
                <a href="index.html">Start Shopping</a>
            </div>
        `;

    }

    // ==================================
    // 7. DISPLAY CART PRODUCTS
    // ==================================

    function displayCart() {

        const cart = getCart();

        cartItemsContainer.innerHTML = "";

        const itemCount = cart.reduce(
            function (total, item) {
                return total + (Number(item.quantity) || 1);
            },
            0
        );

        cartCount.textContent = itemCount;

        const total = calculateTotal(cart);

        subtotalElement.textContent = formatPrice(total);

        totalElement.textContent = formatPrice(total);

        if (cart.length === 0) {

            displayEmptyCart();

            checkoutButton.disabled = true;

            return;

        }

        checkoutButton.disabled = false;

        cart.forEach(function (item) {

            const product = document.createElement("div");

            product.className = "cart-item";

            // IMAGE

            const image = document.createElement("img");

            image.className = "cart-product-image";

            image.src =
                item.image ||
                item.imageUrl ||
                item.img ||
                "https://placehold.co/100x100?text=Product";

            image.alt = item.name || "Product";

            image.onerror = function () {

                this.onerror = null;

                this.src =
                    "https://placehold.co/100x100?text=Product";

            };

            // PRODUCT DETAILS

            const details = document.createElement("div");

            details.className = "cart-product-details";

            const name = document.createElement("h3");

            name.className = "cart-product-name";

            name.textContent = item.name || "Product";

            const price = document.createElement("p");

            price.className = "cart-product-price";

            price.textContent = formatPrice(item.price);

            details.appendChild(name);

            details.appendChild(price);

            // ACTIONS

            const actions = document.createElement("div");

            actions.className = "cart-item-actions";

            const quantityControl = document.createElement("div");

            quantityControl.className = "quantity-control";

            const decrease = document.createElement("button");

            decrease.className = "quantity-btn";

            decrease.textContent = "−";

            decrease.dataset.action = "decrease";

            decrease.dataset.id = item.id;

            const quantity = document.createElement("span");

            quantity.className = "quantity-value";

            quantity.textContent = Number(item.quantity) || 1;

            const increase = document.createElement("button");

            increase.className = "quantity-btn";

            increase.textContent = "+";

            increase.dataset.action = "increase";

            increase.dataset.id = item.id;

            quantityControl.appendChild(decrease);

            quantityControl.appendChild(quantity);

            quantityControl.appendChild(increase);

            // REMOVE BUTTON

            const remove = document.createElement("button");

            remove.className = "remove-btn";

            remove.textContent = "Remove";

            remove.dataset.action = "remove";

            remove.dataset.id = item.id;

            actions.appendChild(quantityControl);

            actions.appendChild(remove);

            // BUILD PRODUCT

            product.appendChild(image);

            product.appendChild(details);

            product.appendChild(actions);

            cartItemsContainer.appendChild(product);

        });

    }

    // ==================================
    // 8. QUANTITY AND REMOVE EVENTS
    // ==================================

    cartItemsContainer.addEventListener(
        "click",
        function (event) {

            const button = event.target.closest("button");

            if (!button) return;

            const action = button.dataset.action;

            const productId = button.dataset.id;

            let cart = getCart();

            const product = cart.find(function (item) {

                return String(item.id) === String(productId);

            });

            if (!product) return;

            if (action === "increase") {

                product.quantity =
                    (Number(product.quantity) || 1) + 1;

            }

            else if (action === "decrease") {

                product.quantity =
                    (Number(product.quantity) || 1) - 1;

                if (product.quantity <= 0) {

                    cart = cart.filter(function (item) {

                        return String(item.id) !==
                               String(productId);

                    });

                }

            }

            else if (action === "remove") {

                const confirmed = confirm(
                    "Are you sure you want to remove this product?"
                );

                if (!confirmed) return;

                cart = cart.filter(function (item) {

                    return String(item.id) !==
                           String(productId);

                });

            }

            saveCart(cart);

            displayCart();

        }
    );

    // ==================================
    // 9. CHECKOUT BUTTON
    // ==================================

    checkoutButton.addEventListener("click", function () {

        const cart = getCart();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        window.location.href = "checkout.html";

    });

    // ==================================
    // 10. INITIALIZE
    // ==================================

    displayCart();

});


