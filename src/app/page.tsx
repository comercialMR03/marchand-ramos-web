import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import Projects from "@/components/home/Projects";
import About from "@/components/home/About";
import Testimonial from "@/components/home/Testimonial";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <div className="mx-auto max-w-350  sm:px-5 sm:pt-5">
          <div className="overflow-hidden  sm:rounded-[36px]">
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
    </>
  );
}
