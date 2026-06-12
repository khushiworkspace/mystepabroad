import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import Services     from "@/components/Services";
import Countries    from "@/components/Countries";
import WhyUs        from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import FAQ          from "@/components/FAQ";
import Contact      from "@/components/Contact";
import Footer       from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Countries />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
