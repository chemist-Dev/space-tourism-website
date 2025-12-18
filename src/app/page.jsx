export default function Home() {
  return (
    <main className="h-screen bg-home flex items-center lg:items-end pb-12 sm:pb-24 lg:pb-32 px-6 sm:px-12 lg:px-40 overflow-hidden pt-36 lg:pt-0">
      <div className="w-full max-w-[1110px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-0 h-fit">
        {/* Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[450px]">
          <h5 className="text-[#D0D6F9] font-barlow-condensed text-base sm:text-[20px] lg:text-[28px] tracking-[2.7px] sm:tracking-[3.38px] lg:tracking-[4.72px] mb-4 sm:mb-6 uppercase">
            So, you want to travel to
          </h5>
          <h1 className="text-white font-bellefair text-[80px] sm:text-[150px] leading-tight sm:leading-none uppercase mb-4 sm:mb-6">
            Space
          </h1>
          <p className="text-[#D0D6F9] font-barlow text-[15px] sm:text-[16px] lg:text-[18px] leading-[25px] sm:leading-[28px] lg:leading-[32px]">
            Let&apos;s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we&apos;ll give you a truly out of
            this world experience!
          </p>
        </div>

        {/* Explore Button */}
        <div className="flex items-center justify-center pt-8 lg:pt-0 lg:mt-32">
          <button className="group relative">
            {/* Outer circle effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[242px] h-[242px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"></div>
            {/* Main button */}
            <div className="w-[150px] h-[150px] sm:w-[242px] sm:h-[242px] lg:w-[274px] lg:h-[274px] bg-white rounded-full flex items-center justify-center cursor-pointer relative z-10 transition-all duration-300">
              <span className="text-[#0B0D17] font-bellefair text-[20px] sm:text-[32px] tracking-[1.25px] sm:tracking-[2px] uppercase">
                Explore
              </span>
            </div>
          </button>
        </div>
      </div>
    </main>
  );
}
