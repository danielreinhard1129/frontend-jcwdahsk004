function Navbar() {
  return (
    <div className="flex items-center justify-between px-4 py-4 md:px-16">
      <img src="/Logo.png" alt="Logo Icon" className="h-[40px] w-[187px]" />

      <div className="hidden gap-12 md:flex">
        <p>Home</p>
        <p>Portfolio</p>
        <p>About me</p>
        <p>Testimonials</p>
      </div>

      <button className="hidden rounded-sm border border-[#5E3BEE] p-4 text-[#5E3BEE] md:block">
        Contact Me
      </button>

      <button className="block rounded-sm border border-[#5E3BEE] px-4 py-2 text-[#5E3BEE] md:hidden">
        Menu
      </button>
    </div>
  );
}

export default Navbar;
