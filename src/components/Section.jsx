const Section = ({ id, label, title, intro, children }) => (
  <section id={id} className="border-t border-white/10 px-5 sm:px-8 lg:px-16 py-16 sm:py-24">
    <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
      <header className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-accent text-sm font-medium mb-2">{label}</p>
        <h2 className="text-3xl sm:text-4xl font-bold">{title}</h2>
        {intro && <p className="text-text/65 mt-4 leading-7 max-w-md">{intro}</p>}
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
