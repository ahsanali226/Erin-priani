"use client";

import { ArrowUpRight } from "lucide-react";

export default function AboutAuthorSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        <div className="relative rounded-[36px] lg:rounded-[50px] bg-[#697a72] text-white px-6 sm:px-12 lg:px-16 py-10 sm:py-14 lg:py-16 overflow-hidden shadow-lg">
          {/* Subtle Decorative Background Graphic */}
          <img
            src="/assets/f6c41185b5d98d14.svg"
            alt=""
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.015em] text-white leading-tight">
                About The Author
              </h2>

              <p className="mt-5 text-white/90 text-base sm:text-lg lg:text-[20px] leading-[1.6] max-w-[580px]">
                I&apos;m <strong className="font-bold text-white">Erin Pirani</strong>, a
                historical romance author inspired by the Victorian and Edwardian
                eras. Since my 2017 debut novella, I&apos;ve continued sharing
                heartfelt stories filled with humor, love, and adventure. Now
                based in North Carolina, my family and creative background inspire
                my writing.
              </p>

              <a
                href="#project"
                className="mt-8 inline-flex items-center gap-2.5 bg-white hover:bg-[#fd853a] text-[#171717] hover:text-white font-medium text-base sm:text-lg px-7 py-3.5 rounded-full transition-colors duration-200 shadow-md"
              >
                Explore More
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            {/* Right 3D Book Covers */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-6 sm:gap-10">
              <div className="w-[140px] sm:w-[190px] lg:w-[220px] transition-transform duration-300 hover:-translate-y-2">
                <img
                  src="/assets/1ff22eb1c06c9366.png"
                  alt="Tamed by the Eastern Wind by Erin Pirani"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
              <div className="w-[140px] sm:w-[190px] lg:w-[220px] transition-transform duration-300 hover:-translate-y-2">
                <img
                  src="/assets/b7e83248020c3a84.png"
                  alt="The Echoing Embrace by Erin Pirani"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
