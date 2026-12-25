"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { AuthButton } from "@/components/auth/auth-button";
import { CartLink } from "@/components/layout/cart-link";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="wrapper site-header-inner">
        <Link href="/" className="brand" onClick={closeMenu}>
          <Image
            src="/logo/logo.png"
            alt=""
            width={32}
            height={32}
            loading="eager"
          />
          Amaris
        </Link>

        <nav
          id="mobile-navigation"
          className={`site-nav${menuOpen ? " site-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/shop" onClick={closeMenu}>
            Shop
          </Link>
          <Link href="/gallery" onClick={closeMenu}>
            Gallery
          </Link>
          <Link href="/profile" onClick={closeMenu}>
            Profile
          </Link>
          <Link href="/privacy" onClick={closeMenu}>
            Privacy
          </Link>
          <div className="mobile-auth">
            <AuthButton />
          </div>
        </nav>

        <div className="site-header-actions">
          <CartLink />
          <div className="desktop-auth">
            <AuthButton />
          </div>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <FiX aria-hidden="true" />
            ) : (
              <FiMenu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
