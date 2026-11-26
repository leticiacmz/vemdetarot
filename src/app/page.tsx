import { Hero } from "@/components/sections/hero";
import { Consultations } from "@/components/sections/consultations";
import { About } from "@/components/sections/about";
import { HowItWorks } from "@/components/sections/how-it-works";
import { InstagramExplainer } from "@/components/sections/instagram-explainer";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Consultations />
      <About />
      <HowItWorks />
      <InstagramExplainer />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
