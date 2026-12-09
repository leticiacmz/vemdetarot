import { Hero } from "@/components/sections/hero";
import { Consultations } from "@/components/sections/consultations";
import { About } from "@/components/sections/about";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Experiencias } from "@/components/sections/experiencias";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Consultations />
      <About />
      <HowItWorks />
      <Testimonials />
      <Experiencias />
      <FAQ />
      <Contact />
    </>
  );
}
