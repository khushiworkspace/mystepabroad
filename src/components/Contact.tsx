"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace this with your actual form submission logic (EmailJS, API, etc.)
    const msg = `Hello! I'm ${form.name}. Phone: ${form.phone}. Service needed: ${form.service}. Message: ${form.message}`;
    const url = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
    setSent(true);
    setForm({ name: "", phone: "", service: "", message: "" });
  };

  const contactItems = [
    { icon: <Phone size={20} />, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: <MessageCircle size={20} />, label: "WhatsApp", value: siteConfig.whatsapp, href: `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}` },
    { icon: <Mail size={20} />, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: <MapPin size={20} />, label: "Address", value: siteConfig.address, href: "#" },
    { icon: <Clock size={20} />, label: "Hours", value: siteConfig.workingHours, href: "#" },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#1A56A4] font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">Contact Us</h2>
          <p className="text-slate-500 mt-3">Free consultation — no obligations. Just reach out!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-6">We&apos;re Here to Help</h3>
            <div className="space-y-4">
              {contactItems.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="flex items-start gap-4 group"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <div className="w-10 h-10 bg-[#EAF1FB] rounded-full flex items-center justify-center text-[#1A56A4] shrink-0 group-hover:bg-[#1A56A4] group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                    <p className="text-[#0F172A] font-medium text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-slate-500 mb-3">Follow Us</p>
              <div className="flex gap-3">
                {Object.entries(siteConfig.social).map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="capitalize text-xs bg-[#EAF1FB] text-[#1A56A4] px-3 py-1.5 rounded-full font-medium hover:bg-[#1A56A4] hover:text-white transition-colors"
                  >
                    {key}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="text-xl font-bold text-[#0F172A] mb-5">Send an Enquiry</h3>
            {sent ? (
              <div className="text-center py-10">
                <p className="text-2xl mb-2">🎉</p>
                <p className="font-bold text-[#1A56A4] text-lg">Message Sent!</p>
                <p className="text-slate-500 text-sm mt-1">We&apos;ll get back to you shortly.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 text-sm text-[#1A56A4] underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A56A4] bg-white"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp *"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A56A4] bg-white"
                />
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A56A4] bg-white text-slate-600"
                >
                  <option value="">Select Service</option>
                  <option>Student Visa</option>
                  <option>Work Visa</option>
                  <option>Job Placement</option>
                  <option>Document Assistance</option>
                  <option>Other</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Your message (optional)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A56A4] bg-white resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-[#1A56A4] text-white font-semibold py-3 rounded-xl hover:bg-[#133d7a] transition-colors"
                >
                  Send via WhatsApp 📲
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
