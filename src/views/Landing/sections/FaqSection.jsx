"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import svgPaths from "../svg-l8a5nkkvbb";
import imgImage15 from "../a7866d29e4780753510254295b12e47b847d44e2.png";
import imgConfusedCat1 from "../708b735cf3dc3c422efdc79e8551743cc00ebf97.png";
import { imgFrame9, imgImage14, imgImage16, imgImage17, imgImage18 } from "../svg-aalpr";
export function Faq({
  setFaqExtraHeight
}) {
  const [showMore, setShowMore] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [contentHeight, setContentHeight] = useState(637);
  const groupRef = React.useRef(null);
  React.useEffect(() => {
    if (!groupRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (let entry of entries) {
        // Group78 is at top 197px, plus its own height, plus 40px padding bottom
        const newHeight = Math.max(637, 197 + entry.contentRect.height + 40);
        setContentHeight(newHeight);
        setFaqExtraHeight(newHeight - 637);
      }
    });
    observer.observe(groupRef.current);
    return () => observer.disconnect();
  }, [setFaqExtraHeight]);
  return <div id="faq" className="absolute bg-white left-[95px] rounded-[64px] top-[4098px] w-[1255px] transition-all duration-300" style={{
    height: contentHeight
  }} data-name="Faq">
      <div className="overflow-visible relative rounded-[inherit] size-full">
        <Group75 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] left-[calc(50%-119.5px)] not-italic text-[#55a7e0] text-[64px] top-[107px] whitespace-nowrap">
          <p className="leading-[73px] mb-0">Frequently Asked</p>
          <p className="leading-[73px]">Questions</p>
        </div>
        <Group78 showMore={showMore} setShowMore={setShowMore} openIndex={openIndex} setOpenIndex={setOpenIndex} containerRef={groupRef} />
      </div>
      <div aria-hidden="true" className="absolute border-[#4cbfff] border-[0.1px] border-solid inset-[-0.1px] pointer-events-none rounded-[64.1px] shadow-[0px_4px_17.3px_0px_rgba(76,191,255,0.2)] transition-all duration-300" style={{
      height: contentHeight
    }} />
    </div>;
}
function Group75() {
  return <div className="absolute contents left-[13px] top-[124px]">
      <Group76 />
      <Group77 />
    </div>;
}
function Group76() {
  return <div className="absolute contents left-[13px] top-[135.29px]">
      <div className="absolute h-[1616px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[13px_264.29px] mask-size-[495.666px_471.372px] top-[-129px] w-[1084px]" style={{
      maskImage: `url('${imgImage17}')`
    }} data-name="image 15">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage15?.src || imgImage15} />
      </div>
      <div className="absolute left-[49px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-36px_-50.71px] mask-size-[495.666px_471.372px] size-[466px] top-[186px]" style={{
      maskImage: `url('${imgImage17}')`
    }} data-name="confused cat 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgConfusedCat1?.src || imgConfusedCat1} />
      </div>
    </div>;
}
function Group77() {
  return <div className="absolute contents left-[196px] top-[124px]">
      <div className="absolute flex items-center justify-center left-[248.46px] size-[147.98px] top-[124px]" style={{
      "--transform-inner-width": "1185",
      "--transform-inner-height": "22"
    }}>
        <div className="flex-none rotate-[8.3deg]">
          <Frame37 />
        </div>
      </div>
      <div className="absolute flex inset-[28.58%_64.94%_51.87%_25.13%] items-center justify-center" style={{
      containerType: "size"
    }}>
        <div className="flex-none h-[hypot(-50.9378cqw,49.0623cqh)] rotate-[46.07deg] w-[hypot(49.0622cqw,50.9377cqh)]">
          <Frame38 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[196px] size-[119.134px] top-[146.32px]" style={{
      "--transform-inner-width": "1185",
      "--transform-inner-height": "22"
    }}>
        <div className="flex-none rotate-[-28.06deg]">
          <Frame39 />
        </div>
      </div>
    </div>;
}
function Frame37() {
  return <div className="relative size-[130.501px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 130.501 130.501">
        <g clipPath="url(#clip0_1_2013)" id="Frame">
          <g id="Vector" />
          <path d={svgPaths.p2d742c0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="10.8751" />
          <path d={svgPaths.p310dffa0} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="10.8751" />
        </g>
        <defs>
          <clipPath id="clip0_1_2013">
            <rect fill="white" height="130.501" width="130.501" />
          </clipPath>
        </defs>
      </svg>
    </div>;
}
function Frame38() {
  return <div className="relative size-full" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88.0634 88.0635">
        <g clipPath="url(#clip0_1_2314)" id="Frame">
          <g id="Vector" />
          <path d={svgPaths.p25044f00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.33862" />
          <path d={svgPaths.p1809c380} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.33862" />
        </g>
        <defs>
          <clipPath id="clip0_1_2314">
            <rect fill="white" height="88.0635" width="88.0634" />
          </clipPath>
        </defs>
      </svg>
    </div>;
}
function Frame39() {
  return <div className="relative size-[88.063px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88.0634 88.0635">
        <g clipPath="url(#clip0_1_2441)" id="Frame">
          <g id="Vector" />
          <path d={svgPaths.p64aca00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.33862" />
          <path d={svgPaths.p1b25f800} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.33862" />
        </g>
        <defs>
          <clipPath id="clip0_1_2441">
            <rect fill="white" height="88.0635" width="88.0634" />
          </clipPath>
        </defs>
      </svg>
    </div>;
}
function Group78({
  showMore,
  setShowMore,
  openIndex,
  setOpenIndex,
  containerRef
}) {
  const visibleFaqs = showMore ? faqData : faqData.slice(0, 4);
  return <div ref={containerRef} className="absolute left-[603px] top-[197px] flex flex-col z-10 bg-white w-[569px]">
      {visibleFaqs.map((faq, index) => <FaqItem key={index} question={faq.question} answer={faq.answer} isOpen={openIndex === index} onClick={() => setOpenIndex(openIndex === index ? null : index)} />)}
      <div className="flex justify-end font-['Inter:Medium',sans-serif] font-medium text-[#55a7e0] text-[20px] cursor-pointer hover:underline mt-[10px]" onClick={() => setShowMore(!showMore)}>
        <span className="leading-[73px]">
          {showMore ? "See Less Faqs ↑" : "See More Faqs →"}
        </span>
      </div>
    </div>;
}
function FaqItem({
  question,
  answer,
  isOpen,
  onClick
}) {
  return <div className="flex flex-col w-[569px] border-b border-[#F2F0ED] pb-[9px] mb-[9px]">
      <div className="flex items-center gap-[22px] w-full cursor-pointer h-[74px]" onClick={onClick}>
        <svg className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5V19" stroke="#55A7E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 12H19" stroke="#55A7E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-['Inter:Medium'] font-medium text-[20px] text-black leading-[73px] whitespace-nowrap">
          {question}
        </span>
      </div>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[200px] opacity-100 mb-4" : "max-h-0 opacity-0 mb-0"}`}>
        <div className="text-gray-600 font-['Inter:Regular'] text-[16px] pl-[46px] leading-relaxed whitespace-normal pr-4">
          {answer}
        </div>
      </div>
    </div>;
}
const faqData = [
  {
    question: "How does the pet adoption process work?",
    answer: "The pet adoption process typically starts with an application. Once approved, you can meet the pets, pay the adoption fee, and take your new furry friend home. Our staff will guide you through every step to ensure a great match."
  },
  {
    question: "What documents are required to adopt a pet?",
    answer: "You will need a valid government-issued ID, proof of address (like a utility bill), and sometimes a lease agreement if you rent your home. We may also require a vet reference if you currently have other pets."
  },
  {
    question: "Is there an adoption fee? What does it include?",
    answer: "Yes, there is an adoption fee which helps cover the cost of care. This fee typically includes spay/neuter surgery, up-to-date vaccinations, microchipping, and a general veterinary exam before adoption."
  },
  {
    question: "Can I return a pet if it doesn't work out?",
    answer: "Yes, we have a return policy. We want both you and the pet to be happy. If the match isn't right, you can return the pet within 30 days, though adoption fees are generally non-refundable."
  },
  {
    question: "Are the pets spayed or neutered?",
    answer: "Yes! All dogs and cats are spayed or neutered before they are available for adoption. This helps control the pet population and provides health benefits for your new pet."
  },
  {
    question: "Can I adopt if I live in an apartment?",
    answer: "Absolutely! Many pets, especially older animals and certain breeds, thrive in apartments. We will help match you with a pet whose energy level suits your living space."
  },
  {
    question: "Do you offer post-adoption support?",
    answer: "Yes, we offer ongoing support. You can reach out to our team with behavioral questions or health concerns, and we provide resources to help you and your pet adjust to life together."
  },
  {
    question: "Can I bring my current dog to meet a potential new dog?",
    answer: "Yes, we strongly encourage 'meet and greets' if you already have a dog. This ensures that the two dogs get along well before you make a final adoption decision."
  }
];
