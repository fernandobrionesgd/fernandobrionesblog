import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Tours from "@/components/Tours";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Tours />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
