"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { products } from "@/lib/products";
import { clothProducts } from "@/lib/cloth";
import { womanProducts } from "@/lib/woman-cloth";
import { childrenProducts } from "@/lib/children-cloth";

import {
  ShoppingBag,
  ArrowLeft,
  Plus,
  Minus,
  CheckCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";

type Product = {
  id: string | number;
  name: string;
  price: number;
  image: string;
  description?: string;
  stock?: number;
  category?: string;
  rating?: number;
  reviews?: number;
  oldPrice?: number;
};

const CUSTOM_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");

.productDetailsPage {
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(99, 102, 241, 0.08), transparent 36%),
    radial-gradient(circle at bottom right, rgba(16, 185, 129, 0.07), transparent 38%),
    #f8fafc;
  color: #0f172a;
  font-family: "Plus Jakarta Sans", "Hind Siliguri", -apple-system, BlinkMacSystemFont, sans-serif;
  padding: 32px 18px 72px;
  -webkit-font-smoothing: antialiased;
}

.productDetailsContainer {
  max-width: 1180px;
  margin: 0 auto;
}

.backLink {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 16px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: all 0.2s ease;
  margin-bottom: 24px;
}

.backLink:hover {
  color: #0f172a;
  border-color: #cbd5e1;
  transform: translateX(-3px);
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.07);
}

.productDetailsGrid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 36px;
  align-items: start;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 20px 50px -15px rgba(15, 23, 42, 0.08);
}

.productDetailsImage {
  position: sticky;
  top: 28px;
  background: linear-gradient(145deg, #f8fafc, #f1f5f9);
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.productDetailsImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.productDetailsImage:hover img {
  transform: scale(1.04);
}

.productDetailsInfo {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 4px;
}

.productAvailable {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
}

.productDetailsInfo > p:first-of-type {
  margin: 0;
  font-size: 12.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #6366f1;
}

.productDetailsInfo h1 {
  margin: 0;
  font-size: clamp(26px, 3.2vw, 38px);
  line-height: 1.18;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #0f172a;
}

.productPrice {
  margin: 2px 0 0;
  font-size: clamp(24px, 2.8vw, 32px);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0f172a;
  font-variant-numeric: tabular-nums;
}

.productDetailsInfo > p {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
}

.quantityBox {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 6px;
  padding: 14px 18px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.quantityBox > span {
  font-size: 14px;
  font-weight: 700;
  color: #334155;
}

.quantityControls {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: #ffffff;
  padding: 6px 10px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}

.quantityControls button {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.18s ease;
}

.quantityControls button:hover:not(:disabled) {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

.quantityControls button:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.quantityControls strong {
  min-width: 24px;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  font-variant-numeric: tabular-nums;
}

.productTotal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%);
  border: 1px solid #c7d2fe;
}

.productTotal span {
  font-size: 14px;
  font-weight: 600;
  color: #3730a3;
}

.productTotal strong {
  font-size: 22px;
  font-weight: 800;
  color: #1e1b4b;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.buyNowButton {
  margin-top: 4px;
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.35);
  transition: all 0.22s ease;
}

.buyNowButton:hover:not(:disabled) {
  background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
  transform: translateY(-2px);
  box-shadow: 0 16px 28px -8px rgba(79, 70, 229, 0.42);
}

.buyNowButton:active:not(:disabled) {
  transform: translateY(0);
}

.buyNowButton:disabled {
  background: #94a3b8;
  box-shadow: none;
  cursor: not-allowed;
}

.productBenefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 10px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}

.productBenefits p {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 7px;
  padding: 12px 10px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #f1f5f9;
  font-size: 12.5px;
  font-weight: 600;
  color: #334155;
}

.productBenefits p svg {
  color: #4f46e5;
}

@media (max-width: 900px) {
  .productDetailsGrid {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 20px;
    border-radius: 20px;
  }

  .productDetailsImage {
    position: static;
    max-height: 420px;
  }
}

@media (max-width: 520px) {
  .productDetailsPage {
    padding: 20px 14px 56px;
  }

  .productBenefits {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .productBenefits p {
    flex-direction: row;
    justify-content: flex-start;
    text-align: left;
    padding: 10px 14px;
  }
}
`;

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const productId = String(params.id);
  const department = searchParams.get("type");

  useEffect(() => {
    let selectedProducts: Product[] = [];

    switch (department) {
      case "phone":
        selectedProducts = products.filter(
          (item) => item.department === "phone"
        );
        break;

      case "cloth":
        selectedProducts = clothProducts;
        break;

      case "woman":
        selectedProducts = womanProducts;
        break;

      case "children":
        selectedProducts = childrenProducts;
        break;

      default:
        selectedProducts = [
          ...products.filter((item) => item.department === "phone"),
          ...clothProducts,
          ...womanProducts,
          ...childrenProducts,
        ];
    }

    const found = selectedProducts.find(
      (item) => String(item.id) === productId
    );

    setProduct(found || null);
    setQuantity(1);
    setLoading(false);
  }, [productId, department]);

  const stock = Math.max(0, product?.stock ?? 10);

  function buyNow() {
    if (!product || quantity > stock || stock <= 0) return;

    const checkoutProduct = {
      id: String(product.id),
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      total: product.price * quantity,
      department,
    };

    localStorage.setItem(
      "nova_checkout_product",
      JSON.stringify(checkoutProduct)
    );

    router.push("/checkout");
  }

  if (loading) {
    return (
      <main className="productDetailsPage">
        <style>{CUSTOM_CSS}</style>
        <div className="productDetailsContainer">
          <h2>Loading Product...</h2>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="productDetailsPage">
        <style>{CUSTOM_CSS}</style>
        <div className="productDetailsContainer">
          <h2>Product Not Found</h2>
          <p>Sorry, this product is not available.</p>

          <Link href="/products" className="backLink">
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const total = product.price * quantity;

  return (
    <main className="productDetailsPage">
      <style>{CUSTOM_CSS}</style>
      <div className="productDetailsContainer">
        <Link
          href={
            department === "cloth"
              ? "/products/cloth"
              : department === "woman"
              ? "/products/woman-cloth"
              : department === "children"
              ? "/products/children-cloth"
              : "/products"
          }
          className="backLink"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="productDetailsGrid">
          <div className="productDetailsImage">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900";
              }}
            />
          </div>

          <div className="productDetailsInfo">
            <span className="productAvailable">
              <CheckCircle size={15} />
              {stock > 0 ? "In Stock" : "Out of Stock"}
            </span>

            {product.category && <p>{product.category}</p>}

            <h1>{product.name}</h1>

            <h2 className="productPrice">
              ৳{product.price.toLocaleString("en-BD")}
            </h2>

            <p>
              {product.description ||
                `Discover ${product.name}, a quality product from our NOVA Market collection.`}
            </p>

            {product.rating !== undefined && (
              <p>
                ⭐ {product.rating}
                {product.reviews !== undefined &&
                  ` (${product.reviews} reviews)`}
              </p>
            )}

            <div className="quantityBox">
              <span>Quantity</span>

              <div className="quantityControls">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={17} />
                </button>

                <strong>{quantity}</strong>

                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                  disabled={quantity >= stock}
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            <div className="productTotal">
              <span>Total Price</span>

              <strong>৳{total.toLocaleString("en-BD")}</strong>
            </div>

            <button
              className="buyNowButton"
              onClick={buyNow}
              disabled={stock <= 0}
            >
              <ShoppingBag size={19} />
              {stock > 0 ? "Buy Now" : "Out of Stock"}
            </button>

            <div className="productBenefits">
              <p>
                <ShieldCheck size={17} />
                Secure Checkout
              </p>

              <p>
                <Truck size={17} />
                Fast Delivery
              </p>

              <p>
                <CheckCircle size={17} />
                Quality Products
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}