export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-light-outline-variant bg-light-surface py-8 lg:py-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-2">
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-widest text-light-on-surface-variant">
            About the Archive
          </span>
          <h2 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] md:text-[40px] md:leading-[46px] md:tracking-[-1px] font-medium text-light-on-surface text-balance">
            Mineral light, framed with restraint.
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4 max-w-prose">
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface text-pretty">
            Solstice Archive documents arid geographies at the brief threshold between
            shadow and direct sun. Every plate is exposed on medium-format film
            without artificial grading, preserving the natural dialogue between
            warm sandstone and cool atmospheric haze.
          </p>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
            Exhibition prints are produced on archival cotton rag in editions of
            twelve, accompanied by field coordinates and solar elevation notes.
          </p>
        </div>
      </div>
    </section>
  );
}
