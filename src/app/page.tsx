import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { HowItWorks } from "@/components/site/how-it-works";
import { WhyChoose, Coverage } from "@/components/site/why-choose";
import { Gallery } from "@/components/site/gallery";
import { FAQ } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import { StickyCTA } from "@/components/site/sticky-cta";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <HowItWorks />
        <WhyChoose />
        <Coverage />
        <Gallery />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
