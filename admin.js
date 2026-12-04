
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS
    const productForm = document.getElementById("add-product-form");
    const adminProducts = document.getElementById("admin-products");

    const totalProducts = document.getElementById("total-products");
    const totalOrders = document.getElementById("total-orders");
    const totalSales = document.getElementById("total-sales");


    // GET PRODUCTS
    function getAdminProducts() {
        return getProducts();
    }


    // GET ORDERS
    function getAdminOrders() {
        const orders = JSON.parse(localStorage.getItem("orders")) || [];

        return Array.isArray(orders) ? orders : [];
    }


    // UPDATE DASHBOARD
    function updateDashboard() {

        const products = getAdminProducts();
        const orders = getAdminOrders();

        totalProducts.textContent = products.length;
        totalOrders.textContent = orders.length;

        let sales = 0;

        orders.forEach(function (order) {
            sales += Number(order.total) || 0;
        });

        totalSales.textContent = "₹" + sales.toLocaleString("en-IN");
    }


    // DISPLAY PRODUCTS
    function displayAdminProducts() {

        const products = getAdminProducts();

        adminProducts.innerHTML = "";

        if (products.length === 0) {
            adminProducts.innerHTML =
                '<p class="empty-message">No products available.</p>';
            return;
        }

        products.forEach(function (product) {

            const card = document.createElement("div");
            card.className = "admin-product-card";

            const details = document.createElement("div");

            const name = document.createElement("h3");
            name.textContent = product.name || "Unnamed Product";

            const price = document.createElement("p");
            price.textContent =
                "Price: ₹" + Number(product.price).toLocaleString("en-IN");

            const category = document.createElement("p");
            category.textContent =
                "Category: " + (product.category || "Uncategorized");

            details.appendChild(name);
            details.appendChild(price);
            details.appendChild(category);

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.dataset.id = String(product.id);

            card.appendChild(details);
            card.appendChild(deleteButton);

            adminProducts.appendChild(card);

        });
    }


    // ADD NEW PRODUCT
    productForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("product-name")
            .value.trim();

        const price = Number(
            document.getElementById("product-price").value
        );

        const category = document.getElementById("product-category")
            .value;

        const image = document.getElementById("product-image")
            .value.trim();


        // VALIDATION
        if (!name || !category || !image || !Number.isFinite(price) || price <= 0) {
            alert("Please enter all product details correctly.");
            return;
        }

        // CHECK IMAGE URL
        try {
            const imageURL = new URL(image);

            if (imageURL.protocol !== "https:" &&
                imageURL.protocol !== "http:") {
                alert("Please enter a valid image URL.");
                return;
            }

        } catch (error) {
            alert("Please enter a valid image URL.");
            return;
        }


        const products = getAdminProducts();

        // CHECK DUPLICATE PRODUCT
        const duplicate = products.some(function (product) {
            return product.name.toLowerCase() === name.toLowerCase();
        });

        if (duplicate) {
            alert("This product already exists!");
            return;
        }


        // CREATE PRODUCT
        const newProduct = {
            id: generateProductId(),
            name: name,
            price: price,
            category: category,
            image: image,
            rating: 4.0
        };


        // SAVE PRODUCT
        products.push(newProduct);
        saveProducts(products);


        // REFRESH DASHBOARD
        productForm.reset();

        displayAdminProducts();
        updateDashboard();

        alert("Product added successfully!");

    });


    // DELETE PRODUCT
    adminProducts.addEventListener("click", function (event) {

        if (!event.target.matches("button")) {
            return;
        }

        const productId = event.target.dataset.id;

        const confirmed = confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) {
            return;
        }

        const products = getAdminProducts();

        const updatedProducts = products.filter(function (product) {
            return String(product.id) !== productId;
        });

        saveProducts(updatedProducts);

        displayAdminProducts();
        updateDashboard();

        alert("Product deleted successfully!");

    });


    // INITIAL LOAD
    displayAdminProducts();
    updateDashboard();

});

