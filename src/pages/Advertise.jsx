import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import AdvertiseHeroSection from "../components/advertise/AdvertiseHeroSection";
import ClusterSelectorSection from "../components/advertise/ClusterSelectorSection";
import CampaignBriefFormSection from "../components/advertise/CampaignBriefFormSection";

export default function Advertise() {
  const [searchParams] = useSearchParams();
  const audienceStage = searchParams.get("tier") || "direct";
  const [selectedClusters, setSelectedClusters] = useState([
    "fitness",
    "cafes",
  ]);

  return (
    <>
      <title>
        Advertise on Digital Standees in Jaipur | MARCKON Contextual DOOH
      </title>
      <meta
        name="description"
        content="Run high-recall 1080×1920 vertical video ads across curated gyms, cafés, clinics, and corporate lobbies in Jaipur. Remote OTA updates and timestamped Proof-of-Play."
      />
      <main className="bg-[#F8FAFC] text-[#0F172A]">
        <AdvertiseHeroSection />
        <ClusterSelectorSection
          selectedClusters={selectedClusters}
          setSelectedClusters={setSelectedClusters}
        />
        <CampaignBriefFormSection
          selectedClusters={selectedClusters}
          audienceStage={audienceStage}
        />
      </main>
    </>
  );
}
