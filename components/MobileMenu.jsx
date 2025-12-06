"use client";

import { X } from "lucide-react";
import styles from "../styles/MobleMenu.module.css";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function MobileMenu({ isOpen, onClose, onNavigate, activeNav }) {
  if (!isOpen) return null;

  const navItems = [
    "home",
    "buy",
    "rent",
    "sell",
    "agents",
    "blogs",
    "contact",
  ];

  return (
    <div className={styles.overlay}>
      <div className={styles.menu}>
        <button className={styles.closeBtn} onClick={onClose}>
          <X size={24} />
        </button>

        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <button
              key={item}
              className={`${styles.navLink} ${
                activeNav === item ? styles.active : ""
              }`}
              onClick={() => {
                onNavigate(item);
                onClose();
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.bottomActions}>
          <button className={styles.favoriteBtn}>
            <Heart size={20} strokeWidth={2} />
            <span>Favorite</span>
          </button>
          <Link href="/login" className={styles.loginBtn}>
            Login Now
          </Link>
        </div>
      </div>
    </div>
  );
}
