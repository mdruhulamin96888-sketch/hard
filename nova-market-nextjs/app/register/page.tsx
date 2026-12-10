
import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import "./RegisterPage.css";

export const metadata: Metadata = {
  title: "Create Account | NOVA Market",
  description:
    "Create your NOVA Market account and enjoy a premium shopping experience.",
};

export default function RegisterPage() {
  return (
    <main className="register-page">
      {/* Background Effects */}
      <div className="register-ambient register-ambient--primary" />
      <div className="register-ambient register-ambient--secondary" />
      <div className="register-grid" />

      <div className="register-container">

        {/* Brand Header */}
        <header className="register-header">
          <Link href="/" className="register-logo">
            NOVA<span>.</span>
          </Link>

          <p className="register-tagline">
            Discover more. Shop better. Live brighter.
          </p>
        </header>

        {/* Register Card */}
        <section
          className="register-card"
          aria-label="Create your account"
        >
          <div className="register-card__top">

            <div className="register-card__icon">
              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
            </div>

            <div>
              <h1>Create Account</h1>
              <p>
                Join NOVA Market and start shopping today.
              </p>
            </div>

          </div>

          {/* Register Form */}
          <AuthForm mode="register" />

          {/* Card Bottom */}
          <div className="register-card__bottom">
            <span />
            <p>YOUR WORLD. YOUR MARKET.</p>
            <span />
          </div>

        </section>

        {/* Footer */}
        <footer className="register-footer">

          <div className="register-trust-badge">
            <span className="register-trust-badge__icon">
              ✦
            </span>
            <span>
              Secure & Trusted Shopping Experience
            </span>
          </div>

          <p className="register-copyright">
            © {new Date().getFullYear()} NOVA Market.
            All rights reserved.
          </p>

          <div className="register-footer__links">
            <Link href="/">Home</Link>
            <span>·</span>
            <Link href="/privacy">Privacy</Link>
            <span>·</span>
            <Link href="/terms">Terms</Link>
          </div>

        </footer>

      </div>
    </main>
  );
}
