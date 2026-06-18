function HeroSection() {
  return (
    <div className="grid gap-8 bg-[#F5FCFF] px-4 py-12 md:grid-cols-2 md:px-16 md:py-24">
      <div className="flex flex-col justify-center gap-4 md:gap-8">
        <h1 className="text-lg font-semibold md:text-xl">Hey, I am John</h1>

        <p className="text-[48px] leading-none font-bold md:text-[72px]">
          I create <span className="text-[#5E3BEE]">product design</span> and
          brand experience
        </p>

        <p className="text-xl text-[#1C1E53] md:text-2xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique.
        </p>

        <button className="w-fit rounded-sm bg-[#5E3BEE] p-4 text-white">
          Get In Touch
        </button>
      </div>

      <div className="">
        <img src="/profile.png" alt="Profile Picture" className="w-225" />
      </div>
    </div>
  );
}

export default HeroSection;
