
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // 1. GET ORDERS FROM LOCAL STORAGE
    // ==================================

    let orders = [];

    try {
        orders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        if (!Array.isArray(orders)) {
            orders = [];
        }

    } catch (error) {
        orders = [];
    }

    // ==================================
    // 2. GET HTML ELEMENTS
    // ==================================

    const ordersContainer =
        document.getElementById("orders-container");

    const totalOrders =
        document.getElementById("total-orders");

    const totalSpent =
        document.getElementById("total-spent");

    const latestOrder =
        document.getElementById("latest-order");

    if (!ordersContainer) {
        console.error("Orders container not found!");
        return;
    }

    // ==================================
    // 3. FORMAT PRICE
    // ==================================

    function formatPrice(price) {

        return "₹" + Number(price || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }

    // ==================================
    // 4. GET PRODUCT IMAGE
    // ==================================

    function getProductImage(item) {

        return item.image ||
               item.imageUrl ||
               item.img ||
               "https://placehold.co/100x100?text=Product";

    }

    // ==================================
    // 5. UPDATE ORDER STATISTICS
    // ==================================

    function updateStatistics() {

        const spent = orders.reduce(
            function (total, order) {

                return total + (Number(order.total) || 0);

            },
            0
        );

        if (totalOrders) {
            totalOrders.textContent = orders.length;
        }

        if (totalSpent) {
            totalSpent.textContent = formatPrice(spent);
        }

        if (latestOrder) {

            if (orders.length > 0) {
                latestOrder.textContent = "Recent";
            } else {
                latestOrder.textContent = "--";
            }

        }

    }

    // ==================================
    // 6. DISPLAY EMPTY ORDERS
    // ==================================

    function displayEmptyOrders() {

        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Found</h2>
                <p>You haven't placed any orders yet.</p>
                <a href="index.html">Start Shopping</a>
            </div>
        `;

    }

    // ==================================
    // 7. DISPLAY ORDER PRODUCTS
    // ==================================

    function displayOrderProducts(orderCard, order) {

        const productList = document.createElement("div");

        productList.className = "order-products";

        const products = Array.isArray(order.products)
            ? order.products
            : [];

        products.forEach(function (item) {

            const productRow = document.createElement("div");

            productRow.className = "order-product";

            // IMAGE

            const image = document.createElement("img");

            image.className = "order-product-image";

            image.src = getProductImage(item);

            image.alt = item.name || "Product";

            image.onerror = function () {

                this.onerror = null;

                this.src =
                    "https://placehold.co/100x100?text=Product";

            };

            // PRODUCT DETAILS

            const details = document.createElement("div");

            details.className = "order-product-details";

            const name = document.createElement("p");

            name.className = "order-product-name";

            name.textContent = item.name || "Product";

            const quantity = document.createElement("p");

            quantity.className = "order-product-quantity";

            quantity.textContent =
                "Quantity: " + (Number(item.quantity) || 1);

            details.appendChild(name);

            details.appendChild(quantity);

            // PRODUCT PRICE

            const price = document.createElement("p");

            price.className = "order-product-price";

            price.textContent = formatPrice(
                (Number(item.price) || 0) *
                (Number(item.quantity) || 1)
            );

            productRow.appendChild(image);

            productRow.appendChild(details);

            productRow.appendChild(price);

            productList.appendChild(productRow);

        });

        orderCard.appendChild(productList);

    }

    // ==================================
    // 8. DISPLAY CUSTOMER INFORMATION
    // ==================================

    function displayCustomerInformation(orderCard, order) {

        const information = document.createElement("div");

        information.className = "order-information";

        const customer = order.customer || {};

        const payment = order.paymentMethod || "Not specified";

        const address = [
            customer.address,
            customer.city
        ].filter(Boolean).join(", ");

        const infoItems = [
            {
                label: "Customer",
                value: customer.name || "Not provided"
            },
            {
                label: "Phone",
                value: customer.phone || "Not provided"
            },
            {
                label: "Delivery Address",
                value: address || "Not provided"
            },
            {
                label: "Payment Method",
                value: payment
            }
        ];

        infoItems.forEach(function (item) {

            const box = document.createElement("div");

            box.className = "info-box";

            const label = document.createElement("span");

            label.textContent = item.label;

            const value = document.createElement("strong");

            value.textContent = item.value;

            box.appendChild(label);

            box.appendChild(value);

            information.appendChild(box);

        });

        orderCard.appendChild(information);

    }

    // ==================================
    // 9. CREATE ORDER CARD
    // ==================================

    function createOrderCard(order) {

        const orderCard = document.createElement("div");

        orderCard.className = "order-card";

        // HEADER

        const header = document.createElement("div");

        header.className = "order-card-header";

        const orderInfo = document.createElement("div");

        const heading = document.createElement("p");

        heading.className = "order-id";

        heading.textContent =
            "Order ID: " + (order.orderId || "N/A");

        const date = document.createElement("p");

        date.className = "order-date";

        date.textContent =
            "Order Date: " + (order.orderDate || "Not available");

        orderInfo.appendChild(heading);

        orderInfo.appendChild(date);

        const status = document.createElement("span");

        status.className = "order-status";

        status.textContent = "Order Placed";

        header.appendChild(orderInfo);

        header.appendChild(status);

        orderCard.appendChild(header);

        // BODY

        const body = document.createElement("div");

        body.className = "order-card-body";

        orderCard.appendChild(body);

        displayOrderProducts(body, order);

        displayCustomerInformation(body, order);

        // FOOTER

        const footer = document.createElement("div");

        footer.className = "order-card-footer";

        const totalLabel = document.createElement("span");

        totalLabel.className = "order-total-label";

        totalLabel.textContent = "Total Amount";

        const totalPrice = document.createElement("strong");

        totalPrice.className = "order-total-price";

        totalPrice.textContent = formatPrice(order.total);

        footer.appendChild(totalLabel);

        footer.appendChild(totalPrice);

        orderCard.appendChild(footer);

        return orderCard;

    }

    // ==================================
    // 10. DISPLAY ALL ORDERS
    // ==================================

    function displayOrders() {

        ordersContainer.innerHTML = "";

        updateStatistics();

        if (orders.length === 0) {

            displayEmptyOrders();

            return;

        }

        // NEWEST ORDER FIRST

        const sortedOrders = orders.slice().reverse();

        sortedOrders.forEach(function (order) {

            const orderCard = createOrderCard(order);

            ordersContainer.appendChild(orderCard);

        });

    }

    // ==================================
    // 11. INITIALIZE
    // ==================================

    displayOrders();

});
