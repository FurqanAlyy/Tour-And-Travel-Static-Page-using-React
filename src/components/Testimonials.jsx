import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Sophia Bennett",
        location: "London, United Kingdom",
        review:
        "Every detail was flawlessly planned. From boutique hotels to private excursions, the journey exceeded every expectation. Truly unforgettable.",
    },
  {
    id: 2,
    name: "Daniel Carter",
    location: "Toronto, Canada",
    review:
      "I've traveled with many agencies, but Trave Nest offered a level of personalization I've never experienced before. Everything felt effortless from start to finish.",
  },
  {
    id: 3,
    name: "Olivia Morgan",
    location: "Sydney, Australia",
    review:
      "The destinations were breathtaking and the local experiences felt authentic. Every moment reflected thoughtful planning and true luxury.",
  },

];

const Testimonials = () => {
  return (
    <section className="bg-white py-24 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-[#9B4500] font-semibold text-sm">
            Testimonials
          </span>

          <h2
            className="mt-3 text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Stories from Our Travelers
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-600 leading-8">
            Thousands of travelers have trusted Trave Nest to create
            unforgettable journeys around the world.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-3xl border border-gray-200 bg-[#F8F4EF] p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#9B4500]/30 hover:shadow-xl"
            >

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#9B4500]/10">
                <Quote className="text-[#9B4500]" size={26} />
              </div>

              <div className="mb-5 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-gray-600 italic">
                "{item.review}"
              </p>

              <div className="my-8 h-px bg-gray-200"></div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900">
                  {item.name}
                </h4>

                <p className="mt-1 text-sm text-gray-500">
                  {item.location}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;