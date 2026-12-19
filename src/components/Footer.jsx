
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const footerLinks = [
  { label: "The Island", href: "#introduction" },
  { label: "Architecture", href: "#architecture" },
  { label: "Residences", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#172f28] text-[#f3f0e7] overflow-hidden"
    >
      {/* CONTACT SECTION */}

      <section className="px-6 md:px-16 lg:px-24 pt-28 md:pt-36 pb-24">

        <div className="max-w-[1450px] mx-auto">

          <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">

            {/* LEFT CONTENT */}

            <div className="lg:col-span-7">

              <div className="flex items-center gap-4 mb-10">
                <span className="w-9 h-px bg-[#c5ae83]" />
                <p className="section-tag text-[#c5ae83]">
                  A note from Solara
                </p>
              </div>

              <h2 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[.96] tracking-[-.045em]">
                Perhaps it's
                <br />
                <span className="italic text-[#c5ae83]">
                  time to disappear.
                </span>
              </h2>

              <p className="mt-10 max-w-md text-white/55 text-sm leading-8">
                Leave the familiar behind for a little while.
                Find a slower rhythm, a different horizon,
                and the pleasure of having nowhere else to be.
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-7">

                <a
                  href="mailto:reservations@solararetreat.com?subject=Private%20Stay%20Enquiry"
                  className="group inline-flex items-center gap-6 bg-[#c5ae83] text-[#172f28] px-7 py-5 text-[10px] tracking-[.17em] uppercase hover:bg-[#f3f0e7] transition-colors"
                >
                  Enquire about a stay

                  <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                    <ArrowUpRight size={17} />
                  </span>
                </a>

                <span className="text-[10px] tracking-widest uppercase text-white/40">
                  A personal conversation, always.
                </span>

              </div>

            </div>

            {/* RIGHT IMAGE */}

            <div className="lg:col-span-5 relative">

              <div className="image-frame h-[400px] md:h-[540px]">

                <img
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=90&w=1400"
                  alt="Luxury tropical resort surrounded by nature"
                  loading="lazy"
                />

              </div>

              <div className="absolute -bottom-7 -left-5 md:-left-10 bg-[#e9e6dc] text-[#172f28] p-6 md:p-8 max-w-[230px]">

                <p className="section-tag text-[#89947A] mb-4">
                  The Solara feeling
                </p>

                <p className="font-display italic text-2xl leading-tight">
                  Some places stay with you long after you leave.
                </p>

              </div>

              <span className="absolute -top-7 right-0 section-tag text-[#c5ae83]">
                A place apart · Est. 2026
              </span>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER DETAILS */}

      <div className="border-t border-white/15">

        <div className="max-w-[1450px] mx-auto px-6 md:px-16 lg:px-24 py-16">

          <div className="grid grid-cols-2 md:grid-cols-12 gap-12">

            {/* BRAND */}

            <div className="col-span-2 md:col-span-4">

              <a href="#home" className="inline-block">

                <h3 className="font-display text-5xl tracking-tight">
                  solara<span className="text-[#c5ae83]">.</span>
                </h3>

                <p className="section-tag text-[#c5ae83] mt-3">
                  Private island retreat
                </p>

              </a>

              <p className="text-white/40 text-xs leading-7 max-w-[260px] mt-8">
                Designed around nature.
                Defined by the moments that matter.
              </p>

            </div>

            {/* EXPLORE */}

            <div className="col-span-1 md:col-span-3">

              <p className="section-tag text-[#c5ae83] mb-7">
                Explore
              </p>

              <div className="flex flex-col gap-5">

                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ))}

              </div>

            </div>

            {/* CONTACT */}

            <div className="col-span-1 md:col-span-3">

              <p className="section-tag text-[#c5ae83] mb-7">
                Get in touch
              </p>

              <div className="flex flex-col gap-5 text-sm text-white/55">

                <a
                  href="mailto:reservations@solararetreat.com"
                  className="hover:text-white transition-colors"
                >
                  reservations@solararetreat.com
                </a>

                <a
                  href="tel:+910000000000"
                  className="hover:text-white transition-colors"
                >
                  +91 00000 00000
                </a>

                <p className="text-white/35 text-xs leading-6">
                  Private stays &amp; guest enquiries
                  <br />
                  By appointment
                </p>

              </div>

            </div>

            {/* SOCIAL */}

            <div className="col-span-2 md:col-span-2">

              <p className="section-tag text-[#c5ae83] mb-7">
                Follow along
              </p>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-sm text-white/55 hover:text-white transition-colors w-fit"
              >
                Instagram

                <MoveUpRight
                  size={14}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />

              </a>

            </div>

          </div>

          {/* BOTTOM BAR */}

          <div className="mt-20 pt-7 border-t border-white/15 flex flex-col md:flex-row justify-between gap-5">

            <p className="text-[9px] tracking-[.16em] uppercase text-white/35">
              © 2026 Solara Resort. All rights reserved.
            </p>

            <div className="flex gap-8 items-center">

              <a
                href="#home"
                className="text-[9px] tracking-[.16em] uppercase text-white/45 hover:text-white transition-colors"
              >
                Back to beginning ↑
              </a>

              <span className="text-[9px] tracking-[.16em] uppercase text-[#c5ae83]">
                Made for slowing down.
              </span>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}
