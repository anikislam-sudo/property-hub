"use client";

import styles from "../../styles/scrolling-logos.module.css";
import logoImg from "../../app/assets/hero/Container (1).png"; // <-- your image path
import Image from "next/image";

export default function ScrollingLogos() {
  const logos = [
    logoImg, // all items are images now
    logoImg,
    logoImg,
    logoImg,
    logoImg,
    logoImg,
    logoImg,
    logoImg,
  ];

  const displayLogos = [...logos, ...logos];

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <p className={styles.headerText}>
          TRUSTED BY +10,000 CONSULTANTS & ORGANISATIONS
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.scrollWrapper}>
          <div className={styles.scrollContent}>
            {displayLogos.map((logo, index) => (
              <div key={index} className={styles.logoItem}>
                <Image src={logo} alt="Logo" className={styles.logoImage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
