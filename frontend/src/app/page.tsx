import {
  BenefitsSection,
  FeaturesSection,
  HeroSection,
  LandingFooter,
  LandingHeader,
  TestimonialSection,
} from "@/components/landing";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <LandingHeader />
      <HeroSection />
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <Separator className="my-12" />
      </div>
      <BenefitsSection />
      <FeaturesSection />
      <TestimonialSection />
      <LandingFooter />
    </main>
  );
}
