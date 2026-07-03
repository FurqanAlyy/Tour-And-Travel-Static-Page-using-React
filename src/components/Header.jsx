import { useState } from "react";
import { Bell, Menu, X } from "lucide-react";
import profileImg from "../assets/images/dpImg.jpg"; 

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Destinations",
    "Tours",
    "Experiences",
    "Journal",
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl border border-white/30 bg-[#EDE3D8]">
          <div className="flex h-20 items-center justify-between px-5 lg:px-6">
            <h1
              className="cursor-pointer text-3xl font-bold tracking-wide text-[#ae5c19] transition-transform duration-300 hover:scale-105"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Travel Nest
            </h1>

            <nav className="hidden xl:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="relative py-1 font-medium text-gray-700 transition-colors duration-300 hover:text-[#9B4500]
                  after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0
                  after:bg-[#9B4500] after:transition-all after:duration-300
                  hover:after:w-full"
                >
                  {link}
                </a>
              ))}
            </nav>

            <div className="hidden xl:flex items-center gap-4">
              <button className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/50">
                <Bell size={22} />
              </button>

              <button className="rounded-2xl bg-[#9B4500] px-6 py-2.5 font-medium text-white transition hover:bg-[#7f3900]">
                Plan Trip
              </button>

              <img
                src={profileImg}
                alt="Profile"
                className="h-11 w-11 shrink-0 rounded-full border-2 border-white object-cover object-center shadow-md"
              />
            </div>

            <div className="flex items-center gap-2 xl:hidden">
              <button className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/50">
                <Bell size={20} />
              </button>

              <img
                src={profileImg}
                alt="Profile"
                className="h-10 w-10 shrink-0 rounded-full border border-white object-cover object-center shadow"
              />

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-lg p-2 transition hover:bg-white/50"
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 xl:hidden ${
              menuOpen ? "max-h-125" : "max-h-0"
            }`}
          >
            <div className="border-t border-white/20 px-6 py-6">
              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="relative w-fit font-medium text-gray-700 transition-colors duration-300 hover:text-[#9B4500]
                    after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0
                    after:bg-[#9B4500] after:transition-all after:duration-300
                    hover:after:w-full"
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <button className="mt-8 w-full rounded-full bg-[#9B4500] py-3 font-medium text-white transition hover:bg-[#7f3900]">
                Plan Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;