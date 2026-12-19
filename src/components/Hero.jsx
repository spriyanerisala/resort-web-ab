
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ThreeScene from "./ThreeScene";

export default function Hero() {
  return (
    <section id="home" className="hero flex items-center">

      <div className="hero-bg" />

      <ThreeScene />

      <div className="hero-copy w-full px-6 md:px-16 lg:px-24 pt-20">

        <div className="hero-overline flex items-center gap-4 text-[#c5ae83] mb-9">
          <span className="w-10 h-px bg-[#c5ae83]" />
          <span className="section-tag">
            A private world in the Indian Ocean
          </span>
        </div>

        <h1 className="hero-heading font-display text-white text-[clamp(4rem,10vw,10rem)] leading-[.91] tracking-[-.055em]">
          Beyond
          <br />
          <span className="italic font-normal text-[#d9c7a1]">
            the blue.
          </span>
        </h1>

        <div className="mt-12 flex flex-col md:flex-row md:items-end gap-8 md:gap-24">

          <p className="hero-description text-white/70 text-sm leading-7 max-w-sm">
            An island shaped by the elements.
            A sanctuary for those who seek the
            extraordinary in the quietest moments.
          </p>

          <a
            href="#introduction"
            className="hero-link group flex items-center gap-5 text-white text-[10px] tracking-[.2em] uppercase"
          >
            Discover Solara
            <span className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center group-hover:bg-white group-hover:text-[#172f28] transition-all">
              <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-9 left-6 md:left-16 z-10 text-white/70 flex items-center gap-4">
        <ArrowDown size={15} />
        <span className="section-tag">Scroll to discover</span>
      </div>

      <div className="absolute bottom-9 right-8 z-10 hidden md:block text-white/60 section-tag">
        08° 32' N — 72° 45' E
      </div>
    </section>
  );
}
