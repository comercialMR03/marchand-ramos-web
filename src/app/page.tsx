import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <div className="mx-auto max-w-[1400px] px-3 pt-3 sm:px-5 sm:pt-5">
          <div className="overflow-hidden rounded-[28px] sm:rounded-[36px]">
            <Hero />
            <Services />
          </div>
        </div>
        <Stats />
        <Projects />
        <About />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
