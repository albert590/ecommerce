// IMPORT MODULES

import { getProducts } from "./api.js";
import { displayProducts, updateCartUI } from "./ui.js";
import {
    searchProducts,
    filterByCategory,
    getUniqueCategories,
    debounce
} from "./utils.js";

// GLOBAL VARIABLES

let allProducts = [];
let filteredProducts = [];

// LOAD APPLICATION

const init = async () => {

    try {

        // Fetch products
        allProducts = await getProducts();

        filteredProducts = [...allProducts];

        // Display products
        displayProducts(filteredProducts);

        // Display cart
        updateCartUI();

        // Load categories
        loadCategories();

        // Register events
        setupEvents();

    } catch (error) {

        console.error("Application Error:", error);

    }

};

// LOAD CATEGORY DROPDOWN

const loadCategories = () => {

    const categorySelect =
        document.getElementById("categoryFilter");

    const categories =
        getUniqueCategories(allProducts);

    categorySelect.innerHTML = "";

    categories.forEach(category => {

        const option =
            document.createElement("option");

        option.value = category;

        option.textContent =
            category.charAt(0).toUpperCase() +
            category.slice(1);

        categorySelect.appendChild(option);

    });

};

// EVENT LISTENERS

const setupEvents = () => {

    // Search

    const searchInput =
        document.getElementById("searchInput");

    searchInput.addEventListener(
        "input",
        debounce((e) => {

            const category =
                document.getElementById("categoryFilter").value;

            let results =
                filterByCategory(allProducts, category);

            results =
                searchProducts(results, e.target.value);

            displayProducts(results);

        }, 300)
    );

    // Category Filter

    document
        .getElementById("categoryFilter")
        .addEventListener("change", (e) => {

            const search =
                document.getElementById("searchInput").value;

            let results =
                filterByCategory(allProducts, e.target.value);

            results =
                searchProducts(results, search);

            displayProducts(results);

        });

    // Checkout

    document
        .getElementById("checkoutBtn")
        .addEventListener("click", () => {

            if (confirm("Proceed to checkout?")) {

                alert("🎉 Thank you for shopping!");

            }

        });

};

// START APPLICATION

document.addEventListener("DOMContentLoaded", init);
