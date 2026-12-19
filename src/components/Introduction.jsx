
import { ArrowUpRight } from "lucide-react";

export default function Introduction() {
  return (
    <section id="introduction" className="py-32 md:py-44 px-6 md:px-16">
      <div className="max-w-[1450px] mx-auto">

        <div className="grid md:grid-cols-12 gap-8">

          <div className="md:col-span-5 intro-heading">
            <p className="section-tag text-[#89947A] mb-9">
              01 / The island
            </p>

            <h2 className="font-display text-5xl md:text-[5.5rem] leading-[1.02] tracking-tight">
              A world
              <br />
              <span className="italic text-[#89947A]">
                of its own.
              </span>
            </h2>

            <p className="mt-10 max-w-sm text-[#66736A] text-sm leading-8">
              Hidden between the rhythm of the ocean
              and the stillness of nature, Solara is
              an invitation to experience life differently.
              Unhurried. Unfiltered. Unforgettable.
            </p>

            <a
              href="#architecture"
              className="mt-10 inline-flex items-center gap-4 border-b border-[#172f28] pb-3 text-[10px] uppercase tracking-widest"
            >
              The philosophy
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="md:col-span-7 relative md:pt-24">
            <div className="intro-image image-frame h-[390px] md:h-[570px]">
              <img
                src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=85&w=1600"
                alt="Tropical island coastline"
              />
            </div>

            <div className="absolute -bottom-8 -left-4 md:left-[-50px] w-36 md:w-48 h-48 md:h-60 image-frame border-[8px] border-[#f3f0e7]">
              <img
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=85&w=600"
                alt="Ocean waves"
              />
            </div>

            <span className="absolute right-0 -bottom-12 section-tag text-[#89947A]">
              Nature, without interruption.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
