import {
  Users,
  Globe2,
  MapPinned,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "25K+",
    label: "Happy Travelers",
    description: "Luxury experiences delivered worldwide.",
  },
  {
    icon: Globe2,
    number: "70+",
    label: "Countries Covered",
    description: "Handpicked destinations across every continent.",
  },
  {
    icon: MapPinned,
    number: "350+",
    label: "Curated Tours",
    description: "Unique itineraries crafted by travel experts.",
  },
  {
    icon: Award,
    number: "15+",
    label: "Years of Excellence",
    description: "Creating unforgettable journeys since day one.",
  },
];

const Statistics = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8F4EF] py-24 px-5">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#9B4500]/10 blur-3xl"></div>
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#9B4500]/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <span className="text-sm font-semibold uppercase tracking-[4px] text-[#9B4500]">
            Our Impact
          </span>

          <h2
            className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Numbers That
            <br />
            Speak for Themselves
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            Over the years we've helped thousands of travelers experience the
            world's most remarkable destinations through carefully curated
            luxury journeys.
          </p>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group rounded-3xl border border-white/50 bg-white/70 p-8 backdrop-blur-md shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#9B4500]/10 transition group-hover:bg-[#9B4500]">
                  <Icon
                    size={30}
                    className="text-[#9B4500] group-hover:text-white"
                  />
                </div>

                <h3
                  className="text-5xl font-bold text-[#9B4500]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {stat.number}
                </h3>

                <h4 className="mt-3 text-xl font-semibold text-gray-900">
                  {stat.label}
                </h4>

                <p className="mt-3 leading-7 text-gray-600">
                  {stat.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Statistics;