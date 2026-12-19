
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experiences"
      className="experience-section relative min-h-[750px] h-[90vh] max-h-[1000px] overflow-hidden flex items-center text-white"
    >
      <div className="experience-background absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=90&w=2400"
          alt="Ocean and waves"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-[#10271f]/40" />

      <div className="experience-copy relative z-10 px-6 md:px-16 lg:px-24 max-w-5xl">

        <p className="section-tag text-[#d9c7a1] mb-9">
          04 / The experience
        </p>

        <h2 className="font-display text-6xl md:text-[8rem] leading-[.95]">
          Time moves
          <br />
          <span className="italic text-[#d9c7a1]">
            differently here.
          </span>
        </h2>

        <p className="mt-9 max-w-md text-white/75 text-sm leading-8">
          From the first light over the water to
          evenings that seem to last forever,
          every moment invites you to slow down.
        </p>

        <a
          href="#destination"
          className="mt-10 inline-flex items-center gap-5 border-b border-white/60 pb-3 text-[10px] tracking-widest uppercase"
        >
          Discover island life
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
