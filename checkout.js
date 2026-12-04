
document.addEventListener("DOMContentLoaded", function () {

    const checkoutForm = document.getElementById("checkout-form");
    const checkoutLayout = document.querySelector(".checkout-layout");

    // GET CART
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem("cart")) || [];
        } catch (error) {
            return [];
        }
    }

    let cart = getCart();

    // PRICE FORMAT
    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // GET PRODUCT IMAGE
    function getProductImage(item) {
        return item.image || item.imageUrl || item.img ||
            "https://placehold.co/100x100?text=Product";
    }

    // CALCULATE TOTAL
    function calculateTotal() {
        return cart.reduce(function (total, item) {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            return total + price * quantity;
        }, 0);
    }

    // CREATE ORDER SUMMARY
    function displayOrderSummary() {

        if (!checkoutLayout) return;

        const oldSummary = document.querySelector(".order-summary");

        if (oldSummary) {
            oldSummary.remove();
        }

        const summary = document.createElement("aside");
        summary.className = "order-summary";

        summary.innerHTML = `
            <h2>Order Summary</h2>
            <p class="summary-subtitle">Review your items before placing your order.</p>
            <div class="summary-products"></div>
            <div class="summary-divider"></div>
            <div class="summary-row">
                <span>Subtotal</span>
                <strong class="summary-subtotal"></strong>
            </div>
            <div class="summary-row">
                <span>Delivery</span>
                <strong class="summary-delivery">FREE</strong>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row summary-total">
                <span>Total Amount</span>
                <strong class="summary-total-price"></strong>
            </div>
            <p class="summary-security">🔒 Your checkout information is handled securely.</p>
        `;

        const productsContainer = summary.querySelector(".summary-products");

        if (cart.length === 0) {
            productsContainer.innerHTML = `
                <p class="empty-checkout">
                    Your cart is empty.
                    <a href="index.html">Continue shopping</a>
                </p>
            `;
        } else {

            cart.forEach(function (item) {

                const quantity = Number(item.quantity) || 1;
                const price = Number(item.price) || 0;

                const itemRow = document.createElement("div");
                itemRow.className = "summary-item";

                // PRODUCT IMAGE
                const image = document.createElement("img");
                image.className = "summary-item-image";
                image.src = getProductImage(item);
                image.alt = item.name || "Product";

                image.onerror = function () {
                    this.onerror = null;
                    this.src = "https://placehold.co/100x100?text=Product";
                };

                // PRODUCT DETAILS
                const details = document.createElement("div");
                details.className = "summary-item-details";

                const name = document.createElement("p");
                name.className = "summary-item-name";
                name.textContent = item.name || "Product";

                const quantityText = document.createElement("p");
                quantityText.className = "summary-item-quantity";
                quantityText.textContent = "Quantity: " + quantity;

                const itemPrice = document.createElement("p");
                itemPrice.className = "summary-item-price";
                itemPrice.textContent = formatPrice(price * quantity);

                details.appendChild(name);
                details.appendChild(quantityText);

                itemRow.appendChild(image);
                itemRow.appendChild(details);
                itemRow.appendChild(itemPrice);

                productsContainer.appendChild(itemRow);
            });
        }

        const total = calculateTotal();

        summary.querySelector(".summary-subtotal").textContent =
            formatPrice(total);

        summary.querySelector(".summary-total-price").textContent =
            formatPrice(total);

        checkoutLayout.appendChild(summary);
    }

    displayOrderSummary();

    // PLACE ORDER
    if (checkoutForm) {

        checkoutForm.addEventListener("submit", function (event) {

            event.preventDefault();

            cart = getCart();

            if (cart.length === 0) {
                alert("Your cart is empty. Please add products first.");
                return;
            }

            const customerName =
                document.getElementById("customer-name").value.trim();

            const customerPhone =
                document.getElementById("customer-phone").value.trim();

            const customerEmail =
                document.getElementById("customer-email").value.trim();

            const customerAddress =
                document.getElementById("customer-address").value.trim();

            const customerCity =
                document.getElementById("customer-city").value.trim();

            const paymentOption =
                document.querySelector('input[name="payment"]:checked');

            if (!paymentOption) {
                alert("Please select a payment method.");
                return;
            }

            const total = calculateTotal();

            // CUSTOMER DETAILS
            const customer = {
                name: customerName,
                phone: customerPhone,
                email: customerEmail,
                address: customerAddress,
                city: customerCity
            };

            // ORDER DETAILS
            const order = {
                orderId: "SS" + Date.now(),
                customer: customer,
                products: cart,
                total: total,
                paymentMethod: paymentOption.value,
                orderDate: new Date().toLocaleString()
            };

            // SAVE ORDER
            let orders = [];

            try {
                orders = JSON.parse(localStorage.getItem("orders")) || [];
            } catch (error) {
                orders = [];
            }

            orders.push(order);

            localStorage.setItem("orders", JSON.stringify(orders));

            // CLEAR CART
            localStorage.removeItem("cart");

            alert("Your order has been placed successfully!");

            // GO TO ORDER HISTORY
            window.location.href = "orders.html";
        });
    }

});


