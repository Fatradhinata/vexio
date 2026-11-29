import Navbar from "@/components/storefront/Navbar";
import HeroSection from "@/components/storefront/HeroSection";
import CatalogSection from "@/components/storefront/CatalogSection";
import FooterSection from "@/components/storefront/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-terra-black">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <CatalogSection />
      </main>
      <FooterSection />
    </div>
  );
}
