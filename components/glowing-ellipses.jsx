"use client";

import { useEffect, useRef } from "react";
import styles from ".././styles/glowing-ellipses.module.css";

export default function GlowingEllipses() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const dots = [
      { x: 15, y: 10 },
      { x: 85, y: 15 },
      { x: 20, y: 60 },
      { x: 80, y: 70 },
      { x: 50, y: 20 },
      { x: 10, y: 40 },
      { x: 90, y: 85 },
      { x: 60, y: 75 },
      { x: 30, y: 50 },
      { x: 70, y: 30 },
    ];

    dots.forEach((dot, index) => {
      const el = document.createElement("div");
      el.className = styles.dot;
      el.style.cssText = `
        left: ${dot.x}%;
        top: ${dot.y}%;
        animation: ${styles.float} ${4 + (index % 3)}s ease-in-out ${
        index * 0.2
      }s infinite;
      `;
      container.appendChild(el);
    });
  }, []);

  return <div ref={containerRef} className={styles.container} />;
}
