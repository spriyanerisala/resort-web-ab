
const photos = [
  {
    title: "The open horizon",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1400",
  },
  {
    title: "Living with nature",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1400",
  },
  {
    title: "Between sea & sky",
    category: "Landscape",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1400",
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="bg-[#e9e6dc] py-28 md:py-36 overflow-hidden">

      <div className="px-6 md:px-16 mb-16 flex flex-col md:flex-row justify-between gap-8 items-start md:items-end">

        <div className="architecture-heading">
          <p className="section-tag text-[#89947A] mb-7">
            02 / Architecture
          </p>

          <h2 className="font-display text-5xl md:text-8xl leading-none">
            Form follows
            <br />
            <span className="italic text-[#89947A]">
              feeling.
            </span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-7 text-[#66736A]">
          Every structure belongs to its surroundings.
          Nothing competes with the landscape.
        </p>
      </div>

      <div className="architecture-gallery horizontal-track px-6 md:px-16">
        {photos.map((photo, index) => (
          <article key={photo.title} className="gallery-card">

            <div className="image-frame h-[330px] md:h-[570px]">
              <img src={photo.image} alt={photo.title} loading="lazy" />
            </div>

            <div className="flex justify-between items-center pt-5">
              <div>
                <p className="section-tag text-[#89947A] mb-2">
                  {photo.category}
                </p>
                <h3 className="font-display text-2xl md:text-3xl">
                  {photo.title}
                </h3>
              </div>

              <span className="text-xs text-[#89947A]">
                0{index + 1}
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="px-6 md:px-16 mt-14 text-[9px] tracking-[.2em] uppercase text-[#89947A]">
        A collection of spaces inspired by nature — Drag to explore
      </p>
    </section>
  );
}
