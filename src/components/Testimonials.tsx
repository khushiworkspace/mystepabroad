import { testimonials } from "@/data/siteData";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-[#0F172A] to-[#1A3A6B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#E8A020] font-semibold text-sm uppercase tracking-widest">Success Stories</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">What Our Clients Say</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-[#E8A020] text-[#E8A020]" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1A56A4] flex items-center justify-center text-white font-bold text-sm">
                  {t.initial}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-[#E8A020] text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
