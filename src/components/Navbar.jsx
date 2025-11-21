import { useContext } from "react";
import { CartContext } from "../utils/CartContext";
import { Link } from "react-router";
import "./../style/navbar.css";

export default function Navbar() {
    const { cart } = useContext(CartContext);

    return (
        <nav className="nav">
            <Link to="/" className="logo">🛍️ Mini Amazon</Link>
            <Link to="/cart" className="cart-box">🛒 Cart ({cart.length})</Link>
        </nav>
    );
}
