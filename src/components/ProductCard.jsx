import { useContext } from "react";
import { CartContext } from "../utils/CartContext";
import "./../style/product.css";

export default function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="card">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title.slice(0, 15)}...</h3>
            <p>₹ {product.price}</p>
            <span className="rating">⭐ {product.rating}</span>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
    );
}
