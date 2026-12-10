
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./ProductDetails.css";

import {
  Star,
  ShoppingBag,
  ArrowLeft,
  MessageCircle,
  Tag,
  Truck,
  CheckCircle2,
  Send,
  Sparkles,
  Heart,
  Zap,
  ShieldCheck,
} from "lucide-react";

import type { Product } from "@/lib/products";

export default function ProductDetail({
  product,
}: {
  product: Product;
}) {
  const router = useRouter();

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const [comment, setComment] = useState("");

  const [comments, setComments] = useState([
    {
      author: "NOVA Verified Buyer",
      badge: "N",
      text: "Looks great! The build quality and finish are super clean.",
      time: "2 days ago",
    },
    {
      author: "Community Member",
      badge: "C",
      text: "Would love to know more about the durability for daily use.",
      time: "5 hours ago",
    },
  ]);

  const [offer, setOffer] = useState("");

  const [offerStatus, setOfferStatus] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Wishlist Load
  useEffect(() => {
    const wishlist = JSON.parse(
      localStorage.getItem("nova-wishlist") || "[]"
    );

    setIsWishlisted(wishlist.includes(product.name));
  }, [product.name]);

  // Wishlist Add / Remove
  const handleWishlist = () => {
    const wishlist = JSON.parse(
      localStorage.getItem("nova-wishlist") || "[]"
    );

    let updatedWishlist;

    if (wishlist.includes(product.name)) {
      updatedWishlist = wishlist.filter(
        (item: string) => item !== product.name
      );

      setIsWishlisted(false);
    } else {
      updatedWishlist = [...wishlist, product.name];
      setIsWishlisted(true);
    }

    localStorage.setItem(
      "nova-wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  // Add To Cart
  const handleAddToCart = () => {
    const cart = JSON.parse(
      localStorage.getItem("nova-cart") || "[]"
    );

    const existingProduct = cart.find(
      (item: any) => item.name === product.name
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = cart.map((item: any) =>
        item.name === product.name
          ? {
              ...item,
              quantity: item.quantity + qty,
            }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          id: String(product.id),
          name: product.name,
          image: product.image,
          price: product.price,
          description: product.description || "",
          category: product.category || "",
          quantity: qty,
        },
      ];
    }

    localStorage.setItem(
      "nova-cart",
      JSON.stringify(updatedCart)
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 4000);
  };

  // =====================================
  // BUY NOW - DYNAMIC PRODUCT CHECKOUT
  // =====================================

  const handleBuyNow = () => {
    if (qty < 1) return;

    const checkoutProduct = {
      id: String(product.id),

      // Product Information
      name: product.name,
      image: product.image,
      price: product.price,
      description: product.description || "",
      category: product.category || "",

      // Product Reviews
      rating: product.rating ?? null,
      reviews: product.reviews ?? null,

      // Discount Information
      oldPrice: product.oldPrice ?? null,

      // Quantity & Stock
      quantity: qty,
      stock: (product as any).stock ?? 10,

      // Price Calculation
      subtotal: product.price * qty,
      total: product.price * qty,

      // Department Information
      department: (product as any).department || "phone",
    };

    try {
      // Save for existing Checkout system
      localStorage.setItem(
        "nova-checkout",
        JSON.stringify([checkoutProduct])
      );

      // Save for dynamic Checkout compatibility
      localStorage.setItem(
        "nova_checkout_product",
        JSON.stringify(checkoutProduct)
      );

      // Navigate to Checkout
      router.push("/checkout");
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Unable to proceed to checkout. Please try again.");
    }
  };

  // Discount
  const discountPercentage =
    product.oldPrice > product.price
      ? Math.round(
          (1 - product.price / product.oldPrice) * 100
        )
      : 0;

  // Make Offer
  const handleOfferSubmit = () => {
    if (offer && Number(offer) > 0) {
      setOfferStatus({
        type: "success",
        msg: `Demo offer of $${Number(offer).toFixed(2)} submitted!`,
      });

      setOffer("");
    } else {
      setOfferStatus({
        type: "error",
        msg: "Please enter a valid offer amount.",
      });
    }

    setTimeout(() => setOfferStatus(null), 4000);
  };

  // Comment Submit
  const handleCommentSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!comment.trim()) return;

    setComments([
      ...comments,
      {
        author: "You",
        badge: "Y",
        text: comment.trim(),
        time: "Just now",
      },
    ]);

    setComment("");
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Navigation */}

        <Link
          href="/products"
          className="group mb-8 inline-flex items-center gap-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 transition-all group-hover:border-zinc-700 group-hover:bg-zinc-800">
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-0.5"
            />
          </span>

          Back to Products
        </Link>

        {/* Main Product Card Container */}

        <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 shadow-2xl backdrop-blur-sm sm:p-8 lg:p-10">

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

            {/* Left: Product Image */}

            <div className="lg:col-span-6">

              <div className="group relative aspect-square overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* NOVA Select Badge */}

                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-zinc-100 backdrop-blur-md">

                  <Sparkles
                    size={13}
                    className="text-indigo-400"
                  />

                  NOVA SELECT

                </div>

                {/* Wishlist Button */}

                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-label="Toggle wishlist"
                  title={
                    isWishlisted
                      ? "Remove from Wishlist"
                      : "Add to Wishlist"
                  }
                  className={`absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all hover:scale-110 active:scale-95 ${
                    isWishlisted
                      ? "border-rose-500/50 bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                      : "border-white/15 bg-zinc-950/75 text-zinc-200 hover:border-rose-500/50 hover:bg-rose-500 hover:text-white"
                  }`}
                >
                  <Heart
                    size={20}
                    fill={
                      isWishlisted
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

              </div>

            </div>

            {/* Right: Product Details */}

            <div className="flex flex-col justify-between lg:col-span-6">

              <div>

                {/* Category & Stock */}

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <span className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    {product.category}
                  </span>

                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">

                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>

                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                    </span>

                    In stock & ready to ship

                  </div>

                </div>

                {/* Product Name */}

                <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {product.name}
                </h1>

                {/* Rating */}

                <div className="mt-3 flex items-center gap-2 text-sm">

                  <div className="flex items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 text-amber-400">

                    <Star size={15} fill="currentColor" />

                    <span className="font-bold text-amber-300">
                      {product.rating}
                    </span>

                  </div>

                  <span className="text-zinc-600">•</span>

                  <span className="text-zinc-400">
                    {product.reviews} customer reviews
                  </span>

                </div>

                {/* Pricing */}

                <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-zinc-800/80 py-4">

                  <span className="text-3xl font-extrabold text-white">
                    ${product.price.toFixed(2)}
                  </span>

                  {product.oldPrice > product.price && (
                    <>
                      <s className="text-lg text-zinc-500">
                        ${product.oldPrice.toFixed(2)}
                      </s>

                      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                        SAVE {discountPercentage}%
                      </span>
                    </>
                  )}

                </div>

                {/* Description */}

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {product.description}
                </p>

                {/* Quantity + Add to Cart */}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                  <div className="flex h-12 w-full items-center justify-between rounded-xl border border-zinc-700/80 bg-zinc-950 px-3 sm:w-36">

                    <button
                      type="button"
                      onClick={() =>
                        setQty(Math.max(1, qty - 1))
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-lg text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span className="font-semibold text-white">
                      {qty}
                    </span>

                    <button
                      type="button"
                      onClick={() => setQty(qty + 1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-lg text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  {/* Add to Cart */}

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-[0.99]"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                </div>

                {/* Buy Now */}

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="mt-3 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 active:scale-[0.99]"
                >
                  <Zap size={18} />

                  Buy Now — ${(
                    product.price * qty
                  ).toFixed(2)}
                </button>

                {/* Added Notification */}

                {added && (
                  <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">

                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-emerald-400"
                    />

                    <span>
                      Added{" "}
                      <strong>
                        {qty} × {product.name}
                      </strong>{" "}
                      to your cart!
                    </span>

                  </div>
                )}

              </div>

              {/* Perks & Make an Offer */}

              <div className="mt-6 space-y-4">

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">

                  <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5 text-xs text-zinc-300">
                    <ShieldCheck
                      size={16}
                      className="shrink-0 text-indigo-400"
                    />
                    <span>Secure Checkout</span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5 text-xs text-zinc-300">
                    <Truck
                      size={16}
                      className="shrink-0 text-indigo-400"
                    />
                    <span>Fast Delivery</span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5 text-xs text-zinc-300">
                    <Tag
                      size={16}
                      className="shrink-0 text-indigo-400"
                    />
                    <span>Bundle Offers</span>
                  </div>

                </div>

                {/* Make an Offer */}

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">

                  <div className="flex items-center justify-between">

                    <h3 className="text-sm font-semibold text-white">
                      Make an offer
                    </h3>

                    <span className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                      Demo Only
                    </span>

                  </div>

                  <div className="mt-3 flex gap-2">

                    <div className="relative flex-1">

                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500">
                        $
                      </span>

                      <input
                        value={offer}
                        onChange={(e) =>
                          setOffer(e.target.value)
                        }
                        type="number"
                        min="1"
                        placeholder="Enter your price..."
                        className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-8 pr-3 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500 focus:outline-none"
                      />

                    </div>

                    <button
                      type="button"
                      onClick={handleOfferSubmit}
                      className="h-10 cursor-pointer rounded-xl border border-zinc-700 bg-zinc-800 px-4 text-sm font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
                    >
                      Submit
                    </button>

                  </div>

                  {offerStatus && (
                    <p
                      className={`mt-2 text-xs font-medium ${
                        offerStatus.type === "success"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {offerStatus.msg}
                    </p>
                  )}

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Product Discussion Section */}

        <section className="mt-14 rounded-3xl border border-zinc-800/80 bg-zinc-900/30 p-6 sm:p-8">

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
              <MessageCircle size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                Product Discussion
              </h2>

              <p className="text-sm text-zinc-400">
                Questions and feedback from the NOVA community
              </p>
            </div>

          </div>

          {/* Comments List */}

          <div className="space-y-3.5">

            {comments.map((c, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-2xl border border-zinc-800/70 bg-zinc-950/60 p-4 transition hover:border-zinc-700/80"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow-md">
                  {c.badge}
                </div>

                <div className="flex-1">

                  <div className="flex items-center justify-between gap-2">

                    <span className="text-sm font-semibold text-zinc-200">
                      {c.author}
                    </span>

                    <span className="text-xs text-zinc-500">
                      {c.time}
                    </span>

                  </div>

                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {c.text}
                  </p>

                </div>

              </div>
            ))}

          </div>

          {/* Add Comment Form */}

          <form
            onSubmit={handleCommentSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >

            <input
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              placeholder="Write a comment or ask a question..."
              className="h-12 flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-4 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500 focus:outline-none"
            />

            <button
              type="submit"
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 active:scale-[0.99]"
            >
              <Send size={15} />
              Post Comment
            </button>

          </form>

        </section>

      </div>

    </div>
  );
}
