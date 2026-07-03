import { ArrowRight } from "lucide-react";
import TourCard from "./TourCard";

import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img3.png";

const tours = [
  {
    id: 1,
    image: img1,
    title: "The Alpine Traverse",
    location: "Switzerland & France",
    price: "$4,200",
    duration: "12 Days",
    tags: ["Hiking", "Luxury"],
  },
  {
    id: 2,
    image: img2,
    title: "Sahara Serenity",
    location: "Morocco",
    price: "$3,850",
    duration: "8 Days",
    tags: ["Desert", "Culture"],
  },
  {
    id: 3,
    image: img3,
    title: "Oceanic Solitude",
    location: "Maldives",
    price: "$6,400",
    duration: "10 Days",
    tags: ["Island", "Relax"],
  },
];

const FeaturedTours = () => {
  return (
    <section className="bg-[#F8F4EF] py-20 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">

          <div>
            <span className="uppercase tracking-[4px] text-[#9B4500] font-semibold text-sm">
              Featured Tours
            </span>

            <h2
              className="mt-3 text-4xl md:text-5xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured Expeditions
            </h2>

            <p className="mt-5 max-w-xl text-gray-600 leading-8">
              Hand-picked journeys that define our commitment to authentic
              luxury and immersive cultural experiences.
            </p>
          </div>

          <button className="group flex items-center gap-2 font-semibold text-[#9B4500] hover:gap-3 transition-all">
            View All Tours
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <TourCard key={tour.id} {...tour} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedTours;