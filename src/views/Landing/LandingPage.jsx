
"use client";
import React, { useState, useEffect } from "react";
import { LandingNavBar } from "./sections/LandingNavBar";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorks } from "./sections/HowItWorks";
import { Faq } from "./sections/FaqSection";
import { PetCare } from "./sections/PetCare";
import { Group8, Button, AdoptNowButton, PetFootpeint } from "./sections/MiscSections";
import svgPaths from "./svg-l8a5nkkvbb";

export default function LandingPage() {
  const [activePage, setActivePage] = useState("home");
  const [faqExtraHeight, setFaqExtraHeight] = useState(0);

  const onHeightChange = (height) => {
    // console.log("Height changed:", height);
  };

  useEffect(() => {
    if (onHeightChange) {
      onHeightChange(5361 + faqExtraHeight);
    }
  }, [faqExtraHeight, onHeightChange]);

  return (
    <div
      className="relative w-[1440px] mx-auto overflow-hidden bg-transparent transition-all duration-300"
      style={{ height: 5361 + faqExtraHeight }}
      data-name="pet adoption landing page"
    >
      <LandingNavBar activePage="home" />
      <Group8 />
      <Button />
      <AdoptNowButton />
      <HeroSection />
      <div
        className="absolute h-[104.478px] left-[-0.16px] top-[1026.99px] w-[1441.295px]"
        data-name="Union"
      >
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1441.3 104.478"
        >
          <path
            d={svgPaths.p3cd28c00}
            fill="var(--fill-0, #070707)"
            id="Union"
          />
        </svg>
      </div>
      <HowItWorks />
      <PetFootpeint />
      <Faq setFaqExtraHeight={setFaqExtraHeight} />
      <PetCare />
      <div className="absolute bottom-0 left-0 w-full">
        <Footer />
      </div>
    </div>
  );
}
