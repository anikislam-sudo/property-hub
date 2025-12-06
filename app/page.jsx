"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import PropertyListing from "@/components/property-listing";
import ImageModal from "@/components/image-modal";
import HeroSection from "../components/home/hero-section";
import ScrollingLogos from "../components/home/scrolling-logos";
import RevenueStream from "../components/home/RevenueStream";
import Testimonials from "../components/home/Testimonials";
import EssentialTools from "../components/home/essential-tools";
import Footer from "../components/footer/footer";

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activePage, setActivePage] = useState("home");

  const handleImageClick = (property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar onNavigate={setActivePage} />
      {activePage === "buy" && (
        <>
          <PropertyListing onImageClick={handleImageClick} />
          {selectedProperty && (
            <ImageModal
              property={selectedProperty}
              onClose={handleCloseModal}
            />
          )}
        </>
      )}

      {activePage === "home" && (
        <>
          <HeroSection />
          <ScrollingLogos />
          <RevenueStream />
          <Testimonials />
          <EssentialTools />
        </>
      )}
      <Footer />
    </main>
  );
}
