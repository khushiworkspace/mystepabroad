import { siteConfig } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="text-xl font-bold text-white">My</span>
              <span className="text-xl font-bold text-[#E8A020]">Step</span>
              <span className="text-xl font-bold text-white">Abroad</span>
            </div>
            <p className="text-sm leading-relaxed">{siteConfig.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-semibold mb-3">Quick Links</p>
            <div className="space-y-2 text-sm">
              {["Services", "Countries", "Why Us", "Testimonials", "FAQ", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(" ", "-")}`}
                  className="block hover:text-white transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold mb-3">Contact</p>
            <div className="space-y-2 text-sm">
              <p>{siteConfig.phone}</p>
              <p>{siteConfig.email}</p>
              <p>{siteConfig.address}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-xs">
          © {new Date().getFullYear()} My Step Abroad. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
