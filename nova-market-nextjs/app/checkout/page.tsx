
"use client";

import React, {
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@clerk/nextjs";

import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  Receipt,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from "lucide-react";

interface BuyItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
}

interface PurchaseReceipt {
  orderId: string;
  userId: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: "cod" | "bkash" | "card";
  items: BuyItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: "Confirmed";
  purchasedAt: string;
}

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function ProductBuyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { user, isLoaded, isSignedIn } = useUser();

  const [item, setItem] = useState<BuyItem | null>(null);
  const [loading, setLoading] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [address, setAddress] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState<"cod" | "bkash" | "card">("cod");

  const [isBuying, setIsBuying] = useState(false);
  const [errorText, setErrorText] = useState("");

  const [receipt, setReceipt] =
    useState<PurchaseReceipt | null>(null);

  // LOAD USER INFORMATION
  useEffect(() => {
    if (!isLoaded || !user) return;

    setCustomerName(
      user.fullName ||
      user.username ||
      user.primaryEmailAddress?.emailAddress ||
      ""
    );
  }, [isLoaded, user]);

  // LOAD SELECTED PRODUCT
  useEffect(() => {
    try {
      let savedProduct: any = null;

      const checkoutData = localStorage.getItem(
        "nova_checkout_product"
      );

      if (checkoutData) {
        const parsed = safeParse<any>(checkoutData, null);

        savedProduct = Array.isArray(parsed)
          ? parsed[0]
          : parsed;
      }

      if (!savedProduct) {
        const oldCheckout = localStorage.getItem("nova-checkout");

        if (oldCheckout) {
          const parsed = safeParse<any>(oldCheckout, null);

          savedProduct = Array.isArray(parsed)
            ? parsed[0]
            : parsed;
        }
      }

      const qId = searchParams.get("id");
      const qName = searchParams.get("name");
      const qBrand = searchParams.get("brand");
      const qCategory = searchParams.get("category");
      const qPrice = searchParams.get("price");
      const qQty = searchParams.get("quantity");
      const qImage = searchParams.get("image");

      const hasUrlProduct =
        !!qName || !!qId || !!qPrice || !!qImage;

      if (hasUrlProduct) {
        savedProduct = {
          ...(savedProduct || {}),

          id: qId || savedProduct?.id,
          name: qName || savedProduct?.name,

          brand:
            qBrand ||
            qCategory ||
            savedProduct?.brand ||
            savedProduct?.category,

          price: qPrice
            ? Number(qPrice)
            : savedProduct?.price,

          quantity: qQty
            ? Number(qQty)
            : savedProduct?.quantity,

          image: qImage || savedProduct?.image,
        };
      }

      if (
        savedProduct?.name &&
        Number.isFinite(Number(savedProduct.price)) &&
        Number(savedProduct.price) > 0
      ) {
        setItem({
          id: String(savedProduct.id || Date.now()),

          name: String(savedProduct.name),

          brand: String(
            savedProduct.brand ||
            savedProduct.category ||
            "NOVA COLLECTION"
          ),

          price: Number(savedProduct.price),

          quantity: Math.max(
            1,
            Number(savedProduct.quantity) || 1
          ),

          image: String(savedProduct.image || ""),
        });
      } else {
        setItem(null);
      }
    } catch (error) {
      console.error("Product loading error:", error);
      setItem(null);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  // PRICE CALCULATION
  const subtotal = useMemo(() => {
    return item
      ? item.price * item.quantity
      : 0;
  }, [item]);

  const deliveryFee = 60;
  const totalAmount = subtotal + deliveryFee;

  // UPDATE QUANTITY
  const updateQuantity = (delta: number) => {
    setItem((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        quantity: Math.max(
          1,
          previous.quantity + delta
        ),
      };
    });
  };

  // SAVE ORDER FOR CURRENT CLERK USER
  const saveOrderToDashboard = (
    orderData: PurchaseReceipt
  ) => {
    const storageKey =
      `nova_market_orders_${orderData.userId}`;

    const existingData = safeParse<any>(
      localStorage.getItem(storageKey),
      []
    );

    const existingOrders: PurchaseReceipt[] =
      Array.isArray(existingData)
        ? existingData
        : existingData
          ? [existingData]
          : [];

    const updatedOrders = [
      orderData,
      ...existingOrders,
    ];

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedOrders)
    );

    // Notify Dashboard in the same browser tab.
    window.dispatchEvent(
      new Event("nova-orders-updated")
    );

    return true;
  };

  // PLACE ORDER
  const handleBuySubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setErrorText("");

    if (!isLoaded) {
      setErrorText("Please wait while your account loads.");
      return;
    }

    if (!isSignedIn || !user?.id) {
      setErrorText("Please sign in before placing an order.");
      router.push("/sign-in");
      return;
    }

    if (!item) {
      setErrorText("Product information not found.");
      return;
    }

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      setErrorText(
        "অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং ঠিকানা দিন।"
      );
      return;
    }

    if (phone.trim().length < 10) {
      setErrorText("সঠিক মোবাইল নম্বর প্রদান করুন।");
      return;
    }

    setIsBuying(true);

    try {
      const newReceipt: PurchaseReceipt = {
        orderId: `ORD-${Date.now()}`,

        userId: user.id,

        customerName: customerName.trim(),
        phone: phone.trim(),
        city: city.trim() || "Dhaka",
        address: address.trim(),

        paymentMethod,

        items: [
          {
            ...item,
          },
        ],

        subtotal,
        deliveryFee,
        totalAmount,

        status: "Confirmed",

        purchasedAt: new Date().toISOString(),
      };

      // Save order using the same key as Dashboard.
      saveOrderToDashboard(newReceipt);

      // Remove temporary checkout product.
      localStorage.removeItem("nova_checkout_product");
      localStorage.removeItem("nova-checkout");

      // Show successful receipt.
      setReceipt(newReceipt);
    } catch (error) {
      console.error("Purchase error:", error);

      setErrorText(
        "Order save failed. Please try again."
      );
    } finally {
      setIsBuying(false);
    }
  };

  // LOADING
  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex items-center justify-center">
        <div className="text-center">
          <Package className="w-10 h-10 text-violet-400 mx-auto mb-3 animate-pulse" />

          <p className="text-slate-400 font-semibold">
            Loading Checkout...
          </p>
        </div>
      </div>
    );
  }

  // PRODUCT NOT FOUND
  if (!item && !receipt) {
    return (
      <div className="min-h-screen bg-[#080b14] text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center rounded-3xl bg-[#111625] border border-white/10 p-8">

          <Package className="w-14 h-14 text-violet-400 mx-auto mb-4" />

          <h2 className="text-2xl font-extrabold">
            Product Not Found
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            কোনো প্রোডাক্ট সিলেক্ট করা হয়নি।
            Products page থেকে Buy Now ক্লিক করুন।
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-bold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

        </div>
      </div>
    );
  }

  // PURCHASE SUCCESS
  if (receipt) {
    return (
      <div className="min-h-screen bg-[#080b14] text-slate-100 px-4 py-12 flex items-center justify-center">

        <div className="w-full max-w-2xl rounded-3xl bg-[#111625] border border-emerald-500/30 p-7 sm:p-10 shadow-2xl">

          <div className="text-center">

            <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Purchase Successful
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
              আপনার প্রোডাক্ট কেনা সফল হয়েছে!
            </h1>

            <p className="text-sm text-slate-400 mt-2">
              Order ID:

              <strong className="text-violet-300 ml-1">
                {receipt.orderId}
              </strong>
            </p>

            <p className="text-xs text-emerald-400 mt-1">
              Your order has been saved successfully.
            </p>

          </div>

          <div className="mt-7 rounded-2xl bg-[#171e32] border border-white/10 p-5 space-y-4">

            <div className="flex items-center justify-between border-b border-white/10 pb-3">

              <span className="inline-flex items-center gap-2 font-semibold">
                <Receipt className="w-4 h-4 text-violet-400" />
                Purchase Details
              </span>

              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
                {receipt.status}
              </span>

            </div>

            {receipt.items.map((bought) => (
              <div
                key={bought.id}
                className="flex items-center justify-between gap-3"
              >

                <div className="flex items-center gap-3 min-w-0">

                  {bought.image ? (
                    <img
                      src={bought.image}
                      alt={bought.name}
                      className="w-14 h-14 rounded-xl object-cover border border-white/10"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-violet-500/15 text-violet-300 flex items-center justify-center">
                      <Package className="w-6 h-6" />
                    </div>
                  )}

                  <div className="min-w-0">

                    <p className="text-[11px] font-bold uppercase text-violet-400">
                      {bought.brand}
                    </p>

                    <p className="text-sm font-bold text-white break-words">
                      {bought.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      ৳{bought.price.toLocaleString("en-BD")} × {bought.quantity}
                    </p>

                  </div>
                </div>

                <strong className="text-base font-extrabold">
                  ৳{(
                    bought.price * bought.quantity
                  ).toLocaleString("en-BD")}
                </strong>

              </div>
            ))}

            <div className="border-t border-white/10 pt-3 space-y-2 text-xs">

              <div className="flex justify-between text-slate-400 gap-3">
                <span>Customer Name</span>
                <span className="text-slate-200 font-semibold">
                  {receipt.customerName}
                </span>
              </div>

              <div className="flex justify-between text-slate-400 gap-3">
                <span>Phone</span>
                <span className="text-slate-200 font-semibold">
                  {receipt.phone}
                </span>
              </div>

              <div className="flex justify-between text-slate-400 gap-3">
                <span>Address</span>
                <span className="text-slate-200 font-semibold text-right">
                  {receipt.address}, {receipt.city}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Payment Method</span>
                <span className="text-slate-200 font-semibold uppercase">
                  {receipt.paymentMethod}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">
                  ৳{receipt.subtotal.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Delivery Charge</span>
                <span className="text-white">
                  ৳{receipt.deliveryFee}
                </span>
              </div>

              <div className="flex justify-between text-sm font-extrabold text-white pt-3 border-t border-white/10">
                <span>Total Amount</span>

                <span className="text-emerald-400 text-lg">
                  ৳{receipt.totalAmount.toLocaleString("en-BD")}
                </span>
              </div>

            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm hover:opacity-90"
            >
              Go to Dashboard
            </button>

            <button
              type="button"
              onClick={() => router.push("/products")}
              className="w-full py-3.5 px-5 rounded-xl bg-[#171e32] border border-white/10 text-slate-200 font-bold text-sm"
            >
              Buy Another Product
            </button>

          </div>

        </div>
      </div>
    );
  }

  // CHECKOUT FORM
  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100 px-4 sm:px-8 py-10">

      <div className="max-w-6xl mx-auto">

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="mb-8">

          <span className="text-xs font-extrabold tracking-widest uppercase text-violet-400">
            NOVA COLLECTION • SECURE CHECKOUT
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Product Purchase Information
          </h1>

          <p className="text-sm text-slate-400 mt-2">
            আপনার প্রোডাক্টের তথ্য যাচাই করে অর্ডার সম্পন্ন করুন।
          </p>

        </div>

        <form
          onSubmit={handleBuySubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >

          {/* PRODUCT DETAILS */}
          <div className="lg:col-span-6 rounded-3xl bg-[#111625] border border-white/10 p-6 sm:p-7 space-y-6">

            <h2 className="text-lg font-bold flex items-center gap-2">
              <Package className="w-5 h-5 text-violet-400" />
              Selected Product Details
            </h2>

            <div className="flex flex-col sm:flex-row gap-5 p-4 rounded-2xl bg-[#171e32] border border-white/10">

              <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden bg-[#0d1220] border border-white/10 shrink-0 flex items-center justify-center">

                {item?.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="w-10 h-10 text-violet-400" />
                )}

              </div>

              <div className="flex-1 min-w-0 space-y-2">

                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  {item?.brand}
                </span>

                <h3 className="text-xl font-extrabold break-words">
                  {item?.name}
                </h3>

                <p className="text-sm text-slate-400">
                  Unit Price:

                  <strong className="text-white ml-1">
                    ৳{item?.price.toLocaleString("en-BD")}
                  </strong>
                </p>

                <div className="pt-2 flex items-center gap-3">

                  <span className="text-xs font-semibold text-slate-400">
                    Quantity:
                  </span>

                  <div className="inline-flex items-center rounded-xl bg-[#0d1220] border border-white/10">

                    <button
                      type="button"
                      onClick={() => updateQuantity(-1)}
                      disabled={!item || item.quantity <= 1}
                      className="w-9 h-9 flex items-center justify-center disabled:opacity-30"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <span className="px-3 text-sm font-bold">
                      {item?.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(1)}
                      className="w-9 h-9 flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                  </div>
                </div>

              </div>
            </div>

            {/* PRICE */}
            <div className="rounded-2xl bg-[#171e32] border border-white/10 p-5 space-y-3 text-sm">

              <div className="flex justify-between text-slate-400 gap-2">
                <span>Product Subtotal</span>

                <span className="text-white font-semibold">
                  ৳{subtotal.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Delivery Charge</span>

                <span className="text-white font-semibold">
                  ৳{deliveryFee}
                </span>
              </div>

              <div className="flex justify-between items-baseline pt-3 border-t border-white/10">

                <span className="font-bold text-white">
                  Total Amount
                </span>

                <span className="text-2xl font-extrabold text-violet-400">
                  ৳{totalAmount.toLocaleString("en-BD")}
                </span>

              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              Secure account-based order tracking
            </div>

          </div>

          {/* CUSTOMER INFORMATION */}
          <div className="lg:col-span-6 rounded-3xl bg-[#111625] border border-white/10 p-6 sm:p-7 space-y-5">

            <h2 className="text-lg font-bold flex items-center gap-2">
              <Truck className="w-5 h-5 text-violet-400" />
              Buyer & Delivery Information
            </h2>

            {!isSignedIn && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm">
                Please sign in to place your order.

                <Link href="/sign-in" className="underline ml-2">
                  Sign In
                </Link>
              </div>
            )}

            {errorText && (
              <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-semibold">
                {errorText}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  আপনার নাম *
                </label>

                <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-xl bg-[#171e32] border border-white/10">
                  <User className="w-4 h-4 text-slate-400" />

                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                    placeholder="Full Name"
                    className="w-full bg-transparent text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  মোবাইল নম্বর *
                </label>

                <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-xl bg-[#171e32] border border-white/10">
                  <Phone className="w-4 h-4 text-slate-400" />

                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="01XXXXXXXXX"
                    className="w-full bg-transparent text-sm text-white outline-none"
                  />
                </div>
              </div>

            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                শহর / এলাকা *
              </label>

              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Dhaka / Narayanganj"
                className="w-full px-4 h-11 rounded-xl bg-[#171e32] border border-white/10 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                বিস্তারিত ডেলিভারি ঠিকানা *
              </label>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#171e32] border border-white/10">

                <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />

                <textarea
                  rows={3}
                  required
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  placeholder="House, Road, Block, Area..."
                  className="w-full bg-transparent text-sm text-white outline-none resize-none"
                />

              </div>
            </div>

            {/* PAYMENT METHOD */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">
                Payment Method
              </label>

              <div className="grid grid-cols-3 gap-2.5">

                {[
                  { id: "cod", title: "Cash on Delivery" },
                  { id: "bkash", title: "bKash / Nagad" },
                  { id: "card", title: "Card" },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() =>
                      setPaymentMethod(
                        method.id as "cod" | "bkash" | "card"
                      )
                    }
                    className={`py-3 px-2 rounded-xl border text-xs font-bold transition ${
                      paymentMethod === method.id
                        ? "bg-violet-600/20 border-violet-500 text-white"
                        : "bg-[#171e32] border-white/10 text-slate-400"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mx-auto mb-1" />

                    {method.title}
                  </button>
                ))}

              </div>
            </div>

            {/* BUY BUTTON */}
            <button
              type="submit"
              disabled={
                isBuying ||
                !item ||
                !isSignedIn
              }
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-extrabold text-sm transition shadow-xl shadow-violet-600/30 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />

              {isBuying
                ? "Processing Purchase..."
                : `Buy Now — ৳${totalAmount.toLocaleString("en-BD")}`}
            </button>

            <p className="text-center text-xs text-slate-500">
              Your order will be associated with your signed-in account.
            </p>

          </div>
        </form>

      </div>
    </div>
  );
}

export default function BuyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080b14] text-slate-300 flex items-center justify-center">
          Loading Checkout...
        </div>
      }
    >
      <ProductBuyContent />
    </Suspense>
  );
}
