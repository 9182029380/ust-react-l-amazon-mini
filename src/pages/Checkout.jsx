import { useContext, useState } from "react";
import { CartContext } from "../utils/CartContext";

export default function Checkout() {
    const { total } = useContext(CartContext);
    const [name, setName] = useState("");
    const [done, setDone] = useState(false);

    return (
        <div style={{ padding: 20 }}>
            <h1>Payment Gateway 💵</h1>
            <h3>Total Amount to Pay: ₹ {total}</h3><br/>

            <input placeholder="Enter Your Name" onChange={(e) => setName(e.target.value)} />

            <button
                style={{ padding: 10, marginTop: 10, background: "blue", color: "white" }}
                disabled={!name}
                onClick={() => setDone(true)}
            >
                Pay Cash & Order
            </button>

            {done && <h2>🎉 Order Successful! Thank you, {name}</h2>}
        </div>
    );
}
