import { ArrowRight } from "lucide-react";

const CollectionCard = ({
  image,
  title,
  subtitle,
  showButton,
  gradientStrong,
  className = "",
}) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl shadow-xl cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${className}`}
    >
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div
        className={`absolute inset-0 ${
          gradientStrong
            ? "bg-gradient-to-t from-black/85 via-black/20 to-transparent"
            : "bg-gradient-to-t from-black/70 via-black/10 to-transparent"
        }`}
      />

      <div className="absolute bottom-0 left-0 right-0 p-8">

        <h3
          className={`text-white ${
            showButton ? "text-4xl" : "text-2xl"
          } font-bold`}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>

        {subtitle && (
          <p className="mt-3 max-w-sm text-white/85 leading-7">
            {subtitle}
          </p>
        )}

        {showButton && (
          <button className="group/button mt-6 flex items-center gap-2 font-medium text-white">
            Explore Collection

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover/button:translate-x-1"
            />
          </button>
        )}

      </div>
    </div>
  );
};

export default CollectionCard;