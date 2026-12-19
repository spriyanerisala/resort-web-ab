
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["The Island", "#introduction"],
    ["Architecture", "#architecture"],
    ["Stay", "#villas"],
    ["Experiences", "#experiences"],
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white">
      <nav className="h-24 px-6 md:px-14 flex items-center justify-between border-b border-white/20">

        <a href="#home" className="leading-none">
          <span className="font-display text-3xl tracking-wide">
            solara<span className="text-[#c5ae83]">.</span>
          </span>
          <span className="block text-[8px] tracking-[.35em] mt-2">
            PRIVATE ISLAND RETREAT
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="nav-link text-[10px] tracking-[.16em] uppercase"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:flex items-center gap-5 border border-white/50 px-6 py-3 text-[9px] tracking-widest uppercase hover:bg-white hover:text-[#172f28] transition-all"
        >
          Make an enquiry
          <ArrowUpRight size={15} />
        </a>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden absolute top-24 left-0 w-full bg-[#172f28] p-8 flex flex-col gap-8">
          {links.map(([name, href]) => (
            <a
              href={href}
              key={name}
              onClick={() => setOpen(false)}
              className="font-display text-3xl"
            >
              {name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-sm uppercase tracking-widest text-[#c5ae83]"
          >
            Make an enquiry
          </a>
        </div>
      )}
    </header>
  );
}
