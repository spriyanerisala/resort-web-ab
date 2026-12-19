
import {
  Waves,
  Utensils,
  Flower2,
  Sun,
  ArrowUpRight,
} from "lucide-react";

const facilities = [
  {
    icon: Waves,
    title: "Ocean adventures",
    text: "Explore hidden lagoons, coral gardens and endless blue.",
  },
  {
    icon: Flower2,
    title: "Island wellness",
    text: "Restore your senses with rituals inspired by nature.",
  },
  {
    icon: Utensils,
    title: "Private dining",
    text: "Exceptional cuisine, thoughtfully prepared for you.",
  },
  {
    icon: Sun,
    title: "Slow mornings",
    text: "Sunrise yoga, quiet beaches and moments of stillness.",
  },
];

export default function Amenities() {
  return (
    <section
      id="wellness"
      className="bg-forest text-cream py-28 md:py-36 px-6 md:px-16"
    >
      <div className="max-w-[1440px] mx-auto">

        <div className="grid lg:grid-cols-2 gap-16">

          <div className="amenities-heading">
            <p className="section-label text-[#D9C8A7] mb-8">
              03 — BEYOND THE ORDINARY
            </p>

            <h2 className="font-editorial text-5xl md:text-7xl leading-tight">
              More than
              <br />
              a destination.
              <br />
              <span className="italic text-[#D9C8A7]">
                A feeling.
              </span>
            </h2>

            <p className="text-white/55 max-w-md text-sm leading-8 mt-8">
              Discover experiences that reconnect you
              with yourself, the ocean and the natural
              beauty of island life.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-4 mt-10 border-b border-[#D9C8A7] pb-3 text-[10px] tracking-widest uppercase"
            >
              Discover experiences
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-12">
            {facilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="amenity-item border-t border-white/20 py-9"
                >
                  <span className="text-[#D9C8A7] text-xs">
                    0{index + 1}
                  </span>

                  <Icon
                    size={27}
                    strokeWidth={1}
                    className="my-7 text-[#D9C8A7]"
                  />

                  <h3 className="font-editorial text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-white/50 text-xs leading-7 mt-4">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
