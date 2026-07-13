// IMPORT STORAGE FUNCTIONS

import {
    saveCart,
    loadCart
} from "./storage.js";

// CART STATE

let cart = loadCart();

// GET CART

export const getCart = () => {
    return cart
}

// ADD TO CART

export const addToCart = (product) => {

    const existingItem = cart.find(item => item.id === product.id)

    if (existingItem) {

        existingItem.quantity++

    } else {

        cart.push({
            ...product,
            quantity: 1
        })

    }

    saveCart(cart)

}

// REMOVE FROM CART

export const removeFromCart = (id) => {

    cart = cart.filter(item => item.id !== id)

    saveCart(cart)

}

// INCREASE QUANTITY

export const increaseQuantity = (id) => {

    const item = cart.find(item => item.id === id)

    if (!item) return

    item.quantity++

    saveCart(cart)

}

// DECREASE QUANTITY

export const decreaseQuantity = (id) => {

    const item = cart.find(item => item.id === id)

    if (!item) return

    if (item.quantity > 1) {

        item.quantity--

    } else {

        removeFromCart(id)
        return

    }

    saveCart(cart)

}

// CALCULATE TOTAL PRICE

export const calculateTotal = () => {

    return cart.reduce((total, item) => {

        return total + (item.price * item.quantity)

    }, 0)

}

// CALCULATE TOTAL ITEMS

export const calculateItems = () => {

    return cart.reduce((total, item) => {

        return total + item.quantity

    }, 0)

}

// CLEAR CART

export const clearCart = () => {

    cart = []

    saveCart(cart)

}

// CHECK IF PRODUCT EXISTS

export const isInCart = (id) => {

    return cart.some(item => item.id === id)

}
