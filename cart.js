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
        

            


