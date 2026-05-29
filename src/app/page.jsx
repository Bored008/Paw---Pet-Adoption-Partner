"use client";

import { useEffect, useState } from "react";
import LandingPage from "../views/Landing/LandingPage";
import bgPattern from "../assets/pet adoption background.png";
import { useRouter } from "next/navigation";

export default function Home() {
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(5361);
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => {
      const trueWidth =
        window.outerWidth > 0 ? window.outerWidth - 16 : window.innerWidth;
      setScale(trueWidth / 1440);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="w-full min-h-screen overflow-hidden flex justify-center"
      style={{
        position: "relative",
        height: contentHeight * scale,
        backgroundImage: `url("${bgPattern.src || bgPattern}")`,
        backgroundRepeat: "repeat",
        backgroundSize: "100% auto",
        backgroundPosition: "top center",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          width: "1440px",
          height: `${contentHeight}px`,
        }}
      >
        <LandingPage onHeightChange={setContentHeight} />
      </div>
    </div>
  );
}
