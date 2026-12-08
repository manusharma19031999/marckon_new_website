import HeroSection from "../components/home/HeroSection";
import ProblemSection from "../components/home/ProblemSection";
import VenueClustersSection from "../components/home/VenueClustersSection";
import AudienceSolutionsSection from "../components/home/AudienceSolutionsSection";
import TechnologySection from "../components/home/TechnologySection";
import VenueHostSection from "../components/home/VenueHostSection";
import DualConversionBanner from "../components/home/DualConversionBanner";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ProblemSection />
      <VenueClustersSection />
      <AudienceSolutionsSection />
      <TechnologySection />
      <VenueHostSection />
      <DualConversionBanner />
    </div>
  );
}
