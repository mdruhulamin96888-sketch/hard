"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  RefreshCw,
  LogOut,
  Menu,
  X,
  ShoppingBag,
  Headphones,
  Instagram,
  Facebook,
  Twitter,
  Check,
} from "lucide-react";

interface StorefrontProps {
  signedIn: boolean;
  email: string;
}

const categories = [
  {
    name: "Fashion & style",
    subtitle: "Pieces that say something about you",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    className: "cat-large",
  },
  {
    name: "Technology",
    subtitle: "Smart tools for everyday life",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85",
    className: "cat-small",
  },
  {
    name: "Home & living",
    subtitle: "Make your space feel like yours",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    className: "cat-small",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Fast, reliable delivery",
    description: "Your order arrives at your door, packed with care.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Clear prices and protected payments at every step.",
  },
  {
    icon: RefreshCw,
    title: "Simple returns",
    description: "Changed your mind? Sending an item back is easy.",
  },
  {
    icon: Headphones,
    title: "Real support",
    description: "Friendly help whenever you have a question.",
  },
];

export default function Storefront({ signedIn, email }: StorefrontProps) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const username = email?.split("@")[0] || "there";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function logout() {
    try {
      setLoggingOut(true);
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Logout failed");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setLoggingOut(false);
    }
  }

  const closeMenu = () => setMenu(false);

  return (
    <div className="nova">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600&display=swap");

        * {
          box-sizing: border-box;
        }
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 88px;
          color-scheme: dark;
        }
        body {
          margin: 0;
          background: #07090d;
        }

        .nova {
          --bg: #07090d;
          --panel: #0d1118;
          --panel-2: #121722;
          --line: rgba(255, 255, 255, 0.08);
          --line-strong: rgba(255, 255, 255, 0.16);
          --text: #eef1f6;
          --muted: #8d95a7;
          --accent: #7c9bff;
          --accent-ink: #0a1030;
          --radius: 14px;
          background: var(--bg);
          color: var(--text);
          font-family: "Inter", system-ui, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          min-height: 100vh;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }
        .nova a {
          color: inherit;
          text-decoration: none;
        }
        .nova button {
          font: inherit;
        }
        .nova :focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
          border-radius: 8px;
        }
        .nova h1,
        .nova h2,
        .nova h3,
        .nova .logo {
          font-family: "Bricolage Grotesque", "Inter", sans-serif;
          color: #fff;
          margin: 0;
        }
        .container {
          width: min(1180px, calc(100% - 48px));
          margin-inline: auto;
        }

        /* Buttons */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 46px;
          padding: 0 22px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid transparent;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .btn-primary {
          background: var(--accent);
          color: var(--accent-ink) !important;
        }
        .btn-primary:hover {
          background: #95afff;
          transform: translateY(-1px);
        }
        .btn-ghost {
          border-color: var(--line-strong);
          color: var(--text);
        }
        .btn-ghost:hover {
          background: rgba(255, 255, 255, 0.06);
        }
        .btn-sm {
          height: 40px;
          padding: 0 18px;
          font-size: 13px;
        }

        /* Notice bar */
        .notice {
          text-align: center;
          padding: 9px 20px;
          font-size: 13px;
          color: var(--muted);
          background: var(--panel);
          border-bottom: 1px solid var(--line);
        }
        .notice b {
          color: var(--text);
          font-weight: 500;
        }

        /* Header */
        .header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(7, 9, 13, 0.7);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid transparent;
          transition: border-color 0.25s, background 0.25s;
        }
        .header.scrolled {
          background: rgba(7, 9, 13, 0.92);
          border-color: var(--line);
        }
        .nav {
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .logoMark {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: var(--accent);
          color: var(--accent-ink);
        }
        .logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .navLinks {
          display: flex;
          gap: 32px;
          font-size: 14px;
          color: var(--muted);
        }
        .navLinks a:hover {
          color: #fff;
        }
        .navActions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .welcome {
          max-width: 140px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 13px;
          color: var(--muted);
          margin-right: 4px;
        }
        .iconBtn {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: transparent;
          border: 1px solid var(--line-strong);
          color: var(--text);
          cursor: pointer;
          transition: background 0.2s;
        }
        .iconBtn:hover {
          background: rgba(255, 255, 255, 0.06);
        }
        .iconBtn:disabled {
          opacity: 0.5;
          cursor: wait;
        }
        .menuBtn {
          display: none;
        }
        .mobileMenu {
          display: none;
        }

        /* Hero */
        .hero {
          padding: 96px 0 104px;
        }
        .heroGrid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 64px;
          align-items: center;
        }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 6px 14px 6px 8px;
          border: 1px solid var(--line-strong);
          border-radius: 999px;
          font-size: 13px;
          color: var(--muted);
        }
        .pill i {
          width: 8px;
          height: 8px;
          margin-left: 6px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(124, 155, 255, 0.18);
        }
        .hero h1 {
          margin-top: 26px;
          font-size: clamp(44px, 6vw, 72px);
          line-height: 1.04;
          letter-spacing: -2.5px;
          font-weight: 600;
          max-width: 11em;
        }
        .hero h1 span {
          color: var(--muted);
        }
        .lead {
          margin: 24px 0 0;
          max-width: 460px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.7;
        }
        .heroBtns {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 36px;
        }
        .heroChecks {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 24px;
          margin-top: 36px;
          padding: 0;
          list-style: none;
          font-size: 13px;
          color: var(--muted);
        }
        .heroChecks li {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .heroChecks svg {
          color: var(--accent);
        }

        .heroVisual {
          position: relative;
        }
        .heroVisual img {
          display: block;
          width: 100%;
          height: 520px;
          object-fit: cover;
          border-radius: 24px;
          border: 1px solid var(--line);
          filter: brightness(0.82);
        }
        .heroCard {
          position: absolute;
          left: -28px;
          bottom: 32px;
          max-width: 260px;
          padding: 18px 20px;
          border-radius: var(--radius);
          background: rgba(13, 17, 24, 0.88);
          border: 1px solid var(--line-strong);
          backdrop-filter: blur(14px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
        .heroCard b {
          display: block;
          font-size: 15px;
          color: #fff;
        }
        .heroCard small {
          color: var(--muted);
          font-size: 13px;
        }

        /* One orchestrated entrance, hero only */
        .hero .heroCopy > *,
        .hero .heroVisual {
          animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }
        .hero .heroCopy > :nth-child(2) {
          animation-delay: 0.08s;
        }
        .hero .heroCopy > :nth-child(3) {
          animation-delay: 0.16s;
        }
        .hero .heroCopy > :nth-child(4) {
          animation-delay: 0.24s;
        }
        .hero .heroCopy > :nth-child(5) {
          animation-delay: 0.32s;
        }
        .hero .heroVisual {
          animation-delay: 0.2s;
        }
        @keyframes rise {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
        }

        /* Sections */
        .section {
          padding: 96px 0;
        }
        .sectionHead {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          margin-bottom: 40px;
        }
        .sectionHead h2 {
          font-size: clamp(30px, 4vw, 44px);
          letter-spacing: -1.4px;
          line-height: 1.1;
          font-weight: 600;
          max-width: 14em;
        }
        .sectionHead p {
          margin: 0;
          max-width: 360px;
          color: var(--muted);
        }

        /* Categories: bento layout */
        .catGrid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 16px;
          height: 560px;
        }
        .cat {
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid var(--line);
          background: var(--panel);
          isolation: isolate;
        }
        .cat-large {
          grid-row: span 2;
        }
        .cat img {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.7);
          transition: transform 0.6s ease, filter 0.4s ease;
        }
        .cat:hover img {
          transform: scale(1.04);
          filter: brightness(0.82);
        }
        .cat::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(0deg, rgba(7, 9, 13, 0.92), transparent 60%);
        }
        .catBody {
          position: absolute;
          left: 28px;
          right: 70px;
          bottom: 26px;
        }
        .cat h3 {
          font-size: 24px;
          letter-spacing: -0.5px;
          font-weight: 600;
        }
        .cat-large h3 {
          font-size: 32px;
        }
        .cat p {
          margin: 6px 0 0;
          color: #c3cad8;
          font-size: 14px;
        }
        .catArrow {
          position: absolute;
          right: 24px;
          bottom: 28px;
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--line-strong);
          backdrop-filter: blur(8px);
          transition: background 0.25s, color 0.25s;
        }
        .cat:hover .catArrow {
          background: var(--accent);
          color: var(--accent-ink);
        }

        /* Benefits: one panel, divided columns */
        .band {
          background: var(--panel);
          border-block: 1px solid var(--line);
        }
        .benefits {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          margin-top: 8px;
        }
        .benefit {
          padding: 8px 28px 8px 0;
        }
        .benefit + .benefit {
          padding-left: 28px;
          border-left: 1px solid var(--line);
        }
        .benefitIcon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          margin-bottom: 20px;
          border-radius: 12px;
          color: var(--accent);
          background: rgba(124, 155, 255, 0.1);
        }
        .benefit h3 {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.2px;
        }
        .benefit p {
          margin: 8px 0 0;
          color: var(--muted);
          font-size: 14px;
        }

        /* About */
        .aboutGrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 72px;
          align-items: center;
        }
        .aboutImg img {
          display: block;
          width: 100%;
          height: 460px;
          object-fit: cover;
          border-radius: 22px;
          border: 1px solid var(--line);
          filter: brightness(0.85);
        }
        .aboutCopy h2 {
          font-size: clamp(30px, 4vw, 44px);
          letter-spacing: -1.4px;
          line-height: 1.1;
          font-weight: 600;
        }
        .aboutCopy > p {
          margin: 20px 0 0;
          max-width: 480px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
        }
        .points {
          display: grid;
          gap: 14px;
          margin: 28px 0 36px;
          padding: 0;
          list-style: none;
        }
        .points li {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .tick {
          flex: none;
          width: 22px;
          height: 22px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: var(--accent);
          background: rgba(124, 155, 255, 0.12);
        }

        /* CTA */
        .cta {
          padding: 0 0 96px;
        }
        .ctaBox {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          padding: 56px 60px;
          border-radius: 24px;
          border: 1px solid var(--line-strong);
          background: radial-gradient(
              600px 260px at 100% 0%,
              rgba(124, 155, 255, 0.18),
              transparent 70%
            ),
            var(--panel);
        }
        .ctaBox h2 {
          font-size: clamp(28px, 3.6vw, 40px);
          letter-spacing: -1.2px;
          font-weight: 600;
          max-width: 14em;
          line-height: 1.12;
        }
        .ctaBox p {
          margin: 12px 0 0;
          color: var(--muted);
        }
        .ctaBox .btn {
          flex: none;
        }

        /* Footer */
        .footer {
          padding: 64px 0 28px;
          border-top: 1px solid var(--line);
          background: #05070a;
        }
        .footerGrid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 48px;
        }
        .footerBrand p {
          max-width: 290px;
          margin: 18px 0 0;
          color: var(--muted);
          font-size: 14px;
        }
        .socials {
          display: flex;
          gap: 8px;
          margin-top: 22px;
        }
        .socials a {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          color: var(--muted);
          transition: color 0.2s, background 0.2s;
        }
        .socials a:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.07);
        }
        .footerCol h4 {
          margin: 6px 0 18px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
        }
        .footerCol a,
        .footerCol span {
          display: block;
          margin: 10px 0;
          font-size: 14px;
          color: var(--muted);
        }
        .footerCol a:hover {
          color: #fff;
        }
        .footerBottom {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding-top: 24px;
          border-top: 1px solid var(--line);
          font-size: 13px;
          color: #646d7e;
        }

        /* Responsive */
        @media (max-width: 960px) {
          .heroGrid,
          .aboutGrid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .heroVisual img {
            height: 400px;
          }
          .heroCard {
            left: 16px;
          }
          .benefits {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px 0;
          }
          .benefit:nth-child(3) {
            padding-left: 0;
            border-left: 0;
          }
          .footerGrid {
            grid-template-columns: 1fr 1fr;
          }
          .footerBrand {
            grid-column: 1 / -1;
          }
          .sectionHead {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
          }
        }

        @media (max-width: 720px) {
          .container {
            width: min(1180px, calc(100% - 32px));
          }
          .navLinks,
          .navActions .btn,
          .welcome {
            display: none;
          }
          .menuBtn {
            display: grid;
          }
          .mobileMenu {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 12px 16px 20px;
            border-top: 1px solid var(--line);
            background: #090c12;
          }
          .mobileMenu a {
            padding: 12px 4px;
            color: var(--text);
            border-bottom: 1px solid var(--line);
          }
          .hero {
            padding: 56px 0 64px;
          }
          .hero h1 {
            letter-spacing: -1.6px;
          }
          .section {
            padding: 64px 0;
          }
          .catGrid {
            grid-template-columns: 1fr;
            grid-template-rows: none;
            height: auto;
          }
          .cat,
          .cat-large {
            grid-row: auto;
            min-height: 280px;
          }
          .benefits {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .benefit,
          .benefit + .benefit {
            padding: 0;
            border: 0;
          }
          .aboutImg img {
            height: 320px;
          }
          .ctaBox {
            flex-direction: column;
            align-items: flex-start;
            padding: 36px 24px;
          }
          .footerBottom {
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="notice">
        <b>Welcome to NOVA Market.</b> Browse our latest arrivals today.
      </div>

      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav">
          <Link href="/" className="brand" aria-label="NOVA home">
            <span className="logoMark">
              <ShoppingBag size={18} />
            </span>
            <span className="logo">NOVA</span>
          </Link>

          <nav className="navLinks" aria-label="Main">
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#why">Why NOVA</a>
            <a href="#about">About</a>
            <a href="/dashboard">Dashboard</a>
          </nav>

          <div className="navActions">
            {signedIn ? (
              <>
                <span className="welcome">Hi, {username}</span>
                <button
                  className="iconBtn"
                  onClick={logout}
                  disabled={loggingOut}
                  aria-label="Log out"
                  title="Log out"
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <Link href="/sign-in" className="btn btn-ghost btn-sm">
                Sign in
              </Link>
            )}
            <Link href="/products" className="btn btn-primary btn-sm">
              Shop now
            </Link>
            <button
              className="iconBtn menuBtn"
              onClick={() => setMenu(!menu)}
              aria-label="Toggle menu"
              aria-expanded={menu}
            >
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {menu && (
          <div className="mobileMenu">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#categories" onClick={closeMenu}>Categories</a>
            <a href="#why" onClick={closeMenu}>Why NOVA</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <Link href="/products" onClick={closeMenu}>Shop all products</Link>
            {!signedIn && (
              <Link href="/login" onClick={closeMenu}>Sign in</Link>
            )}
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero">
          <div className="container heroGrid">
            <div className="heroCopy">
              <span className="pill">
                <i /> New arrivals every week
              </span>

              <h1>
                Find things that make everyday <span>better.</span>
              </h1>

              <p className="lead">
                Carefully selected essentials, exciting discoveries and honest
                value, all in one place.
              </p>

              <div className="heroBtns">
                <Link href="/products" className="btn btn-primary">
                  Shop products <ArrowRight size={17} />
                </Link>
                <a href="#categories" className="btn btn-ghost">
                  Browse categories
                </a>
              </div>

              <ul className="heroChecks">
                <li><Check size={15} /> Carefully selected</li>
                <li><Check size={15} /> Great value</li>
                <li><Check size={15} /> Easy shopping</li>
              </ul>
            </div>

            <div className="heroVisual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90"
                alt="A modern boutique with neatly displayed products"
                fetchPriority="high"
              />
              <div className="heroCard">
                <b>Your kind of shopping</b>
                <small>Curated for curious minds.</small>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="sectionHead">
              <h2>Shop by category</h2>
              <p>
                Three places to start, each chosen for modern living, style and
                everyday convenience.
              </p>
            </div>

            <div className="catGrid">
              {categories.map((cat) => (
                <Link
                  href="/products"
                  key={cat.name}
                  className={`cat ${cat.className}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.image} alt="" loading="lazy" />
                  <div className="catBody">
                    <h3>{cat.name}</h3>
                    <p>{cat.subtitle}</p>
                  </div>
                  <span className="catArrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why NOVA */}
        <section id="why" className="section band">
          <div className="container">
            <div className="sectionHead">
              <h2>Built around your experience</h2>
              <p>
                Every detail is designed to make finding and receiving what you
                love effortless.
              </p>
            </div>

            <div className="benefits">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="benefit">
                    <div className="benefitIcon">
                      <Icon size={21} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container aboutGrid">
            <div className="aboutImg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85"
                alt="Curated lifestyle essentials"
                loading="lazy"
              />
            </div>

            <div className="aboutCopy">
              <h2>Shopping that feels personal</h2>
              <p>
                Online shopping shouldn’t feel overwhelming. NOVA brings
                together clean design, verified quality and a smooth checkout so
                you can focus on what inspires you.
              </p>

              <ul className="points">
                <li>
                  <span className="tick"><Check size={13} /></span>
                  Handpicked products across lifestyle and tech
                </li>
                <li>
                  <span className="tick"><Check size={13} /></span>
                  Transparent pricing with no hidden fees
                </li>
                <li>
                  <span className="tick"><Check size={13} /></span>
                  Fast dispatch and real-time order tracking
                </li>
              </ul>

              <Link href="/products" className="btn btn-primary">
                Start exploring <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="container">
            <div className="ctaBox">
              <div>
                <h2>Step into a smarter way to shop</h2>
                <p>
                  Browse the latest arrivals and find essentials for your
                  everyday routine.
                </p>
              </div>
              <Link href="/products" className="btn btn-primary">
                Browse collection <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footerGrid">
            <div className="footerBrand">
              <Link href="/" className="brand" aria-label="NOVA home">
                <span className="logoMark">
                  <ShoppingBag size={18} />
                </span>
                <span className="logo">NOVA</span>
              </Link>
              <p>
                Curated essentials, modern technology and everyday lifestyle
                finds, delivered to your door.
              </p>
              <div className="socials">
                <a href="#home" aria-label="Instagram"><Instagram size={16} /></a>
                <a href="#home" aria-label="Facebook"><Facebook size={16} /></a>
                <a href="#home" aria-label="Twitter"><Twitter size={16} /></a>
              </div>
            </div>

            <div className="footerCol">
              <h4>Shop</h4>
              <Link href="/products">All products</Link>
              <a href="#categories">Fashion &amp; style</a>
              <a href="#categories">Technology</a>
              <a href="#categories">Home &amp; living</a>
            </div>

            <div className="footerCol">
              <h4>Company</h4>
              <a href="/dashboard">Dashboard</a>
              <a href="#about">About</a>
              <a href="#why">Why NOVA</a>
              <Link href="/login">Account</Link>
            </div>

            <div className="footerCol">
              <h4>Support</h4>
              <span>Shipping &amp; returns</span>
              <span>Privacy policy</span>
              <span>Terms of service</span>
            </div>
          </div>

          <div className="footerBottom">
            <span>© {new Date().getFullYear()} NOVA Market. All rights reserved.</span>
            <span>Made for effortless everyday discovery.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}