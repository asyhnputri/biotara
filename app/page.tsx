import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import HowItWorks from "@/components/home/HowItWorks";
import Features from "@/components/home/Features";
import Impact from "@/components/home/Impact";
import MobilePreview from "@/components/home/MobilePreview";
import Partners from "@/components/home/Partners";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <Features />
      <Impact />
      <MobilePreview />
      <Partners />
      <Contact />
      <Footer />
    </>
  );
}