"use client";

import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="w-full bg-[#faf9f6] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[74px] font-semibold tracking-[-0.015em] text-[#171717] mb-8">
              About <span className="text-[#fd853a]">Me</span>
            </h2>

            <div className="space-y-6 text-[#4d4d4d] text-base sm:text-xl lg:text-2xl xl:text-[26px] leading-[1.45] tracking-[-0.015em]">
              <p>
                <strong className="font-bold text-[#171717]">Erin</strong> is a
                passionate Graphic &amp; Product Designer with over 10 years of
                experience crafting intuitive digital products, high-converting
                landing pages, and memorable brand identities.
              </p>
              <p>
                Combining user-centered research with refined visual
                storytelling, every project is built to elevate user engagement
                and drive measurable business growth.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-10 inline-flex items-center gap-3 bg-[#1d2939] hover:bg-[#fd853a] text-white font-semibold text-lg sm:text-xl px-8 py-4 rounded-full transition-colors duration-200 cursor-pointer shadow-md"
            >
              Hire Me
              <ArrowUpRight className="w-6 h-6" />
            </button>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[600px] lg:max-w-[694px] aspect-[694/822] rounded-[41px] overflow-hidden shadow-xl">
              <img
                src="/assets/00dbacfa60b7972d.png"
                alt="Erin portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Divider */}
      <div className="mt-16 lg:mt-24 w-full flex justify-center px-4">
        <div className="w-full max-w-[856px] h-2.5 bg-[#fd853a] rounded-full" />
      </div>
    </section>
  );
}
