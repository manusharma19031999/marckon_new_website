import AboutHeroSection from "../components/about/AboutHeroSection";
import VisionMissionSection from "../components/about/VisionMissionSection";
import OriginStorySection from "../components/about/OriginStorySection";
import VisualizerGuideSection from "../components/about/VisualizerGuideSection";
import CoreValuesSection from "../components/about/CoreValuesSection";
import FounderSection from "../components/about/FounderSection";
import AboutCtaSection from "../components/about/AboutCtaSection";

export default function About() {
  return (
    <>
      <title>
        About MARCKON | Contextual DOOH, Zero-Waste Signage & 3D/AR Visualizer
      </title>
      <meta
        name="description"
        content="Discover why we started MARCKON in Jaipur-eliminating single-use plastic flex waste, making offline ads affordable, monetizing idle indoor spaces, and previewing ads in 3D/AR."
      />

      <main className="bg-[#F8FAFC] text-[#0F172A]">
        <AboutHeroSection />
        <VisionMissionSection />
        <OriginStorySection />
        <VisualizerGuideSection />
        <CoreValuesSection />
        <FounderSection />
        <AboutCtaSection />
      </main>
    </>
  );
}
