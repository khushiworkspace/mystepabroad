import { whyUs } from "@/data/siteData";

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>
            <span className="text-[#1A56A4] font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2 mb-4">
              We Don&apos;t Just Process Visas —<br />
              <span className="text-[#1A56A4]">We Change Lives</span>
            </h2>
            <p className="text-slate-500 leading-relaxed">
              With 8+ years of experience and 2000+ happy clients, My Step Abroad has become the most
              trusted visa and job consultancy in Central India. Our commitment is simple: honest
              guidance, real results.
            </p>
            <a
              href="#contact"
              className="inline-block mt-6 bg-[#1A56A4] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#133d7a] transition-colors"
            >
              Talk to an Expert
            </a>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyUs.map((w, i) => (
              <div
                key={i}
                className="bg-[#EAF1FB] rounded-2xl p-5 border border-blue-100"
              >
                <div className="text-3xl mb-3">{w.icon}</div>
                <h4 className="font-bold text-[#0F172A] mb-1">{w.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
