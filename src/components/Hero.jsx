import {
  CalendarDays,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import heroBg from "../assets/images/heroBg.png";

const fields = [
  {
    label: "Destination",
    placeholder: "Where to?",
    icon: MapPin,
  },
  {
    label: "Check In",
    placeholder: "Select Date",
    icon: CalendarDays,
  },
  {
    label: "Guests",
    placeholder: "2 Guests",
    icon: Users,
  },
];

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="absolute inset-0 bg-black/45"></div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-5 pt-32 pb-12">
        <div className="w-full max-w-6xl text-center text-white">
          <h1
            className="text-5xl font-bold leading-tight sm:text-4xl lg:text-6xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Uncharted Luxury.
            <br />
            Expertly Curated.
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-200 md:text-xl">
            Embark on journeys that transcend the ordinary. We blend authentic
            immersion with professional reliability for the discerning explorer.
          </p>

          <div className="mx-auto mt-14 max-w-4xl rounded-3xl bg-white/95 px-4 py-4 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col xl:flex-row xl:items-center">
              {fields.map((field, index) => {
                const Icon = field.icon;

                return (
                  <div
                    key={field.label}
                    className={`flex w-full min-w-0 flex-1 items-center gap-4 px-5 py-2 ${
                      index !== fields.length - 1
                        ? "border-b border-gray-300 xl:border-b-0 xl:border-r"
                        : ""
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9B4500]/10">
                      <Icon
                        size={24}
                        className="text-[#9B4500]"
                        strokeWidth={2}
                      />
                    </div>

                    <div className="min-w-0 flex-1 text-left">
                      <label className="block text-xs font-semibold uppercase tracking-widest text-gray-500">
                        {field.label}
                      </label>

                      <input
                        type="text"
                        placeholder={field.placeholder}
                        className="mt-1 w-full min-w-0 bg-transparent text-lg text-gray-800 placeholder:text-gray-400 focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })}

              <div className="mt-4 w-full xl:ml-4 xl:mt-0 xl:w-auto">
                <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9B4500] px-10 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#7f3900] hover:shadow-lg xl:w-auto">
                  <Search size={20} />

                  <span>Explore</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;