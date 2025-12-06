"use client";

import styles from "@/styles/image-modal.module.css";
import { X } from "lucide-react";
import { useState } from "react";

export default function ImageModal({ property, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock gallery images - in production, these would come from property data
  const galleryImages = [
    property?.image || "/placeholder.svg",
    "/modern-house-interior.jpg",
    "/luxury-bedroom.jpg",
    "/modern-kitchen.jpg",
    "/outdoor-pool.jpg",
  ];

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          <X size={24} />
        </button>

        <div className={styles.mainImageContainer}>
          <img
            src={galleryImages[currentImageIndex] || "/placeholder.svg"}
            alt={`Property view ${currentImageIndex + 1}`}
            className={styles.mainImage}
          />
        </div>

        <div className={styles.thumbnailGallery}>
          {galleryImages.map((image, index) => (
            <button
              key={index}
              className={`${styles.thumbnail} ${
                currentImageIndex === index ? styles.activeThumbnail : ""
              }`}
              onClick={() => handleThumbnailClick(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Thumbnail ${index + 1}`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
