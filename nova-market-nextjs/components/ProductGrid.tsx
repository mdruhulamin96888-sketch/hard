
"use client";

// @ts-expect-error CSS side-effect imports are handled by Next.js.
import "./ProductGrid.css";

import { childrenProducts } from "@/lib/children-cloth";
import { womanProducts } from "@/lib/woman-cloth";
import { products } from "@/lib/products";
import { clothProducts } from "@/lib/cloth";
import "./ProductDetails.css";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";

import {
  Search,
  Star,
  ArrowUpRight,
  Smartphone,
  Sparkles,
  ShieldCheck,
  Truck,
  X,
  Shirt,
  Baby,
  ChevronRight,
  Home,
  SlidersHorizontal,
  Heart,
} from "lucide-react";

type ProductGridProps = {
  pageType?: "phone" | "cloth" | "woman" | "children";
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=85";

const getFallbackImage = (name: string, department: string) => {
  const value = `${name} ${department}`.toLowerCase();

  if (
    value.includes("shirt") ||
    value.includes("cloth") ||
    value.includes("dress") ||
    value.includes("fashion")
  ) {
    return "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85";
  }

  if (
    value.includes("kid") ||
    value.includes("children") ||
    value.includes("baby")
  ) {
    return "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&auto=format&fit=crop&q=85";
  }

  return FALLBACK_IMAGE;
};

const pageConfig = {
  phone: {
    title: "Innovation",
    highlight: "In Your Hands.",
    subtitle:
      "Discover powerful smartphones with stunning design, premium performance and next-generation technology.",
    badge: "PREMIUM SMARTPHONE COLLECTION",
    heading: "Find Your",
    headingHighlight: "Perfect Phone.",
    description: "Explore our exclusive smartphone collection.",
    search: "Search smartphones...",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1000&auto=format&fit=crop&q=85",
  },

  cloth: {
    title: "Fashion",
    highlight: "Define Your Style.",
    subtitle:
      "Discover modern fashion, premium clothing and timeless styles made for everyday confidence.",
    badge: "PREMIUM FASHION COLLECTION",
    heading: "Explore",
    headingHighlight: "Fashion World.",
    description: "Discover our complete clothing and fashion collection.",
    search: "Search fashion products...",
    icon: Shirt,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&auto=format&fit=crop&q=85",
  },

  woman: {
    title: "Women's",
    highlight: "Fashion Collection.",
    subtitle:
      "Discover beautiful outfits and elegant styles designed for comfort and confidence.",
    badge: "WOMEN'S FASHION COLLECTION",
    heading: "Discover",
    headingHighlight: "Women's Style.",
    description: "Explore our women's fashion collection.",
    search: "Search women's fashion...",
    icon: Shirt,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&auto=format&fit=crop&q=85",
  },

  children: {
    title: "Kids",
    highlight: "Little Fashion Stars.",
    subtitle:
      "Find adorable, comfortable and stylish clothing for your little ones.",
    badge: "CHILDREN'S FASHION COLLECTION",
    heading: "Explore",
    headingHighlight: "Kids Fashion.",
    description: "Explore comfortable and stylish children's clothing.",
    search: "Search children's products...",
    icon: Baby,
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1000&auto=format&fit=crop&q=85",
  },
};

const navigation = [
  { name: "Phones", href: "/products", icon: Smartphone },
  { name: "Clothes", href: "/products/cloth", icon: Shirt },
  { name: "Women", href: "/products/woman-cloth", icon: Shirt },
  { name: "Children", href: "/products/children-cloth", icon: Baby },
];

export default function ProductGrid({
  pageType = "phone",
}: ProductGridProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [wishlistLoaded, setWishlistLoaded] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("nova-wishlist");

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setWishlist(parsed.map(String));
        }
      }
    } catch (error) {
      console.error("Wishlist loading error:", error);
    } finally {
      setWishlistLoaded(true);
    }
  }, []);

  // Save wishlist after loading
  useEffect(() => {
    if (!wishlistLoaded) return;

    try {
      localStorage.setItem(
        "nova-wishlist",
        JSON.stringify(wishlist)
      );
    } catch (error) {
      console.error("Wishlist saving error:", error);
    }
  }, [wishlist, wishlistLoaded]);

  // Add / Remove Wishlist
  const handleWishlist = (productId: string) => {
    setWishlist((previous) => {
      const exists = previous.includes(productId);

      if (exists) {
        return previous.filter((id) => id !== productId);
      }

      return [...previous, productId];
    });
  };

  const config = pageConfig[pageType] ?? pageConfig.phone;
  const PageIcon = config.icon;

  const activeHref = {
    phone: "/products",
    cloth: "/products/cloth",
    woman: "/products/woman-cloth",
    children: "/products/children-cloth",
  }[pageType];

  // Select products
  const pageProducts = useMemo(() => {
    switch (pageType) {
      case "phone":
        return products.filter(
          (product) => product.department === "phone"
        );

      case "cloth":
        return clothProducts;

      case "woman":
        return womanProducts;

      case "children":
        return childrenProducts;

      default:
        return [];
    }
  }, [pageType]);

  // Categories
  const categories = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(
          pageProducts.map((product) => product.category)
        )
      ),
    ];
  }, [pageProducts]);

  // Search, filter and sorting
  const shown = useMemo(() => {
    let result = pageProducts.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const searchText = query.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
      );
    }

    return result;
  }, [pageProducts, category, query, sort]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <main className="novaPage">

      {/* ANNOUNCEMENT */}

      <div className="novaAnnouncement">
        <Sparkles size={15} />
        <span>WELCOME TO NOVA MARKET</span>
        <span className="announcementDivider">·</span>
        <span>DISCOVER SOMETHING EXTRAORDINARY</span>
      </div>

      {/* NAVBAR */}

      <header className="novaNavbar">
        <Link href="/" className="novaLogo">
          NOVA<span>.</span>
        </Link>

        <nav className="novaNavLinks">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <a href="#collection">Collection</a>
        </nav>

        <Link href="/products" className="navShopButton">
          Shop Now <ArrowUpRight size={16} />
        </Link>
      </header>

      {/* DEPARTMENT NAVIGATION */}

      <section className="novaPageNavigation">
        <div className="pageNavigationHeading">
          <span>EXPLORE OUR DEPARTMENTS</span>
          <p>Choose your favorite shopping category.</p>
        </div>

        <div className="novaPageNavLinks">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.href === activeHref;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`novaPageNavItem ${
                  active ? "activePageNav" : ""
                }`}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                <ChevronRight size={15} />
              </Link>
            );
          })}
        </div>
      </section>

      {/* BREADCRUMB */}

      <div className="novaBreadcrumb">
        <Link href="/">
          <Home size={14} /> Home
        </Link>

        <ChevronRight size={14} />

        <Link href="/products">Shop</Link>

        <ChevronRight size={14} />

        <span>
          {navigation.find(
            (item) => item.href === activeHref
          )?.name}
        </span>
      </div>

      {/* HERO */}

      <section className="novaHero">
        <div className="heroOrb orbOne" />
        <div className="heroOrb orbTwo" />

        <div className="novaHeroContent">
          <div className="novaBadge">
            <Sparkles size={15} />
            {config.badge}
          </div>

          <h1>
            {config.title}
            <br />
            <span>{config.highlight}</span>
          </h1>

          <p>{config.subtitle}</p>

          <div className="heroActions">
            <a href="#collection" className="primaryButton">
              Explore Collection
              <ArrowUpRight size={18} />
            </a>

            <div className="heroQuality">
              <ShieldCheck size={18} />
              <span>Premium Selection</span>
            </div>
          </div>

          <div className="novaStats">
            <div>
              <strong>
                {String(pageProducts.length).padStart(2, "0")}+
              </strong>
              <span>Products</span>
            </div>

            <div>
              <strong>06+</strong>
              <span>Top Brands</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>
        </div>

        <div className="novaHeroImage">
          <div className="phoneAura" />

          <div className="heroImageFrame">
            <img
              src={config.image}
              alt="NOVA collection"
              onError={(e) => {
                const img = e.currentTarget;

                if (img.dataset.fallback !== "true") {
                  img.dataset.fallback = "true";
                  img.src = FALLBACK_IMAGE;
                }
              }}
            />
          </div>

          <div className="heroFloatingCard">
            <div className="floatingPhoneIcon">
              <PageIcon size={22} />
            </div>

            <div>
              <strong>Premium Collection</strong>
              <span>Quality meets elegance</span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="novaBenefits">
        <div>
          <ShieldCheck />
          <span>
            <strong>Premium Quality</strong>
            <small>Carefully selected products</small>
          </span>
        </div>

        <div>
          <Truck />
          <span>
            <strong>Fast Delivery</strong>
            <small>Convenient shopping experience</small>
          </span>
        </div>

        <div>
          <PageIcon />
          <span>
            <strong>Exclusive Collection</strong>
            <small>Modern premium products</small>
          </span>
        </div>
      </section>

      {/* COLLECTION */}

      <section className="novaCollection" id="collection">

        <div className="collectionHeading">
          <div>
            <span className="collectionEyebrow">
              <span /> OUR EXCLUSIVE COLLECTION
            </span>

            <h2>
              {config.heading}{" "}
              <span>{config.headingHighlight}</span>
            </h2>

            <p>{config.description}</p>
          </div>

          <div className="productCount">
            <PageIcon size={18} />
            {shown.length} Products
          </div>
        </div>

        {/* SEARCH AND SORT */}

        <div className="novaToolbar">
          <div className="novaSearch">
            <Search size={19} />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={config.search}
              aria-label="Search products"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="novaSortWrapper">
            <SlidersHorizontal size={17} />

            <select
              className="novaSort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured Products</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* CATEGORY FILTER */}

        <div className="novaCategories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item ? "selectedCategory" : ""
              }
            >
              {item}
            </button>
          ))}

          {(query || category !== "All" || sort !== "featured") && (
            <button
              type="button"
              className="clearFilters"
              onClick={resetFilters}
            >
              <X size={14} /> Clear filters
            </button>
          )}
        </div>

        {/* PRODUCT GRID */}

        <div className="novaProductGrid">

          {shown.map((product) => {
            const oldPrice = product.oldPrice ?? 0;

            const discount =
              oldPrice > product.price
                ? Math.round(
                    (1 - product.price / oldPrice) * 100
                  )
                : 0;

            const productId = String(product.id);
            const isWishlisted = wishlist.includes(productId);

            const fallback = getFallbackImage(
              product.name,
              pageType
            );

            return (
              <div
                key={`${pageType}-${productId}`}
                className="novaProductCard relative"
              >

                {/* Product Link */}

                <Link
                  href={`/products/${product.id}`}
                  className="block"
                >

                  <div className="novaProductImage">

                    <img
                      src={product.image || fallback}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        const img = e.currentTarget;

                        if (img.dataset.fallback !== "true") {
                          img.dataset.fallback = "true";
                          img.src = fallback;
                        }
                      }}
                    />

                    {discount > 0 && (
                      <span className="novaDiscount">
                        {discount}% OFF
                      </span>
                    )}

                    <span className="novaImageLabel">
                      <Sparkles size={12} /> PREMIUM
                    </span>

                    <div className="novaQuickView">
                      View Details <ArrowUpRight size={16} />
                    </div>

                  </div>

                  <div className="novaProductInfo">

                    <div className="novaProductMeta">
                      <span>{product.category}</span>
                      <ShieldCheck size={15} />
                    </div>

                    <h3>{product.name}</h3>

                    <div className="novaRating">
                      <Star size={15} fill="currentColor" />

                      <strong>{product.rating ?? 0}</strong>

                      <span>
                        ({product.reviews ?? 0} reviews)
                      </span>
                    </div>

                    <div className="novaPrice">
                      <strong>
                        ${Number(product.price).toFixed(2)}
                      </strong>

                      {discount > 0 && (
                        <del>
                          ${Number(oldPrice).toFixed(2)}
                        </del>
                      )}
                    </div>

                    <div className="novaProductAction">
                      <span>Explore Product</span>

                      <span className="novaArrow">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                  </div>

                </Link>

                {/* Wishlist Button */}

                <button
                  type="button"
                  onClick={() => handleWishlist(productId)}
                  aria-label={
                    isWishlisted
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  title={
                    isWishlisted
                      ? "Remove from Wishlist"
                      : "Add to Wishlist"
                  }
                  className={`absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 ${
                    isWishlisted
                      ? "border-rose-500 bg-rose-500 text-white"
                      : "border-white/20 bg-black/70 text-white hover:border-rose-500 hover:bg-rose-500"
                  }`}
                >
                  <Heart
                    size={19}
                    fill={
                      isWishlisted
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

              </div>
            );
          })}

        </div>

        {/* EMPTY STATE */}

        {shown.length === 0 && (
          <div className="novaEmpty">
            <PageIcon size={42} />

            <h3>
              {pageProducts.length === 0
                ? "No products in this department"
                : "No products found"}
            </h3>

            <p>
              {pageProducts.length === 0
                ? "Please check your product data file and category values."
                : "Try another search or choose a different category."}
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              View All Products
            </button>
          </div>
        )}

      </section>

      {/* FOOTER */}

      <footer className="novaFooter">
        <Link href="/" className="novaLogo">
          NOVA<span>.</span>
        </Link>

        <p>Technology. Quality. Lifestyle.</p>

        <span>
          © {new Date().getFullYear()} NOVA Market.
          All rights reserved.
        </span>
      </footer>

    </main>
  );
}
