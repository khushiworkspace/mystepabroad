import { services } from "@/data/siteData";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-[#1A56A4] font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">Our Services</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            From visa processing to job placements — we cover every step of your journey abroad.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-slate-50 hover:bg-[#1A56A4] rounded-2xl p-6 transition-all duration-300 cursor-default border border-slate-100 hover:shadow-xl"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-white mb-2">
                {s.title}
              </h3>
              <p className="text-slate-500 group-hover:text-blue-100 text-sm leading-relaxed">
                {s.description}
              </p>
              {s.countries.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.countries.map((c, j) => (
                    <span
                      key={j}
                      className="text-xs bg-[#EAF1FB] group-hover:bg-white/20 text-[#1A56A4] group-hover:text-white px-2 py-0.5 rounded-full font-medium transition-colors"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
