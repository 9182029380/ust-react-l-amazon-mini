import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [searchCategory, setSearchCategory] = useState("");
    const [priceLimit, setPriceLimit] = useState(50000);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then(res => res.json())
            .then(data => setProducts(data.products));
    }, []);

    const filterData = products.filter(p =>
        p.category.toLowerCase().includes(searchCategory.toLowerCase()) &&
        p.price <= priceLimit
    );

    return (
        <>
            <div className="filters">
                <input
                    placeholder="Search Category (e.g. smartphones)"
                    onChange={(e) => setSearchCategory(e.target.value)}
                />
                <input
                    type="range"
                    min="10"
                    max="5000"
                    value={priceLimit}
                    onChange={(e) => setPriceLimit(e.target.value)}
                />
                <span>Max Price: ₹{priceLimit}</span>
            </div>

            <div className="card-container">
                {filterData.map(product => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
        </>
    );
}
