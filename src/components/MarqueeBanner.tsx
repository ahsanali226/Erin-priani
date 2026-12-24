const items = [
  "UX Design",
  "App Design",
  "Dashboard",
  "Wireframe",
  "User Research",
];

export default function MarqueeBanner() {
  return (
    <div className="w-full overflow-hidden bg-[#fb6514] py-4 sm:py-5 my-4 flex items-center">
      <div className="w-full bg-white py-3 sm:py-4 overflow-hidden flex items-center">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12">
          {[...items, ...items, ...items, ...items].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 sm:gap-12 shrink-0"
            >
              <span className="text-2xl sm:text-4xl lg:text-[44px] font-medium text-[#171717] leading-none tracking-[-0.015em] whitespace-nowrap">
                {item}
              </span>
              <img
                src="/assets/749d11f7ad59542c.svg"
                alt=""
                className="w-7 h-7 sm:w-9 sm:h-9 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
