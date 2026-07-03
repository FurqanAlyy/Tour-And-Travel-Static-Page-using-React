import CollectionCard from "./CollectionCard";
import img1 from "../assets/images/collection1.png";
import img2 from "../assets/images/collection2.png";
import img3 from "../assets/images/collection3.png";
import img4 from "../assets/images/collection4.png";

const Collections = () => {
  return (
    <section className="bg-[#F8F4EF] py-24 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-[#9B4500] font-semibold text-sm">
            Collections
          </span>

          <h2
            className="mt-3 text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Explore Our Collections
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-600 leading-8">
            Discover curated journeys designed for every kind of traveler,
            from adventurous escapes to luxurious wellness retreats.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-2 md:h-[760px]">

          <CollectionCard
            className="md:col-span-2 md:row-span-2 h-80 md:h-auto"
            image={img1}
            title="Wild Frontiers"
            subtitle="Untouched landscapes for the bold explorer."
            gradientStrong
            showButton
          />

          <CollectionCard
            className="md:col-span-2 h-64 md:h-auto"
            image={img2}
            title="Grand Rail Voyages"
            subtitle="The art of slow travel."
          />

          <CollectionCard
            className="h-60 md:h-auto"
            image={img3}
            title="Cultural Heritage"
          />

          <CollectionCard
            className="h-60 md:h-auto"
            image={img4}
            title="Wellness Retreats"
          />

        </div>

      </div>
    </section>
  );
};

export default Collections;