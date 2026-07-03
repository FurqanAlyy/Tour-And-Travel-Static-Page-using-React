import {
  ShieldCheck,
  ConciergeBell,
  Leaf,
} from "lucide-react";

import value1 from "../assets/images/value1.png";
import value2 from "../assets/images/value2.png";

const features = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Security",
    description:
      "Global medical and travel protection integrated into every itinerary.",
  },
  {
    icon: ConciergeBell,
    title: "Elite Curation",
    description:
      "Local experts providing access to exclusive, closed-door experiences.",
  },
  {
    icon: Leaf,
    title: "Sustainability First",
    description:
      "Carbon-neutral expeditions that support local communities and preserve nature.",
  },
];

const Values = () => {
  return (
    <section className="bg-[#F8F4EF] py-24 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div className="relative">
            

            <span className="relative uppercase tracking-[4px] text-[#9B4500] font-semibold text-sm">
              Why Choose Us
            </span>

            <h2
              className="relative mt-3 text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Travel Redefined
              <br />
              for the Discerning.
            </h2>

            <p className="relative mt-4 text-gray-600 leading-8 max-w-xl">
              Every journey is carefully crafted to combine luxury,
              authenticity and unforgettable experiences, ensuring every
              destination becomes a lifelong memory.
            </p>

            <div className="relative mt-8 space-y-8">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-5 group"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg transition-all duration-300 group-hover:bg-[#9B4500]">
                      <Icon
                        size={28}
                        className="text-[#9B4500] group-hover:text-white"
                      />
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </h4>

                      <p className="mt-2 text-gray-600 leading-7">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="relative mx-auto h-150 w-full max-w-xl">

            <div className="absolute right-0 top-0 h-107.5 w-[80%] overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={value1}
                alt="Luxury Travel"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>

            <div className="absolute bottom-0 left-0 h-70 w-[60%] overflow-hidden rounded-3xl border-8 border-[#F8F4EF] shadow-2xl">
              <img
                src={value2}
                alt="Exclusive Experience"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Values;