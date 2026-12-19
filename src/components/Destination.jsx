
import { ArrowUpRight } from "lucide-react";

export default function Destination() {
  return (
    <section
      id="destination"
      className="py-32 md:py-44 px-6 md:px-16"
    >
      <div className="max-w-[1450px] mx-auto">

        <div className="grid md:grid-cols-12 gap-12 items-center">

          <div className="md:col-span-6 destination-copy">
            <p className="section-tag text-[#89947A] mb-8">
              05 / The destination
            </p>

            <h2 className="font-display text-5xl md:text-7xl leading-[1.05]">
              Far from
              <br />
              everywhere.
              <br />
              <span className="italic text-[#89947A]">
                Close to yourself.
              </span>
            </h2>

            <p className="mt-9 text-sm text-[#66736A] leading-8 max-w-md">
              A place where the landscape sets the
              pace and the ocean becomes your
              everyday companion. Discover the
              beauty of getting away from it all.
            </p>

            <a
              href="#contact"
              className="inline-flex gap-4 items-center mt-10 border-b border-forest pb-3 text-[10px] tracking-widest uppercase"
            >
              Plan your escape
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="md:col-span-6 destination-image relative">
            <div className="image-frame h-[450px] md:h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=90&w=1500"
                alt="Clear turquoise ocean"
                loading="lazy"
              />
            </div>

            <span className="absolute bottom-5 left-5 text-white section-tag">
              THE INDIAN OCEAN
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
