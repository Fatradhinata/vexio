import Navbar from "@/components/storefront/Navbar";
import HeroSection from "@/components/storefront/HeroSection";
import CatalogSection from "@/components/storefront/CatalogSection";
import GallerySection from "@/components/storefront/GallerySection";
import ArenaSection from "@/components/storefront/ArenaSection";
import ClosingSection from "@/components/storefront/ClosingSection";
import FooterSection from "@/components/storefront/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-terra-black">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <CatalogSection />
        <GallerySection />
        <ArenaSection />
        <ClosingSection />
      </main>
      <FooterSection />
    </div>
  );
}
