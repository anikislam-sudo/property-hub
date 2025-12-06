"use client";

import styles from "@/styles/property-card.module.css";
import { Bed, Bath } from "lucide-react";

export default function PropertyCard({ property, onImageClick }) {
  return (
    <div className={styles.card}>
      <div
        className={styles.imageContainer}
        onClick={() => onImageClick(property)}
      >
        <img
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.features}>
          <div className={styles.feature}>
            <Bed size={16} />
            <span>Bed- {property.beds}</span>
          </div>
          <div className={styles.feature}>
            <Bath size={16} />
            <span>Bathroom- {property.bathrooms}</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.sqftIcon}>📐</span>
            <span>{property.sqft}</span>
          </div>
        </div>
        <h3 className={styles.title}>{property.title}</h3>
        <div className={styles.bottomInfo}>
          <p className={styles.price}>
            {property.price} <span className={styles.location}>/week</span>
          </p>
          {/* <span className={styles.priceType}>/week</span> */}
          <span className={styles.location}>.</span>
          <p className={styles.locationOne}>{property.location}</p>
        </div>
      </div>
    </div>
  );
}
