import ContactHeroSection from "../components/contact/ContactHeroSection";
import ContactMainSection from "../components/contact/ContactMainSection";
import ContactFaqSection from "../components/contact/ContactFaqSection";

export default function Contact() {
  return (
    <>
      <title>
        Contact MARCKON | Contextual DOOH Advertising & Venue Hosting in Jaipur
      </title>
      <meta
        name="description"
        content="Get in touch with MARCKON in Jaipur via WhatsApp, email, phone, or our direct inquiry form for contextual digital standee campaigns and venue partnerships."
      />

      <main className="bg-[#F8FAFC] text-[#0F172A]">
        <ContactHeroSection />
        <ContactMainSection />
        <ContactFaqSection />
      </main>
    </>
  );
}
