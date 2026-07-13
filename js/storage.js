// LOCAL STORAGE KEY

const CART_KEY = "shopping_cart";

// SAVE CART

export const saveCart = (cart) => {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error("Error saving cart:", error);
    }
};

// LOAD CART

export const loadCart = () => {
    try {
        const cart = localStorage.getItem(CART_KEY);

        return cart ? JSON.parse(cart) : [];

    } catch (error) {

        console.error("Error loading cart:", error);

        return [];
    }
};

// CLEAR CART

export const clearCart = () => {
    try {
        localStorage.removeItem(CART_KEY);
    } catch (error) {
        console.error("Error clearing cart:", error);
    }
};

// GET TOTAL ITEMS

export const getCartItemCount = () => {

    const cart = loadCart();

    return cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

};

// GET TOTAL PRICE

export const getCartTotal = () => {

    const cart = loadCart();

    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);

};

// CHECK IF CART EXISTS

export const cartExists = () => {
    return localStorage.getItem(CART_KEY) !== null;
};
