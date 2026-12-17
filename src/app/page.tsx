import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Nav } from "@/components/nav";
import { SectionDivider } from "@/components/section";
import { TechStrip } from "@/components/tech-strip";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TechStrip />
        <About />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Work />
        <SectionDivider />
        <Journey />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
