
import { ArrowUpRight } from "lucide-react";

export default function Villas() {
  return (
    <section id="villas" className="px-6 md:px-16 py-32 md:py-40">

      <div className="max-w-[1450px] mx-auto">

        <div className="villa-heading flex justify-between items-end mb-16 gap-8">
          <div>
            <p className="section-tag text-[#89947A] mb-7">
              03 / Private residences
            </p>
            <h2 className="font-display text-5xl md:text-8xl leading-none">
              Find your
              <br />
              <span className="italic text-[#89947A]">own horizon.</span>
            </h2>
          </div>

          <p className="hidden md:block max-w-xs text-sm leading-7 text-[#66736A]">
            Spaces that feel less like a stay
            and more like a place you have always known.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-5">

          <article className="villa-feature md:col-span-7">
            <div className="image-frame h-[450px] md:h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=90&w=1600"
                alt="Private ocean residence"
              />
              <span className="absolute top-6 left-6 text-white section-tag">
                01 / SIGNATURE RESIDENCE
              </span>
            </div>

            <div className="flex justify-between items-center pt-6">
              <div>
                <h3 className="font-display text-3xl md:text-4xl">
                  Ocean Residence
                </h3>
                <p className="text-xs text-[#89947A] mt-3">
                  Infinity pool · Private deck · Ocean view
                </p>
              </div>
              <a href="#contact" aria-label="Enquire about Ocean Residence">
                <ArrowUpRight size={23} />
              </a>
            </div>
          </article>

          <div className="md:col-span-5 flex flex-col gap-12 md:pt-32">

            <article className="villa-secondary">
              <div className="image-frame h-[320px] md:h-[390px]">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200"
                  alt="Palm sanctuary villa"
                />
              </div>
              <div className="flex justify-between items-center pt-5">
                <div>
                  <h3 className="font-display text-3xl">
                    Palm Sanctuary
                  </h3>
                  <p className="text-xs text-[#89947A] mt-2">
                    Garden residence · Private terrace
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </article>

            <article className="villa-secondary md:ml-20">
              <div className="image-frame h-[280px] md:h-[330px]">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200"
                  alt="Horizon suite"
                />
              </div>
              <div className="pt-5">
                <h3 className="font-display text-3xl">
                  Horizon Suite
                </h3>
                <p className="text-xs text-[#89947A] mt-2">
                  Panoramic ocean views
                </p>
              </div>
            </article>

          </div>
        </div>

        <div className="mt-20 border-t border-[#172f28]/20 pt-7 flex justify-between items-center">
          <span className="section-tag text-[#89947A]">
            Your private island residence
          </span>
          <a href="#contact" className="text-[10px] tracking-widest uppercase flex gap-4 items-center">
            Explore availability
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
