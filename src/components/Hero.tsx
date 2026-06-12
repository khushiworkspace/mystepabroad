import { ArrowRight, Globe } from "lucide-react";
import { siteConfig, stats } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1A3A6B] to-[#1A56A4] flex items-center overflow-hidden"
    >
      {/* Background circles */}
      <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] bg-[#E8A020]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 pt-32 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="fade-up">
            <span className="inline-block bg-[#E8A020]/20 text-[#E8A020] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              🌍 Trusted Visa & Job Consultancy
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Your Dream of{" "}
              <span className="text-[#E8A020]">Studying</span> &{" "}
              <span className="text-[#E8A020]">Working</span> Abroad Starts Here
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="flex items-center gap-2 bg-[#E8A020] text-white font-semibold px-6 py-3 rounded-full hover:bg-amber-500 transition-colors"
              >
                Get Free Consultation
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-colors border border-white/20"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right — floating card */}
          <div className="hidden md:flex justify-center">
            <div className="float bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 w-[320px] text-center">
              <Globe size={64} className="text-[#E8A020] mx-auto mb-4" />
              <p className="text-white text-xl font-bold mb-1">20+ Countries</p>
              <p className="text-slate-300 text-sm">Student & Work Visas</p>
              <div className="flex justify-center gap-3 mt-4 flex-wrap">
                {["🇨🇦", "🇦🇺", "🇬🇧", "🇩🇪", "🇦🇪", "🇸🇬"].map((f, i) => (
                  <span key={i} className="text-2xl">{f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center"
            >
              <p className="text-3xl font-extrabold text-[#E8A020]">{s.value}</p>
              <p className="text-slate-300 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
