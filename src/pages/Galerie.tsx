import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroBuilding from "@/assets/hero-building.jpg";
import immobilier from "@/assets/immobilier.jpg";
import vehicules from "@/assets/vehicules.jpg";
import agriculture from "@/assets/agriculture.jpg";
import about from "@/assets/about.jpg";
import about2 from "@/assets/about 2.jpg";
import about3 from "@/assets/about 3.jpg";
import itTechnology from "@/assets/it technology.jpg";
import securiteIt from "@/assets/securite it.jpg";
import design from "@/assets/design.jpg";
import designIt from "@/assets/design it.jpg";
import heroCyber from "@/assets/hero-cyber.jpg";
import heroDesign from "@/assets/hero-design.jpg";
import heroPrinting from "@/assets/hero-printing.jpg";
import portfolioCv from "@/assets/portfolio-cv.jpg";

const Galerie = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: heroBuilding, alt: "Siège KFG GROUP SERVICE", category: "Entreprise" },
    { src: itTechnology, alt: "Technologies IT", category: "IT" },
    { src: securiteIt, alt: "Sécurité Informatique", category: "IT" },
    { src: design, alt: "Design & Innovation", category: "Design" },
    { src: designIt, alt: "Design IT & UI/UX", category: "Design" },
    { src: immobilier, alt: "Immobilier", category: "Immobilier" },
    { src: vehicules, alt: "Véhicules", category: "Automobile" },
    { src: agriculture, alt: "Agriculture", category: "Agriculture" },
    { src: about, alt: "À propos de KFG", category: "Entreprise" },
    { src: about2, alt: "Équipe KFG", category: "Entreprise" },
    { src: about3, alt: "Nos valeurs", category: "Entreprise" },
    { src: heroCyber, alt: "Cybersécurité & Réseau", category: "IT" },
    { src: heroDesign, alt: "Design & Création", category: "Design" },
    { src: heroPrinting, alt: "Impression & Services", category: "Services" },
    { src: portfolioCv, alt: "Portfolio & CV", category: "Services" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={heroPrinting}
            alt="Notre galerie"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/85 to-secondary/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            Notre Galerie
          </h1>
          <p className="text-xl md:text-2xl text-background/95 max-w-3xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Découvrez KFG GROUP SERVICE en images à travers nos services
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer animate-fade-in-up hover:-translate-y-2 hover:brightness-105"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-accent text-background text-sm font-bold rounded-full mb-3 w-fit shadow-lg">
                    {image.category}
                  </span>
                  <h3 className="text-2xl font-bold text-background">{image.alt}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Image agrandie"
              className="w-full h-auto"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Galerie;
