"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import styles from "../../styles/login.module.css";
import Image from "next/image";
import cityImage from "../assets/login/8f9b02489d0dfb9bffcc9e5a141014534b58b7b4.jpg";
import logoImage from "../assets/navbar/Frame 10.png";
import Link from "next/link";
const login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("rownok@gmail.com");
  const [password, setPassword] = useState("************");
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <div className={styles.leftContent}>
          <div className={styles.logo}>
            <Image
              src={logoImage}
              width={135}
              height={30}
              alt="Logo"
              priority
            />
          </div>

          <h1 className={styles.heading}>Welcome Back</h1>
          <p className={styles.subheading}>Let's login to grab amazing deal</p>
        </div>
        <button className={styles.socialButton}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            <path
              d="M19.6 10.23c0-.82-.1-1.42-.25-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z"
              fill="#4285F4"
            />
            <path
              d="M13.46 15.13c-.83.59-1.96 1-3.46 1-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 17.75 6.09 20 10 20c2.7 0 4.96-.89 6.62-2.42l-3.16-2.45z"
              fill="#34A853"
            />
            <path
              d="M3.99 10c0-.69.12-1.35.32-1.97V5.51H1.07A9.973 9.973 0 000 10c0 1.61.39 3.14 1.07 4.49l3.24-2.52c-.2-.62-.32-1.28-.32-1.97z"
              fill="#FBBC05"
            />
            <path
              d="M10 3.88c1.88 0 3.13.81 3.85 1.48l2.84-2.76C14.96.99 12.7 0 10 0 6.09 0 2.72 2.25 1.07 5.51l3.24 2.52C5.12 5.62 7.36 3.88 10 3.88z"
              fill="#EA4335"
            />
          </svg>
          Continue with Google
        </button>

        <button className={styles.socialButton}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.05 9.36c-.02-2.24 1.83-3.32 1.91-3.38-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.93-.77-1.51.02-2.9.88-3.68 2.23-1.57 2.73-.4 6.77 1.13 8.99.75 1.09 1.64 2.31 2.81 2.27 1.14-.05 1.57-.74 2.95-.74 1.38 0 1.78.74 2.93.72 1.21-.02 1.99-1.1 2.74-2.19.87-1.26 1.22-2.48 1.24-2.54-.03-.01-2.38-.91-2.41-3.62M14.8 3.82c.62-.75 1.04-1.79 .93-2.82-.9.04-1.99.6-2.63 1.35-.58.67-1.08 1.74-.94 2.77.99.08 2.01-.51 2.64-1.3" />
          </svg>
          Continue with Apple
        </button>

        <div className={styles.divider}>
          <div className={styles.dividerLine}></div>
          <span className={styles.dividerText}>Or</span>
          <div className={styles.dividerLine}></div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Password</label>
          <div className={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
            />
            <button
              className={styles.passwordToggle}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div className={styles.rememberRow}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
            />
            Remember me
          </label>
          <a className={styles.forgotLink}>Forgot Password?</a>
        </div>

        <button className={styles.loginButton}>Login</button>

        <div className={styles.signupRow}>
          Don't have an account?
          <Link className={styles.signupLink} href="/signup">
            Sign Up
          </Link>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.bannerTop}>
          Browse thousands of properties to buy, sell, or rent with trusted
          agents.
        </div>
        <div className={styles.imageContainer}>
          <Image
            src={cityImage}
            alt="City skyline"
            className={styles.cityImage}
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default login;
