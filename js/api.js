// API CONFIGURATION

const BASE_URL = "https://fakestoreapi.com/products";

// FETCH ALL PRODUCTS

export const getProducts = async () => {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const products = await response.json();

        return products;

    } catch (error) {

        console.error("Error fetching products:", error);

        return [];
    }
};

// FETCH SINGLE PRODUCT

export const getProduct = async (id) => {

    try {

        const response = await fetch(`${BASE_URL}/${id}`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {

        console.error("Error fetching product:", error);

        return null;

    }

};

// FETCH CATEGORIES

export const getCategories = async () => {

    try {

        const response = await fetch(`${BASE_URL}/categories`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {

        console.error("Error fetching categories:", error);

        return [];

    }

};

// FETCH PRODUCTS BY CATEGORY

export const getProductsByCategory = async (category) => {

    try {

        const response = await fetch(
            `${BASE_URL}/category/${category}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {

        console.error("Error fetching category products:", error);

        return [];

    }

};
