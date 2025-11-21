import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() =>
        JSON.parse(localStorage.getItem("cart")) || []
    );

    // Save cart in LocalStorage whenever updated
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // Add to cart with quantity logic
    const addToCart = (p) => {
        const exists = cart.find(item => item.id === p.id);
        if (exists) {
            setCart(
                cart.map(item =>
                    item.id === p.id ? { ...item, qty: item.qty + 1 } : item
                )
            );
        } else {
            setCart([...cart, { ...p, qty: 1 }]);
        }
    };

    const removeItem = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const increaseQty = (id) => {
        setCart(
            cart.map(item =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart(
            cart.map(item =>
                item.id === id && item.qty > 1
                    ? { ...item, qty: item.qty - 1 }
                    : item
            )
        );
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeItem, increaseQty, decreaseQty, total }}>
            {children}
        </CartContext.Provider>
    );
};
