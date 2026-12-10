"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Check, Package, ArrowRight, ShoppingBag } from "lucide-react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") || "NOVA-0000000000";
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#12121a] border border-gray-800/80 rounded-2xl p-8 shadow-2xl text-center relative overflow-hidden">
        {/* Top Subtle Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Success Icon */}
        <div className="mx-auto w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-9 h-9 text-emerald-400" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-white tracking-tight mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-sm text-gray-400 mb-6">
          Thank you for shopping with <span className="text-white font-medium">NOVA Market</span>. Your order is being processed and will be shipped soon.
        </p>

        {/* Order ID Box */}
        <div className="bg-[#0a0a0f] border border-gray-800 rounded-xl p-4 mb-6">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
            Order Reference ID
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="font-mono text-base font-semibold text-emerald-400">
              {orderId}
            </span>
            <button
              onClick={handleCopyId}
              title="Copy Order ID"
              className="p-1.5 rounded-lg bg-gray-800/60 hover:bg-gray-800 text-gray-400 hover:text-white transition"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Quick Info */}
        <div className="flex items-center justify-center gap-2 text-xs text-gray-400 bg-gray-900/50 py-2.5 px-4 rounded-lg mb-8 border border-gray-800/50">
          <Package className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>Estimated delivery within 2–4 business days</span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/orders"
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg shadow-indigo-600/20"
          >
            <span>Track My Order</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/"
            className="w-full py-3 px-4 bg-gray-800/60 hover:bg-gray-800 text-gray-300 hover:text-white font-medium rounded-xl transition flex items-center justify-center gap-2 text-sm border border-gray-700/50"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-gray-400">
          Loading order details...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}