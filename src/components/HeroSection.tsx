"use client";

import { ArrowUpRight, Star } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-8 lg:pt-12 pb-0 bg-white"
    >
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/0a7c8998148269e1.svg"
          alt=""
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 w-[1920px] max-w-none opacity-90"
        />
      </div>

      <div className="relative z-10 max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Hello! Badge + Headline */}
        <div className="flex flex-col items-center text-center">
          <div className="relative inline-flex items-center justify-center mb-4">
            <span className="inline-flex items-center justify-center px-7 py-2.5 rounded-full border-[1.5px] border-[#171717] bg-white/80 text-[#171717] text-lg sm:text-xl font-medium tracking-[-0.015em]">
              Hello!
            </span>
            <img
              src="/assets/ab6c2857cf3ca26a.svg"
              alt=""
              className="w-7 h-7 -mt-8 -ml-1 pointer-events-none"
            />
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[95.56px] font-semibold leading-[1.05] tracking-[-0.015em] text-[#171717]">
            I&apos;m <span className="text-[#fd853a]">Erin</span>,
            <br />
            Graphic Designer
          </h1>
        </div>

        {/* Main Hero Grid: Quote | Portrait | Experience */}
        <div className="mt-6 lg:mt-2 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Left Testimonial Quote */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 lg:pb-24">
            <img
              src="/assets/0d2b21c4ca039f42.svg"
              alt="Quote"
              className="w-8 h-8 mb-4"
            />
            <p className="text-[#344054] text-base sm:text-lg lg:text-[20px] font-medium leading-[1.4] tracking-[-0.015em] max-w-[310px]">
              Erin&apos;s Exceptional product design ensure our website&apos;s
              success. Highly Recommended
            </p>
          </div>

          {/* Center Portrait + Orange Semi-Circle + Floating CTA */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-end order-1 lg:order-2">
            <div className="relative w-[300px] sm:w-[420px] lg:w-[540px] xl:w-[630px] aspect-[630/650] flex items-end justify-center">
              {/* Orange Semi-circle Backdrop */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[95%] h-[62%] rounded-t-full bg-[#feb273]" />
              <img
                src="/assets/3d0ce77b38c8d237.png"
                alt="Erin - Graphic Designer"
                className="relative z-10 w-full h-full object-contain object-bottom"
              />

              {/* Floating Glassmorphic CTA Pill */}
              <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 p-2 rounded-full bg-white/15 backdrop-blur-md border-2 border-white/80 shadow-xl">
                <button
                  type="button"
                  onClick={() => scrollTo("#project")}
                  className="inline-flex items-center gap-1.5 bg-[#fd853a] hover:bg-[#e8732a] text-white font-medium text-base sm:text-xl lg:text-[24px] px-5 sm:px-7 py-2.5 sm:py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Portfolio
                  <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="inline-flex items-center justify-center text-white hover:text-[#fd853a] font-light text-base sm:text-xl lg:text-[24px] px-5 sm:px-7 py-2.5 sm:py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Hire me
                </button>
              </div>
            </div>
          </div>

          {/* Right Experience Rating */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right order-3 lg:pb-24">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="w-6 h-6 sm:w-7 sm:h-7 fill-[#fd853a] text-[#fd853a]"
                />
              ))}
            </div>
            <p className="font-bold text-3xl sm:text-4xl lg:text-[47px] leading-none tracking-[-0.015em] text-[#171717]">
              10 Years
            </p>
            <p className="mt-1.5 text-base sm:text-lg lg:text-[20px] text-[#171717] tracking-[-0.015em]">
              Experience
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Accent Divider */}
      <div className="w-full flex justify-center bg-[#faf9f6]">
        <div className="w-full max-w-[1021px] h-2 bg-[#fd853a] rounded-full" />
      </div>
    </section>
  );
}
