
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Zap, Check } from "lucide-react";

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
};

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export default function AddToCartButton({ product }: Props) {
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function handleAddToCart() {
    try {
      const savedCart = localStorage.getItem("nova-cart");

      const cart: CartItem[] = savedCart
        ? JSON.parse(savedCart)
        : [];

      const existing = cart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          ...product,
          quantity: 1,
        });
      }

      localStorage.setItem("nova-cart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cartUpdated"));

      setAdded(true);

      window.setTimeout(() => {
        setAdded(false);
      }, 2000);
    } catch (error) {
      console.error("Cart Error:", error);
      alert("Product could not be added to cart!");
    }
  }

  function handleBuyNow() {
    try {
      setLoading(true);

      const checkoutItem: CartItem = {
        ...product,
        quantity: 1,
      };

      localStorage.setItem(
        "nova-checkout",
        JSON.stringify([checkoutItem])
      );

      router.push("/checkout");
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Could not start checkout!");
      setLoading(false);
    }
  }

  return (
    <div className="nova-product-actions">
      <button
        type="button"
        onClick={handleAddToCart}
        className="nova-add-cart"
      >
        {added ? <Check size={19} /> : <ShoppingCart size={19} />}
        {added ? "Added to Cart" : "Add to Cart"}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        disabled={loading}
        className="nova-buy-now"
      >
        <Zap size={19} />
        {loading ? "Please wait..." : "Buy Now"}
      </button>

      <style jsx>{`
        .nova-product-actions {
          display: grid;
          gap: 12px;
          width: 100%;
          margin-bottom: 16px;
        }

        .nova-product-actions button {
          display: flex;
          width: 100%;
          min-height: 56px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 14px 22px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .nova-add-cart {
          background: #171d2a;
          color: #fff;
          border-color: rgba(255, 255, 255, 0.12) !important;
        }

        .nova-add-cart:hover {
          background: #222c40;
          transform: translateY(-2px);
        }

        .nova-buy-now {
          background: #7c9bff;
          color: #0a1030;
        }

        .nova-buy-now:hover {
          background: #95afff;
          transform: translateY(-2px);
        }

        .nova-buy-now:disabled {
          opacity: 0.6;
          cursor: wait;
          transform: none;
        }
      `}</style>
    </div>
  );
}
