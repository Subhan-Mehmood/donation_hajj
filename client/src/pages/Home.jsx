import { Link } from "react-router-dom";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import HajjHero from "../components/HajjHero"
import PilgrimageCard from "../components/PilgrimageCard";
import DonorSection from "../components/DonorSection";
import BeneficiaryStories from "../components/BeneficiaryStories";
import HowItWorks from "../components/HowItWorks";


export default function HomePage() {
  return (
   <div className="min-h-screen bg-white">
    <Header />
    <Hero />
    <HajjHero/>
    <PilgrimageCard/>
    <DonorSection/>
    <BeneficiaryStories/>
    <HowItWorks/>
    <Footer />

  </div>
  );
}
