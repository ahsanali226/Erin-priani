"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Fawzi Sayed",
    role: "UI/UX Designer",
    avatar: "/assets/7bdac78a28b0b69f.png",
    rating: "5.0",
    quote:
      "Working with Erin transformed our product experience. Every screen was thoughtfully crafted, intuitive, and aligned with our brand goals.",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Manager",
    avatar: "/assets/7bdac78a28b0b69f.png",
    rating: "5.0",
    quote:
      "Erin's attention to detail and speed of execution helped us launch our redesign ahead of schedule with a 40% boost in user engagement.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative w-full bg-[#171717] text-white rounded-[40px] lg:rounded-[50px] py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 w-[500px] h-[500px] bg-[#fd853a]/15 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Header */}
        <div className="text-center max-w-[780px] mx-auto mb-14 lg:mb-20">
          <h2 className="text-3xl sm:text-5xl lg:text-[48px] font-medium tracking-[-0.015em] text-[#fcfcfd] leading-[1.2]">
            Testimonials That
            <br />
            Speak to <span className="text-[#fd853a]">My Results</span>
          </h2>
          <p className="mt-5 text-[#f9fafb]/80 text-base sm:text-lg lg:text-[20px] leading-relaxed">
            Hear from founders, product leaders, and collaborators who have
            partnered with me to ship impactful digital products.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-[24px] bg-white/10 backdrop-blur-md border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#fcfcfd]">
                      {t.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#fcfcfd]/70">
                      {t.role}
                    </p>
                  </div>
                </div>
                <img
                  src="/assets/185b198ea5d79fd3.svg"
                  alt=""
                  className="w-12 h-12 opacity-60 shrink-0"
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#fd853a] text-[#fd853a]"
                    />
                  ))}
                </div>
                <span className="text-xl font-medium text-[#fcfcfd] ml-1">
                  {t.rating}
                </span>
              </div>

              <p className="text-[#f9fafb]/90 text-base sm:text-lg leading-relaxed">
                {t.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
