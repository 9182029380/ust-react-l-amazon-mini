import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./pages/Checkout";
import { CartProvider } from "./utils/CartContext";
import { Routes, Route } from "react-router-dom";
import "./App.css";

export default function App() {
    return (
        <CartProvider>
            <Navbar />
            <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
            </Routes>
        </CartProvider>
    );
}
