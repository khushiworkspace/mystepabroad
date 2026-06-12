import { countries } from "@/data/siteData";

export default function Countries() {
  return (
    <section id="countries" className="py-20 bg-[#EAF1FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#1A56A4] font-semibold text-sm uppercase tracking-widest">Destinations</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">Countries We Cover</h2>
          <p className="text-slate-500 mt-3">We process visas and job placements for 20+ countries worldwide.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {countries.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-shadow border border-slate-100"
            >
              <div className="text-5xl mb-3">{c.flag}</div>
              <p className="font-bold text-[#0F172A]">{c.name}</p>
              <span className="text-xs text-[#1A56A4] bg-[#EAF1FB] px-2 py-0.5 rounded-full font-medium mt-1 inline-block">
                {c.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
