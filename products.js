
/* ==========================================
   SHOPSPHERE - PRODUCT DATABASE
   Duplicate Fix + Product Images
========================================== */

// 1. DEFAULT PRODUCT CATALOGUE

const defaultProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2299,
        category: "Electronics",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Travel Backpack",
        price: 899,
        category: "Fashion",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        price: 599,
        category: "Electronics",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 5,
        name: "Classic White T-Shirt",
        price: 499,
        category: "Fashion",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 6,
        name: "Running Shoes",
        price: 1799,
        category: "Fashion",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 7,
        name: "Programming Book",
        price: 599,
        category: "Books",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    },
    {
        id: 8,
        name: "Data Science Handbook",
        price: 799,
        category: "Books",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600"
    },
    {
        id: 9,
        name: "Modern Table Lamp",
        price: 999,
        category: "Home",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 10,
        name: "Water Bottle",
        price: 399,
        category: "Accessories",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"
    },
    {
        id: 11,
        name: "Sunglasses",
        price: 699,
        category: "Accessories",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 12,
        name: "Decorative Plant",
        price: 549,
        category: "Home",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"
    }
];

// 2. INITIALIZE AND REMOVE DUPLICATES

function initializeProducts() {
    let savedProducts = [];

    try {
        savedProducts =
            JSON.parse(localStorage.getItem("products")) || [];
    } catch (error) {
        savedProducts = [];
    }

    if (!Array.isArray(savedProducts)) {
        savedProducts = [];
    }

    // Keep only the first occurrence of each product name.
    const uniqueProducts = [];
    const seenNames = new Set();

    savedProducts.forEach(function(product) {
        if (!product || !product.name) return;

        const nameKey = String(product.name)
            .trim()
            .toLowerCase();

        if (!nameKey || seenNames.has(nameKey)) return;

        seenNames.add(nameKey);
        uniqueProducts.push(product);
    });

    // Add missing default products.
    let nextId = uniqueProducts.reduce(function(max, product) {
        return Math.max(max, Number(product.id) || 0);
    }, 0) + 1;

    defaultProducts.forEach(function(defaultProduct) {
        const existing = uniqueProducts.find(function(product) {
            return String(product.name).trim().toLowerCase() ===
                defaultProduct.name.toLowerCase();
        });

        if (existing) {
            // Fix missing product images.
            if (!existing.image) {
                existing.image = defaultProduct.image;
            }
        } else {
            uniqueProducts.push({
                ...defaultProduct,
                id: nextId++
            });
        }
    });

    localStorage.setItem(
        "products",
        JSON.stringify(uniqueProducts)
    );

    return uniqueProducts;
}

// 3. LOAD PRODUCTS

let products = initializeProducts();

function getProducts() {
    try {
        const savedProducts =
            JSON.parse(localStorage.getItem("products"));

        return Array.isArray(savedProducts)
            ? savedProducts
            : [];
    } catch (error) {
        return [];
    }
}

// 4. SAVE PRODUCTS

function saveProducts(productList) {
    localStorage.setItem(
        "products",
        JSON.stringify(productList)
    );

    products = productList;
}

// 5. GENERATE UNIQUE PRODUCT ID

function generateProductId() {
    const currentProducts = getProducts();

    if (currentProducts.length === 0) return 1;

    return Math.max(
        ...currentProducts.map(function(product) {
            return Number(product.id) || 0;
        })
    ) + 1;
}

// 6. ADD PRODUCT

function addProduct(name, price, category, image = "") {
    const currentProducts = getProducts();

    const newProduct = {
        id: generateProductId(),
        name: name,
        price: Number(price),
        category: category,
        rating: 4.0,
        image: image
    };

    currentProducts.push(newProduct);
    saveProducts(currentProducts);

    return newProduct;
}

// 7. REMOVE PRODUCT

function removeProduct(productId) {
    const updatedProducts = getProducts().filter(
        function(product) {
            return String(product.id) !== String(productId);
        }
    );

    saveProducts(updatedProducts);

    return updatedProducts;
}

console.log("ShopSphere products:", getProducts());
console.log("Unique product count:", getProducts().length);



