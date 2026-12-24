"use client";

export default function WhyHireMeSection() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#f2f4f7] rounded-[40px] lg:rounded-[50px] py-16 sm:py-24 lg:py-28">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Portrait */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[540px] aspect-[540/580] flex items-end justify-center">
              <div className="absolute bottom-6 w-[85%] h-[78%] rounded-[48px] bg-[#feb273]" />
              <img
                src="/assets/512a2c3b49562486.png"
                alt="Why hire Erin"
                className="relative z-10 w-full h-full object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold tracking-[-0.015em] text-[#344054]">
              Why <span className="text-[#fd853a]">Hire me</span>?
            </h2>

            <p className="mt-6 text-[#98a2b3] text-base sm:text-lg lg:text-[20px] leading-relaxed max-w-[520px]">
              With a decade of hands-on design leadership, I translate complex
              business goals into clean, intuitive, and high-converting digital
              products delivered on time.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-8 sm:gap-12 w-full max-w-[460px]">
              <div>
                <p className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1d2939] tracking-[-0.015em]">
                  450+
                </p>
                <p className="mt-1 text-base sm:text-lg text-[#667085]">
                  Project Completed
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1d2939] tracking-[-0.015em]">
                  10+
                </p>
                <p className="mt-1 text-base sm:text-lg text-[#667085]">
                  Years Experience
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-10 px-10 py-5 rounded-[32px] border border-[#151515] text-[#151515] hover:bg-[#151515] hover:text-white font-semibold text-xl sm:text-2xl lg:text-[28px] transition-colors duration-200 cursor-pointer"
            >
              Hire me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
