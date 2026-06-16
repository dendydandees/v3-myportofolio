import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { CategoryDivider } from "@/components/CategoryDivider";
import { ProjectGrid } from "@/components/ProjectGrid";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Editorial } from "@/components/Editorial";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <CategoryDivider title="Selected Projects" />
      <ProjectGrid />
      <CategoryDivider title="Photo Museum" />
      <PhotoGallery />
      <Editorial />
      <Footer />
    </>
  );
}
