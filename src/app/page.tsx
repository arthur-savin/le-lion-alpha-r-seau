import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { RealisationsGallery } from "@/components/sections/RealisationsGallery";
import { ZoneIntervention } from "@/components/sections/ZoneIntervention";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsEmpty } from "@/components/sections/TestimonialsEmpty";
import { ContactForm } from "@/components/sections/ContactForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <RealisationsGallery />
      <ZoneIntervention />
      <AboutSection />
      <TestimonialsEmpty />
      <ContactForm />
    </>
  );
}
