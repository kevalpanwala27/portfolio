import type { Metadata } from "next";
import { About } from "@/components/chapters/About";
import { CaseStudies } from "@/components/chapters/CaseStudies";
import { Contact } from "@/components/chapters/Contact";
import { Growth } from "@/components/chapters/Growth";
import { HandMe } from "@/components/chapters/HandMe";
import { Hero, HomeHeader } from "@/components/chapters/Hero";
import { Notes } from "@/components/chapters/Notes";
import { NutriScan } from "@/components/chapters/NutriScan";
import { Ostello } from "@/components/chapters/Ostello";
import { Path } from "@/components/chapters/Path";
import { Projects } from "@/components/chapters/Projects";
import { Reports } from "@/components/chapters/Reports";
import { Skills } from "@/components/chapters/Skills";
import { WorkingWithAi } from "@/components/chapters/WorkingWithAi";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { getLiveData } from "@/lib/live";
import { pageMetadata } from "@/lib/metadata";
import { jobTitle, siteDescription, siteName } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: `${siteName} · ${jobTitle}`, titleIsComplete: true, description: siteDescription, path: "/" });

// The home page is one long page drawn as a phone OS. Chapters render in this order.
// Landmarks: the header (banner), the chapters as <main>, then the footer.
// The wrapper is a size container: chapter type and padding scale with its width (cqi units).
export default async function HomePage() {
  // cached for an hour, so the page is still prerendered
  const live = await getLiveData();

  return (
    <div
      id="top"
      style={{
        containerType: "inline-size",
        width: "100%",
        background: "var(--kv-primary)",
        color: "#FFF6E6",
        fontFamily: "var(--font-body)",
        fontSize: 17,
        lineHeight: 1.5,
      }}
    >
      <HomeHeader />
      <main id="content">
        <Hero live={live} />
        <HandMe />
        <Path />
        <NutriScan live={live} />
        <CaseStudies />
        <Notes />
        <Ostello />
        <Projects />
        <WorkingWithAi />
        <Reports />
        <Growth />
        <Skills />
        <About />
        <Contact />
      </main>
      {/* The footer continues the dark band of the last chapter. */}
      <div style={{ background: "var(--kv-ink)", color: "#FFF6E6" }}>
        <SiteFooter home />
      </div>
      <PersonJsonLd />
    </div>
  );
}
