"use client";

import { useState } from "react";
import styles from "@/styles/sidebar.module.css";
import { RotateCcw } from "lucide-react";

export default function Sidebar() {
  const [rentMin, setRentMin] = useState(300);
  const [rentMax, setRentMax] = useState(670000);
  const [selectedSuburbs, setSelectedSuburbs] = useState([
    "699 Estherby Drive, Cranbrook",
  ]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState([
    "Town House",
    "Villa",
    "Acreage",
  ]);
  const [selectedAmenities, setSelectedAmenities] = useState(["Private Pool"]);

  const suburbs = [
    "Esherby Drive, Cranbrook",
    "2-6 Esherby Dr, Carnovale",
    "699 Estherby Drive, Cranbrook",
  ];

  const propertyTypes = [
    "House",
    "Land",
    "Apartment",
    "Town House",
    "Villa",
    "Acreage",
  ];

  const amenities = ["Pet-friendly", "Parking", "Private Pool", "Private Pool"];

  const handleSuburbToggle = (suburb) => {
    setSelectedSuburbs((prev) =>
      prev.includes(suburb)
        ? prev.filter((s) => s !== suburb)
        : [...prev, suburb]
    );
  };

  const handlePropertyTypeToggle = (type) => {
    setSelectedPropertyTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  return (
    <aside className={styles.sidebar}>
      {/* Property Preference */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Property Preference</h3>
          <button className={styles.resetBtn}>
            <p>Reset Filter</p>
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* Rent Budget */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Rent Budget</h3>
          <span className={styles.collapseIcon}>−</span>
        </div>
        <div className={styles.rentSlider}>
          <div className={styles.sliderTrack}>
            <div className={styles.sliderRange}></div>
          </div>
          <div className={styles.sliderValues}>
            <div className={styles.sortSection}>
              <div className={styles.valueItem}>
                <span className={styles.valueLabel}>Minimum</span>
                <span className={styles.valueAmount}>${rentMin}</span>
              </div>
            </div>
            <div className={styles.sortSection}>
              <div className={styles.valueItem}>
                <span className={styles.valueLabel}>Maximum</span>
                <span className={styles.valueAmount}>
                  ${rentMax.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suburb */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Suburb</h3>
          <span className={styles.collapseIcon}>−</span>
        </div>
        <div className={styles.checkboxGroup}>
          {suburbs.map((suburb) => (
            <label key={suburb} className={styles.checkbox}>
              <input
                type="checkbox"
                checked={selectedSuburbs.includes(suburb)}
                onChange={() => handleSuburbToggle(suburb)}
              />
              <span>{suburb}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Property Type</h3>
          <span className={styles.collapseIcon}>−</span>
        </div>
        <div className={styles.checkboxGroup}>
          {propertyTypes.map((type) => (
            <label key={type} className={styles.checkbox}>
              <input
                type="checkbox"
                checked={selectedPropertyTypes.includes(type)}
                onChange={() => handlePropertyTypeToggle(type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Amenities</h3>
          <span className={styles.collapseIcon}>−</span>
        </div>
        <div className={styles.checkboxGroup}>
          {amenities.map((amenity, idx) => (
            <label key={idx} className={styles.checkbox}>
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
        <button className={styles.seeMoreBtn}>see more</button>
      </div>
    </aside>
  );
}
