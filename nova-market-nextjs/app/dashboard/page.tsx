
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useUser, SignOutButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

import {
  ShoppingBag,
  Heart,
  User,
  PackageCheck,
  ArrowRight,
  LogOut,
  ShieldCheck,
  TrendingUp,
  Clock,
} from "lucide-react";

type PurchasedProduct = {
  id?: string | number;
  name?: string;
  title?: string;
  productName?: string;
  image?: string;
  imageUrl?: string;
  productImage?: string;
  price?: number | string;
  productPrice?: number | string;
  quantity?: number;
  total?: number | string;
  totalPrice?: number | string;
  createdAt?: string;
};

type DashboardStats = {
  boughtCount: number;
  wishlistCount: number;
  totalSpent: number;
  products: PurchasedProduct[];
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");

.dashboardPage {
  min-height: 100vh;
  background:
    radial-gradient(circle at 10% 10%, rgba(79,70,229,.08), transparent 35%),
    radial-gradient(circle at 90% 90%, rgba(16,185,129,.08), transparent 35%),
    #f8fafc;
  color: #0f172a;
  font-family: "Plus Jakarta Sans", sans-serif;
  padding: 35px 18px 70px;
}

.dashboardContainer {
  max-width: 1160px;
  margin: auto;
}

.dashboardHeader {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 25px;
  box-shadow: 0 15px 40px -20px rgba(0,0,0,.12);
}

.welcomeBlock {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.avatar {
  height: 60px;
  width: 60px;
  min-width: 60px;
  border-radius: 18px;
  background: linear-gradient(135deg,#4f46e5,#0ea5e9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: 800;
}

.welcomeTitle {
  font-size: clamp(22px,3vw,30px);
  font-weight: 800;
  overflow-wrap: anywhere;
}

.welcomeTitle span {
  color: #4f46e5;
}

.welcomeSubtitle {
  font-size: 13px;
  color: #64748b;
  margin-top: 5px;
  overflow-wrap: anywhere;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 30px;
  color: #4f46e5;
  background: #eef2ff;
  font-size: 11px;
  font-weight: 800;
  margin-bottom: 7px;
}

.headerActions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.actionBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  padding: 12px 17px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #e2e8f0;
  cursor: pointer;
}

.primaryBtn {
  background: #0f172a;
  color: white;
}

.secondaryBtn {
  background: white;
  color: #334155;
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 20px;
  margin-bottom: 28px;
}

.statCard {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 23px;
  box-shadow: 0 12px 30px -18px rgba(0,0,0,.12);
}

.statTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.statLabel {
  font-size: 13px;
  font-weight: 700;
  color: #64748b;
}

.statIcon {
  width: 43px;
  height: 43px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
}

.ordersIcon {
  background: #eef2ff;
  color: #4f46e5;
}

.wishlistIcon {
  background: #fff1f2;
  color: #e11d48;
}

.userIcon {
  background: #ecfdf5;
  color: #059669;
}

.statValue {
  font-size: 34px;
  font-weight: 800;
  margin-top: 17px;
  overflow-wrap: anywhere;
}

.statMeta {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 5px;
}

.sectionCard {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 22px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: 0 12px 35px -22px rgba(0,0,0,.12);
}

.sectionHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.sectionTitle {
  font-size: 19px;
  font-weight: 800;
}

.sectionDescription {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 5px;
}

.productList {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.productItem {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px;
  border: 1px solid #f1f5f9;
  border-radius: 16px;
  transition: .2s;
}

.productItem:hover {
  border-color: #c7d2fe;
  background: #fafaff;
}

.productImage {
  width: 76px;
  height: 76px;
  border-radius: 13px;
  object-fit: cover;
  background: #f1f5f9;
  flex-shrink: 0;
}

.productInfo {
  flex: 1;
  min-width: 0;
}

.productName {
  font-size: 14px;
  font-weight: 800;
  overflow-wrap: anywhere;
}

.productMeta {
  font-size: 12px;
  color: #64748b;
  margin-top: 6px;
}

.productPrice {
  font-size: 14px;
  font-weight: 800;
  color: #4f46e5;
  margin-top: 7px;
}

.emptyState {
  text-align: center;
  padding: 45px 15px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 18px;
}

.emptyIcon {
  width: 60px;
  height: 60px;
  border-radius: 18px;
  background: #eef2ff;
  color: #4f46e5;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
}

.emptyTitle {
  font-size: 16px;
  font-weight: 800;
}

.emptyText {
  color: #94a3b8;
  font-size: 13px;
  margin: 8px 0 18px;
}

.shopBtn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #4f46e5;
  color: white;
  text-decoration: none;
  padding: 11px 17px;
  border-radius: 11px;
  font-size: 13px;
  font-weight: 700;
}

.overviewBanner {
  background: linear-gradient(135deg,#0f172a,#273449);
  color: white;
  border-radius: 22px;
  padding: 27px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.overviewTitle {
  font-size: 19px;
  font-weight: 800;
}

.overviewText {
  font-size: 12px;
  color: #cbd5e1;
  margin-top: 6px;
}

.overviewPills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.overviewPill {
  display: flex;
  align-items: center;
  gap: 7px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 30px;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 700;
}

.loadingScreen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  color: #64748b;
}

.spinner {
  width: 45px;
  height: 45px;
  border: 4px solid #e0e7ff;
  border-top-color: #4f46e5;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media(max-width:850px) {
  .statsGrid {
    grid-template-columns: 1fr;
  }
}

@media(max-width:600px) {
  .dashboardPage {
    padding: 20px 12px 50px;
  }

  .dashboardHeader {
    padding: 19px;
  }

  .headerActions {
    width: 100%;
  }

  .headerActions > * {
    flex: 1;
  }

  .sectionCard {
    padding: 17px;
  }

  .productImage {
    width: 62px;
    height: 62px;
  }

  .productItem {
    gap: 11px;
    padding: 10px;
  }

  .overviewBanner {
    padding: 20px;
  }
}
`;

// Convert checkout data into a consistent product format.
function normalizeProduct(item: any): PurchasedProduct | null {
  if (!item || typeof item !== "object") return null;

  const name =
    item.name ||
    item.title ||
    item.productName ||
    item.product?.name ||
    item.product?.title ||
    "Purchased Product";

  const image =
    item.image ||
    item.imageUrl ||
    item.productImage ||
    item.product?.image ||
    item.product?.imageUrl;

  const price =
    item.price ??
    item.productPrice ??
    item.product?.price ??
    0;

  const quantity = Math.max(
    1,
    Number(item.quantity) || 1
  );

  const total =
    item.total ??
    item.totalPrice ??
    Number(price) * quantity;

  return {
    id: item.id || item._id || `${name}-${item.createdAt || ""}`,
    name,
    image,
    price,
    quantity,
    total,
    createdAt: item.createdAt || item.date || item.orderDate,
  };
}

// Read only the current user's purchase history.
function getProducts(userId: string): PurchasedProduct[] {
  try {
    const key = `nova_market_orders_${userId}`;
    const raw = localStorage.getItem(key);

    if (!raw) return [];

    const data = JSON.parse(raw);

    const records = Array.isArray(data) ? data : [data];
    const products: PurchasedProduct[] = [];

    for (const record of records) {
      if (!record || typeof record !== "object") continue;

      const orderDate =
        record.createdAt ||
        record.orderDate ||
        record.date;

      let items: any[] = [];

      if (Array.isArray(record.items)) {
        items = record.items;
      } else if (Array.isArray(record.products)) {
        items = record.products;
      } else if (record.product && typeof record.product === "object") {
        items = [record.product];
      } else {
        items = [record];
      }

      for (const item of items) {
        const normalized = normalizeProduct(item);

        if (normalized) {
          products.push({
            ...normalized,
            createdAt: normalized.createdAt || orderDate,
          });
        }
      }
    }

    return products;
  } catch (error) {
    console.error("Could not read purchase history:", error);
    return [];
  }
}

function getWishlistCount(userId: string): number {
  const keys = [
    `nova_wishlist_${userId}`,
    "nova_wishlist",
    "wishlist",
    "favorite_products",
    "favorites",
  ];

  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;

      const data = JSON.parse(raw);

      if (Array.isArray(data)) return data.length;
    } catch {
      continue;
    }
  }

  return 0;
}

export default function DashboardPage() {
  const { isLoaded, isSignedIn, user } = useUser();
  const router = useRouter();

  const [stats, setStats] = useState<DashboardStats>({
    boughtCount: 0,
    wishlistCount: 0,
    totalSpent: 0,
    products: [],
  });

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user?.id) return;

    const syncData = () => {
      const products = getProducts(user.id);
      const wishlistCount = getWishlistCount(user.id);

      const boughtCount = products.reduce(
        (sum, product) =>
          sum + (Number(product.quantity) || 1),
        0
      );

      const totalSpent = products.reduce(
        (sum, product) => {
          const quantity = Number(product.quantity) || 1;
          const price = Number(product.price) || 0;
          const total = Number(product.total);

          return sum + (
            Number.isFinite(total) && total > 0
              ? total
              : price * quantity
          );
        },
        0
      );

      setStats({
        boughtCount,
        wishlistCount,
        totalSpent,
        products,
      });
    };

    syncData();

    window.addEventListener("storage", syncData);
    window.addEventListener("focus", syncData);
    window.addEventListener("nova-orders-updated", syncData);

    return () => {
      window.removeEventListener("storage", syncData);
      window.removeEventListener("focus", syncData);
      window.removeEventListener("nova-orders-updated", syncData);
    };
  }, [isLoaded, isSignedIn, user?.id]);

  if (!isLoaded || !isSignedIn || !user) {
    return (
      <main className="loadingScreen">
        <div className="spinner" />
        <p style={{ marginTop: 16 }}>
          Checking your account...
        </p>
      </main>
    );
  }

  const username =
    user.fullName ||
    user.username ||
    user.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "User";

  const email =
    user.primaryEmailAddress?.emailAddress || "";

  return (
    <main className="dashboardPage">
      <style>{CSS}</style>

      <div className="dashboardContainer">

        <header className="dashboardHeader">
          <div className="welcomeBlock">
            <div className="avatar">
              {username.charAt(0).toUpperCase()}
            </div>

            <div>
              <span className="badge">
                <ShieldCheck size={13} />
                Verified Account
              </span>

              <h1 className="welcomeTitle">
                Welcome back, <span>{username}</span>
              </h1>

              <p className="welcomeSubtitle">
                Signed in as {email} — manage your shopping account.
              </p>
            </div>
          </div>

          <div className="headerActions">
            <Link href="/products" className="actionBtn primaryBtn">
              Browse Products <ArrowRight size={16} />
            </Link>

            <SignOutButton redirectUrl="/sign-in">
              <button className="actionBtn secondaryBtn">
                <LogOut size={16} />
                Sign Out
              </button>
            </SignOutButton>
          </div>
        </header>

        <section className="statsGrid">

          <article className="statCard">
            <div className="statTop">
              <p className="statLabel">Products Bought</p>

              <span className="statIcon ordersIcon">
                <ShoppingBag size={21} />
              </span>
            </div>

            <h2 className="statValue">
              {stats.boughtCount.toLocaleString("en-BD")}
            </h2>

            <p className="statMeta">
              Total purchased product items
            </p>
          </article>

          <article className="statCard">
            <div className="statTop">
              <p className="statLabel">Wishlist Products</p>

              <span className="statIcon wishlistIcon">
                <Heart size={21} />
              </span>
            </div>

            <h2 className="statValue">
              {stats.wishlistCount.toLocaleString("en-BD")}
            </h2>

            <p className="statMeta">
              Saved favorite products
            </p>
          </article>

          <article className="statCard">
            <div className="statTop">
              <p className="statLabel">Total Spent</p>

              <span className="statIcon userIcon">
                <TrendingUp size={21} />
              </span>
            </div>

            <h2 className="statValue">
              ৳{stats.totalSpent.toLocaleString("en-BD")}
            </h2>

            <p className="statMeta">
              Total purchase amount
            </p>
          </article>

        </section>

        <section className="sectionCard">
          <div className="sectionHeader">
            <div>
              <h2 className="sectionTitle">
                My Purchased Products
              </h2>

              <p className="sectionDescription">
                All products you have purchased
              </p>
            </div>

            <span className="badge">
              <PackageCheck size={14} />
              {stats.products.length} Product Entries
            </span>
          </div>

          {stats.products.length > 0 ? (
            <div className="productList">
              {stats.products.map((product, index) => {
                const name =
                  product.name ||
                  product.title ||
                  product.productName ||
                  "Purchased Product";

                const image =
                  product.image ||
                  product.imageUrl ||
                  product.productImage;

                const price = Number(product.price) || 0;
                const quantity = Number(product.quantity) || 1;
                const total =
                  Number(product.total) || price * quantity;

                return (
                  <article
                    className="productItem"
                    key={product.id ?? index}
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={name}
                        className="productImage"
                      />
                    ) : (
                      <div className="productImage flex items-center justify-center">
                        <ShoppingBag size={25} color="#64748b" />
                      </div>
                    )}

                    <div className="productInfo">
                      <h3 className="productName">
                        {name}
                      </h3>

                      <p className="productMeta">
                        Quantity: {quantity}
                      </p>

                      <p className="productPrice">
                        ৳{total.toLocaleString("en-BD")}
                      </p>

                      {product.createdAt && (
                        <p className="productMeta">
                          <Clock
                            size={12}
                            style={{
                              display: "inline",
                              verticalAlign: "middle",
                            }}
                          />{" "}
                          {new Date(
                            product.createdAt
                          ).toLocaleDateString("en-BD")}
                        </p>
                      )}
                    </div>

                    <PackageCheck
                      size={22}
                      color="#059669"
                    />
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="emptyState">
              <div className="emptyIcon">
                <ShoppingBag size={27} />
              </div>

              <h3 className="emptyTitle">
                No Purchased Products Yet
              </h3>

              <p className="emptyText">
                Your purchased products will appear here after checkout.
              </p>

              <Link href="/products" className="shopBtn">
                Start Shopping
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </section>

        <section className="sectionCard">
          <div className="sectionHeader">
            <div>
              <h2 className="sectionTitle">
                My Account
              </h2>

              <p className="sectionDescription">
                Manage your shopping activities
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Link
              href="/orders"
              className="actionBtn secondaryBtn"
            >
              <PackageCheck size={18} />
              My Orders
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/wishlist"
              className="actionBtn secondaryBtn"
            >
              <Heart size={18} />
              My Wishlist
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/profile"
              className="actionBtn secondaryBtn"
            >
              <User size={18} />
              My Profile
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/products"
              className="actionBtn secondaryBtn"
            >
              <ShoppingBag size={18} />
              Continue Shopping
              <ArrowRight size={15} />
            </Link>

          </div>
        </section>

        <section className="overviewBanner">
          <div>
            <h2 className="overviewTitle">
              Your Shopping Snapshot
            </h2>

            <p className="overviewText">
              Your shopping activity and saved wishlist at a glance.
            </p>
          </div>

          <div className="overviewPills">
            <span className="overviewPill">
              <PackageCheck size={15} />
              Bought: {stats.boughtCount}
            </span>

            <span className="overviewPill">
              <Heart size={15} />
              Wishlist: {stats.wishlistCount}
            </span>

            <span className="overviewPill">
              <TrendingUp size={15} />
              ৳{stats.totalSpent.toLocaleString("en-BD")}
            </span>
          </div>
        </section>

      </div>
    </main>
  );
}
