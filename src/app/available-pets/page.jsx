"use client";

import BrowsePage from "../../views/Browse/BrowsePage";
import bgPattern from "../../assets/pet adoption background.png";

export default function AvailablePets() {
  return (
    <div
      className="w-full min-h-screen"
      style={{
        backgroundImage: `url("${bgPattern.src || bgPattern}")`,
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
        backgroundPosition: "top center",
      }}
    >
      <BrowsePage />
    </div>
  );
}
