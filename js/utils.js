// FORMAT CURRENCY

export const formatCurrency = (amount) => {
    return `$${Number(amount).toFixed(2)}`;
};

// SEARCH PRODUCTS

export const searchProducts = (products, searchTerm) => {

    if (!searchTerm.trim()) return products;

    return products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

};

// FILTER BY CATEGORY

export const filterByCategory = (products, category) => {

    if (category === "all") return products;

    return products.filter(product =>
        product.category === category
    );

};

// SORT PRODUCTS

export const sortProducts = (products, option) => {

    const sorted = [...products];

    switch (option) {

        case "price-low":
            return sorted.sort((a, b) => a.price - b.price);

        case "price-high":
            return sorted.sort((a, b) => b.price - a.price);

        case "name":
            return sorted.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

        default:
            return sorted;
    }

};

// GET UNIQUE CATEGORIES

export const getUniqueCategories = (products) => {

    return ["all", ...new Set(products.map(product => product.category))];

};

// DEBOUNCE

export const debounce = (callback, delay = 300) => {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

};
