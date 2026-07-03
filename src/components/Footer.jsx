import { Send } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const footerCols = [
  {
    heading: "Company",
    links: [
      "About Us",
      "Our Story",
      "Careers",
      "Sustainability",
    ],
  },
  {
    heading: "Explore",
    links: [
      "Destinations",
      "Featured Tours",
      "Collections",
      "Travel Journal",
    ],
  },
  {
    heading: "Support",
    links: [
      "Help Center",
      "Privacy Policy",
      "Terms & Conditions",
      "Contact Us",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#1B1815] text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>

            <h2
              className="text-4xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Trave Nest
            </h2>

            <p className="mt-6 max-w-md leading-8 text-gray-400">
              Curating unforgettable journeys with luxury, authenticity and
              comfort. Every itinerary is thoughtfully crafted to create
              memories that last a lifetime.
            </p>

            <div className="mt-8">

              <h3 className="mb-4 text-lg font-semibold">
                Stay Inspired
              </h3>

              <div className="flex overflow-hidden rounded-full bg-white">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-4 text-gray-900 outline-none"
                />

                <button className="bg-[#9B4500] px-6 text-white transition hover:bg-[#7f3900]">
                  <Send size={18} />
                </button>

              </div>

            </div>

          </div>

          {footerCols.map((column) => (
            <div key={column.heading}>

              <h3 className="mb-6 text-lg font-semibold">
                {column.heading}
              </h3>

              <ul className="space-y-4">

                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 transition duration-300 hover:text-[#9B4500]"
                    >
                      {link}
                    </a>
                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

        <div className="my-12 border-t border-white/10"></div>

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Trave Nest. All rights reserved.
          </p>

          <div className="flex items-center gap-4">

            {[
              FaFacebookF,
              FaInstagram,
              FaXTwitter,
              FaLinkedinIn,
            ].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#9B4500] hover:bg-[#9B4500] hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;