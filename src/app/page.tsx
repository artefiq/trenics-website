import { Hero } from "@/components/home/Hero";
import { Why } from "@/components/home/Why";
import { Features } from "@/components/home/Features";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Privacy } from "@/components/home/Privacy";
import { FinalCta, Requirements } from "@/components/home/Closing";
import { Team } from "@/components/home/Team";

export default function Home() {
  return (
    <>
      <Hero />
      <Why />
      <Features />
      <HowItWorks />
      <Privacy />
      <Requirements />
      <Team />
      <FinalCta />
    </>
  );
}
