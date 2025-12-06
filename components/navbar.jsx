"use client";

import styles from "@/styles/navbar.module.css";
import { Heart, Menu } from "lucide-react";
import { useState } from "react";
import logoImage from "@/app/assets/navbar/Frame 10.png";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Navbar({ onNavigate }) {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (section) => {
    setActiveNav(section);
    onNavigate(section);
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Logo */}
          <div className={styles.logo}>
            <Image
              src={logoImage}
              width={135}
              height={30}
              alt="Logo"
              priority
            />
          </div>

          {/* Desktop Navigation Links */}
          <div className={styles.navLinks}>
            {["home", "buy", "rent", "sell", "agents", "blogs", "contact"].map(
              (item) => (
                <button
                  key={item}
                  className={`${styles.navLink} ${
                    activeNav === item ? styles.active : ""
                  }`}
                  onClick={() => handleNavClick(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              )
            )}
          </div>

          {/* Right Side Actions */}
          <div className={styles.rightActions}>
            <button className={styles.favoriteBtn}>
              <Heart size={20} strokeWidth={2} />
              <span className={styles.favoriteLabel}>Favorite</span>
            </button>
            <button className={styles.loginBtn}>
              <Link href="/login">
                <span>Login Now</span>
              </Link>
            </button>

            {/* Hamburger Icon */}
            <button
              className={styles.hamburgerBtn}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavClick}
        activeNav={activeNav}
      />
    </>
  );
}
