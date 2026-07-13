// IMPORT MODULES

import {
    addToCart,
    getCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    calculateTotal,
    calculateItems
} from "./cart.js";

// DOM ELEMENTS

const productsContainer = document.getElementById("productsContainer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const loading = document.getElementById("loading");

// DISPLAY PRODUCTS

export const displayProducts = (products) => {

    loading.style.display = "none";

    productsContainer.innerHTML = "";

    if (products.length === 0) {

        productsContainer.innerHTML = `
            <div class="no-products">
                No products found.
            </div>
        `;

        return;
    }

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.title}"
                class="product-image"
            >

            <div class="product-info">

                <h3 class="product-title">
                    ${product.title}
                </h3>

                <span class="product-category">
                    ${product.category}
                </span>

                <div class="product-rating">
                    ⭐ ${product.rating.rate}
                </div>

                <div class="product-price">
                    $${product.price.toFixed(2)}
                </div>

                <button
                    class="add-cart-btn"
                    data-id="${product.id}">
                    Add to Cart
                </button>

            </div>
        `;

        productsContainer.appendChild(card);

    });

    document.querySelectorAll(".add-cart-btn").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            const product = products.find(p => p.id === id);

            addToCart(product);

            updateCartUI();

        });

    });

};

// DISPLAY CART

export const displayCart = () => {

    const cart = getCart();

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                Your cart is empty.
            </div>
        `;

        return;
    }

    cart.forEach(item => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}">

            <div class="cart-details">

                <div class="cart-title">
                    ${item.title}
                </div>

                <div class="cart-price">
                    $${item.price.toFixed(2)}
                </div>

                <div class="quantity-controls">

                    <button class="minus" data-id="${item.id}">
                        -
                    </button>

                    <span class="quantity">
                        ${item.quantity}
                    </span>

                    <button class="plus" data-id="${item.id}">
                        +
                    </button>

                </div>

                <button
                    class="remove-btn"
                    data-id="${item.id}">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(div);

    });

    addCartEvents();

};

// CART EVENTS

const addCartEvents = () => {

    document.querySelectorAll(".plus").forEach(button => {

        button.addEventListener("click", () => {

            increaseQuantity(Number(button.dataset.id));

            updateCartUI();

        });

    });

    document.querySelectorAll(".minus").forEach(button => {

        button.addEventListener("click", () => {

            decreaseQuantity(Number(button.dataset.id));

            updateCartUI();

        });

    });

    document.querySelectorAll(".remove-btn").forEach(button => {

        button.addEventListener("click", () => {

            removeFromCart(Number(button.dataset.id));

            updateCartUI();

        });

    });

};

// UPDATE UI

export const updateCartUI = () => {

    cartCount.textContent = calculateItems();

    cartTotal.textContent =
        `$${calculateTotal().toFixed(2)}`;

    displayCart();

};

// SHOW LOADER

export const showLoader = () => {

    loading.style.display = "block";

};

// HIDE LOADER

export const hideLoader = () => {

    loading.style.display = "none";

};
