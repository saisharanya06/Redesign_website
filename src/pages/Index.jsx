import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import UploadSection from "@/components/UploadSection";
import PalmLines from "@/components/PalmLines";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="min-h-screen bg-background text-foreground">
    <Nav />
    <h1 className="sr-only">
      PalmRekha — AI Palm Reading: Ancient Wisdom, Modern Intelligence
    </h1>
    <Hero />
    <UploadSection />
    <PalmLines />
    <Process />
    <Testimonials />
    <FAQ />
    <FinalCTA />
    <Footer />
  </main>
);

export default Index;
