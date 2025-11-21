import { useContext } from "react";
import { CartContext } from "../utils/CartContext";
import "./../style/cart.css";
import { Link } from "react-router";

export default function Cart() {
    const { cart, removeItem, increaseQty, decreaseQty, total } = useContext(CartContext);

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>

            {cart.length === 0 && <h3>Cart is Empty 😢</h3>}

            {cart.map(item => (
                <div className="cart-item" key={item.id}>
                    <span>{item.title}</span>
                    <span>₹ {item.price}</span>

                    <div className="qty-btns">
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>

                    <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
            ))}

            <h3>Total Amount: ₹ {total}</h3>

            {cart.length > 0 && (
                <Link to="/checkout">
                    <button className="checkout-btn">Proceed to Pay</button>
                </Link>
            )}
        </div>
    );
}
