import HeroCurtain from "@/components/HeroCurtain";
import About from "@/components/About";
import SelectedWork from "@/components/SelectedWork";
import OpenSource from "@/components/OpenSource";
import AiEngineering from "@/components/AiEngineering";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Community from "@/components/Community";
import ContactCta from "@/components/ContactCta";

export default function Home() {
  return (
    <HeroCurtain>
      <About />
      <SelectedWork />
      <OpenSource />
      <AiEngineering />
      <Skills />
      <Experience />
      <Certifications />
      <Education />
      <Community />
      <ContactCta />
    </HeroCurtain>
  );
}
