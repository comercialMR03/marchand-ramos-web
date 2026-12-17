import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import Projects from "@/components/home/Projects";
import About from "@/components/home/About";
import Testimonial from "@/components/home/Testimonial";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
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
