"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import svgPaths from "../svg-l8a5nkkvbb";
export function LandingNavBar({
  activePage = "home"
}) {
  const router = useRouter();
  const handleFaqClick = () => {
    if (window.location.pathname === "/") {
      const faqElement = document.getElementById("faq");
      if (faqElement) {
        faqElement.scrollIntoView({
          behavior: "smooth"
        });
      }
    } else {
      router.push("/");
      // The scroll will have to be handled on the landing page mount if we want it automatic,
      // but for now simple navigation is a good start.
    }
  };
  const linkStyle = active => ({
    fontFamily: active ? "'Poppins',sans-serif" : "Inter,sans-serif",
    fontWeight: active ? 500 : 200,
    fontSize: 18,
    color: active ? "#4cbfff" : "rgba(0,0,0,0.75)",
    textDecoration: active ? "underline" : "none",
    textDecorationColor: "#4cbfff",
    cursor: "pointer",
    letterSpacing: -0.45,
    background: "none",
    border: "none",
    padding: 0,
    lineHeight: "28px",
    transition: "color 0.2s"
  });
  return <header style={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px 0"
  }}>
      <nav style={{
      width: "min(1260px, 94vw)",
      background: "rgba(255,255,255,0.93)",
      borderRadius: 49,
      boxShadow: "0 4px 17px rgba(76,191,255,0.18)",
      border: "1px solid rgba(76,191,255,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      height: 62,
      backdropFilter: "blur(12px)"
    }}>
        {/* Logo — matches Group15 / Frame1 from Figma */}
        <div style={{
        display: "flex",
        alignItems: "center",
        gap: 6
      }}>
          <div className="absolute flex inset-[6.45%_91.03%_48.99%_6.78%] items-center justify-center translate-x-[-9px] translate-y-[1px]" style={{
          containerType: "size"
        }}>
            <div className="flex-none h-[hypot(-47.9747cqw,52.0253cqh)] rotate-[42.68deg] w-[hypot(52.0253cqw,47.9747cqh)]">
              <Group10 />
            </div>
          </div>
          <span onClick={() => router.push("/")} style={{
          fontFamily: "'Times New Roman',serif",
          color: "#4CBFFF",
          fontSize: 34,
          fontWeight: 400,
          letterSpacing: -1,
          lineHeight: "48px",
          cursor: "pointer"
        }}>
            Paw
          </span>
        </div>

        {/* Nav links — matches Container from Figma */}
        <div style={{
        display: "flex",
        gap: 32,
        alignItems: "center"
      }}>
          <Link href="/" style={linkStyle(activePage === "home")}>
            Home
          </Link>
          <Link href="/available-pets" style={linkStyle(activePage === "available-pets")}>
            Available Pets
          </Link>
          <Link href="/pet-care-tips" style={linkStyle(activePage === "care-tips")}>
            Care Tips
          </Link>
          <button onClick={handleFaqClick} style={linkStyle(activePage === "faq")}>
            FAQ
          </button>
          <button style={linkStyle(activePage === "about")}>About Us</button>
        </div>

        {/* Contact Us — matches Button1 from Figma */}
        <button style={{
        background: "#000",
        color: "#f1f2ff",
        fontFamily: "Inter,sans-serif",
        fontWeight: 700,
        fontSize: 14,
        padding: "9px 24px",
        borderRadius: 9999,
        border: "none",
        cursor: "pointer"
      }}>
          Contact Us
        </button>
      </nav>
    </header>;
}
function Group10() {
  return <div className="relative size-full" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5521 19.5521">
        <g id="Group">
          <g id="Vector" />
          <path d={svgPaths.pcc6e300} fill="var(--fill-0, #4CBFFF)" id="Vector_2" />
          <path d={svgPaths.p25423b00} fill="var(--fill-0, #4CBFFF)" id="Vector_3" />
          <path d={svgPaths.p1b1b3600} fill="var(--fill-0, #4CBFFF)" id="Vector_4" />
          <path d={svgPaths.p6777c00} fill="var(--fill-0, #4CBFFF)" id="Vector_5" />
          <path d={svgPaths.p298e5680} fill="var(--fill-0, #4CBFFF)" id="Vector_6" />
          <path d={svgPaths.p1197c000} fill="var(--fill-0, #4CBFFF)" id="Vector_7" />
          <path d={svgPaths.p1e741700} fill="var(--fill-0, #4CBFFF)" id="Vector_8" />
          <path d={svgPaths.pde4be00} fill="var(--fill-0, #4CBFFF)" id="Vector_9" />
          <path d={svgPaths.p2f6bc400} fill="var(--fill-0, #4CBFFF)" id="Vector_10" />
          <path d={svgPaths.p11a98e00} fill="var(--fill-0, #4CBFFF)" id="Vector_11" />
          <path d={svgPaths.p38fac500} fill="var(--fill-0, #4CBFFF)" id="Vector_12" />
          <path d={svgPaths.p317d3b00} fill="var(--fill-0, #4CBFFF)" id="Vector_13" />
          <path d={svgPaths.p2ee25000} fill="var(--fill-0, #4CBFFF)" id="Vector_14" />
          <path d={svgPaths.p130c6c00} fill="var(--fill-0, #4CBFFF)" id="Vector_15" />
          <path d={svgPaths.p2c097380} fill="var(--fill-0, #4CBFFF)" id="Vector_16" />
          <path d={svgPaths.p2a242af0} fill="var(--fill-0, #4CBFFF)" id="Vector_17" />
          <path d={svgPaths.p3d6f4e00} fill="var(--fill-0, #4CBFFF)" id="Vector_18" />
          <path d={svgPaths.p2b79e280} fill="var(--fill-0, #4CBFFF)" id="Vector_19" />
          <path d={svgPaths.p6bd9e00} fill="var(--fill-0, #4CBFFF)" id="Vector_20" />
          <path d={svgPaths.pd90b1c0} fill="var(--fill-0, #4CBFFF)" id="Vector_21" />
          <path d={svgPaths.pcdc300} fill="var(--fill-0, #4CBFFF)" id="Vector_22" />
          <path d={svgPaths.p2f08bdd0} fill="var(--fill-0, #4CBFFF)" id="Vector_23" />
          <path d={svgPaths.p2201cf00} fill="var(--fill-0, #4CBFFF)" id="Vector_24" />
          <path d={svgPaths.p103bf700} fill="var(--fill-0, #4CBFFF)" id="Vector_25" />
          <path d={svgPaths.p1e166c00} fill="var(--fill-0, #4CBFFF)" id="Vector_26" />
          <path d={svgPaths.p174e2680} fill="var(--fill-0, #4CBFFF)" id="Vector_27" />
          <path d={svgPaths.pb692400} fill="var(--fill-0, #4CBFFF)" id="Vector_28" />
          <path d={svgPaths.p301616a0} fill="var(--fill-0, #4CBFFF)" id="Vector_29" />
          <path d={svgPaths.p7a6d380} fill="var(--fill-0, #4CBFFF)" id="Vector_30" />
          <path d={svgPaths.pfa70e00} fill="var(--fill-0, #4CBFFF)" id="Vector_31" />
          <path d={svgPaths.p39483700} fill="var(--fill-0, #4CBFFF)" id="Vector_32" />
          <path d={svgPaths.p1dc03000} fill="var(--fill-0, #4CBFFF)" id="Vector_33" />
          <path d={svgPaths.p361f0b00} fill="var(--fill-0, #4CBFFF)" id="Vector_34" />
          <path d={svgPaths.p25ddf000} fill="var(--fill-0, #4CBFFF)" id="Vector_35" />
          <path d={svgPaths.p38fbe970} fill="var(--fill-0, #4CBFFF)" id="Vector_36" />
          <path d={svgPaths.p300c6d00} fill="var(--fill-0, #4CBFFF)" id="Vector_37" />
          <path d={svgPaths.p2ce66600} fill="var(--fill-0, #4CBFFF)" id="Vector_38" />
          <path d={svgPaths.pa586400} fill="var(--fill-0, #4CBFFF)" id="Vector_39" />
          <path d={svgPaths.p28c12900} fill="var(--fill-0, #4CBFFF)" id="Vector_40" />
          <path d={svgPaths.p2f51dc00} fill="var(--fill-0, #4CBFFF)" id="Vector_41" />
          <path d={svgPaths.pa4f2000} fill="var(--fill-0, #4CBFFF)" id="Vector_42" />
          <path d={svgPaths.p9088e00} fill="var(--fill-0, #4CBFFF)" id="Vector_43" />
          <path d={svgPaths.p16b86f80} fill="var(--fill-0, #4CBFFF)" id="Vector_44" />
          <path d={svgPaths.p1bb90080} fill="var(--fill-0, #4CBFFF)" id="Vector_45" />
          <path d={svgPaths.p1d292e00} fill="var(--fill-0, #4CBFFF)" id="Vector_46" />
          <path d={svgPaths.p132aa780} fill="var(--fill-0, #4CBFFF)" id="Vector_47" />
          <path d={svgPaths.p3a8c3600} fill="var(--fill-0, #4CBFFF)" id="Vector_48" />
          <path d={svgPaths.p34626780} fill="var(--fill-0, #4CBFFF)" id="Vector_49" />
          <path d={svgPaths.p162300} fill="var(--fill-0, #4CBFFF)" id="Vector_50" />
          <path d={svgPaths.p2a987500} fill="var(--fill-0, #4CBFFF)" id="Vector_51" />
          <path d={svgPaths.p10828f00} fill="var(--fill-0, #4CBFFF)" id="Vector_52" />
          <path d={svgPaths.pc2cbd8a} fill="var(--fill-0, #4CBFFF)" id="Vector_53" />
          <path d={svgPaths.p2d4a5380} fill="var(--fill-0, #4CBFFF)" id="Vector_54" />
          <path d={svgPaths.p86d400} fill="var(--fill-0, #4CBFFF)" id="Vector_55" />
          <path d={svgPaths.p29750300} fill="var(--fill-0, #4CBFFF)" id="Vector_56" />
          <path d={svgPaths.p295f0780} fill="var(--fill-0, #4CBFFF)" id="Vector_57" />
          <path d={svgPaths.p27954180} fill="var(--fill-0, #4CBFFF)" id="Vector_58" />
          <path d={svgPaths.p20d49900} fill="var(--fill-0, #4CBFFF)" id="Vector_59" />
        </g>
      </svg>
    </div>;
}