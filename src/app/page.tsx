import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhoIHelp from "@/components/WhoIHelp";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Testimonials from "@/components/Testimonials";
import OurOffice from "@/components/OurOffice";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhoIHelp />
        <About />
        <Approach />
        <Testimonials />
        <OurOffice />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
