"use client";

import { useState } from "react";
import styles from "@/styles/property-listing.module.css";
import PropertyCard from "./property-card";
import Sidebar from "./sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";

const properties = [
  {
    id: 1,
    image: "/maple-grove-garden-house.jpg",
    title: "Maple Grove Garden House",
    price: "$280",
    priceType: "/week",
    location: "New York, USA",
    beds: 4,
    bathrooms: 4,
    sqft: "5000ft",
  },
  {
    id: 2,
    image: "/sunset-towers-luxury-apartment.jpg",
    title: "Sunset Towers Eklosbet",
    price: "$340",
    priceType: "/week",
    location: "New York, USA",
    beds: 7,
    bathrooms: 4,
    sqft: "6600ft",
  },
  {
    id: 3,
    image: "/riverside-retreat-modern-house.jpg",
    title: "Riverside Retreat",
    price: "$280",
    priceType: "/week",
    location: "New York, USA",
    beds: 4,
    bathrooms: 3,
    sqft: "5000ft",
  },
  {
    id: 4,
    image: "/golden-meadows-luxury-property.jpg",
    title: "Golden Meadows",
    price: "$280",
    priceType: "/week",
    location: "New York, USA",
    beds: 6,
    bathrooms: 4,
    sqft: "4500ft",
  },
  {
    id: 5,
    image: "/ocean-sea-breeze-villa.jpg",
    title: "Ocean Sea Breeze",
    price: "$280",
    priceType: "/week",
    location: "New York, USA",
    beds: 8,
    bathrooms: 5,
    sqft: "6500ft",
  },
  {
    id: 6,
    image: "/urban-nest-lofts-downtown.jpg",
    title: "The Urban Nest Lofts",
    price: "$280",
    priceType: "/week",
    location: "New York, USA",
    beds: 6,
    bathrooms: 4,
    sqft: "5500ft",
  },
];

export default function PropertyListing({ onImageClick }) {
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;
  const totalPages = Math.ceil(properties.length / propertiesPerPage);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.titleSection}>
              <div>
                <h2 className={styles.title}>Property</h2>
                <p className={styles.subtitle}> --- Showing result- (12)</p>
              </div>
            </div>
            <div className={styles.sortSection}>
              <label className={styles.sortLabel}>Sort by</label>
              <select className={styles.sortDropdown}>
                <option>Low to High</option>
                <option>High to Low</option>
              </select>
            </div>
          </div>

          {/* Properties Grid */}
          <div className={styles.grid}>
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onImageClick={onImageClick}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <button className={`${styles.pageBtn} ${styles.prev}`} disabled>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 12H7M11 18l-6-6 6-6"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Previous
            </button>
            <div className={styles.pageNumbers}>
              <button className={`${styles.pageBtn} ${styles.active}`}>
                1
              </button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>3</button>
              <span className={styles.dots}>...</span>
              <button className={styles.pageBtn}>8</button>
              <button className={styles.pageBtn}>9</button>
              <button className={styles.pageBtn}>10</button>
            </div>
            <button className={`${styles.pageBtn} ${styles.next}`}>
              Next{" "}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12h12M13 6l6 6-6 6"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
