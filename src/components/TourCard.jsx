import { Heart, MapPin, Clock } from "lucide-react";

const TourCard = ({
  image,
  title,
  location,
  price,
  duration,
  tags,
}) => {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative h-125 overflow-hidden">

        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>

        <button className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition hover:bg-white/30">
          <Heart size={20} className="text-white" />
        </button>

        <div className="absolute left-5 bottom-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>

      </div>

      <div className="p-6">

        <div className="flex justify-between items-start">

          <div>

            <h3
              className="text-2xl font-semibold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </h3>

            <div className="mt-3 flex items-center gap-2 text-gray-500">
              <MapPin size={16} className="text-[#9B4500]" />
              <span>{location}</span>
            </div>

          </div>

          <div className="text-right">

            <div className="text-xl font-bold text-[#9B4500]">
              {price}
            </div>

            <div className="mt-2 flex items-center justify-end gap-1 text-sm text-gray-500">
              <Clock size={14} />
              {duration}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default TourCard;