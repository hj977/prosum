import { Hero } from "@/components/Hero";
import { InfluencerPositions } from "@/components/InfluencerPositions";
import { RegistrationForm } from "@/components/RegistrationForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <InfluencerPositions />
      <RegistrationForm />
      <Footer />
    </main>
  );
}
