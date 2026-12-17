import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Nav } from "@/components/nav";
import { Now } from "@/components/now";
import { ProofStrip } from "@/components/proof-strip";
import { SectionDivider } from "@/components/section";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProofStrip />
        <About />
        <SectionDivider />
        <Work />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Now />
        <SectionDivider />
        <Journey />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
