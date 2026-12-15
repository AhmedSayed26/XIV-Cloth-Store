import { useState } from "react";
import { ShoppingCart } from "./Icons";

export default function CartPill() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <ShoppingCart />
      <span className="cart-pill__count">{count}</span>
    </div>
  );
}
